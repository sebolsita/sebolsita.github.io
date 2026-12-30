from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
import os
root = Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv("CHROME") or None,args=['--disable-webgl','--no-sandbox'])
 p=b.new_page(viewport=dict(width=390,height=844),reduced_motion="reduce")
 errors=[]
 p.on("pageerror",lambda e: errors.append(str(e)))
 p.set_default_timeout(3700)
 posts=[]
 challenges=[]
 def serve(route):
  u=urlparse(route.request.url)
  if u.hostname=="challenges.cloudflare.com":
   challenges.append(1)
   if len(challenges)==1:return route.abort()
   return route.fulfill(content_type="text/javascript",body="window.turnstile={render:(n,c)=>{window.cb=c.callback;cb('mock');return 1},reset:()=>cb('mock'),remove:()=>{}}")
  if u.hostname=="cloud.umami.is":
   return route.fulfill(content_type="text/javascript",body="window.events=[];window.umami={track:(n,p)=>events.push(typeof n==='function'?n({}):[n,p])}")
  if u.hostname=="www.youtube.com":
   return route.fulfill(content_type="text/javascript",body="window.YT={Player:function(a,b){this.destroy=()=>{};b.events.onStateChange({data:1})}};onYouTubeIframeAPIReady()")
  if u.hostname=="www.youtube-nocookie.com":return route.fulfill(body="mock")
  if u.hostname=="starsky-enquiries.sebolsita.workers.dev":
   if u.path=="/api/config":return route.fulfill(json=dict(turnstile="mock"))
   assert u.path=="/api/contact"
   posts.append(route.request.post_data_json)
   return route.fulfill(status={1:502,2:429}.get(len(posts),200),json=dict(ok=len(posts)>2))
  assert u.hostname=="starskyworks.com",u.hostname
  f=root/u.path.lstrip('/')
  if f.is_dir():f=f/"index.html"
  assert f.is_file() and root in f.resolve().parents,f
  return route.fulfill(path=f)
 p.route("**/*",serve)
 def go(path):
  p.goto("https://starskyworks.com/"+path)
  assert not errors,errors
 go('contact/')
 p.fill("#message","Local draft 123")
 p.wait_for_selector("#direct:visible")
 assert p.is_visible("#wa") and p.is_visible("#mail")
 p.click("#direct")
 p.fill("#reply","reply@example.test")
 p.click("#send")
 p.wait_for_selector("#send:enabled")
 assert p.input_value("#message")=="Local draft 123"
 p.click("#send")
 p.wait_for_function("window.events.some(x=>x[0]==='contact_limited')")
 assert p.input_value("#message")=="Local draft 123"
 p.click("#send")
 p.wait_for_selector('.receipt')
 assert len(posts)==3 and len({post['id'] for post in posts})==1
 assert 'reply@example.test' not in p.evaluate("JSON.stringify(window.events)")
 assert p.evaluate("window.events.some(x=>x[0]==='contact_submitted')")
 assert 'Local draft' not in p.evaluate("JSON.stringify(window.events)")
 p.click('.receipt button')
 assert not p.input_value("#message")
 p.fill("#message","Remember")
 go("contact/jobs/")
 assert not p.input_value("#message") and not p.locator("#wa").count()
 go("contact/")
 assert p.input_value("#message")=="Remember"
 for path in ["contact/","services/xr/","about/","portfolio/","services/",""]:
  go(path)
  for width in [320,390,768,1440,3440]:
   p.set_viewport_size(dict(width=width,height=890))
   assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),(path,width)
   if os.getenv("GITHUB_REF")=="refs/heads/development" and width in [390,1440] and path in ["contact/","services/","about/",""]:
    Path("preview").mkdir(exist_ok=True)
    p.screenshot(path="preview/"+(path.strip("/") or "home")+"-"+str(width)+".png",full_page=True,animations="disabled")
   if path=='contact/':
    assert p.locator('#send').bounding_box()['y']>p.locator('#reply').bounding_box()['y']
 p.click("#dataInfo")
 p.wait_for_selector(".dataInfo")
 p.keyboard.press("Escape")
 p.wait_for_selector(".dataInfo",state="detached")
 p.locator('a[href*="youtu.be"]').first.click()
 assert not p.locator('.film iframe').count()
 p.click('.film section button')
 p.wait_for_function("window.events.some(x=>x[0]==='video_played')")
 p.keyboard.press('Escape')
 p.wait_for_selector('.film',state='detached')
 assert not errors,errors
 print('Contact, retry, draft isolation, 30 layouts, player and analytics passed')
 # Privacy signals must prevent analytics even if the script could load.
 for flag in ["globalPrivacyControl","doNotTrack"]:
  private=b.new_page(reduced_motion="reduce")
  private.add_init_script("Object.defineProperty(navigator,'"+flag+"',{get:()=>"+("true" if flag=="globalPrivacyControl" else "'1'")+"})")
  calls=[]
  private.on("request",lambda req:calls.append(urlparse(req.url).hostname))
  private.route("**/*",serve)
  private.goto("https://starskyworks.com/about/")
  private.wait_for_selector("main h1")
  assert "cloud.umami.is" not in calls
  assert private.evaluate("pendingEvents.length===0")
  private.close()
 print("Analytics opt-out passed")
