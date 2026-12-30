const topics={xr:"XR and simulations",games:"Game development",web:"Website",design:"Graphic design",print:"3D printing",build:"PC build",repair:"PC service",contact:"Project",jobs:"Recruitment"}
const result=status=>Response.json({ok:status===200},{status,headers:{"Cache-Control":"no-store",...(status===429?{"Retry-After":"60"}:{})}})
export async function onRequestPost({env,request,siteHost}){
  const url=siteHost ? new URL("https://"+siteHost) : new URL(request.url)
  if(request.headers.get("Origin")!==url.origin || url.hostname!==env.PUBLIC_HOST)return result(403)
  if(!env.RESEND_API_KEY||!env.TURNSTILE_SECRET||!env.MAIL_FROM||!env.MAIL_TO||!env.TURNSTILE_SITE_KEY)return result(503)
  if(request.headers.get("Content-Type")?.split(";")[0]!=="application/json")return result(415)
  const size=Number(request.headers.get("Content-Length"))
  if(!size||size>18000)return result(413)
  let data
  try {data=await request.json()}catch{return result(400)}
  const {topic,reply,body,token,id}=data||{}
  if(![topic,reply,body,token,id].every(x=>typeof x==="string") ||
    !Object.hasOwn(topics,topic)||!body.trim()||body.length>3000||
    !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(reply)||reply.length>254||
    !token||token.length>2048||!/^[a-f0-9-]{36}$/.test(id))return result(400)
  try {
    const challenge=await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",{
      method:"POST",body:new URLSearchParams({secret:env.TURNSTILE_SECRET,response:token}),signal:AbortSignal.timeout(8000)})
    const verified=await challenge.json()
    if(!challenge.ok||!verified.success||verified.hostname!==url.hostname||verified.action!=="enquiry")return result(403)
    // Only count verified enquiries. Do not send message contents to the limiter.
    if (env.ENQUIRY_LIMIT) {
      const ip = request.headers.get("CF-Connecting-IP")
      if (ip) {
        const {success} = await env.ENQUIRY_LIMIT.limit({key:ip})
        if (!success) return result(429)
      }
    }
    const mail=await fetch("https://api.resend.com/emails",{
      method:"POST",headers:{Authorization:"Bearer "+env.RESEND_API_KEY,"Content-Type":"application/json","Idempotency-Key":"enquiry/"+id},
      body:JSON.stringify({from:env.MAIL_FROM,to:[env.MAIL_TO],reply_to:reply,subject:"StarSky Works / "+topics[topic],text:body}),signal:AbortSignal.timeout(10000)})
    return result(mail.ok && (await mail.json()).id ? 200 : 502)
  }catch{return result(502)}
}
