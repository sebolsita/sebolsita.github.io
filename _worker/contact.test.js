import {test} from 'node:test'
import assert from 'node:assert/strict'
import {onRequestPost} from './functions/api/contact.js'
import {onRequestGet} from './functions/api/config.js'
const env={PUBLIC_HOST:"example.test",TURNSTILE_SECRET:"private",TURNSTILE_SITE_KEY:"public",RESEND_API_KEY:"private",MAIL_FROM:"a@example.test",MAIL_TO:"b@example.test"}
const body={reply:"contact@example.test",body:"Test",topic:"xr",token:"test",id:crypto.randomUUID()}
function run(data,origin="https://example.test"){
 const json=JSON.stringify(data)
 const request=new Request("https://example.test/api/contact",{method:"POST",body:json,headers:{"content-length":Buffer.byteLength(json),"content-type":"application/json",origin}})
 return onRequestPost({env,request}).then(r=>r.status)
}
test('Public config contains no keys or recipients except the site key',async()=>{
 const r=onRequestGet({env,request:new Request("https://example.test/api/config")})
 assert.deepEqual(await r.json(),{turnstile:"public",umami:""})
})
test('Reject unsafe or invalid input before external calls',async()=>{
 assert.equal(await run(body,"https://other.test"),403)
 for(const x of [{reply:"a@example.test,b@example.test"},{body:" "},{body:"a".repeat(3001)},{topic:"unknown"},{token:""}])assert.equal(await run({...body,...x}),400)
})
test('Verify challenge and require provider acceptance',async t=>{
 let host="wrong.test",accepted=false
 t.mock.method(globalThis,"fetch",async (url,options)=>{
   if(url.includes("siteverify"))return Response.json({success:true,hostname:host,action:"enquiry"})
   assert.equal(url,"https://api.resend.com/emails")
   const msg=JSON.parse(options.body)
   assert.deepEqual(msg.to,[env.MAIL_TO])
   assert.equal(msg.reply_to,body.reply)
   assert.equal(msg.text,body.body)
   return Response.json(accepted?{id:"mail"}:{},{status:accepted?200:429})
 })
 assert.equal(await run(body),403)
 host=env.PUBLIC_HOST
 assert.equal(await run(body),502)
 accepted=true
 assert.equal(await run(body),200)
})
test('Keep integrations disabled on unconfigured hosts',async()=>{
 const r=onRequestGet({env:{...env,UMAMI_WEBSITE_ID:'hidden'},request:new Request('https://preview.test/api/config')})
 assert.deepEqual(await r.json(),{turnstile:'',umami:''})
})
test('Keep provider failures distinct from accepted mail',async t=>{
 t.mock.method(globalThis,'fetch',async()=>{throw new Error('test interruption')})
 assert.equal(await run(body),502)
})
import worker from "./worker.js"
test("Worker only accepts the configured frontend and verifies its hostname",async t=>{
  const origin="https://example.test"
  const headers={Origin:origin,"Content-Type":"application/json"}
  const url="https://worker.example.test/api/"
  const call=(path,method,extra={})=>worker.fetch(new Request(url+path,{method,headers,...extra}),env)
  assert.equal((await call("config","GET",{headers:{Origin:"https://other.test"}})).status,403)
  const pre=await call("contact","OPTIONS")
  assert.equal(pre.status,204)
  assert.equal(pre.headers.get("Access-Control-Allow-Origin"),origin)
  assert.equal((await (await call("config","GET")).json()).turnstile,"public")
  const data=JSON.stringify(body)
  t.mock.method(globalThis,"fetch",async u=>Response.json(u.includes("siteverify")?{success:true,action:"enquiry",hostname:"example.test"}:{id:"mock"}))
  const init={body:data,headers:{...headers,"content-length":Buffer.byteLength(data)}}
  assert.equal((await call("contact","POST",init)).status,503)
  const limited={...env,ENQUIRY_LIMIT:{limit:async()=>({success:true})}}
  const submit=()=>worker.fetch(new Request(url+"contact",{...init,method:"POST"}),limited)
  assert.equal((await submit()).status,503)
  init.headers["CF-Connecting-IP"]="192.0.2.1"
  assert.equal((await call("contact","POST",init)).status,503)
  const result=await submit()
  assert.equal(result.status,200)
})
test("Stop verified bursts before sending and keep form contents out of rate keys", async t => {
  let checks = 0
  t.mock.method(globalThis,"fetch",async url => {
    assert.match(url,/siteverify$/)
    checks++
    return Response.json({success:true,hostname:env.PUBLIC_HOST,action:"enquiry"})
  })
  const json=JSON.stringify(body)
  const request=new Request("https://example.test/api/contact",{method:"POST",body:json,
    headers:{"content-length":Buffer.byteLength(json),"content-type":"application/json",
      origin:"https://example.test","CF-Connecting-IP":"192.0.2.1"}})
  let calls=0
  const limiter={async limit(arg){
    calls++
    assert.deepEqual(arg,{key:"192.0.2.1"})
    return {success:false}
  }}
  const response=await onRequestPost({env:{...env,ENQUIRY_LIMIT:limiter},request})
  assert.equal(response.status,429)
  assert.equal(response.headers.get("Retry-After"),"60")
  assert.equal(checks,1)
  assert.equal(calls,1)
})
