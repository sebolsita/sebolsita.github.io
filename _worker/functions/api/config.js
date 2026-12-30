export function onRequestGet({env,request,siteHost}){
  const host=siteHost || new URL(request.url).hostname
  const enabled=host===env.PUBLIC_HOST
  const ready=enabled && env.RESEND_API_KEY && env.MAIL_FROM && env.MAIL_TO && env.TURNSTILE_SECRET
  return Response.json({
    turnstile:ready ? env.TURNSTILE_SITE_KEY || "" : "",
    umami:enabled ? env.UMAMI_WEBSITE_ID || "" : ""
  },{headers:{"Cache-Control":"no-store"}})
}
