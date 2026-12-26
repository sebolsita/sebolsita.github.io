// Fixed-step simulation kernels shared by the browser and the local tests.
(function(root){
 'use strict'
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n))
 class Gravity {
  constructor(w=640,h=400){this.w=w;this.h=h;this.bodies=[];this.reset()}
  reset(){this.bodies=[];this.add(24)}
  resize(w,h){
   for(const p of this.bodies){p.x*=w/this.w;p.y*=h/this.h;p.r=Math.min(p.r,w*.05,h*.08)}
   this.w=w;this.h=h
  }
  add(n){
   const count=Math.min(n,72-this.bodies.length)
   for(let i=0;i<count;i++){
    const r=clamp(Math.min(this.w,this.h)*(.026+Math.random()*.022),5,16)
    const p={x:r+Math.random()*(this.w-2*r),y:r+Math.random()*Math.max(1,this.h*.47-2*r),r,vx:(Math.random()-.5)*140,vy:(Math.random()-.5)*70,hue:[194,167,42,215][(this.bodies.length)%4]}
    for(let j=0;j<20&&this.bodies.some(q=>Math.hypot(p.x-q.x,p.y-q.y)<p.r+q.r);j++){p.x=r+Math.random()*(this.w-2*r);p.y=r+Math.random()*(this.h-2*r)}
    this.bodies.push(p)
   }
  }
  impulse(x,y,strength=480,dx=0,dy=0){
   const range=Math.min(this.w,this.h)*.44
   for(const p of this.bodies){
    const u=p.x-x,v=p.y-y,d=Math.hypot(u,v)
    if(d>range)continue
    const f=(1-d/range)**1.2
    p.vx+=f*(strength*u/Math.max(1,d)+dx)
    p.vy+=f*(strength*v/Math.max(1,d)+dy)
   }
  }
  step(dt,grav,bounce){
   const ps=this.bodies,w=this.w,h=this.h,cap=950
   for(const p of ps){
    p.vx=clamp(p.vx*.999,-cap,cap)
    p.vy=clamp(p.vy*.999+grav*dt,-cap,cap)
    p.x+=p.vx*dt;p.y+=p.vy*dt
   }
   for(let pass=0;pass<2;pass++){
    for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){
     const a=ps[i],b=ps[j],dx=b.x-a.x,dy=b.y-a.y,rad=a.r+b.r,d2=dx*dx+dy*dy
     if(d2>=rad*rad)continue
     const d=Math.sqrt(d2),nx=d>.0001?dx/d:1,ny=d>.0001?dy/d:0
     const ia=1/(a.r*a.r),ib=1/(b.r*b.r),sum=ia+ib
     const repair=Math.max(0,rad-d-.04)*.84/sum
     a.x-=nx*repair*ia;a.y-=ny*repair*ia;b.x+=nx*repair*ib;b.y+=ny*repair*ib
     const rel=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny
     if(rel>=0)continue
     const impulse=-(1+bounce)*rel/sum
     a.vx-=impulse*nx*ia;a.vy-=impulse*ny*ia;b.vx+=impulse*nx*ib;b.vy+=impulse*ny*ib
    }
    for(const p of ps){
     if(p.x<p.r){p.x=p.r;if(p.vx<0)p.vx*=-bounce}
     if(p.x>w-p.r){p.x=w-p.r;if(p.vx>0)p.vx*=-bounce}
     if(p.y<p.r){p.y=p.r;if(p.vy<0)p.vy*=-bounce}
     if(p.y>h-p.r){p.y=h-p.r;if(p.vy>0)p.vy=Math.abs(p.vy)<14?0:-p.vy*bounce;p.vx*=.99}
    }
   }
  }
 }
 class Waves{
  constructor(w=144,h=88){this.w=w;this.h=h;this.a=new Float32Array(w*h);this.b=new Float32Array(w*h);this.c=new Float32Array(w*h)}
  reset(){this.a.fill(0);this.b.fill(0);this.c.fill(0)}
  disturb(x,y,amplitude=1,radius=5){
   x=clamp(x*(this.w-1),0,this.w-1);y=clamp(y*(this.h-1),0,this.h-1)
   for(let j=Math.max(0,Math.floor(y-radius));j<=Math.min(this.h-1,Math.ceil(y+radius));j++)for(let i=Math.max(0,Math.floor(x-radius));i<=Math.min(this.w-1,Math.ceil(x+radius));i++){
    const d=Math.hypot(i-x,j-y)/radius
    if(d>=1)continue
    const k=j*this.w+i,offset=amplitude*(.5+.5*Math.cos(Math.PI*d))
    // Displace both samples so the click is a height change, not a velocity spike.
    this.a[k]=clamp(this.a[k]+offset,-5,5)
    this.b[k]=clamp(this.b[k]+offset,-5,5)
   }
  }
  step(speed,damping){
   const {w,h,a,b,c}=this
   const coefficient=.055+.32*speed
   const loss=.9985-.032*damping
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const k=y*w+x,left=x?a[k-1]:a[k],right=x<w-1?a[k+1]:a[k],up=y?a[k-w]:a[k],down=y<h-1?a[k+w]:a[k]
    c[k]=clamp((2*a[k]-b[k]+coefficient*(left+right+up+down-4*a[k]))*loss,-8,8)
   }
   this.b=a;this.a=c;this.c=b
  }
 }
 const api={Gravity,Waves,clamp}
 if(typeof module!=='undefined'&&module.exports)module.exports=api
 else root.LabCore=api
})(typeof window==='undefined'?globalThis:window)
