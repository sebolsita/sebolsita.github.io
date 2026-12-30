precision highp float;
uniform sampler2D scene,emblem;
uniform vec2 res,turn,shade;
uniform vec3 move,ball;
uniform float orbAlpha;
uniform float fidelity;
uniform vec4 crop;
// Accumulated wind time, gust strength, cloud cover and solar exposure.
uniform vec4 weather;
uniform float clock,travel,spark,rippleTime;
vec4 distantPlanet(vec2 p);

uniform sampler2D architecture,planet,clouds;
float density(vec2 p){
 return smoothstep(.18,.79,texture2D(clouds,p).a);
}
float bank(vec2 p,float drift,float seed){
 vec2 wind=vec2(drift*weather.x,seed);
 float coarse=density(p*vec2(1.9,3.8)+wind);
 float fine=density(p*vec2(4.5,8.5)+wind*1.73);
 return (.24+.48*coarse+.28*fine)*exp(-pow(abs(p.y+(coarse-.5)*.032+(fine-.5)*.013)*36.,2.));
}
vec3 grade(vec3 c,float y){
 float l=dot(c,vec3(.27,.58,.15));
 vec3 dark=vec3(.33,.56,.86)*l*l+vec3(.012,.036,.092);
 dark+=vec3(.68,.27,.055)*max(0.,c.r-c.b)*smoothstep(.59,.82,y);
 return mix(c,dark,shade.x);
}
vec3 sampleSky(vec2 uv){
 return grade(texture2D(scene,uv).rgb,uv.y);
}
vec4 distantPlanet(vec2 p){
 float vertical=.97*min(1.,1.77577*res.y/res.x);
 float lift=.324-.32*(1.-vertical);
 return texture2D(planet,p+vec2(0.,lift))*(.31+.29*shade.x);
}
// Project the existing scenery onto the lens and its curved reflection.
vec3 environment(vec2 uv){
 vec4 wall=texture2D(architecture,uv);
 vec4 rings=distantPlanet(uv);
 vec3 sky=texture2D(scene,uv).rgb;
 return grade(wall.rgb+(1.-wall.a)*(rings.rgb+(1.-rings.a)*sky),uv.y);
}
float motes(vec2 uv,float seed){
 vec2 grid=uv*vec2(23.,12.)+vec2(clock*.145,clock*.095)+seed;
 vec2 cell=floor(grid);
 float h=fract(sin(dot(cell,vec2(17.37,63.81)))*3851.4);
 vec2 center=vec2(.5)+.28*sin(vec2(17.,31.)*h+clock*.31);
 vec2 v=fract(grid)-center;
 return smoothstep(.71,.95,h)*exp(-dot(v,v)*1700.);
}
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
// Signed distance in sphere coordinates. The gradient gives the curved chrome bevel.
float shape(vec2 q){
 return (texture2D(emblem,.5+q*vec2(.5,-.5)).r*255.-128.)/1280.;
}
// Rounded intersection of the original signed outline and a curved depth band.
float solid(vec3 p){
 float profile=shape(p.xy);
 float depth=abs(p.z-.060+.205*p.x*p.x)-.079;
 float fillet=max(.031-abs(profile-depth),0.);
 return max(profile,depth)+fillet*fillet/.124;
}
vec3 metal(vec3 n){
 float v=dot(n,normalize(vec3(.4,.8,.25)));
 vec3 warm=mix(vec3(1.,.64,.35),vec3(.56,.78,1.),shade.x);
 return vec3(.035,.05,.083)+vec3(.49,.6,.77)*pow(abs(v),4.)+warm*1.35*pow(abs(sin(n.y*4.+n.x*2.+n.z*3.)),14.)+vec3(.78)*pow(abs(n.x),8.);
}
// Project the colonnade towards its vanishing point. Each vertical stays
// straight and shares its footing with the paving and the reflected edge.
vec2 foreground(vec2 pos,vec2 shift){
 float depth=clamp((.655-pos.x)*1.69,.06,1.);
 float floorDepth=clamp((pos.y-.695)*3.1,0.,1.);
 float perspective=max(depth,floorDepth);
 return pos+shift*(-.20+perspective*.52)+vec2(0.,-.082*travel*perspective);
}
void main(){
 float ar=res.x/res.y;
 vec2 st=gl_FragCoord.xy/res;st.y=1.-st.y;
 vec2 scale=crop.xy;
 vec2 uv=st*scale+crop.zw;
 // Dolly toward the bend without breaking the shoreline.
 vec2 focus=vec2(.622,.681);
 uv=mix(uv,focus,travel*.074);
 // Residual depth offsets within the shared camera projection.
 vec2 shift=move.xy*scale;
 // Camera motion increases towards the viewer. Keep the horizon nearly fixed.
 vec2 farUV=uv-.425*shift;
 // Wind shear is confined to the upper sky, leaving the sun and horizon fixed.
 float highAir=1.-smoothstep(.18,.413,farUV.y);
 farUV+=highAir*vec2(.006*sin(weather.x*.094+farUV.y*5.),.0024*sin(weather.x*.125+farUV.x*3.));
 vec2 cliffUV=uv-.38*shift;
 vec2 nearUV=uv-.29*shift;
 // Subpixel refraction stays above the far shore and behind the paving.
 float heat=smoothstep(.612,.671,nearUV.y)*(1.-smoothstep(.675,.713,nearUV.y));
 heat*=smoothstep(.5,.7,nearUV.x)*(1.-shade.x)*weather.w;
 nearUV.y+=heat*.00085*sin(nearUV.x*185.+weather.x*.8+sin(nearUV.y*212.+clock));
 vec4 disc=distantPlanet(uv-.461*shift);
 // The moving sky fades out before reaching the solar disc.
 float phase=fract(weather.x*.018);
 vec3 skyColor=sampleSky(farUV);
 if(farUV.y<.45){
  vec2 pass=vec2(phase,fract(phase+.5));
  vec2 cloudX=(farUV.x+.06+(pass-.5)*.11)/1.12;
  float weight=.5-.5*cos(6.2831853*phase);
  vec3 drifting=mix(sampleSky(vec2(cloudX.y,farUV.y)),sampleSky(vec2(cloudX.x,farUV.y)),weight);
  float sunLock=1.-smoothstep(.032,.122,length((farUV-vec2(.943,.466))*vec2(1.78,1.)));
  skyColor=mix(drifting,skyColor,max(sunLock,smoothstep(.375,.45,farUV.y)));
 }
 // Sample one drifting field for clouds and their projected shadows.
 vec2 cloudUV=vec2(farUV.x*1.35+.013*weather.x,farUV.y*2.7+.17);
 float canopy=density(cloudUV);
 float overcast=weather.z*canopy*(1.-smoothstep(.325,.465,farUV.y));
 vec3 body=disc.rgb/max(.001,disc.a);
 vec3 limb=grade(body,farUV.y)+shade.x*vec3(.11,.18,.27)*body.r;
 float cloudCover=smoothstep(.33,.69,skyColor.b)*(1.-shade.x);
 vec3 bg=mix(skyColor,limb,disc.a*(1.-.55*cloudCover));
 float cirrusVeil=density(vec2(farUV.x*.93+weather.x*.004,farUV.y*3.8-.001*weather.x));
 bg+=vec3(.8,.88,1.)*(cirrusVeil-.45)*.066*highAir*(1.-disc.a*.84);
 bg=mix(bg,mix(vec3(.67,.75,.84),vec3(.09,.17,.28),shade.x),overcast*.16);
 bg=mix(bg,sampleSky(cliffUV),smoothstep(.403,.456,cliffUV.y));
 // Distant sunset clouds move independently, above the ridge and below the high sky.
 if(cliffUV.y>.375 && cliffUV.y<.481){
  float horizonMask=smoothstep(.375,.429,cliffUV.y);
  float limit=mix(.438,.481,smoothstep(.04,.44,cliffUV.x));
  horizonMask*=1.-smoothstep(limit-.019,limit,cliffUV.y);
  horizonMask*=smoothstep(.022,.082,length((cliffUV-vec2(.947,.473))*vec2(1.78,1.)));
  horizonMask*=smoothstep(.0,.034,min(cliffUV.x,1.-cliffUV.x));
  vec2 flow=fract(weather.x*.019+vec2(0.,.5));
  vec2 sampleX=cliffUV.x+(flow-.5)*.05;
  float fade=.5-.5*cos(6.2831853*flow.x);
  vec3 horizon=mix(sampleSky(vec2(sampleX.y,cliffUV.y)),sampleSky(vec2(sampleX.x,cliffUV.y)),fade);
  bg=mix(bg,horizon,horizonMask);
 }
 float canyon=1.-smoothstep(.464,.575,nearUV.x);
 float ridge=smoothstep(.553,.606,nearUV.y);
 ridge+=(1.-ridge)*canyon*smoothstep(.478,.518,nearUV.y);
 bg=mix(bg,sampleSky(nearUV),ridge);
 // Move the low cloud bank between the two ridges. Keep rock contours fixed.
 if(nearUV.y>.535 && nearUV.y<.622 && nearUV.x>.49){
  float bankMask=smoothstep(.535,.573,nearUV.y)*(1.-smoothstep(.586,.622,nearUV.y));
  bankMask*=smoothstep(.49,.57,nearUV.x)*(1.-smoothstep(.955,.997,nearUV.x));
  vec2 drift=fract(weather.x*.023+vec2(0.,.5));
  vec2 x=nearUV.x+(drift-.5)*.064;
  float blend=.5-.5*cos(6.2831853*drift.x);
  vec3 mist=mix(sampleSky(vec2(x.y,nearUV.y)),sampleSky(vec2(x.x,nearUV.y)),blend);
  bg=mix(bg,mist,bankMask*.9);
 }
 // Cloud cover at the sun drives highlights across all materials.
 float exposure=weather.w;
 vec3 sun=mix(vec3(1.,.61,.29),vec3(.39,.65,1.),shade.x);
 vec3 vapor=mix(vec3(.79,.85,.94),vec3(.14,.28,.46),shade.x);
 float daylight=1.-shade.x;
 float direct=daylight*(.42+.58*exposure);
 vec3 amber=vec3(1.,.692,.376);
 vec2 delta=farUV-vec2(.943,.466);
 float halo=exp(-length(delta*vec2(7.,11.)));
 float altitude=smoothstep(.35,.5,farUV.y)*(1.-smoothstep(.59,.68,farUV.y));
 float angle=delta.y/max(.055,-delta.x);
 float beam=density(vec2(angle*.57+.024*clock,.22+.009*clock));
 float shafts=altitude*beam*exp(-abs(angle-.43)*2.5)*smoothstep(.4,.8,farUV.x);
 bg*=1.+(exposure-.5)*.19*smoothstep(.46,.93,farUV.x);
 bg+=max(vec3(0.),1.-bg)*sun*(halo*(.11+.53*exposure)+shafts*(.055+.29*exposure));
 // Narrow rays catch the low mist, leaving the upper sky clear.
 float rayMask=altitude*smoothstep(.35,.68,farUV.x)*exp(-abs(angle-.34)*2.9);
 float slats=smoothstep(.35,.87,beam);
 bg+=max(vec3(0.),1.-bg)*amber*direct*(.19*rayMask*slats+.105*halo);
 if(nearUV.y>.43 && nearUV.y<.76){
  float valley=bank(nearUV-vec2(0.,.572),.0028,.17);
  float gorge=bank((nearUV-vec2(0.,.633))*vec2(1.,.72),.0042,.62);
  vec3 fogTint=mix(vapor+sun*exposure*.19,vec3(1.,.82,.64),direct*(.32+.54*beam));
  bg=mix(bg,fogTint,(.27*valley+.22*gorge)*(1.+daylight*.14));
 }
 // Sample the sun path through the architecture for shafts in the canyon.
 if(uv.x>.24 && uv.x<.86 && uv.y>.28 && uv.y<.71){
  vec2 toward=vec2(.943,.466)+.425*shift-uv;
  float openSky=0.;
  float taps=fidelity<.85?3.:7.;
  for(int i=1;i<=7;i++){
   if(float(i)>taps)break;
   vec2 tap=uv+toward*(float(i)*.476/taps);
   openSky+=1.-texture2D(architecture,foreground(tap,shift)).a;
  }
  float slope=toward.y/max(.08,toward.x);
  float bands=density(vec2(.63*slope+.009*clock,.26));
  float falloff=smoothstep(.24,.38,uv.x)*(1.-smoothstep(.72,.86,uv.x));
  falloff*=smoothstep(.28,.46,uv.y)*(1.-smoothstep(.59,.71,uv.y));
  bg+=(1.-bg)*sun*falloff*bands*(openSky/taps)*(.05+.22*exposure);
 }
 // Falling water accelerates below the lip and breaks into spray.
 vec2 falls=(nearUV-vec2(.3465,.599))*vec2(1671.,941.);
 if(abs(falls.x)<55. && falls.y>0. && falls.y<135.){
  float k=sqrt(falls.y+3.);
  float streak=density(vec2(falls.x*.056,k*.19-clock*.79));
  float plume=1.-smoothstep(4.,8.+.052*falls.y,abs(falls.x+.45*sin(k*2.+clock)));
  plume*=smoothstep(0.,8.,falls.y)*(1.-smoothstep(79.,108.,falls.y));
  bg+=plume*(streak-.42)*vapor*.46;
  vec2 spray=vec2(falls.x*.035,(falls.y-95.)*.059);
  float sprayNoise=density(spray*.42+vec2(clock*.024,clock*.104));
  bg=mix(bg,vapor,.52*sprayNoise*exp(-dot(spray,spray)*1.25));
  vec2 driftSpray=spray-vec2(.34+.15*sin(clock*.47),-.22);
  float foam=exp(-dot(driftSpray,driftSpray)*1.65);
  bg+=max(vec3(0.),1.-bg)*direct*vec3(1.,.87,.69)*(.52*foam*sprayNoise+.17*plume*streak);
 }
 float abyss=smoothstep(.609,.727,uv.y)*(1.-smoothstep(.285,.378,uv.x));
 bg=mix(bg,mix(vec3(.047,.132,.21),vec3(.008,.025,.059),shade.x),abyss);
 vec2 frontUV=foreground(uv,shift);
 vec2 shoreUV=frontUV;
 float edge=max(728.+1.25*(shoreUV.y*941.-801.),1075.-2.37*(shoreUV.y*941.-655.))/1671.;
 float water=smoothstep(.706,.738,uv.y)*smoothstep(edge,edge+.009,shoreUV.x);
 float wave=0.;
 if(water>0.){
  float swell=sin(uv.y*141.+sin(uv.x*24.+weather.x*.32)+clock*.94);
  float chop=sin(uv.y*312.-uv.x*42.-clock*1.31+swell*.65);
  wave=swell+.36*chop+.14*sin(uv.y*527.+uv.x*61.+clock*1.58);
  float amplitude=(.88+.34*weather.y)*water*(.28+.72*smoothstep(.71,.95,uv.y));
  float shadow=1.-smoothstep(.54,.65,uv.x);
  frontUV.y+=shadow*water*.0029*sin(uv.y*488.+uv.x*47.-clock*1.26+chop);
  frontUV+=vec2(.00155*wave,.00083*swell+.00023*chop)*amplitude*(1.+.22*daylight);
 }
 // Shallow rings below the orb follow the perspective of the lake.
 vec2 pool=vec2(0.);
 float rings=0.;
 float pulseRing=0.;
 if(orbAlpha>0.){
 vec2 anchor=ball.xy*scale+crop.zw;
 anchor=mix(anchor,focus,travel*.074);
 pool=uv-vec2(anchor.x,max(.759,anchor.y+ball.z*scale.y*(1.-travel*.074)+.042));
 float radius=length(pool*vec2(1.77577,4.7));
 rings=orbAlpha*sin(radius*102.-clock*2.9+.32*wave)*water*(1.-smoothstep(.04,.24,radius))*smoothstep(.0,.045,radius);
 if(rippleTime<2.1){
   float phase=(radius-.018-.146*rippleTime+.002*wave)*147.;
   pulseRing=orbAlpha*water*smoothstep(0.,.20,rippleTime)*(1.-smoothstep(.35,2.1,rippleTime))*exp(-abs(phase)*.31)*cos(phase);
 }
 frontUV.y+=rings*.0015+pulseRing*.0024;
 }
 vec4 stone=texture2D(architecture,frontUV);
 bg=mix(bg,grade(stone.rgb/max(stone.a,.001),frontUV.y),stone.a);
 bg+=water*vec3(.06,.051,.041)*pow(max(0.,wave*.58),5.);
 if(orbAlpha>0.){
 bg+=vec3(.39,.75,1.)*max(0.,rings)*.095;
 bg+=mix(vec3(1.,.82,.54),vec3(.40,.81,1.),shade.x)*pulseRing*.42*(1.-stone.a);
 // Confine the night spill to nearby stone and wet paving.
 float nearFace=smoothstep(.53,.86,st.y);
 float bounce=exp(-length(pool*vec2(3.0,4.2)));
 float wet=clamp(.24+stone.g*1.65,.24,1.);
 float stoneLight=mix(.17*exp(-length(pool*vec2(4.,6.))),nearFace*wet*bounce*.48,shade.x);
 bg+=vec3(.22,.51,.80)*spark*orbAlpha*stone.a*stoneLight;
 vec2 footprint=pool*vec2(15.,87.);
 float focusLight=orbAlpha*exp(-dot(footprint,footprint))*water;
 float facets=sin(pool.y*823.+wave*3.+clock*.82+sin(pool.x*117.));
 bg+=vec3(.23,.71,1.)*focusLight*(.12+mix(.19,.07,shade.x)*spark)*(.86+.6*facets);
 }
 // Keep warm stone highlights under the blue night grade.
 float cloudShade=density(vec2(cloudUV.x+.12*(uv.y-.6),.96+(uv.y-.61)*.73));
 float shadowBand=smoothstep(.48,.66,uv.y)*weather.z*cloudShade;
 bg*=1.-shadowBand*mix(.19,.065,shade.x);
 float litStone=max(0.,stone.r-stone.b)*shade.x*(1.-smoothstep(.59,.65,uv.x));
 bg+=vec3(.62,.27,.055)*litStone*(1.-water);
 // Preserve deep shadows and warm only the exposed stone faces.
 float basalt=clamp((stone.r-stone.b)*2.4+.12*stone.g,0.,1.);
 bg+=max(vec3(0.),1.-bg)*amber*basalt*direct*.34*(1.-water)*stone.a;
 // Only the open strip of wet paving picks up the moving sky.
 if(uv.x<.4 && uv.y>.70){
  float rough=density(vec2(uv.x*9.,uv.y*44.));
  float skyPatch=exp(-abs(shoreUV.x-.319+move.x*.21)*28.)*smoothstep(.72,.79,uv.y);
  bg+=max(vec3(0.),1.-bg)*vapor*skyPatch*(.19+.26*exposure)*(.32+.68*rough);
 }
 if(uv.y>.35 && uv.y<.85){
  float illuminated=smoothstep(.35,.52,uv.y)*(1.-smoothstep(.68,.85,uv.y));
  float dust=motes(uv,.17)+.45*motes(uv*1.41,.63);
  bg+=sun*dust*illuminated*(.17+.5*exposure)*smoothstep(.21,.42,uv.x);
 }
 vec2 ground=uv;
 uv=farUV;
 // The same band of light drives the sky, lake and glass.
 float drift=clock*.205;
 float curtain=.2+.034*sin(uv.x*14.+drift)+.042*sin(uv.x*7.+drift*.47);
 float sky=smoothstep(.37,.49,uv.x)*(1.-smoothstep(.29,.375,uv.y));
 float pulse=.62+.34*sin(clock*.31+uv.x*6.);
 float folds=.8+.2*sin(uv.x*198.+clock*1.12+sin(uv.x*43.+drift)*2.);
 vec3 aurora=vec3(.029,.483,.354)*shade.x*pulse;
 float band=uv.y-curtain;
 float veil=exp(-abs(band+.056+.008*folds)*31.);
 bg+=vec3(.097,.058,.176)*sky*veil*shade.x*pulse*folds;
 bg+=aurora*sky*(exp(-abs(band)*21.)*folds+.105*exp(-abs(band+.032)*12.));
 // Thin moving steam stays above the lake and behind the emblem.
 if(ground.y>.55 && ground.y<.83){
  float low=bank(ground-vec2(0.,.687),.0045,.74);
  float fine=bank((ground-vec2(0.,.709))*vec2(1.5,1.9),.0068,.34);
  float shore=smoothstep(.535,.66,ground.x);
  float haze=(.32*low+.19*fine)*shore*(.92+.19*weather.y);
  vec3 lakeFog=vapor+sun*exposure*.23+aurora*.48;
  lakeFog=mix(lakeFog,vec3(1.,.77,.53),direct*(.23+.46*beam));
  bg=mix(bg,lakeFog,haze*(1.+.13*shade.x+.16*direct));
 }
 // A single solar path, tied to the same sky coordinates as the disc.
 if(water>0.){
  float facets=density(vec2(ground.x*5.,ground.y*29.-clock*.173));
  float sparkle=.5+.5*sin(ground.y*1001.+ground.x*29.+clock*2.35+wave*2.6);
  float depth=smoothstep(.71,.99,ground.y);
  float dx=farUV.x-.943+(.008+.014*depth)*(wave+.9*(facets-.5));
  float glitter=exp(-abs(dx)/(.011+.022*depth));
  float rim=exp(-abs(dx)*14.);
  float glimmer=exp(-abs(ground.y-.78+.014*wave+curtain*.12)*9.);
  bg+=aurora*water*glimmer*(.075+.39*facets*sparkle)*smoothstep(.38,.57,farUV.x);
  // Reflect the broad sunset separately from the narrow solar glints.
  // The sunset stays in frame on portrait screens even when the sun is off screen.
  if(daylight>.001){
   float slope=wave*(.49+.15*weather.y)+facets-.5;
   vec2 reflected=vec2(farUV.x+.012*slope,.455-.085*depth+.018*slope);
   vec3 skyGlow=texture2D(scene,reflected).rgb;
   float crest=smoothstep(.36,1.03,slope+.23*sparkle);
   float path=exp(-abs(dx)*(3.1-1.1*depth));
   float rippleLight=smoothstep(.70,.96,facets+.12*wave)*(.3+.7*sparkle);
   bg+=water*path*direct*amber*rippleLight*.095;
   // Anisotropic capillary waves break up the warm reflections.
   if(fidelity>.85 && res.x>=2000.){
    float fine=sin(ground.y*760.+wave*3.1+clock*.83+sin(ground.x*99.));
    float crestlet=smoothstep(.56,.99,fine)*smoothstep(.38,.94,facets);
    bg+=water*path*direct*amber*crestlet*.048;
   }
   float scattered=path*(.06+.31*crest*(.38+.62*sparkle));
   vec3 sheen=skyGlow*(.082+.11*crest)*(1.-.55*depth)+amber*scattered;
   bg+=max(vec3(0.),1.-bg)*water*direct*sheen;
  }
  float light=(.42+.68*exposure)*(1.-.55*shadowBand)*(.96-.79*shade.x);
  bg+=water*light*(sun*rim*.22+vec3(1.,.77,.51)*glitter*(.14+2.35*facets*sparkle*sparkle));
 }
 if(orbAlpha>0.){
 vec2 p=(st-ball.xy)*vec2(ar,-1.)/ball.z;
 float d=length(p);
 vec3 gold=mix(vec3(1.,.56,.23),vec3(.42,.7,1.),shade.x);
 float glow=exp(-abs(d-1.)*26.);
 bg+=orbAlpha*glow*gold*(.16+spark*mix(.23,.075,shade.x));
 // Fade in the reflection over a curved, moving strip of water.
 float streak=sin(pool.y*461.+clock*1.35+wave*1.9);
 float x=p.x+wave*.056+streak*.027;
 float below=-p.y-1.;
 float ripple=.035*wave+.022*sin(17.*x+clock);
 float fade=smoothstep(-.075,.23,below-.20*x*x+ripple);
 float light=orbAlpha*water*fade*exp(-max(0.,below)*.84)*max(0.,.40+.23*wave);
 light*=(.86+.33*streak)*(1.-stone.a);
 // The reflected beam widens towards the viewer, away from the horizon.
 float fore=smoothstep(.62,.95,st.y);
 float response=spark*mix(1.,.26+1.67*fore,shade.x);
 float trail=exp(-abs(x)*(3.8-1.6*fore));
 bg+=vec3(.18,.56,.87)*shade.x*spark*orbAlpha*water*(1.-stone.a)*fore*trail*(.17+.055*wave+.045*streak);
 bg+=light*gold*exp(-abs(x)*4.)*(.09+.18*response);
 bg+=light*(1.+.95*response)*(vec3(.32,.54,.73)*.57*exp(-abs(abs(x)-.54)*7.)+vec3(.12,.58,1.)*exp(-abs(x)*16.));
 if(orbAlpha>.003&&d<1.){
 float z=sqrt(1.-d*d);
 vec3 n=vec3(p,z);
 vec3 v=reflect(vec3(0.,0.,-1.),n);
 vec2 env=vec2(.53+.45*v.x,.56-.46*v.y);
 // Trace the front and back interfaces of a glass sphere.
 vec3 inside=refract(vec3(0.,0.,-1.),n,1./1.46);
 vec3 exitPoint=normalize(n-2.*dot(n,inside)*inside);
 vec3 transmitted=refract(inside,-exitPoint,1.46);
 vec2 lens=ground+(exitPoint.xy*.16+transmitted.xy*.32)*vec2(.563,-1.);
 float fresnel=.035+.965*pow(1.-z,5.);
 vec3 reflection=environment(env+move.xy*.49);
 // Split wavelengths only at grazing angles, below two pixels at 1080p.
 vec3 through=environment(lens);
 if(d>.72){
  vec2 offset=p*vec2(.001,-.00178)*smoothstep(.72,.99,d);
  through.r=environment(lens+offset).r;
  through.b=environment(lens-offset).b;
 }
 vec3 glass=mix(through*vec3(.65,.78,.92),reflection,.29+.63*fresnel);
 float polish=density(p*2.7+turn*.09);
 glass+=reflection*(.12+.05*(polish-.5)*d);
 glass+=vec3(.04,.44,1.)*spark*exp(-d*4.4)*(.84+.29*shade.x);
 glass+=metal(n)*(.032+.23*pow(d,6.));
 float edge=pow(d,29.);
 glass+=vec3(.61,.8,1.)*(edge*.88+.32*exp(-abs(d-.937)*120.));
 float arc=abs(p.y-.7+.13*sin(p.x*3.+drift));
 glass+=aurora*exp(-arc*13.)*(.23+.72*fresnel);
 glass+=amber*direct*exp(-abs(d-.916)*32.)*max(0.,p.x*.76-p.y*.48)*.31;
 glass+=aurora*edge*max(0.,p.y)*.85;
 glass+=gold*pow(abs(dot(p,normalize(vec2(.84,.54)))),16.)*1.4;
 vec2 highlight=p-vec2(.79,.52)+move.xy*.73;
 glass+=gold*exp(-length(highlight)*12.)*(.46+2.1*exposure);
 glass+=sun*pow(max(0.,dot(n,normalize(vec3(.82,.45,.36)))),60.)*exposure*.62;
 glass+=vec3(.65,.83,1.)*exp(-length(p-vec2(-.59,.73))*10.);
 // Intersect a crowned, bevelled solid in emblem space, including edge-on views.
 if(d<.86){
  vec3 axis=vec3(0.,0.,1.);
  mat2 yaw=rot(turn.x),pitch=rot(turn.y);
  axis.xz=yaw*axis.xz;axis.yz=pitch*axis.yz;
  vec3 bounds=vec3(.765,.535,.151);
  vec3 invAxis=mix(vec3(-1.),vec3(1.),step(vec3(0.),axis))/max(abs(axis),vec3(.00001));
  // Rotated subpixel samples for the procedural emblem only.
  float pixel=1./(ball.z*res.y);
  bool economy=fidelity<.85;
  vec3 resolved=vec3(0.);
  float power=1.+.052*sin(clock*.96)*(1.-spark)+spark*.54;
  for(int tap=0;tap<4;tap++){
   if(economy&&tap>=2)break;
   vec2 offset=economy?vec2(.24,.28):(tap<2?vec2(.375,.125):vec2(-.125,.375));
   if(tap==1||tap==3)offset=-offset;
   vec2 point=p+offset*pixel;
   vec3 ray=vec3(point,0.);
   // The light sits at the origin. Its four cusps taper to zero depth.
   float radius=length(point);
   float star=sqrt(abs(point.x))+sqrt(abs(point.y));
   float profile=1.-smoothstep(.38,.47,star);
   float front=.068*sqrt(max(0.,1.-pow(star/.47,4.)));
   vec3 emission=vec3(.12,.64,1.)*profile+vec3(1.)*(1.-smoothstep(.26,.39,star));
   vec3 haze=vec3(.015,.39,1.)*power*(.92*exp(-radius*10.)+1.3*exp(-star*3.));
   haze+=vec3(.1,.51,1.)*exp(-min(abs(point.x),abs(point.y))*135.-radius*6.);
   haze*=1.-smoothstep(.52,.81,radius);
   vec3 clearRay=glass+emission+haze;
   ray.xz=yaw*ray.xz;ray.yz=pitch*ray.yz;
   vec3 mid=-ray*invAxis,span=bounds*abs(invAxis);
   vec3 lo=mid-span,hi=mid+span;
   float t=min(hi.x,min(hi.y,hi.z));
   float endT=max(lo.x,max(lo.y,lo.z));
   float aa=clamp(pixel*(economy?.51:.32),.0016,.011);
   float closest=1.,bestT=t;
   for(int i=0;i<36;i++){
    if(t<endT)break;
    vec3 pos=ray+axis*t;
    float gap=solid(pos);
    if(gap<closest){closest=gap;bestT=t;}
    if(gap<.001)break;
    t-=max(.0025,gap*.84);
   }
   if(closest<aa){
    vec3 hit=ray+axis*bestT;
    vec3 e=vec3(clamp(pixel*.95,.009,.018),0.,0.);
    vec3 local=vec3(solid(hit+e)-solid(hit-e),solid(hit+e.yxz)-solid(hit-e.yxz),solid(hit+e.zyx)-solid(hit-e.zyx));
    vec3 normal=normalize(local+axis*.00001);
    float face=abs(normal.z);
    normal.xy+=hit.xy*.48*face;
    normal=normalize(normal);
    normal.yz=rot(-turn.y)*normal.yz;normal.xz=rot(-turn.x)*normal.xz;
    vec3 chrome=metal(normal)+environment(.5+normal.xy*vec2(.45,-.4))*.31;
    float rim=pow(1.-clamp(normal.z,0.,1.),3.);
    chrome+=vec3(.62,.78,1.)*(.09+.52*rim+.31*exp(-abs(shape(hit.xy))*104.));
    // Roll off edge reflections without dimming the polished front.
    float sideWeight=1.-smoothstep(.12,.9,face);
    chrome=mix(chrome,chrome/(.9+.68*chrome)*vec3(.81,.92,1.),sideWeight);
    // bestT is signed camera depth, positive towards the viewer.
    // Front metal hides the core. Back metal receives the visible emission.
    vec3 surface=vec3(point,bestT);
    float inward=max(0.,dot(normal,-normalize(surface)));
    chrome+=vec3(.04,.44,1.)*power*inward/(1.+12.*dot(surface,surface));
    float visible=1.-smoothstep(front-pixel*.5,front+pixel*.5,bestT);
    vec3 lit=min(chrome,vec3(1.15))+visible*emission;
    lit+=haze*(1.-smoothstep(-.16,.16,bestT));
    resolved+=mix(clearRay,lit,1.-smoothstep(.0008,aa,closest));
   }else{
    resolved+=clearRay;
   }
  }
  glass=resolved*(economy?.5:.25);
 }
 bg=mix(bg,glass,orbAlpha*smoothstep(0.,clamp(1.35/(ball.z*res.y),.003,.036),1.-d));
 }
 }
 // Keep both wisps inside the visible crop, including ultrawide displays.
 if(st.y>.69){
  vec2 path=ground+shift*.18;
  float high=min(.79,.5+.363*scale.y);
  float low=min(.866,.5+.424*scale.y);
  float width=min(1.,scale.y*1.35);
  float along=bank(vec2(path.x,(path.y-high-.011*sin(path.x*24.+clock*.094))/width),.009,.46);
  float veil=bank(vec2(path.x*1.4,(path.y-low+.008*sin(path.x*28.-clock*.067))*1.28/width),.0048,.12);
  float side=mix(path.x,st.x,move.z);
  float soft=smoothstep(.69,.77,st.y)*(1.-smoothstep(.325,.52,side));
  vec3 mistLight=mix(vapor,sun,.18*exposure*exp(-abs(path.x-.285)*18.));
  bg=mix(bg,mistLight,(along*.18+veil*.12)*soft);
 }
 gl_FragColor=vec4(bg*(1.-shade.y*.33),1.);
}
