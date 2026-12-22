precision highp float;
uniform sampler2D scene;
uniform vec2 res,turn,shade;
uniform vec3 move,ball;
uniform float clock,travel,spark;
vec4 distantPlanet(vec2 p);

uniform sampler2D architecture,planet,clouds;
float density(vec2 p){
 return smoothstep(.18,.79,texture2D(clouds,p).a);
}
float bank(vec2 p,float drift,float seed){
 vec2 wind=vec2(drift*clock,seed);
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
float blade(vec2 q){
 q.x+=.12;q.y-=.40;
 q=rot(-.26)*q;
 float a=length(q*vec2(1.,1.76))-.645;
 float b=.712-length((q-vec2(.215,-.17))*vec2(1.,2.2));
 return max(a,b);
}
float shape(vec2 p){return min(blade(p),blade(-p));}
vec3 metal(vec3 n){
 float v=dot(n,normalize(vec3(.4,.8,.25)));
 vec3 warm=mix(vec3(1.,.64,.35),vec3(.56,.78,1.),shade.x);
 return vec3(.035,.05,.083)+vec3(.49,.6,.77)*pow(abs(v),4.)+warm*1.35*pow(abs(sin(n.y*4.+n.x*2.+n.z*3.)),14.)+vec3(.78)*pow(abs(n.x),8.);
}
void main(){
 float ar=res.x/res.y;
 vec2 st=gl_FragCoord.xy/res;st.y=1.-st.y;
 vec2 scale=min(vec2(1.),vec2(ar/1.77577,1.77577/ar))*.97;
 vec2 uv=st*scale+(1.-scale)*vec2(mix(.5,.732,move.z),.5);
 // Dolly toward the bend without breaking the shoreline.
 vec2 focus=vec2(.622,.681);
 uv=mix(uv,focus,travel*.215);
 // Residual depth offsets within the shared camera projection.
 vec2 shift=move.xy*scale;
 vec2 farUV=uv-.37*shift;
 vec2 cliffUV=uv-.245*shift;
 vec2 nearUV=uv-.145*shift;
 vec4 disc=distantPlanet(uv-.425*shift);
 // The moving sky fades out before reaching the solar disc.
 float phase=fract(clock*.023);
 vec3 skyColor=sampleSky(farUV);
 if(farUV.y<.417){
  vec2 pass=vec2(phase,fract(phase+.5));
  vec2 cloudX=(farUV.x+.06+(pass-.5)*.11)/1.12;
  float weight=.5-.5*cos(6.2831853*phase);
  vec3 drifting=mix(sampleSky(vec2(cloudX.y,farUV.y)),sampleSky(vec2(cloudX.x,farUV.y)),weight);
  skyColor=mix(drifting,skyColor,smoothstep(.33,.417,farUV.y));
 }
 vec3 body=disc.rgb/max(.001,disc.a);
 vec3 limb=grade(body,farUV.y)+shade.x*vec3(.11,.18,.27)*body.r;
 float cloudCover=smoothstep(.33,.69,skyColor.b)*(1.-shade.x);
 vec3 bg=mix(skyColor,limb,disc.a*(1.-.55*cloudCover));
 bg=mix(bg,sampleSky(cliffUV),smoothstep(.403,.456,cliffUV.y));
 float canyon=1.-smoothstep(.464,.575,nearUV.x);
 float ridge=smoothstep(.553,.606,nearUV.y);
 ridge+=(1.-ridge)*canyon*smoothstep(.478,.518,nearUV.y);
 bg=mix(bg,sampleSky(nearUV),ridge);
 // Cloud cover at the sun drives highlights across all materials.
 float exposure=.5+.32*sin(clock*.43)+.18*sin(clock*.81+.8);
 vec3 sun=mix(vec3(1.,.61,.29),vec3(.39,.65,1.),shade.x);
 vec3 vapor=mix(vec3(.79,.85,.94),vec3(.14,.28,.46),shade.x);
 vec2 delta=farUV-vec2(.943,.466);
 float halo=exp(-length(delta*vec2(7.,11.)));
 float altitude=smoothstep(.35,.5,farUV.y)*(1.-smoothstep(.59,.68,farUV.y));
 float angle=delta.y/max(.055,-delta.x);
 float beam=density(vec2(angle*.57+.024*clock,.22+.009*clock));
 float shafts=altitude*beam*exp(-abs(angle-.43)*2.5)*smoothstep(.4,.8,farUV.x);
 bg*=1.+(exposure-.5)*.19*smoothstep(.46,.93,farUV.x);
 bg+=max(vec3(0.),1.-bg)*sun*(halo*(.11+.53*exposure)+shafts*(.055+.29*exposure));
 if(nearUV.y>.43 && nearUV.y<.76){
  float valley=bank(nearUV-vec2(0.,.572),.0045,.17);
  float gorge=bank((nearUV-vec2(0.,.633))*vec2(1.,.72),.007,.62);
  bg=mix(bg,vapor+sun*exposure*.19,.34*valley+.28*gorge);
 }
 // Sample the sun path through the architecture for shafts in the canyon.
 if(uv.x>.24 && uv.x<.86 && uv.y>.28 && uv.y<.71){
  vec2 toward=vec2(.943,.466)+.37*shift-uv;
  float openSky=0.;
  for(int i=1;i<=7;i++){
   vec2 tap=uv+toward*(float(i)*.068);
   openSky+=1.-texture2D(architecture,tap).a;
  }
  float slope=toward.y/max(.08,toward.x);
  float bands=density(vec2(.63*slope+.009*clock,.26));
  float falloff=smoothstep(.24,.38,uv.x)*(1.-smoothstep(.72,.86,uv.x));
  falloff*=smoothstep(.28,.46,uv.y)*(1.-smoothstep(.59,.71,uv.y));
  bg+=(1.-bg)*sun*falloff*bands*(openSky/7.)*(.05+.22*exposure);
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
 }
 float abyss=smoothstep(.609,.727,uv.y)*(1.-smoothstep(.285,.378,uv.x));
 bg=mix(bg,mix(vec3(.047,.132,.21),vec3(.008,.025,.059),shade.x),abyss);
 vec2 frontUV=uv;
 float edge=max(728.+1.25*(uv.y*941.-801.),1075.-2.37*(uv.y*941.-655.))/1671.;
 float water=smoothstep(.706,.738,uv.y)*smoothstep(edge,edge+.009,uv.x);
 float wave=0.;
 if(water>0.){
  float swell=sin(uv.y*141.+sin(uv.x*24.+clock*.32)+clock*.94);
  float chop=sin(uv.y*312.-uv.x*42.-clock*1.31+swell*.65);
  wave=swell+.36*chop+.14*sin(uv.y*527.+uv.x*61.+clock*1.58);
  float amplitude=water*(.28+.72*smoothstep(.71,.95,uv.y));
  float shadow=1.-smoothstep(.54,.65,uv.x);
  frontUV.y+=shadow*water*.0029*sin(uv.y*488.+uv.x*47.-clock*1.26+chop);
  frontUV+=vec2(.00155*wave,.00083*swell+.00023*chop)*amplitude;
 }
 // Shallow rings below the orb follow the perspective of the lake.
 vec2 anchor=ball.xy*scale+(1.-scale)*vec2(mix(.5,.732,move.z),.5);
 anchor=mix(anchor,focus,travel*.215);
 vec2 pool=uv-vec2(anchor.x,max(.759,anchor.y+ball.z*scale.y*(1.-travel*.215)+.042));
 float radius=length(pool*vec2(1.77577,4.7));
 float rings=sin(radius*102.-clock*2.9+.32*wave)*water*(1.-smoothstep(.04,.24,radius))*smoothstep(.0,.045,radius);
 frontUV.y+=rings*.0015;
 vec4 stone=texture2D(architecture,frontUV);
 bg=mix(bg,grade(stone.rgb/max(stone.a,.001),frontUV.y),stone.a);
 bg+=water*vec3(.06,.051,.041)*pow(max(0.,wave*.58),5.);
 bg+=vec3(.39,.75,1.)*max(0.,rings)*.095;
 vec2 footprint=pool*vec2(15.,87.);
 float focusLight=exp(-dot(footprint,footprint))*water;
 float facets=sin(pool.y*823.+wave*3.+clock*.82+sin(pool.x*117.));
 bg+=vec3(.23,.71,1.)*focusLight*(.12+.19*spark)*(.86+.6*facets);
 // Keep warm stone highlights under the blue night grade.
 float litStone=max(0.,stone.r-stone.b)*shade.x*(1.-smoothstep(.59,.65,uv.x));
 bg+=vec3(.62,.27,.055)*litStone*(1.-water);
 // Only the open strip of wet paving picks up the moving sky.
 if(uv.x<.4 && uv.y>.70){
  float rough=density(vec2(uv.x*9.,uv.y*44.));
  float skyPatch=exp(-abs(uv.x-.319+move.x*.35)*28.)*smoothstep(.72,.79,uv.y);
  bg+=max(vec3(0.),1.-bg)*vapor*skyPatch*(.19+.26*exposure)*(.32+.68*rough);
 }
 if(uv.y>.35 && uv.y<.85){
  float illuminated=smoothstep(.35,.52,uv.y)*(1.-smoothstep(.68,.85,uv.y));
  float dust=motes(uv,.17)+.45*motes(uv*1.41,.63);
  bg+=sun*dust*illuminated*(.17+.5*exposure)*smoothstep(.21,.42,uv.x);
 }
 vec2 ground=uv;
 uv=farUV;
 float curtain=sin(uv.x*14.+clock*.17)*.034+.2+.042*sin(uv.x*7.+clock*.08);
 float sky=smoothstep(.37,.49,uv.x)*(1.-smoothstep(.29,.375,uv.y));
 bg+=vec3(.02,.32,.21)*exp(-abs(uv.y-curtain)*21.)*sky*shade.x*(.52+.42*sin(clock*.28+uv.x*6.))*(.8+.2*sin(uv.x*198.+clock));
 // Thin moving steam stays above the lake and behind the emblem.
 if(ground.y>.55 && ground.y<.83){
  float low=bank(ground-vec2(0.,.687),.006,.74);
  float fine=bank((ground-vec2(0.,.709))*vec2(1.5,1.9),.009,.34);
  float shore=smoothstep(.535,.66,ground.x);
  float haze=(.46*low+.24*fine)*shore;
  bg=mix(bg,vapor+sun*exposure*.23,haze);
 }
 // A single solar path, tied to the same sky coordinates as the disc.
 if(water>0.){
  float facets=density(vec2(ground.x*5.,ground.y*29.-clock*.173));
  float sparkle=.5+.5*sin(ground.y*1001.+ground.x*29.+clock*2.35+wave*2.6);
  float depth=smoothstep(.71,.99,ground.y);
  float dx=farUV.x-.943+(.008+.014*depth)*(wave+.9*(facets-.5));
  float glitter=exp(-abs(dx)/(.011+.022*depth));
  float rim=exp(-abs(dx)*14.);
  float light=(.42+.68*exposure)*(.96-.79*shade.x);
  bg+=water*light*(sun*rim*.22+vec3(1.,.77,.51)*glitter*(.14+2.35*facets*sparkle*sparkle));
 }
 vec2 p=(st-ball.xy)*vec2(ar,-1.)/ball.z;
 float d=length(p);
 vec3 gold=mix(vec3(1.,.56,.23),vec3(.42,.7,1.),shade.x);
 float glow=exp(-abs(d-1.)*26.);
 bg+=glow*gold*.16;
 // Fade in the reflection over a curved, moving strip of water.
 float x=p.x+wave*.056;
 float below=-p.y-1.;
 float ripple=.035*wave+.022*sin(17.*x+clock);
 float fade=smoothstep(-.075,.23,below-.20*x*x+ripple);
 float light=water*fade*exp(-max(0.,below)*.84)*max(0.,.40+.23*wave);
 bg+=light*(vec3(.32,.54,.73)*.57*exp(-abs(abs(x)-.54)*7.)+vec3(.12,.58,1.)*exp(-abs(x)*16.));
 if(d<1.){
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
 glass+=vec3(.04,.44,1.)*spark*exp(-d*5.)*.84;
 glass+=metal(n)*(.032+.23*pow(d,6.));
 float edge=pow(d,29.);
 glass+=vec3(.61,.8,1.)*(edge*.88+.32*exp(-abs(d-.937)*120.));
 glass+=gold*pow(abs(dot(p,normalize(vec2(.84,.54)))),16.)*1.4;
 vec2 highlight=p-vec2(.79,.52)+move.xy*.73;
 glass+=gold*exp(-length(highlight)*12.)*(.46+2.1*exposure);
 glass+=sun*pow(max(0.,dot(n,normalize(vec3(.82,.45,.36)))),60.)*exposure*.62;
 glass+=vec3(.65,.83,1.)*exp(-length(p-vec2(-.59,.73))*10.);
 vec3 ray=vec3(p,0.);
 ray.xz=rot(turn.x)*ray.xz;ray.yz=rot(turn.y)*ray.yz;
 vec3 axis=vec3(0.,0.,1.);
 axis.xz=rot(turn.x)*axis.xz;axis.yz=rot(turn.y)*axis.yz;
 vec2 q=ray.xy-axis.xy*ray.z/(sign(axis.z)*max(abs(axis.z),.045)+.0001);
 float f=shape(q);
 if(f<.004){
 vec2 e=vec2(.003,0.);
 vec2 g=normalize(vec2(shape(q+e)-shape(q-e),shape(q+e.yx)-shape(q-e.yx)));
 vec3 normal=normalize(vec3(g*exp(f*11.)+q*.53,.36));
 normal.yz=rot(-turn.y)*normal.yz;normal.xz=rot(-turn.x)*normal.xz;
 vec3 chrome=metal(normal)+environment(.5+normal.xy*vec2(.45,-.4))*.31+vec3(.9)*exp(-abs(f)*190.);
 glass=mix(glass,chrome,1.-smoothstep(-.003,.004,f));
 }
 float r=sqrt(abs(p.x))+sqrt(abs(p.y));
 glass+=vec3(.015,.39,1.)*(1.+spark*.54)*(.92*exp(-d*10.)+1.3*exp(-r*3.));
 glass+=vec3(.12,.64,1.)*(1.-smoothstep(.38,.47,r))+vec3(1.)*(1.-smoothstep(.26,.39,r));
 glass+=vec3(.1,.51,1.)*exp(-min(abs(p.x),abs(p.y))*135.-d*6.);
 bg=mix(bg,glass,smoothstep(0.,.009,1.-d));
 }
 // Keep both wisps inside the visible crop, including ultrawide displays.
 if(st.y>.69){
  vec2 path=ground+shift*.07;
  float high=min(.79,.5+.363*scale.y);
  float low=min(.866,.5+.424*scale.y);
  float width=min(1.,scale.y*1.35);
  float along=bank(vec2(path.x,(path.y-high-.011*sin(path.x*24.+clock*.094))/width),.008,.46);
  float veil=bank(vec2(path.x*1.4,(path.y-low+.008*sin(path.x*28.-clock*.067))*1.28/width),.009,.12);
  float side=mix(path.x,st.x,move.z);
  float soft=smoothstep(.69,.77,st.y)*(1.-smoothstep(.325,.52,side));
  vec3 mistLight=mix(vapor,sun,.18*exposure*exp(-abs(path.x-.285)*18.));
  bg=mix(bg,mistLight,(along*.28+veil*.19)*soft);
 }
 gl_FragColor=vec4(bg*(1.-shade.y*.33),1.);
}
