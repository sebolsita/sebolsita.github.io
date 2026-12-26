// Keep the full process readable when JavaScript is unavailable.
const flow = document.querySelector('.flow59')
const rail = document.createElement('div')
rail.className = 'rail59'
rail.setAttribute('role','group')
const localiseRail = () => rail.setAttribute('aria-label',window.tr('Conversation stages'))
localiseRail()
document.querySelector('.language').addEventListener('change',localiseRail)
const steps = [...flow.querySelectorAll('details')]
const panels = steps.map(step => step.querySelector('div'))
function selectStage(index){
  panels.forEach((panel,i)=>{
    panel.hidden = i !== index
    rail.children[i].setAttribute('aria-pressed',String(i === index))
  })
}
steps.forEach((step,i)=>{
  const button = document.createElement('button')
  button.type = 'button'
  button.append(...step.querySelector('summary').children)
  panels[i].id = 'stage-' + i
  button.setAttribute('aria-controls',panels[i].id)
  button.onclick = ()=>selectStage(i)
  button.onkeydown = event=>{
    const jump = {ArrowLeft:i-1, ArrowRight:i+1, Home:0, End:steps.length-1}
    if(!Object.hasOwn(jump,event.key))return
    event.preventDefault()
    const next = (jump[event.key]+steps.length)%steps.length
    rail.children[next].focus()
    selectStage(next)
  }
  rail.append(button)
})
const output = document.createElement('div')
output.className = 'status59'
output.setAttribute('aria-live','polite')
output.append(...panels)
flow.replaceChildren(rail,output)
selectStage(0)
