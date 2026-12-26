precision mediump float;
uniform vec2 res;
uniform float angle,elevation,roughness,kind,lightAngle,night;
const float PI=3.14159265;
vec3 env(vec3 d,float r){
 float sky=smoothstep(-.08,.8,d.y);
 vec3 c=mix(vec3(.045,.073,.105),mix(vec3(.34,.57,.72),vec3(.11,.29,.43),night),sky);
 vec3 key=normalize(vec3(cos(lightAngle),.85,sin(lightAngle)));
 vec3 rim=normalize(vec3(-.85,.45,-.60));
 float broad=mix(52.,3.,r);
 c+=vec3(1.,.89,.72)*pow(max(0.,dot(d,key)),broad)*mix(2.6,.85,r);
 c+=mix(vec3(.29,.64,1.),vec3(.35,.91,.75),night)*pow(max(0.,dot(d,rim)),broad*.6)*mix(1.7,.45,r);
 float strips=exp(-abs(d.x+.23)*26.)*smoothstep(.10,.30,d.y)*(1.-smoothstep(.65,.85,d.y));
 c+=strips*vec3(.9,.95,1.)*.37*(1.-r);
 return c;
}
float sphere(vec3 o,vec3 d,vec3 center,float radius){
 vec3 v=o-center;
 float b=dot(v,d),c=dot(v,v)-radius*radius,h=b*b-c;
 if(h<0.)return -1.;
 float t=-b-sqrt(h);
 return t>0.?t:-1.;
}
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*res)/res.y;
 vec3 eye=vec3(4.4*cos(elevation)*sin(angle),1.0+4.4*sin(elevation),4.4*cos(elevation)*cos(angle));
 vec3 forward=normalize(vec3(0.,.9,0.)-eye);
 vec3 right=normalize(cross(forward,vec3(0.,1.,0.)));
 vec3 up=cross(right,forward);
 vec3 ray=normalize(forward*1.72+uv.x*right+uv.y*up);
 vec3 center=vec3(0.,1.02,0.);
 float t=sphere(eye,ray,center,.88);
 float floorT=ray.y<-.001?-eye.y/ray.y:1e4;
 vec3 key=normalize(vec3(cos(lightAngle),.85,sin(lightAngle)));
 vec3 rim=normalize(vec3(-.85,.45,-.60));
 vec3 col=env(ray,.75)*.37;
 if(floorT>0.&&floorT<100.){
  vec3 p=eye+ray*floorT;
  float rad=length(p.xz);
  float pad=1.-smoothstep(1.24,1.255,rad);
  float ring=exp(-abs(rad-1.23)*180.);
  float shadow=exp(-dot(p.xz+key.xz*.35,p.xz+key.xz*.35)*2.1);
  float vignette=exp(-rad*.18);
  vec2 grid=abs(fract(p.xz*1.25+.5)-.5);
  float lines=1.-smoothstep(.008,.028,min(grid.x,grid.y));
  col=mix(vec3(.095,.145,.20),vec3(.16,.24,.31),pad)*(.35+.65*vignette);
  col*=1.-shadow*.60;
  col+=ring*vec3(.3,.72,.93)*.56;
  col+=vec3(.14,.26,.35)*lines*.20*(1.-pad)*vignette;
  vec3 rr=reflect(ray,vec3(0.,1.,0.));
  float refl=sphere(p+vec3(0.,.003,0.),rr,center,.88);
  if(refl>0.){
   vec3 norm=normalize(p+rr*refl-center);
   col+=env(reflect(rr,norm),.6)*pad*.16*exp(-refl*.22);
  }
  col=mix(col,env(ray,.9)*.35,smoothstep(7.,24.,rad));
 }
 if(t>0.&&t<floorT){
  vec3 p=eye+ray*t,n=normalize(p-center);
  vec3 rr=reflect(ray,n);
  float f=pow(1.-max(0.,dot(-ray,n)),5.);
  float lam=max(0.,dot(n,key)),rimLit=max(0.,dot(n,rim));
  float spec=pow(max(0.,dot(n,normalize(key-ray))),mix(160.,3.,roughness));
  vec3 reflections=env(rr,roughness);
  if(kind<.5){
   vec3 tint=mix(vec3(.71,.81,.9),vec3(.59,.83,.80),night);
   col=reflections*tint*(.62+.38*f)+vec3(.06)*lam;
  }else if(kind<1.5){
   vec3 base=mix(vec3(.10,.43,.65),vec3(.10,.47,.43),night);
   col=base*(.24+.80*lam+.26*rimLit)+reflections*(.045+.32*f)+spec*vec3(1.,.92,.8)*.54;
  }else{
   vec3 inside=refract(ray,n,1./1.45);
   float path=-2.*dot(n,inside);
   vec3 outN=normalize(p+inside*path-center);
   vec3 exitRay=refract(inside,-outN,1.45);
   if(length(exitRay)<.01)exitRay=reflect(inside,outN);
   vec3 glass=env(exitRay,roughness)*exp(-vec3(.20,.05,.025)*path);
   col=mix(glass,reflections,.07+.86*f)+vec3(.13,.33,.40)*spec*.18;
  }
  col+=vec3(.075,.13,.18)*rimLit*(.3+.7*f);
 }
 col=col/(col+vec3(.68));
 col=pow(max(col,vec3(0.)),vec3(.80));
 col*=1.-.22*smoothstep(.35,1.12,length(uv*vec2(.65,1.)));
 gl_FragColor=vec4(col,1.);
}
