const $=s=>document.querySelector(s), orb=$('#orb'), canvas=$('canvas'), theme=$('#theme'), sound=$('#sound')
const mobile=matchMedia('(max-aspect-ratio:1/1),(max-width:740px)'), quiet=matchMedia('(prefers-reduced-motion:reduce)')
const nav=[...document.querySelectorAll('nav a')]
const content=$('#content'),motionButton=$('#motion')
let lastNav=null
const wide=matchMedia('(min-width:901px) and (min-aspect-ratio:1/1) and (min-height:540px)')
const travel=0,orbit=0
function ease(t){
 const x=Math.max(0,Math.min(1,t))
 return x*x*(3-2*x)
}
const cinema=$('#cinema')
const panels=[...document.querySelectorAll('section article')]
const edgePanels=[...panels,$('#home>div')]
function toggleCinema(){
 const on=document.body.classList.toggle('cinema')
 cinema.setAttribute('aria-pressed',String(on))
 cinema.title=window.tr(on?'Exit cinema':'Cinema mode')
 cinema.setAttribute('aria-label',cinema.title)
 content.inert=on
 cinema.focus({preventScroll:true})
 scrollUpdate()
}
cinema.onclick=toggleCinema
addEventListener('keydown',e=>{
 if(e.key==='Escape'&&document.body.classList.contains('cinema'))toggleCinema()
})
function updateEdges(view){
 const scroller=mobile.matches?content:document.scrollingElement
 const y=scroller.scrollTop
 const remaining=scroller.scrollHeight-scroller.clientHeight-y
 // The mask includes the glass, border and text. Keep the scene untouched.
 const depth=Math.min(56,view.height*.115)
 const boxes=edgePanels.map(panel=>panel.getBoundingClientRect())
 const sphere=orb.getBoundingClientRect()
 const radius=sphere.width*.5
 const cx=sphere.left+radius,cy=sphere.top+sphere.height*.5
 boxes.forEach((box,i)=>{
  const panel=edgePanels[i]
  if(i<panels.length){
   const gap=Math.hypot(Math.max(box.left-cx,0,cx-box.right),Math.max(box.top-cy,0,cy-box.bottom))
   const glow=radius&&!quiet.matches?1-ease((gap-radius)/(radius*1.65)):0
   if(box.bottom>view.top&&box.top<view.top+view.height){
    const ratio=Math.max(0,Math.min(1,(view.top+view.height-box.top)/(view.height+box.height)))
    panel.style.setProperty('--beam-y',(ratio*110-10).toFixed(1)+'%')
   }
   if(glow){
    panel.style.setProperty('--orb-centre',Math.round(cx-box.left)+'px '+Math.round(cy-box.top)+'px')
    panel.style.setProperty('--orb-light','rgba(148,221,255,'+(.105*glow).toFixed(3)+')')
   }else if(panel.style.getPropertyValue('--orb-light'))panel.style.removeProperty('--orb-light')
  }
  const top=view.top-box.top
  const bottom=top+view.height
  const visible=bottom>0&&top<box.height
  // Preserve the full rim at the 24px section inset.
  const inset=Math.max(1,Math.min(10,depth))
  const upper=depth*ease(y/32)*ease(top/inset)
  const lower=depth*ease(remaining/32)*ease((box.height-bottom)/inset)
  if(!visible||(!upper&&!lower)){
   panel.style.clipPath=visible?'':'inset(100%)'
   if(panel.style.maskImage)panel.style.removeProperty('mask-image')
   return
  }
  panel.style.clipPath=top>0?'inset('+top+'px 0 0)':''
  const ramp=(line,span)=>[0,.12,.32,.55,.8,1].map((t,j)=>{
   const alpha=[0,.015,.19,.59,.93,1][j]
   return 'rgba(0,0,0,'+alpha+') '+(line+span*t).toFixed(1)+'px'
  })
  panel.style.maskImage='linear-gradient(to bottom,'+ramp(top,upper).concat(ramp(bottom,-lower).reverse()).join(',')+')'
 })
}
// On phones the scrollport owns the fade. Measure sections only on layout changes.
const sections=nav.map(a=>$(a.hash))
const homeSection=$('#home')
const phoneScreen=matchMedia('(pointer:coarse) and (max-height:540px)')
let stops=[],maxScroll=0,homeHeight=0,scrollUntil=0
let compactLayout=null,edgeState=-1,queued=false,measureNeeded=true
function measureScroll(){
 const compact=mobile.matches
 if(compactLayout!==compact){
  compactLayout=compact
  edgeState=-1
  content.removeAttribute('data-fade')
  for(const panel of edgePanels){
   for(const prop of ['mask-image','clip-path','--beam-y','--orb-centre','--orb-light','--reflection']){
    panel.style.removeProperty(prop)
   }
  }
 }
 orb.classList.toggle('distant',wide.matches)
 homeHeight=homeSection.offsetHeight
 if(!compact)return
 const y=content.scrollTop
 const view=content.getBoundingClientRect()
 maxScroll=Math.max(0,content.scrollHeight-content.clientHeight)
 stops=sections.map(section=>section.getBoundingClientRect().top-view.top+y-view.height*.35)
}
function scrollUpdate(){
 if(measureNeeded){measureNeeded=false;measureScroll()}
 let current=nav[0]
 if(mobile.matches){
  const y=content.scrollTop
  const edges=(y>1?1:0)+(y>1&&maxScroll-y>1?2:0)
  if(edges!==edgeState){
   edgeState=edges
   content.dataset.fade=String(edges)
  }
  for(let i=1;i<stops.length;i++)if(y>=stops[i])current=nav[i]
 }else{
  const rail=Math.ceil(document.querySelector('header').getBoundingClientRect().bottom)+6
  const viewport={top:rail,height:Math.max(1,innerHeight-rail)}
  for(let i=1;i<sections.length;i++){
   if(sections[i].getBoundingClientRect().top<=rail+viewport.height*.35)current=nav[i]
  }
  updateEdges(viewport)
 }
 if(current!==lastNav){
  lastNav=current
  nav.forEach(a=>{
   a.classList.toggle('on',a===current)
   if(a===current)a.setAttribute('aria-current','location')
   else a.removeAttribute('aria-current')
  })
  if(document.querySelector('nav i'))alignLens()
 }
}
function scheduleScroll(){
 if(queued)return
 queued=true
 requestAnimationFrame(()=>{queued=false;scrollUpdate()})
}
function refreshLayout(){measureNeeded=true;scheduleScroll()}
function onScroll(){
 if(mobile.matches||phoneScreen.matches)scrollUntil=performance.now()+145
 scheduleScroll()
}
const panelSize=new ResizeObserver(refreshLayout)
for(const element of [content,...sections,...edgePanels])panelSize.observe(element)
addEventListener('scroll',onScroll,{passive:true})
content.addEventListener('scroll',onScroll,{passive:true})
mobile.addEventListener('change',refreshLayout)
addEventListener('resize',refreshLayout)
quiet.addEventListener('change',refreshLayout)
scrollUpdate()
const enquiryType=$('#enquiry-type')
const form=$('#enquiry'),msg=$('#message'),statusLine=$('#draft-status'),clearDraft=$('#clear-draft')
const fields=[...form.querySelectorAll('input,select,textarea:not([readonly])')]
const draftKey='starsky-brief-v1'
let data={values:{},messages:{}}
try{
 const saved=JSON.parse(sessionStorage.getItem(draftKey))
 if(saved?.values&&saved?.messages)data=saved
}catch{}
// Keep notes entered in the previous form when the page updates in an open tab.
for(const [id,value] of Object.entries(data.values)){
 if(document.getElementById(id)||!value)continue
 const service=id.replace(/-[01]$/,'')
 if(['xr','web','games','design','print','pc-service'].includes(service)){
  data.messages[service]=[data.messages[service],value].filter(Boolean).join('\n')
 }
 delete data.values[id]
}
for(const field of fields)if(field!==msg&&typeof data.values[field.id]==='string')field.value=data.values[field.id]
let current=enquiryType.value||'general'
const hints={
 "web": "What kind of website do you need and what should visitors be able to do?",
 "design": "What do you need designed and where will you use it?",
 "games": "Describe the game idea and the platform you have in mind.",
 "xr": "What should people experience or practise?",
 "print": "What should the part do? Do you have a model or sketch?",
 "pc-build": "Any preferences for size, cooling or noise levels?",
 "pc-service": "What is going wrong and when did it start?",
 "general": "How can I help?"
}
function updateFields(){
 const key=enquiryType.value
 for(const el of form.querySelectorAll('[data-fields]'))el.hidden=el.dataset.fields!==key
 msg.placeholder=window.tr(hints[key]||hints.general)
 msg.required=!form.querySelector('fieldset:not([hidden])')
 msg.setCustomValidity('')
 $('#manual-copy').hidden=true
}
function chooseService(key){
 if(Array.from(enquiryType.options).some(option=>option.value===key))enquiryType.value=key
 current=enquiryType.value||'general'
 msg.value=data.messages[current]||''
 updateFields()
}
function saveDraft(){
 data.messages[current]=msg.value
 for(const f of fields)if(f!==msg)data.values[f.id]=f.value
 const hasData=Object.values(data.messages).some(Boolean)||fields.some(f=>f!==enquiryType&&f!==msg&&f.value)
 clearDraft.hidden=!hasData
 statusLine.textContent=''
 try{
  if(hasData){
   sessionStorage.setItem(draftKey,JSON.stringify(data))
   statusLine.textContent=window.tr('Draft saved in this tab')
  }else sessionStorage.removeItem(draftKey)
 }catch{}
}
function chooseAndSave(key){
 chooseService(key)
 saveDraft()
 const url=new URL(location.href)
 url.searchParams.set('service',current)
 history.replaceState(history.state,'',url)
}
form.addEventListener('input',e=>{
 if(e.target!==enquiryType){updateFields();saveDraft()}
})
enquiryType.onchange=()=>chooseAndSave(enquiryType.value)
document.querySelectorAll('[data-service]').forEach(link=>{
 link.addEventListener('click',()=>{
  chooseAndSave(link.dataset.service)
  const back=document.querySelector('.return57')
  back.hidden=false
  back.href='#'+link.id
  back.textContent='← '+window.tr('Services')
 })
})
chooseService(new URLSearchParams(location.search).get('service')||current)
saveDraft()
clearDraft.onclick=()=>{
 const key=current
 data={values:{},messages:{}}
 form.reset()
 $('#manual-copy').value=''
 chooseAndSave(key)
 msg.focus({preventScroll:true})
}
function compose(){
 const subject='StarSky Works | '+enquiryType.selectedOptions[0].text
 const entries=fields.filter(f=>f!==msg&&f!==enquiryType&&!f.closest('[hidden]')&&f.value.trim())
  .map(f=>f.parentNode.firstChild.textContent+' - '+(f.selectedOptions?f.selectedOptions[0].text:f.value.trim()))
 if(!entries.length&&!msg.value.trim()){
  msg.setCustomValidity(window.tr('Add a message or project details.'))
  msg.reportValidity()
  return
 }
 return {subject,body:[entries.join('\n'),msg.value.trim()].filter(Boolean).join('\n\n')}
}
form.onsubmit=e=>{
 e.preventDefault()
 const result=compose()
 if(result)window.starSkyEvent?.('Email draft requested')
 if(result)location.href='mailto:starsky.productions@protonmail.com?subject='+encodeURIComponent(result.subject)+'&body='+encodeURIComponent(result.body)
}
$('#copy-enquiry').onclick=async()=>{
 const result=compose()
 if(!result)return
 const brief=result.subject+'\n\n'+result.body
 try{
  await navigator.clipboard.writeText(brief)
  window.starSkyEvent?.('Enquiry copied')
  statusLine.textContent=window.tr('Copied')
 }catch{
  const area=$('#manual-copy')
  area.hidden=false
  area.value=brief
  area.focus()
  area.select()
  statusLine.textContent=window.tr('Select and copy the text below.')
 }
}
document.querySelector('.language').addEventListener('change',()=>{updateFields();saveDraft()})
// Project navigation stays inside Work and never captures page scroll.
const tabs=[...document.querySelectorAll('[role=tab]')]
let selected=0
function project(index,focus=false,measure=true){
 selected=(index+tabs.length)%tabs.length
 if(measure){
  const url=new URL(location.href)
  url.searchParams.set('project',['presence-lab','csar','basketball'][selected])
  url.hash='work'
  history.replaceState(history.state,'',url)
 }
 if(measure)window.starSkyEvent?.('Project selected',['presence-lab','csar','basketball'][selected])
 tabs.forEach((tab,i)=>{
  const active=i===selected
  tab.setAttribute('aria-selected',active)
  tab.tabIndex=active?0:-1
  document.getElementById(tab.getAttribute('aria-controls')).hidden=!active
 })

 if(focus)tabs[selected].focus({preventScroll:true})
 refreshLayout()
}
tabs.forEach((tab,i)=>{
 tab.onclick=()=>project(i)
 tab.onkeydown=e=>{
  const positions={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:tabs.length-1}
  if(!Object.hasOwn(positions,e.key))return
  e.preventDefault()
  project(positions[e.key],true)
 }
})



let copyTimer
$('#copy').onclick=async()=>{
 const button=$('#copy'),address=$('#email')
 try{
  await navigator.clipboard.writeText(address.textContent)
  window.starSkyEvent?.('Email copied')
  button.textContent=window.tr('Copied')
 }catch{
  const range=document.createRange()
  range.selectNodeContents(address)
  const selection=getSelection()
  selection.removeAllRanges()
  selection.addRange(range)
  button.textContent=window.tr('Selected')
 }
 clearTimeout(copyTimer)
 copyTimer=setTimeout(()=>button.textContent=window.tr('Copy'),2400)
}
let night=+document.body.classList.contains('night'),blend=night, audio, gain
function mode(){
 document.body.classList.toggle('night',!!night)

 theme.innerHTML=night?'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path stroke="white" stroke-width="2" d="M12 0v4m0 16v4M0 12h4m16 0h4M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></svg>':'<svg viewBox="0 0 24 24"><path d="M21 14A9 9 0 0 1 10 3A9.2 9.2 0 1 0 21 14"/></svg>'
 $('#world').style.filter=night&&!orb.classList.contains('live')?'brightness(.55) hue-rotate(25deg)':''
}
window.addEventListener('scene-mode',()=>{night=+document.body.classList.contains('night');mode()})
mode()
// Use the same crop for graphics and the azimuth of each sound source.
function cameraFrame(w,h){
 const ratio=w/h
 const portrait=1-ease((ratio-.55)/.68)
 const tall=1-ease((ratio-.42)/.16)
 const wideScreen=ease((ratio-1.8)/.85)
 const sx=Math.min(1,ratio/1.77577)*.97*(1+.12*portrait+.035*tall)
 const sy=Math.min(1,1.77577/ratio)*.97
 const left=(1-sx)*(.5+.122*portrait-.019*tall)
 const top=(1-sy)*(.5+.092*wideScreen)
 return {sx,sy,left,top}
}
// Integrate gusts to advance the mist without reversing its motion.
let windTime=0
function atmosphere(t,dt,w,h){
 const gust=ease(.43+.28*Math.sin(.31*t)+.18*Math.sin(.73*t+.8)+.11*Math.sin(.129*t))
 const cover=ease(.48+.29*Math.sin(.111*t+.5)+.19*Math.sin(.239*t-1.6))
 if(!quiet.matches)windTime+=dt*(.69+.87*gust)
 const wind=quiet.matches?0:windTime
 const exposure=(.69+.21*Math.sin(t*.43)+.10*Math.sin(t*.81+.8))*(1-.59*cover)
 const view=cameraFrame(w,h)
 mixScene(view,wind,gust,exposure)
 return {view,wind,gust,cover,exposure}
}
let enabled=false,revision=0,muteTimer,lastMix=-1
const beds=[]
function buildSound(){
 audio=new AudioContext()
 gain=audio.createGain()
 gain.gain.value=0
 gain.connect(audio.destination)
 // Two point sources and a diffuse pair of independent wind channels.
 for(const [name,low,high,x,z] of [['falls',155,3200,-1,-2],['lake',75,930,.5,-1],['windL',90,420,-1,-1],['windR',100,510,1,-1]]){
  const source=audio.createBufferSource()
  const buffer=audio.createBuffer(1,audio.sampleRate*(4+beds.length),audio.sampleRate)
  const data=buffer.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=2*Math.random()-1
  source.buffer=buffer
  source.loop=true
  const hp=audio.createBiquadFilter(),lp=audio.createBiquadFilter(),level=audio.createGain()
  hp.type='highpass'
  hp.frequency.value=low
  lp.type='lowpass'
  lp.frequency.value=high
  hp.Q.value=lp.Q.value=.55
  level.gain.value=0
  const point=audio.createPanner()
  point.panningModel=name.startsWith('wind')?'equalpower':'HRTF'
  point.distanceModel='inverse'
  point.rolloffFactor=.42
  point.setPosition(x,name==='lake'?-.48:0,z)
  source.connect(hp).connect(lp).connect(level).connect(point).connect(gain)
  source.start()
  beds.push({level,lp,point})
 }
 const pad=audio.createGain()
 pad.gain.value=.028
 pad.connect(gain)
 for(const f of [110,164.81,220.3,277.18,329.63]){
  const tone=audio.createOscillator(),level=audio.createGain(),lfo=audio.createOscillator(),depth=audio.createGain()
  tone.frequency.value=f
  level.gain.value=76/f
  lfo.frequency.value=.025+f*.00022
  depth.gain.value=39/f
  lfo.connect(depth).connect(level.gain)
  tone.connect(level).connect(pad)
  tone.start()
  lfo.start()
 }
 beds.push({level:pad})
}
function mixScene(view,wind,gust,exposure){
 if(!enabled||!audio||beds.length!==5||document.hidden)return
 const now=audio.currentTime
 if(now-lastMix<.055)return
 lastMix=now
 const [falls,lake,left,right,pad]=beds
 const follow=(param,target)=>param.setTargetAtTime(target,now,.16)
 const azimuth=(u,depth)=>Math.max(-1.65,Math.min(1.65,2*((u-view.left)/view.sx-.5)+depth*px/innerWidth))
 const fx=azimuth(.3465,.65),lx=azimuth(.765,.48)
 const position=(p,x,y,z)=>{
  if(p.positionX){follow(p.positionX,x);follow(p.positionY,y);follow(p.positionZ,z)}
  else p.setPosition(x,y,z)
 }
 position(falls.point,fx*1.65,-.18-py/innerHeight,-1.85)
 position(lake.point,lx,-.55-py/innerHeight,-1.1)
 follow(falls.level.gain,.145-.035*Math.max(0,Math.abs(fx)-1))
 follow(falls.lp.frequency,3200-780*Math.abs(fx)-620*blend)
 follow(lake.level.gain,.105+.055*gust+.022*Math.sin(wind*1.05))
 follow(lake.lp.frequency,720+480*gust-180*blend)
 const air=(.055+.115*gust)*(1-.19*blend)
 const sweep=.24*Math.sin(.37*wind)
 follow(left.level.gain,air*(1-sweep))
 follow(right.level.gain,air*(1+sweep))
 follow(left.lp.frequency,330+540*gust)
 follow(right.lp.frequency,380+490*gust)
 follow(pad.level.gain,.017+.009*blend+.005*exposure)
}
async function syncSound(){
 const token=++revision
 clearTimeout(muteTimer)
 sound.setAttribute('aria-pressed',String(enabled))
 try{
  if(!enabled||document.hidden){
   if(!audio)return
   gain.gain.setTargetAtTime(0,audio.currentTime,.065)
   if(document.hidden)await audio.suspend()
   else muteTimer=setTimeout(()=>{if(token===revision)audio.suspend().catch(()=>{})},420)
   return
  }
  if(!audio)buildSound()
  await audio.resume()
  if(token!==revision)return
  lastMix=-1
  mixScene(cameraFrame(innerWidth,innerHeight),windTime,.4,.55)
  gain.gain.setTargetAtTime(.42,audio.currentTime,.34)
  sound.title=window.tr('Mute spatial audio')
 }catch{
  if(token!==revision)return
  enabled=false
  sound.setAttribute('aria-pressed','false')
  sound.title=window.tr('Sound unavailable. Tap to retry')
  if(audio)audio.close().catch(()=>{})
  audio=null
  beds.length=0
 }
}
sound.title=window.tr('Enable spatial audio')
sound.onclick=()=>{
 enabled=!enabled
 sound.title=window.tr(enabled?'Mute spatial audio':'Enable spatial audio')
 syncSound()
}
document.addEventListener('visibilitychange',()=>{if(enabled)syncSound()})
let mx=0,my=0,px=0,py=0,drag=null,spin=0,tilt=0,velocity=0
// Device tilt drives the same damped depth camera, not the glass UI.
const touchDevice=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0
const Orientation=window.DeviceOrientationEvent
function readMotion(){
 try{return localStorage.getItem('starsky-motion')!=='off'}catch{return false}
}
function saveMotion(value){
 try{localStorage.setItem('starsky-motion',value)}catch{}
}
let motionWanted=!!(touchDevice&&Orientation&&readMotion()),motionReceived=false,motionBase=null,motionTimer=0
const clampMotion=v=>Math.max(-.5,Math.min(.5,v))
const unwrapAngle=v=>((v+180)%360+360)%360-180
function motionUI(label,on){
 label=window.tr(label)
 if(motionButton.getAttribute('aria-label')!==label){motionButton.setAttribute('aria-label',label);motionButton.title=label}
 if(motionButton.getAttribute('aria-pressed')!==String(on))motionButton.setAttribute('aria-pressed',String(on))
}
function motionSetup(){
 motionButton.hidden=!(mobile.matches&&touchDevice&&Orientation&&isSecureContext&&!quiet.matches)
 if(motionButton.hidden){motionReceived=false;motionBase=null;mx=my=0}
 else if(motionWanted&&!motionReceived)motionUI('Tilt parallax ready; tap if permission is needed',false)
}
function motionReset(){motionBase=null;motionReceived=false;mx=my=0;motionUI(motionWanted?'Tilt parallax ready; tap if permission is needed':'Enable tilt parallax',false)}
function orientationInput(e){
 if(!motionWanted||!mobile.matches||quiet.matches||document.hidden||!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return
 const angle=(screen.orientation?.angle??window.orientation??0)*Math.PI/180
 const x=e.gamma*Math.cos(angle)+e.beta*Math.sin(angle)
 const y=e.beta*Math.cos(angle)-e.gamma*Math.sin(angle)
 if(!motionBase)motionBase={x,y,angle}
 if(motionBase.angle!==angle)motionBase={x,y,angle}
 const now=performance.now()
 if(motionBase.previous){
  const prev=motionBase.previous
  const speed=Math.hypot(unwrapAngle(x-prev.x),unwrapAngle(y-prev.y))
  if(speed>.65)motionBase.since=now
  if(now-(motionBase.since||now)>850){
   const k=1-Math.exp(-Math.min(80,now-prev.time)/1350)
   motionBase.x+=unwrapAngle(x-motionBase.x)*k
   motionBase.y+=unwrapAngle(y-motionBase.y)*k
  }
 }else motionBase.since=now
 motionBase.previous={x,y,time:now}
 motionReceived=true
 clearTimeout(motionTimer)
 motionUI('Disable tilt parallax',true)
 // Recenter at the holding angle; clamp extremes instead of chasing a full rotation.
 mx=clampMotion(unwrapAngle(x-motionBase.x)/38)
 my=clampMotion(unwrapAngle(y-motionBase.y)/38)
}
addEventListener('deviceorientation',orientationInput,{passive:true})
motionButton.onclick=async()=>{
 if(motionReceived){motionWanted=false;saveMotion('off');motionReset();return}
 try{
  if(typeof Orientation.requestPermission==='function'&&await Orientation.requestPermission()!=='granted'){
   motionWanted=false;motionReset();motionUI('Tilt permission denied',false);return
  }
  motionWanted=true;saveMotion('on');motionReset();motionUI('Waiting for motion sensors',false)
  clearTimeout(motionTimer)
  motionTimer=setTimeout(()=>{if(!motionReceived)motionUI('Motion unavailable; tap to retry',false)},2200)
 }catch{motionWanted=false;motionReset();motionUI('Tilt permission unavailable',false)}
}
mobile.addEventListener('change',()=>{motionReset();motionSetup()})
quiet.addEventListener('change',()=>{motionReset();motionSetup()})
screen.orientation?.addEventListener('change',motionReset)
document.addEventListener('visibilitychange',()=>{if(document.hidden)motionReset()})
motionSetup()
// Start listening immediately. Browsers that require a gesture for sensor
// permission only prompt when the motion control is pressed.
// A vertical touch gesture must keep native scrolling. Rotate only once
// the gesture clearly commits to a horizontal swipe; a tap does not spin.
let orbPress=null,lastTouchPress=false
addEventListener('pointermove',e=>{
 if(!motionReceived&&!(mobile.matches&&e.pointerType==='touch')){
  mx=clampMotion(e.clientX/innerWidth-.5);my=clampMotion(e.clientY/innerHeight-.5)
 }
 if(!orbPress||orbPress.id!==e.pointerId)return
 if(orbPress.axis==='pending'){
  const dx=e.clientX-orbPress.x,dy=e.clientY-orbPress.y
  if(Math.max(Math.abs(dx),Math.abs(dy))<9)return
  moved=true
  if(Math.abs(dx)<=Math.abs(dy)*1.3){orbPress.axis='scroll';drag=null;targetGlow=0;return}
  orbPress.axis='horizontal'
  drag=[e.clientX,e.clientY];previousTime=e.timeStamp
  return
 }
 if(orbPress.axis==='scroll'||drag===null)return
 const dx=e.clientX-drag[0],dy=e.clientY-drag[1]
 const dt=Math.max(.008,(e.timeStamp-previousTime)/1000)
 previousTime=e.timeStamp
 moved=moved||Math.abs(dx)+Math.abs(dy)>1
 velocity=.6*velocity+.4*Math.max(-8,Math.min(8,dx*.012/dt))
 spin+=dx*.012
 if(orbPress.axis==='free')tilt=Math.min(.95,Math.max(-.95,tilt+dy*.009))
 drag=[e.clientX,e.clientY]
})
let proximity=0,targetGlow=0,previousTime=0,moved=false
orb.onpointermove=e=>{
 if(e.pointerType==='touch')return
 const b=orb.getBoundingClientRect()
 const radius=Math.hypot(e.clientX-b.x-b.width/2,e.clientY-b.y-b.height/2)/b.width
 targetGlow=quiet.matches?0:1-ease(radius*2)
}
orb.onpointerleave=e=>{if(e.pointerType!=='touch')targetGlow=0}
orb.onpointerdown=e=>{
 if(orbPress||!e.isPrimary)return
 lastTouchPress=e.pointerType==='touch'
 if(lastTouchPress)targetGlow=1
 orbPress={id:e.pointerId,x:e.clientX,y:e.clientY,axis:lastTouchPress?'pending':'free'}
 orb.setPointerCapture(e.pointerId)
 drag=lastTouchPress?null:[e.clientX,e.clientY]
 moved=false
 velocity=0
 previousTime=e.timeStamp
}
function releaseOrb(e){
 if(orbPress&&e.pointerId!==orbPress.id)return
 orbPress=null;drag=null;targetGlow=0
}
addEventListener('blur',()=>{if(orbPress)releaseOrb({pointerId:orbPress.id})})
orb.onpointerup=releaseOrb
orb.onlostpointercapture=releaseOrb
orb.onpointercancel=e=>{moved=true;releaseOrb(e)}
orb.onclick=e=>{if(!moved&&!quiet.matches&&(!lastTouchPress||e.detail===0))velocity=3.5}
function updateOrb(dt){
 proximity+=(targetGlow-proximity)*(1-Math.exp(-dt*8))
 if(drag)return
 const angle=Math.atan2(Math.sin(spin),Math.cos(spin))
 const acceleration=-13*angle-5.8*velocity
 velocity+=acceleration*dt
 spin=angle+velocity*dt
 tilt*=Math.exp(-dt*3.1)
}
orb.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();velocity=e.key==='ArrowLeft'?-4.5:4.5}}
function orbHint(){orb.title=window.tr(mobile.matches?'Swipe sideways to rotate; swipe vertically to scroll':'Drag to rotate')}
mobile.addEventListener('change',orbHint)
orbHint()
// Scene coordinates in the 1671 by 941 source plate.
function shore(v){
 return Math.max(728+1.25*(v-801),1075-2.37*(v-655))
}
// Clean the static glare without discarding the fine ripples.
// The wall and path stay outside the water mask.
function prepareSurface(c){
 const band=c.getImageData(0,650,1671,291)
 const data=band.data
 for(let y=650;y<941;y++){
  const start=(y-650)*1671*4
  const lip=shore(y)
  for(let x=Math.floor(lip);x<1671;x++){
   const k=start+4*x
   const r=data[k],g=data[k+1],b=data[k+2]
   const warm=Math.min(1,Math.max(0,(r-b+24)/37))
   const amount=warm*Math.min(1,(x-lip+1)/7)*Math.min(1,Math.max(0,(y-667)/24))
   const depth=Math.min(1,(y-666)/260)
   const level=79-47*depth+(g-112)*.19
   data[k]=r+(level-19-r)*amount
   data[k+1]=g+(level+6-g)*amount
   data[k+2]=b+(level+22-b)*amount
  }
 }
 // Reflect only the face below the walkway. Light sources behind the
 // parapet have no direct line of sight to the near water.
 const original=band.data.slice()
 for(let y=670;y<941;y++){
  const lip=shore(y)
  for(let x=Math.ceil(lip);x<1100;x++){
   const k=((y-650)*1671+x)*4
   const line=655+(1075-x)/2.37
   const depth=y-line
   if(depth<=0)continue
   const rough=Math.sin(y*1.35+x*.039)+.62*Math.sin(y*2.7-x*.081)
   const top=651+.00038*(1070-x)*(1070-x)
   const sampleY=Math.max(top+6,line-depth+rough*Math.min(6,depth*.14))
   const sampleX=x+Math.round(rough*Math.min(7,depth*.18))
   const src=((Math.floor(sampleY)-650)*1671+sampleX)*4
   const reach=Math.max(2,line-top)
   const weight=Math.min(1,(x-lip)/4)*Math.max(0,Math.min(1,(1075-x)/97))
   // Blend in wave detail from open water at the same distance.
   const donorX=Math.round(1075+(1075-x)*1.13+rough*3)
   const donor=((y-650)*1671+donorX)*4
   const blue=Math.min(1,Math.max(0,(1095-x)/70))
   const mirror=.69*Math.max(0,1-depth/(reach*1.25))
   const shade=1-.46*Math.exp(-depth/34)
   for(let j=0;j<3;j++){
    const color=data[k+j]*(1-blue)+original[donor+j]*blue*.92
    const wall=original[src+j]*.68+9+j*5
    data[k+j]+=weight*((color*(1-mirror)+wall*mirror)*shade-data[k+j])
   }
  }
 }
 c.putImageData(band,0,650)
 // Preserve surface texture and the original light falloff along
 // each joint. Roll the orange highlights off toward soft brass.
 const basalt=c.getImageData(0,0,1671,941)
 const rgb=basalt.data
 for(let y=165;y<941;y++){
  for(let x=0;x<1040;x++){
   if(y>655 && x>=shore(y))continue
   const k=(y*1671+x)*4
   if(!rgb[k+3])continue
   const r=rgb[k],g=rgb[k+1],b=rgb[k+2]
   const heat=Math.max(0,Math.min(1,(r-b-5)/48))
   const v=(r*.32+g*.51+b*.17)
   const cap=1-.23*Math.min(1,v/160)
   rgb[k]+=heat*(v*1.26*cap-r)
   rgb[k+1]+=heat*(v*.99*cap-g)
   rgb[k+2]+=heat*(v*.64*cap-b)
  }
 }
 c.putImageData(basalt,0,0)
}
// Keep the footings and waterline together. Leave the canyon visible through the gaps.
function cutArchitecture(source){
 const sheet=document.createElement('canvas')
 sheet.width=1671
 sheet.height=941
 const c=sheet.getContext('2d')
 const contour=[
 [0,0],[590,0],[418,691],[476,677],[550,670],[602,667],
 [688,318],[722,320],[719,344],[728,332],[756,336],[683,663],
 [707,661],[762,421],[785,422],[784,433],[790,429],[807,432],[758,658],
 [769,657],[810,478],[828,480],[828,488],[833,485],[844,488],[804,656],
 [812,656],[844,516],[857,516],[857,522],[868,523],[836,655],
 [841,655],[867,543],[878,544],[877,549],[886,549],[860,655],
 [864,655],[886,564],[895,565],[895,568],[901,569],[880,654],
 [883,654],[901,580],[911,580],[896,653],[899,653],[912,591],[920,592],
 [907,652],[909,652],[923,597],[930,598],[919,652],[921,652],
 [933,604],[940,604],[930,652],[932,652],[945,609],[951,610],
 [942,652],[944,652],[953,615],[966,619],[973,623],[990,629],
 [1012,637],[1041,646],[1060,650],
 [1671,659],[1671,941],[0,941]
 ]
 c.save()
 c.beginPath()
 contour.forEach(([x,y])=>c.lineTo(x,y))
 c.closePath()
 c.clip()
 c.drawImage(source,0,0,sheet.width,sheet.height)
 c.restore()
 // Blend the horizon only beyond the last support.
 const lake=horizonLayer(source,.65,.69)
 const edge=lake.getContext('2d')
 const transition=edge.createLinearGradient(1058,0,1168,0)
 transition.addColorStop(0,'transparent')
 transition.addColorStop(1,'black')
 edge.fillStyle=transition
 edge.globalCompositeOperation='destination-in'
 edge.fillRect(0,0,1671,941)
 c.drawImage(lake,0,0)
 prepareSurface(c)
 return sheet
}
// Feather only the haze between planes. The solids never change shape.
function horizonLayer(image,start,end){
 const layer=document.createElement('canvas')
 layer.width=image.width
 layer.height=image.height
 const c=layer.getContext('2d')
 c.drawImage(image,0,0)
 const fade=c.createLinearGradient(0,start*layer.height,0,end*layer.height)
 fade.addColorStop(0,'transparent')
 fade.addColorStop(1,'black')
 c.globalCompositeOperation='destination-in'
 c.fillStyle=fade
 c.fillRect(0,0,layer.width,layer.height)
 return layer
}
const landscape=new Image()
landscape.src='landscape.webp'
// A tileable density field shared by both renderers. Only the sampling moves.
function cloudField(){
 const tile=document.createElement('canvas')
 tile.width=tile.height=256
 const c=tile.getContext('2d')
 let seed=311
 for(let n=4;n<=128;n*=2){
  const grid=document.createElement('canvas')
  grid.width=grid.height=n
  const g=grid.getContext('2d'),data=g.createImageData(n,n)
  for(let i=0;i<data.data.length;i+=4){
   seed=Math.imul(seed,1664525)+1013904223|0
   data.data.set([208,222,239,seed>>>24],i)
  }
  g.putImageData(data,0,0)
  // Interpolate across wrapped cell boundaries.
  const pad=document.createElement('canvas')
  pad.width=pad.height=n+2
  const p=pad.getContext('2d')
  for(let j=-1;j<2;j++)for(let k=-1;k<2;k++)p.drawImage(grid,1+j*n,1+k*n)
  c.globalCompositeOperation='lighter'
  c.globalAlpha=.42*Math.pow(4/n,.65)
  c.drawImage(pad,1,1,n,n,0,0,256,256)
 }
 return tile
}
const clouds=cloudField()
const gl=canvas.getContext('webgl',{antialias:false,alpha:true})
const photo=new Image()
const rings=new Image()
rings.src='planet.webp'
let structure
const planet=document.createElement('canvas')
planet.width=1671
planet.height=941
function buildPlanet(){
 const c=planet.getContext('2d')
 // Correct the uneven limb once, before the atmospheric fade.
 // Half widths measured every ten rows, excluding the rings.
 const widths=[18,61.5,84.5,102,116.5,128.5,139,148.5,157,165,
  172,178,184,189,194,198,202,205,208.5,211,213.5,215.5,217.5,
  218,219,219,218.5,217.5,216.5,214,211,207,202,196.5,190.5,
  183.5,176,167,156.5,145,131,114.5,93,61.5]
 const corrected=document.createElement('canvas')
 corrected.width=1080
 corrected.height=450
 const scan=corrected.getContext('2d')
 const ratio=widths.map((w,i)=>Math.sqrt(219*219-(10*i-218)**2)/w)
 // Stabilise the two poles where the measured diameter approaches zero.
 ratio[0]=ratio[1]
 for(let y=0;y<450;y++){
  const pos=Math.max(0,Math.min(ratio.length-1,(y-10)/10))
  const k=Math.floor(pos)
  const scale=ratio[k]+((ratio[k+1]||ratio[k])-ratio[k])*(pos-k)
  scan.drawImage(rings,0,y,1080,1,536*(1-scale),y,1080*scale,1)
 }
 // Lift the planet out of frame. Keep the sunlit limb toward the sunset.
 c.save()
 c.translate(1385,155)
 c.rotate(-.34)
 c.scale(1.93,-1.93)
 c.drawImage(corrected,-536,-228)
 c.restore()
 const air=c.createLinearGradient(0,250,0,615)
 air.addColorStop(0,'#000')
 air.addColorStop(.85,'rgba(0,0,0,.84)')
 air.addColorStop(1,'transparent')
 c.globalCompositeOperation='destination-in'
 c.fillStyle=air
 c.fillRect(0,0,planet.width,planet.height)
}
let lastReflection=''
function updateView(dt){
 const limit=Math.min(innerWidth,innerHeight*1.78,1800)

 const smooth=1-Math.exp(-dt*4.5)
 const x=quiet.matches?0:mx*limit*(motionReceived?.085:.034)
 const y=quiet.matches?0:my*innerHeight*(motionReceived?.045:.022)
 px+=(x-px)*smooth
 py+=(y-py)*smooth
 const reflection=Math.round(79-73*px/innerWidth)+"% "+Math.round(-26-73*py/innerHeight)+"%"
 if(!mobile.matches&&reflection!==lastReflection){
  lastReflection=reflection
  panels.forEach(panel=>panel.style.setProperty("--reflection",reflection))
 }
 // Rotate one projection plane around the eye, keeping the UI outside the camera.
 // Orbit about the focal point preserves straight edges and the shared waterline.
 const focal=Math.max(innerWidth,innerHeight)*1.12
 const yaw=Math.atan2(px*.46,focal)
 const pitch=Math.atan2(-py*.46,focal)
 canvas.style.transform=quiet.matches?'none':mobile.matches?'scale(1.028)':
  'perspective('+focal+'px) translateZ('+focal+'px) rotateY('+yaw+'rad) rotateX('+pitch+'rad) translateZ('+(-focal)+'px) scale(1.028)'
}
addEventListener('blur',resetView)
document.documentElement.addEventListener('pointerleave',resetView)
addEventListener('pointerup',e=>{if(e.pointerType==='touch')resetView()})
function resetView(){if(!motionReceived){mx=0;my=0}}
function scrollDepth(){return mobile.matches?content.scrollTop:scrollY}

// Mirror the painted symbol, including the space inside its viewBox.
const mark=$('header a use')
function alignOrb(){
 if(!mobile.matches){orb.style.marginRight='';return}
 const inset=mark.getBoundingClientRect().left
 orb.style.marginRight=(inset>0?inset-innerWidth*.06:0)+'px'
}
new ResizeObserver(alignOrb).observe($('header a'))
addEventListener('resize',alignOrb)
mobile.addEventListener('change',alignOrb)
alignOrb()
let orbDepth=0
function mobileOrbOffset(){
 if(!mobile.matches){orbDepth=0;orb.style.scale='';return 0}
 // Hold the original centre while the first card overtakes the sphere.
 const y=Math.max(0,content.scrollTop)
 if(y>=homeHeight&&homeHeight>0){
  orbDepth=1
  return 0
 }
 const size=orb.offsetWidth
 const centre=Math.min(orb.offsetTop+size/2,Math.max(size/2,content.clientHeight-size/2-12))
 const approach=Math.max(1,homeHeight+24-centre)
 orbDepth=ease(y/(approach+size*.4))
 const scale=quiet.matches?'':(1-.24*orbDepth).toFixed(4)
 if(orb.style.scale!==scale)orb.style.scale=scale
 if(quiet.matches)return 0
 const reveal=Math.max(0,orb.offsetTop+size/2-centre)
 return Math.max(0,Math.min(y,homeHeight+size)-reveal)-size*.065*orbDepth
}
function orbVisibility(){
 if(document.body.classList.contains('cinema'))return 0
 if(!mobile.matches)return 1
 if(quiet.matches)return 1-ease(content.scrollTop/Math.max(1,homeHeight*.38))
 return 1-ease((orbDepth-.42)/.58)
}
let lastOrbHitbox=null,lastOrbTranslate=null
function updateOrbHitbox(){
 const active=!mobile.matches||orbVisibility()>.55
 if(active===lastOrbHitbox)return
 lastOrbHitbox=active
 orb.style.pointerEvents=active?'':'none'
 orb.tabIndex=active?0:-1
}
function updateOrbTranslation(){
 const offset=mobileOrbOffset()
 const translation=mobile.matches?'0 '+offset.toFixed(2)+'px':''
 if(translation===lastOrbTranslate)return
 lastOrbTranslate=translation
 orb.style.translate=translation
}
let sceneStopped=false
function staticScene(){
 sceneStopped=true
 canvas.style.visibility='hidden'
 orb.classList.remove('live')
 document.body.classList.add('still')
 mode()
}
canvas.addEventListener('webglcontextlost',staticScene)
photo.onerror=staticScene
photo.onload=()=>startScene().catch(staticScene)
async function startScene(){
 await Promise.all([landscape.decode(),rings.decode()])
 buildPlanet()
 structure=cutArchitecture(photo)
 if(!gl)return simpleScene()
 const prog=gl.createProgram()
 function attach(type,src){
  const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
  gl.attachShader(prog,shader)
 }
 attach(gl.VERTEX_SHADER,'attribute vec2 pos;void main(){gl_Position=vec4(pos,0.,1.);}')
 attach(gl.FRAGMENT_SHADER,await (await fetch('world.frag?v=62')).text())
 gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog))
 gl.useProgram(prog)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 const p=gl.getAttribLocation(prog,'pos');gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0)
 // Rasterise the same outlines as the header once, with separate metal and star masks.
 const badge=document.createElement('canvas')
 badge.width=badge.height=512
 const pen=badge.getContext('2d')
 pen.translate(256,256);pen.scale(4,4)
 const ribbon=new Path2D(document.getElementById('arc').getAttribute('d'))
 pen.fillStyle='#f00';pen.fill(ribbon);pen.rotate(Math.PI);pen.fill(ribbon)
 pen.fillStyle='#0f0';pen.fill(new Path2D(document.getElementById('spark-star').getAttribute('d')))
 for(const [unit,name,asset] of [[0,'scene',landscape],[1,'architecture',structure],[2,'planet',planet],[3,'clouds',clouds],[4,'emblem',badge]]){
 gl.activeTexture(gl.TEXTURE0+unit)
 gl.uniform1i(gl.getUniformLocation(prog,name),unit)
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true)
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,unit===3?gl.REPEAT:gl.CLAMP_TO_EDGE)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,asset)
 }
 const u=name=>gl.getUniformLocation(prog,name),res=u('res'),move=u('move'),clock=u('clock'),ball=u('ball'),turn=u('turn'),shade=u('shade'),journey=u('travel'),spark=u('spark'),orbAlpha=u('orbAlpha')
 const fidelity=u('fidelity'),crop=u('crop'),weather=u('weather')
 let last=0,quality=navigator.connection?.saveData ? .75 : 1,sampleStart=0,sampleFrames=0,steadyWindows=0
 function frame(now){
  if(sceneStopped)return
  if(document.hidden){document.addEventListener("visibilitychange",()=>requestAnimationFrame(frame),{once:true});return}
  requestAnimationFrame(frame)
  const elapsed=now-last
  if(elapsed>650){last=now;sampleStart=0;sampleFrames=0;return}
  const moving=now<scrollUntil
  const reading=(mobile.matches||phoneScreen.matches)&&scrollDepth()>homeHeight
  const capped=reading||navigator.connection?.saveData
  if(elapsed<(quiet.matches?98:moving&&reading?64:reading?40:capped?32:15.2))return
  const dt=Math.min(.08,elapsed/1000)
  last=now
  // Adapt pixel cost only after sustained measured frame-rate changes.
  // Hysteresis prevents sharp quality changes caused by one dropped frame.
  if(moving){sampleStart=0;sampleFrames=0}
  else if(!sampleStart){sampleStart=now;sampleFrames=0}
  if(!moving)sampleFrames++
  if(sampleStart&&now-sampleStart>=2400){
   const fps=1000*sampleFrames/(now-sampleStart)
   if(!quiet.matches&&fps<(reading?16:capped?23:42)){quality=Math.max(.62,quality-.08);steadyWindows=0}
   else if(!capped&&fps>55){if(++steadyWindows>=3){quality=Math.min(1,quality+.05);steadyWindows=0}}
   else steadyWindows=0
   sampleStart=now;sampleFrames=0
  }
  const w=innerWidth,h=innerHeight,k=Math.min(devicePixelRatio,mobile.matches?1.35:1.5,Math.sqrt((mobile.matches?1400000:2300000)/(w*h)))*quality
  if(canvas.width!==Math.round(w*k)||canvas.height!==Math.round(h*k)){
   canvas.width=Math.round(w*k);canvas.height=Math.round(h*k);gl.viewport(0,0,canvas.width,canvas.height)
  }
  let t=quiet.matches?0:now*.001
  updateView(dt)
  updateOrb(dt)
  const {view,wind,gust,cover,exposure}=atmosphere(t,dt,w,h)
  gl.uniform4f(crop,view.sx,view.sy,view.left,view.top)
  gl.uniform4f(weather,wind,gust,cover,exposure)
  gl.uniform1f(fidelity,quality)
  gl.uniform1f(spark,proximity)
  blend+=(night-blend)*(quiet.matches?1:1-Math.exp(-dt*2.6))
  updateOrbTranslation()
  updateOrbHitbox()
  const alpha=orbVisibility()
  const r=alpha>0?orb.getBoundingClientRect():null
  const scroll=wide.matches?0:Math.min(scrollDepth()/h,1),anim=quiet.matches?0:1
  gl.uniform2f(res,canvas.width,canvas.height);gl.uniform1f(clock,t)
  gl.uniform3f(move,px/w,py/h,mobile.matches?1:0)
  gl.uniform1f(orbAlpha,alpha)
  // Undo mobile canvas overscan so the rim matches the layout margin.
  const zoom=mobile.matches&&!quiet.matches?1.028:1
  if(r){
   const cx=((r.left+r.width/2)/w-.5)/zoom+.5
   const cy=((r.top+r.height/2)/h-.5)/zoom+.5
   gl.uniform3f(ball,cx-px*.10/w,cy+Math.sin(t*1.1)*.008-py*.10/h,r.width/2/h/zoom)
  }else gl.uniform3f(ball,.5,.5,.1)
  gl.uniform1f(journey,travel)
  gl.uniform2f(turn,spin+orbit+anim*(px*.011+Math.sin(t*.56)*.1),tilt+py*.018*anim)
  gl.uniform2f(shade,blend,scroll)
  gl.drawArrays(gl.TRIANGLES,0,3)
  if(!orb.classList.contains('live')){orb.classList.add('live');mode()}
 }
 requestAnimationFrame(frame)
}
photo.src='world.webp'
function simpleScene(){
 const ctx=canvas.getContext('2d')
 const logo=orb.querySelector('svg')
 // Fade the moving sky into the stationary sunset above the ridge.
 const sunset=horizonLayer(landscape,.33,.417)
 const cliffs=horizonLayer(landscape,.403,.456)
 const near=horizonLayer(landscape,.553,.606)
 const canyon=horizonLayer(landscape,.478,.518)
 const canyonMask=canyon.getContext('2d')
 canyonMask.globalCompositeOperation='destination-in'
 const side=canyonMask.createLinearGradient(775,0,960,0)
 side.addColorStop(0,'black')
 side.addColorStop(1,'transparent')
 canyonMask.fillStyle=side
 canyonMask.fillRect(0,0,canyon.width,canyon.height)
 // Precompute soft cloud edges and light falloff once.
 function sprite(color,density){
  const sheet=document.createElement('canvas')
  sheet.width=512
  sheet.height=128
  const c=sheet.getContext('2d')
  c.scale(256,64)
  const falloff=c.createRadialGradient(1,1,0,1,1,1)
  falloff.addColorStop(0,color)
  falloff.addColorStop(1,'transparent')
  c.fillStyle=falloff
  c.fillRect(0,0,2,2)
  if(density){
   c.globalCompositeOperation='destination-in'
   c.drawImage(clouds,0,0,2,2)
  }
  return sheet
 }
 const mist=sprite('#dce6f6',true)
 const sun=sprite('#ffad60',false)
 const moon=sprite('#87baff',false)
 const peach=sprite('#ffca94',true)
 const teal=sprite('#43ffd9',false)
 const gleam=document.createElement('canvas')
 gleam.width=sun.width
 gleam.height=sun.height
 const tint=gleam.getContext('2d')
 let lastTint=-1
 let last=0
 function paint(now){
  if(sceneStopped)return
  if(document.hidden){document.addEventListener("visibilitychange",()=>requestAnimationFrame(paint),{once:true});return}
  requestAnimationFrame(paint)
  if(now-last<(quiet.matches?98:mobile.matches&&scrollDepth()>homeHeight?(now<scrollUntil?80:48):32))return
  const dt=Math.min(.075,(now-last)/1000)
  updateView(dt)
  last=now
  let t=quiet.matches?0:now/1000,w=innerWidth,h=innerHeight
  updateOrb(dt)
  const offset=mobileOrbOffset()
  if(orbVisibility()>0){
   orb.style.setProperty('--spark',proximity)
   logo.style.transform='perspective(550px) rotateY('+(spin+orbit+px*.012)+'rad) rotateX('+(-tilt-py*.018)+'rad)'
   orb.style.translate=(-px*.59)+'px '+(offset+Math.sin(t)*6-py*.59)+'px'
  }
  orb.style.opacity=orbVisibility()
  updateOrbHitbox()
  if(!ctx)return
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  const {view,wind,gust,cover,exposure}=atmosphere(t,dt,w,h)
  const sw=w/view.sx,sh=h/view.sy,height=sh
  const x=-view.left*sw,y=-view.top*sh
  const plane=(image,depth)=>ctx.drawImage(image,x-px*depth,y-py*depth,sw,sh)
  // Crossfade two staggered passes so cloud motion never reverses.
  const phase=(wind*.023)%1
  const alternate=(phase+.5)%1
  const weight=Math.sin(Math.PI*phase)**2
  function skyPass(progress,opacity){
   ctx.globalAlpha=opacity
   const offset=(progress-.5)*.11
   ctx.drawImage(landscape,x+px*.37-sw*(.06+offset),y+py*.37,sw*1.12,sh)
   ctx.globalAlpha=1
  }
  skyPass(alternate,1)
  skyPass(phase,weight)
  plane(sunset,-.37)
  blend+=(night-blend)*(quiet.matches?1:1-Math.exp(-dt*2.6))
  const lift=.324-.32*(1-h/height)
  ctx.globalAlpha=.31+.29*blend
  ctx.drawImage(planet,x+px*.51,y+py*.51-sh*lift,sw,sh)
  ctx.globalAlpha=1
  if(blend>.005){
   for(let j=0;j<48;j++){
    const u=.4+j*.013
    const v=.2+.034*Math.sin(u*14+t*.205)+.042*Math.sin(u*7+t*.096)
    spot(teal,u,v,.021,.085,blend*(.26+.12*Math.sin(u*6+t*.31)))
   }
  }
  plane(cliffs,-.245)
  plane(near,-.11)
  plane(canyon,-.11)

  if(Math.abs(blend-lastTint)>.008){
   tint.clearRect(0,0,gleam.width,gleam.height)
   tint.globalAlpha=1-blend
   tint.drawImage(sun,0,0)
   tint.globalAlpha=blend
   tint.drawImage(moon,0,0)
   lastTint=blend
  }
  function spot(img,u,v,rx,ry,opacity){
   ctx.globalAlpha=opacity
   ctx.drawImage(img,x+sw*(u-rx),y+sh*(v-ry),2*sw*rx,2*sh*ry)
   ctx.globalAlpha=1
  }
  spot(mist,.7-.22*Math.sin(wind*.051),.33,.34,.075,cover*.22)
  spot(mist,.64+.095*Math.sin(wind*.029),.568,.34,.059,.39)
  spot(mist,.38+.045*Math.cos(t*.041),.635,.19,.075,.46)
  ctx.globalCompositeOperation='screen'
  const direct=(1-blend)*(.42+.58*exposure)
  spot(peach,.63+.033*Math.sin(t*.09),.578,.24,.048,.29*direct)
  spot(gleam,.94,.46,.28,.19,.08+.34*exposure)
  spot(gleam,.72+.06*Math.sin(t*.23),.56,.23,.06,.24*exposure)
  ctx.globalCompositeOperation='source-over'
  // Backlit spray and small reflective streaks in the fallback renderer.
  const fx=.3465+px*.11/sw,fy=.599+py*.11/sh
  for(let i=0;i<16;i++){
   const k=(i*.618+t*.44)%1
   spot(mist,fx+.0036*Math.sin(i*37),fy+.105*k*k,.0017,.008+.01*k,.58)
  }
  spot(peach,fx+.006+.003*Math.sin(t*.47),fy+.098,.022,.021,.46*direct)
  spot(mist,fx,fy+.102,.023,.022+.005*Math.sin(t*1.4),.64)
  ctx.globalCompositeOperation='screen'
  for(let i=0;i<3;i++){
   ctx.save()
   ctx.translate(x+sw*(.52+i*.125),y+sh*(.602-.042*i))
   ctx.rotate(-.23-.05*i+.02*Math.sin(t*.21))
   ctx.globalAlpha=.09+.11*exposure
   ctx.drawImage(gleam,-.24*sw,-.042*sh,.48*sw,.084*sh)
   ctx.restore()
  }
  ctx.globalCompositeOperation='source-over'
  ctx.save()
  const abyss=ctx.createLinearGradient(0,y+.61*sh,0,y+.724*sh)
  abyss.addColorStop(0,'transparent')
  abyss.addColorStop(1,'#0c2235')
  ctx.fillStyle=abyss
  ctx.fillRect(x,y+.61*sh,sw*.36,sh*.24)
  ctx.restore()
  plane(structure,0)
  ctx.globalCompositeOperation='screen'
  spot(moon,.319-px*.34/sw,.817,.021,.118,.10+.13*exposure)
  for(let i=0;i<36;i++){
   const u=.25+((i*.371+t*.004)%.67)
   const v=.57+.125*Math.sin(i*15+t*.13)
   spot(gleam,u,v,.0015,.0027,.45*Math.pow(Math.sin(i+t*.42),4))
  }
  ctx.globalCompositeOperation='source-over'
  // Waves only sample pixels inside the lake, beyond the curved stone lip.
  {
   const line=Math.max(0,Math.ceil(y+.71*sh))
   for(let i=line;i<h;i+=2){
    const v=(i-y)/sh
    const a=quiet.matches?0:Math.min(1,Math.max(0,(v-.717)*4.5))
    const edge=(shore(v*941)+6)/1671
    const start=Math.max(0,x+sw*edge)
    if(start>=w)continue
    const off=a*(.88+.34*gust)*(1+.22*(1-blend))*(Math.sin(v*170+t*1.02)+.38*Math.sin(v*289-t*1.34))*sw*.0016
    const dy=a*Math.sin(v*118-t*1.05)*.00084
    const u=(start-x-off)/sw
    ctx.drawImage(structure,u*photo.width,(v+dy)*photo.height,(1-u)*photo.width,2*photo.height/sh,start,i,(1-u)*sw,2)
    const glint=.5+.3*Math.sin(v*537+t*1.6)+.2*Math.sin(v*841-t*2.15)
    ctx.globalCompositeOperation='screen'
    function reflection(cx,r,power,light){
     const left=Math.max(start,cx-r)
     if(left>=cx+r)return
     ctx.globalAlpha=Math.min(1,power)
     ctx.drawImage(light,256*(1+(left-cx)/r),64,256*(cx+r-left)/r,1,left,i,cx+r-left,2)
    }
    const sx=x+.943*sw+px*.37
    if(direct>.001){
     reflection(sx+off*4,sw*.50,direct*(.075+.28*glint*glint),sun)
    }
    reflection(sx+sw*.023*Math.sin(v*293+t),sw*(.021+.042*glint),(.24+.72*exposure)*glint,gleam)
    ctx.globalAlpha=1
    ctx.globalCompositeOperation='source-over'
   }
  }
  spot(peach,.727+.036*Math.cos(t*.09),.693,.26,.043,direct*.32)
  ctx.save()
  ctx.globalCompositeOperation='multiply'
  spot(mist,.65+.21*Math.sin(wind*.051),.73,.34,.22,.33*cover)
  ctx.restore()
  spot(teal,.685+.05*Math.sin(t*.19),.706,.28,.045,blend*.15)
  spot(teal,.71,.773,.18,.061,blend*(.09+.035*Math.sin(t*.31)))
  spot(mist,.655+.035*Math.sin(t*.054),.688,.136,.047,.63)
  spot(mist,.815+.11*Math.cos(t*.031),.698,.244,.034,.59)
  spot(mist,.78+.095*Math.sin(t*.039),.718,.17,.023,.34)
  ctx.globalCompositeOperation='screen'
  spot(gleam,.94,.467,.155,.095,.16*exposure)

  spot(gleam,.754,.704,.19,.028,.14*exposure)
  ctx.globalCompositeOperation='source-over'
  // Foreground wisps skim the wet stone.
  const high=Math.min(.79,.5+.363*h/sh)
  const low=Math.min(.866,.5+.424*h/sh)
  const thickness=Math.min(1,1.35*h/sh)
  const left=mobile.matches?-x/sw:0
  const span=mobile.matches?w/sw:1
  spot(mist,left+span*(.19+.075*Math.cos(wind*.056)),high+.006*Math.sin(t*.094),.245*span,.065*thickness,.51)
  spot(mist,left+span*(.285+.08*Math.sin(wind*.032)),low+.005*Math.cos(t*.067),.21*span,.05*thickness,.39)
  const alpha=orbVisibility()
  if(!alpha)return
  const orbBox=orb.getBoundingClientRect()
  const u=(orbBox.x+orbBox.width*.5-x)/sw
  const v=Math.max(.759,(orbBox.bottom-y)/sh+.042)
  ctx.save()
  for(let i=0;i<3;i++){
   const r=(t*.19+i/3)%1
   ctx.strokeStyle='rgba(167,217,248,'+(.18*alpha*Math.sin(r*Math.PI))+')'
   ctx.beginPath()
   ctx.ellipse(x+sw*u,y+sh*v,sw*.107*r,sh*.032*r,0,0,Math.PI*2)
   ctx.stroke()
  }
  ctx.restore()
  ctx.globalCompositeOperation='screen'
  spot(moon,u,v,.051,.011,alpha*(.16+.16*proximity))
  ctx.globalCompositeOperation='source-over'
  orb.style.setProperty('--glint',73+px*.38+'%')
  orb.style.filter='brightness('+(.95+.12*exposure)+')'
 }
 requestAnimationFrame(paint)
}
// The displacement field follows each control's rounded perimeter.
// Browsers without SVG backdrop filters retain the translucent CSS layer.
const bar=$('nav')
const activeLens=document.createElement('i')
activeLens.setAttribute('aria-hidden','true')
bar.prepend(activeLens)
function moveLens(a){
 if(!a)return
 activeLens.style.width=a.offsetWidth+'px'
 activeLens.style.transform='translateX('+a.offsetLeft+'px)'
}
function alignLens(){moveLens(bar.querySelector('.on')||nav[0])}
alignLens()
const layout=new ResizeObserver(alignLens)
nav.forEach(a=>layout.observe(a))
const svgNS='http://www.w3.org/2000/svg'
const svgNode=name=>document.createElementNS(svgNS,name)
const effects=svgNode('svg')
effects.setAttribute('aria-hidden','true')
effects.style.cssText='position:absolute;width:0;height:0;pointer-events:none'
document.body.append(effects)
function makeLens(element,index){
 const filter=svgNode('filter'),field=svgNode('feImage'),bend=svgNode('feDisplacementMap')
 filter.id='lens'+index
 for(const [name,value] of Object.entries({x:0,y:0,width:'100%',height:'100%','color-interpolation-filters':'sRGB'}))filter.setAttribute(name,value)
 field.setAttribute('result','field')
 field.setAttribute('preserveAspectRatio','none')
 for(const [name,value] of Object.entries({in:'SourceGraphic',in2:'field',xChannelSelector:'R',yChannelSelector:'G',scale:element.matches('article')?26:17}))bend.setAttribute(name,value)
 filter.append(field,bend)
 effects.append(filter)
 const observer=new ResizeObserver(()=>{
  const w=element.offsetWidth,h=element.offsetHeight
  if(!w||!h)return
  const factor=Math.min(1,420/Math.max(w,h))
  const map=document.createElement('canvas')
  const W=map.width=Math.round(w*factor),H=map.height=Math.round(h*factor)
  const c=map.getContext('2d'),img=c.createImageData(W,H)
  const r=Math.min(W/2,H/2,parseFloat(getComputedStyle(element).borderTopLeftRadius)*factor)
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const u=x-W/2+.5,v=y-H/2+.5
   const dx=Math.sign(u)*Math.max(0,Math.abs(u)-W/2+r)
   const dy=Math.sign(v)*Math.max(0,Math.abs(v)-H/2+r)
   const d=Math.hypot(dx,dy)
   const edge=Math.max(0,1-Math.abs(r-d)/Math.min(r,20*factor))
   const amount=96*edge*edge/Math.max(1,d)
   const k=(y*W+x)*4
   img.data[k]=128-dx*amount
   img.data[k+1]=128-dy*amount
   img.data[k+3]=255
  }
  c.putImageData(img,0,0)
  field.setAttribute('href',map.toDataURL())
  element.style.setProperty('--bend','url(#'+filter.id+')')
 })
 observer.observe(element)
}
document.querySelectorAll('.glass').forEach((el,i)=>{
 if(!mobile.matches&&!matchMedia('(pointer:coarse)').matches&&CSS.supports('backdrop-filter','url(#lens) blur(4px)')&&typeof SVGFEDisplacementMapElement!=='undefined')makeLens(el,i)
 // Follow the pointer with damping. Fade where the cursor left instead
 // of moving a visible highlight back to its starting coordinate.
 const small=el.matches('button,.cta')
 let x=.5,y=.5,tx=x,ty=y,frame=0,last=0,leftAt=-1000
 function follow(now){
  const k=1-Math.exp(-Math.min(64,now-last)/88)
  last=now
  x+=(tx-x)*k
  y+=(ty-y)*k
  el.style.setProperty('--gx' ,(100*x).toFixed(2)+'%')
  el.style.setProperty('--gy',(100*y).toFixed(2)+'%')
  frame=Math.abs(tx-x)+Math.abs(ty-y)>.001?requestAnimationFrame(follow):0
 }
 function track(e){
  if(quiet.matches||e.pointerType!=='mouse')return
  const b=el.getBoundingClientRect()
  tx=Math.max(0,Math.min(1,(e.clientX-b.left)/b.width))
  ty=Math.max(0,Math.min(1,(e.clientY-b.top)/b.height))
  if(!el.hasAttribute('data-lit')){
   if(!frame&&performance.now()-leftAt>550){x=tx;y=ty}
   el.setAttribute('data-lit','')
  }
  if(!frame){last=performance.now();frame=requestAnimationFrame(follow)}
  if(small)el.style.translate=(tx-.5)*4+'px '+(ty-.5)*3+'px'
 }
 function release(){
  leftAt=performance.now()
  el.removeAttribute('data-lit')
  el.style.translate=''
 }
 el.addEventListener('pointerenter',track)
 el.addEventListener('pointermove',track)
 el.addEventListener('pointerleave',release)
 el.addEventListener('pointercancel',release)
 window.addEventListener('blur',release)
 quiet.addEventListener('change',release)
})

// Restore the selected project after following a case study link.
window.addEventListener('restore-work',e=>{
 const i=tabs.findIndex(tab=>tab.id===e.detail)
 if(i>=0)project(i,false,false)
})
const requested=new URLSearchParams(location.search).get('project')
if(requested==='csar'||requested==='basketball')project(requested==='csar'?1:2,false,false)

if(new URLSearchParams(location.search).get('cinema')==='1')toggleCinema()
