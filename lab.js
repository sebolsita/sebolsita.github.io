;(()=>{
 'use strict'
 const $=id=>document.getElementById(id)
 const {Gravity,Waves,clamp}=window.LabCore
 const media=matchMedia('(pointer:coarse),(max-width:740px)')
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 const ids=['gravity','water','material']
 const canvases=ids.map(id=>$(id+'-canvas'))
 const states={gravity:{paused:reduced.matches},water:{paused:reduced.matches},material:{paused:true}}
 let active='gravity',visible=true,frame=0,last=0,acc=0,dirty=true,materialRenderer=null,materialLoading=false
 const gravity=new Gravity()
 const waves=new Waves()
 const gctx=canvases[0].getContext('2d',{alpha:false})
 const wctx=canvases[1].getContext('2d',{alpha:false})
 const waterPlate=document.createElement('canvas')
 waterPlate.width=waves.w;waterPlate.height=waves.h
 const pctx=waterPlate.getContext('2d',{alpha:false})
 const surface=pctx.createImageData(waves.w,waves.h)
 const seen={}
 for(const id of ids)seen[id]=false
 let point=null,angle=.32,elevation=.23
 const ui=id=>Number($(id).value)
 const theme=()=>document.body.classList.contains('night')
 const tr=text=>window.tr?.(text)||text
 function resizeCanvas(canvas,maxPixels){
  const box=canvas.getBoundingClientRect()
  if(!box.width||!box.height)return null
  const dpr=Math.min(devicePixelRatio,media.matches?1.5:2,Math.sqrt(maxPixels/(box.width*box.height)))
  const w=Math.max(1,Math.round(box.width*dpr)),h=Math.max(1,Math.round(box.height*dpr))
  if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h}
  return {w,h,width:box.width,height:box.height}
 }
 function resize(){
  const target=canvases[ids.indexOf(active)]
  const dims=resizeCanvas(target,active==='material'?520000:700000)
  if(dims&&active==='gravity'&&(Math.abs(gravity.w-dims.width)>.5||Math.abs(gravity.h-dims.height)>.5))gravity.resize(dims.width,dims.height)
  dirty=true;schedule()
 }
 function paintGravity(){
  const cn=canvases[0],ctx=gctx,w=gravity.w,h=gravity.h
  ctx.setTransform(cn.width/w,0,0,cn.height/h,0,0)
  const bg=ctx.createLinearGradient(0,0,0,h)
  bg.addColorStop(0,theme()?'#0c2933':'#102b45');bg.addColorStop(1,'#06101c')
  ctx.fillStyle=bg;ctx.fillRect(0,0,w,h)
  ctx.strokeStyle='#a5d5ef16';ctx.lineWidth=1;ctx.beginPath()
  for(let x=0;x<w;x+=32){ctx.moveTo(x,0);ctx.lineTo(x,h)}
  for(let y=0;y<h;y+=32){ctx.moveTo(0,y);ctx.lineTo(w,y)}
  ctx.stroke()
  ctx.strokeStyle='#a0dfef69';ctx.strokeRect(.5,.5,w-1,h-1)
  for(const p of gravity.bodies){
   const x=p.x,y=p.y,r=p.r
   // Highlights and falloff approximate spherical glass beads.
   const glow=ctx.createRadialGradient(x,y,r*.2,x,y,r*1.52)
   glow.addColorStop(0,'hsla('+p.hue+',83%,65%,.18)');glow.addColorStop(1,'transparent')
   ctx.fillStyle=glow;ctx.fillRect(x-r*1.6,y-r*1.6,r*3.2,r*3.2)
   const ball=ctx.createRadialGradient(x-r*.35,y-r*.41,r*.04,x,y,r)
   ball.addColorStop(0,'#e8fbff');ball.addColorStop(.21,'hsl('+p.hue+',76%,73%)')
   ball.addColorStop(.58,'hsl('+p.hue+',59%,36%)');ball.addColorStop(.89,'#102536');ball.addColorStop(1,'hsl('+p.hue+',72%,60%)')
   ctx.fillStyle=ball;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
   ctx.strokeStyle='#d5efff65';ctx.lineWidth=.85;ctx.stroke()
  }
  if(point&&point.id==='gravity'){
   const r=Math.min(w,h)*.15
   ctx.beginPath();ctx.arc(point.x*w,point.y*h,r,0,Math.PI*2)
   ctx.strokeStyle='#d4edff66';ctx.setLineDash([3,5]);ctx.stroke();ctx.setLineDash([])
  }
 }
 function paintWater(){
  const a=waves.a,w=waves.w,h=waves.h,pixels=surface.data,n=theme(),lx=n?-.6:.78,ly=-.48
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const k=y*w+x,i=k*4
   const dx=(a[y*w+Math.min(w-1,x+1)]-a[y*w+Math.max(0,x-1)])*.65
   const dy=(a[Math.min(h-1,y+1)*w+x]-a[Math.max(0,y-1)*w+x])*.65
   const nz=1/Math.sqrt(1+dx*dx+dy*dy)
   const lam=clamp((-.65*dx*lx-dy*ly+.64)*nz,0,1)
   const highlight=Math.pow(clamp((-.55*dx*lx-dy*.28+.85)*nz,0,1),24)
   const ridge=clamp(a[k]*.14,-.24,.35),ambient=.24+.50*lam+ridge
   const gradient=1-y/h,edge=Math.min(x,w-1-x,y,h-1-y)
   const frame=clamp(edge/3,.5,1)
   const r=(n?7:13)+ambient*(n?20:39)+highlight*(n?42:95)
   const g=(n?21:39)+ambient*(n?92:93)+highlight*(n?125:114)
   const b=(n?34:66)+ambient*(n?88:115)+highlight*(n?110:106)
   pixels[i]=r*frame+gradient*9;pixels[i+1]=g*frame+gradient*10;pixels[i+2]=b*frame+gradient*17;pixels[i+3]=255
  }
  pctx.putImageData(surface,0,0)
  const cn=canvases[1]
  wctx.imageSmoothingEnabled=true
  wctx.drawImage(waterPlate,0,0,cn.width,cn.height)
 }
 // Render the same analytic scene at reduced resolution if GPU access fails.
 function initSoftware(){
  const cn=canvases[2]
  let plate=$('software-material')
  if(!plate){plate=document.createElement('canvas');plate.id='software-material';plate.setAttribute('aria-hidden','true');cn.after(plate)}
  const ctx=plate.getContext('2d',{alpha:false})
  if(!ctx)return false
  plate.hidden=false
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
  const scale=(a,k)=>a.map(v=>v*k)
  const add=(a,b)=>a.map((v,i)=>v+b[i])
  const sub=(a,b)=>a.map((v,i)=>v-b[i])
  const norm=a=>scale(a,1/Math.max(.00001,Math.sqrt(dot(a,a))))
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
  const reflect=(d,n)=>sub(d,scale(n,2*dot(d,n)))
  const refract=(d,n,k)=>{const a=dot(d,n),b=1-k*k*(1-a*a);return b<0?reflect(d,n):sub(scale(d,k),scale(n,k*a+Math.sqrt(b)))}
  const blend=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
  const center=[0,1.02,0]
  materialRenderer=()=>{
   const aspect=cn.width/Math.max(1,cn.height),h=Math.max(68,Math.min(116,Math.round(170/aspect))),w=Math.round(h*aspect)
   if(plate.width!==w||plate.height!==h){plate.width=w;plate.height=h}
   const im=ctx.createImageData(w,h),pixels=im.data
   const rough=ui('roughness')/100,kind=ui('material'),n=theme(),la=ui('light-angle')*Math.PI/180
   const key=norm([Math.cos(la),.85,Math.sin(la)]),rim=norm([-.85,.45,-.60])
   const eye=[4.4*Math.cos(elevation)*Math.sin(angle),1+4.4*Math.sin(elevation),4.4*Math.cos(elevation)*Math.cos(angle)]
   const f=norm(sub([0,.9,0],eye)),r=norm(cross(f,[0,1,0])),up=cross(r,f),v=sub(eye,center),c=dot(v,v)-.88*.88
   const env=(d,rr)=>{
    const sky=clamp((d[1]+.08)/.88,0,1),base=blend([.045,.073,.105],n?[.11,.29,.43]:[.34,.57,.72],sky)
    const power=52-49*rr
    return add(base,add(scale([1,.89,.72],Math.pow(Math.max(0,dot(d,key)),power)*(2.6-1.75*rr)),scale(n?[.35,.91,.75]:[.29,.64,1],Math.pow(Math.max(0,dot(d,rim)),power*.6)*(1.7-1.25*rr))))
   }
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const u=(x+.5-w/2)/h,q=(h/2-y-.5)/h
    const ray=norm(add(scale(f,1.72),add(scale(r,u),scale(up,q))))
    const b=dot(v,ray),disc=b*b-c,t=disc>=0?-b-Math.sqrt(disc):-1,ft=ray[1]<-.001?-eye[1]/ray[1]:1e4
    let col=scale(env(ray,.8),.37)
    if(ft>0&&ft<100){
     const p=add(eye,scale(ray,ft)),rad=Math.hypot(p[0],p[2]),pad=rad<1.25
     const shadow=Math.exp(-((p[0]+key[0]*.35)**2+(p[2]+key[2]*.35)**2)*2.1)
     col=scale(pad?[.16,.24,.31]:[.095,.145,.2],(.35+.65*Math.exp(-rad*.18))*(1-shadow*.6))
     col=add(col,scale([.3,.72,.93],Math.exp(-Math.abs(rad-1.23)*90)*.56))
    }
    if(t>0&&t<ft){
     const p=add(eye,scale(ray,t)),normal=norm(sub(p,center)),rr=reflect(ray,normal)
     const fres=Math.pow(1-Math.max(0,-dot(ray,normal)),5),lam=Math.max(0,dot(normal,key)),rl=Math.max(0,dot(normal,rim))
     const reflections=env(rr,rough)
     if(kind===0)col=add(reflections.map((a,i)=>a*(n?[.59,.83,.8]:[.71,.81,.9])[i]*(.62+.38*fres)),[.06*lam,.06*lam,.06*lam])
     else if(kind===1){
      const spec=Math.pow(Math.max(0,dot(normal,norm(sub(key,ray)))),160-157*rough)
      col=add(scale(n?[.10,.47,.43]:[.10,.43,.65],.24+.80*lam+.26*rl),add(scale(reflections,.045+.32*fres),scale([1,.92,.8],spec*.54)))
     }else{
      const inside=refract(ray,normal,1/1.45),path=-2*dot(normal,inside),outN=norm(sub(add(p,scale(inside,path)),center))
      const glass=env(refract(inside,scale(outN,-1),1.45),rough).map((a,i)=>a*Math.exp(-[.2,.05,.025][i]*path))
      col=blend(glass,reflections,.07+.86*fres)
     }
     col=add(col,scale([.075,.13,.18],rl*(.3+.7*fres)))
    }
    const i=(y*w+x)*4
    for(let k=0;k<3;k++)pixels[i+k]=255*Math.pow(Math.max(0,col[k]/(col[k]+.68)),.8)
    pixels[i+3]=255
   }
   ctx.putImageData(im,0,0)
  }
  $('material-unavailable').hidden=true
  $('render-status').textContent='CPU'
  dirty=true;schedule()
  return true
 }
 async function initMaterial(){
  if(materialRenderer||materialLoading)return
  materialLoading=true
  const cn=canvases[2]
  try{
   const gl=cn.getContext('webgl',{antialias:false,alpha:false})
   if(!gl)throw Error('WebGL unavailable')
   const response=await fetch('material.frag')
   if(!response.ok)throw Error('Shader unavailable')
   const code=await response.text()
   const prog=gl.createProgram()
   function attach(type,source){
    const sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh)
    if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
    gl.attachShader(prog,sh)
   }
   attach(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}')
   attach(gl.FRAGMENT_SHADER,code)
   gl.linkProgram(prog)
   if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog))
   gl.useProgram(prog)
   gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
   const p=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0)
   const names=['res','angle','elevation','roughness','kind','lightAngle','night']
   const u=Object.fromEntries(names.map(n=>[n,gl.getUniformLocation(prog,n)]))
   materialRenderer=()=>{
    gl.viewport(0,0,cn.width,cn.height)
    gl.uniform2f(u.res,cn.width,cn.height)
    gl.uniform1f(u.angle,angle);gl.uniform1f(u.elevation,elevation)
    gl.uniform1f(u.kind,ui('material'));gl.uniform1f(u.roughness,ui('roughness')/100)
    gl.uniform1f(u.lightAngle,ui('light-angle')*Math.PI/180);gl.uniform1f(u.night,theme()?1:0)
    gl.drawArrays(gl.TRIANGLES,0,3)
   }
   if($('software-material'))$('software-material').hidden=true
   $('material-unavailable').hidden=true
   $('render-status').textContent='WebGL'
   dirty=true;schedule()
  }catch(err){
   console.warn('Material studio:',err.message)
   if(!initSoftware()){
    $('material-unavailable').hidden=false
    $('render-status').textContent=tr('Unavailable')
   }
  }finally{materialLoading=false}
 }
 canvases[2].addEventListener('webglcontextlost',e=>{
  e.preventDefault();materialRenderer=null;if(!initSoftware()){$('material-unavailable').hidden=false;$('render-status').textContent=tr('Unavailable')}
 })
 canvases[2].addEventListener('webglcontextrestored',()=>{materialRenderer=null;initMaterial()})
 function running(){return active!=='material'&&!states[active].paused}
 function schedule(){if(!frame&&!document.hidden&&visible&&(dirty||running()))frame=requestAnimationFrame(tick)}
 function tick(now){
  frame=0
  if(document.hidden||!visible){last=0;acc=0;return}
  if(!last)last=now-17
  const elapsed=now-last
  const period=media.matches?31:15.5
  if(running()&&elapsed<period&&!dirty){schedule();return}
  last=now
  if(running()){
   acc=Math.min(.09,acc+Math.min(.09,elapsed/1000))
   const step=1/120
   while(acc>=step){
    if(active==='gravity')gravity.step(step,ui('gravity-strength')/10*440,ui('elasticity')/100)
    else waves.step(ui('wave-speed')/100,ui('wave-damping')/100)
    acc-=step
   }
  }
  if(active==='gravity')paintGravity()
  else if(active==='water')paintWater()
  else materialRenderer?.()
  dirty=false
  schedule()
 }
 function invalidate(){dirty=true;schedule()}
 function updateLabels(){
  $('gravity-value').textContent=(ui('gravity-strength')/10).toFixed(1)+' g'
  $('elasticity-value').textContent=ui('elasticity')+'%'
  $('wave-speed-value').textContent=ui('wave-speed')+'%'
  $('wave-damping-value').textContent=ui('wave-damping')+'%'
  $('rough-value').textContent=ui('roughness')+'%'
  $('light-value').textContent=ui('light-angle')+'°'
  $('body-count').textContent=gravity.bodies.length
  $('gravity-add').disabled=gravity.bodies.length>=72
  for(const id of ['gravity','water'])$(id+'-pause').textContent=tr(states[id].paused?'Resume':'Pause')
 }
 function select(id,focus=false,fromHash=false){
  if(!ids.includes(id))id='gravity'
  active=id;point=null;last=0;acc=0;dirty=true
  ids.forEach(n=>{
   const selected=n===id,tab=$(n+'-tab')
   tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;$(n+'-panel').hidden=!selected
   if(selected&&focus)tab.focus({preventScroll:true})
  })
  if(!fromHash&&location.hash!=='#'+id)history.replaceState(history.state,'','#'+id)
  resize()
  if(!seen[id]){
   seen[id]=true
   if(id==='water'){waves.disturb(.33,.51,1.35,7);waves.disturb(.63,.39,.78,5)}
  }
  if(id==='material')initMaterial()
  updateLabels();schedule()
 }
 for(let i=0;i<ids.length;i++){
  const id=ids[i],tab=$(id+'-tab')
  tab.addEventListener('click',()=>select(id))
  tab.addEventListener('keydown',e=>{
   const map={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}
   if(!(e.key in map))return
   e.preventDefault();select(ids[map[e.key]],true)
  })
 }
 window.addEventListener('hashchange',()=>select(location.hash.slice(1),false,true))
 const bind=(id,fn)=>$(id).addEventListener('click',()=>{fn();updateLabels();invalidate()})
 for(const id of ['gravity','water'])bind(id+'-pause',()=>{states[id].paused=!states[id].paused;last=0;acc=0})
 bind('gravity-add',()=>gravity.add(8))
 bind('gravity-impulse',()=>gravity.impulse(gravity.w*.5,gravity.h*.72,590))
 bind('gravity-reset',()=>{gravity.reset();$('gravity-strength').value=10;$('elasticity').value=82})
 bind('water-pulse',()=>waves.disturb(.25+.5*Math.random(),.25+.5*Math.random(),1.7,7))
 bind('water-reset',()=>{waves.reset();$('wave-speed').value=65;$('wave-damping').value=25})
 bind('material-reset',()=>{angle=.32;elevation=.23;$('material').value=0;$('roughness').value=18;$('light-angle').value=40})
 bind('orbit-left',()=>angle-=.30)
 bind('orbit-right',()=>angle+=.30)
 for(const id of ['gravity-strength','elasticity','wave-speed','wave-damping','roughness','light-angle','material']){
  $(id).addEventListener('input',()=>{updateLabels();invalidate()})
 }
 function coord(c,e){const r=c.getBoundingClientRect();return {x:clamp((e.clientX-r.left)/r.width,0,1),y:clamp((e.clientY-r.top)/r.height,0,1)}}
 canvases.forEach((canvas,i)=>{
  const id=ids[i]
  canvas.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0)return
   const p=coord(canvas,e);point={id,pointer:e.pointerId,x:p.x,y:p.y,stamp:performance.now()}
   canvas.setPointerCapture(e.pointerId)
   if(id==='gravity')gravity.impulse(p.x*gravity.w,p.y*gravity.h,380)
   if(id==='water')waves.disturb(p.x,p.y,1.7,6)
   invalidate()
  })
  canvas.addEventListener('pointermove',e=>{
   if(!point||point.id!==id||point.pointer!==e.pointerId)return
   const p=coord(canvas,e),dx=p.x-point.x,dy=p.y-point.y
   const now=performance.now()
   if(id==='material'){angle-=dx*5;elevation=clamp(elevation+dy*3,.06,.65)}
   else if(now-point.stamp<23)return
   else if(id==='gravity')gravity.impulse(p.x*gravity.w,p.y*gravity.h,90,clamp(dx*gravity.w*16,-420,420),clamp(dy*gravity.h*16,-420,420))
   else waves.disturb(p.x,p.y,.55,4)
   Object.assign(point,p,{stamp:now});invalidate()
  })
  const release=e=>{if(point?.pointer===e.pointerId){point=null;invalidate()}}
  for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,release)
  canvas.addEventListener('keydown',e=>{
   if(id==='material'&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
    e.preventDefault()
    if(e.key==='ArrowLeft')angle-=.20
    if(e.key==='ArrowRight')angle+=.20
    if(e.key==='ArrowUp')elevation=clamp(elevation+.075,.06,.65)
    if(e.key==='ArrowDown')elevation=clamp(elevation-.075,.06,.65)
   }else if(id!=='material'&&e.code==='Space'){
    e.preventDefault()
    if(id==='gravity')gravity.impulse(gravity.w*.5,gravity.h*.72,590)
    else waves.disturb(.5,.5,1.7,7)
   }else return
   invalidate()
  })
 })
 const ob=new ResizeObserver(()=>resize())
 for(const c of canvases)ob.observe(c.parentElement)
 // Stop rendering when the selected canvas leaves the viewport.
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(items=>{
   const entry=items.find(item=>item.target===canvases[ids.indexOf(active)])
   if(!entry)return
   visible=entry.isIntersecting;last=0;acc=0
   if(visible)invalidate()
  })
  canvases.forEach(c=>observer.observe(c))
 }
 window.addEventListener('scene-mode',invalidate)
 document.querySelector('.language').addEventListener('change',()=>{updateLabels();if(active==='material'&&!$('material-unavailable').hidden)$('render-status').textContent=tr('Unavailable')})
 document.addEventListener('visibilitychange',()=>{last=0;acc=0;if(!document.hidden)invalidate()})
 media.addEventListener('change',resize)
 reduced.addEventListener('change',()=>{if(reduced.matches){states.gravity.paused=states.water.paused=true;updateLabels();invalidate()}})
 select(location.hash.slice(1),false,true)
})()
