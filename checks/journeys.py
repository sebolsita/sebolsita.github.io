from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME') or None,args=['--disable-webgl','--no-sandbox'])
 p=b.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True,reduced_motion="reduce")
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.set_default_timeout(4300)
 def serve(route):
  u=urlparse(route.request.url)
  assert u.hostname=="test.site",u.hostname
  if u.path=="/api/config":return route.fulfill(json={})
  f=Path("."+u.path)
  if f.is_dir():f=f/"index.html"
  return route.fulfill(path=f)
 p.route("https://test.site/**",serve)
 p.goto('https://test.site/')
 assert p.evaluate("typeof books==='undefined'")
 p.click("header [data-route=portfolio]")
 p.click('[data-f="1"]')
 p.locator('.tiles [data-route=csar]').scroll_into_view_if_needed()
 before=p.evaluate('scrollY')
 p.click('.tiles [data-route=csar]')
 assert p.locator('.scopeNote').count()==1
 p.click('.back')
 p.wait_for_selector('[data-f="1"].chosen')
 assert abs(before-p.evaluate('scrollY'))<6,(before,p.evaluate('scrollY'))
 p.click('main [data-route=presence]')
 for k in ['csar','basketball','tesla','starsky','vii','presence']:
  p.click('[data-step="1"]')
  assert p.evaluate('current')==k
  assert p.locator('.scopeNote').count()==1
  assert p.locator('.next57').count()==0
 p.click('[data-step="-1"]')
 assert p.evaluate('current')=='vii'
 p.goto('https://test.site/services/print/')
 p.click('.serviceHelp .textlink')
 p.wait_for_selector('[data-f="3"].chosen')
 p.goto('https://test.site/portfolio/')
 p.evaluate("""()=>{gallery.bestof=[{src:'sky.webp',alt:'First'},{src:'world.webp',alt:'Second'}];render(true)}""")
 p.click('[data-f="4"]')
 p.locator('.artSet a').first.click()
 assert 'First' in p.inner_text('.viewer p')
 box=p.locator('.viewer img').bounding_box()
 c=p.context.new_cdp_session(p)
 for kind,x in [('touchStart',.8),('touchMove',.6),('touchMove',.25),('touchEnd',0)]:
  c.send("Input.dispatchTouchEvent",dict(type=kind,touchPoints=[dict(x=box['x']+box['width']*x,y=box['y']+box['height']*.5)] if x else []))
 assert 'Second' in p.inner_text('.viewer p'),p.inner_text('.viewer p')
 p.keyboard.press('ArrowLeft')
 assert 'First' in p.inner_text('.viewer p')
 p.keyboard.press('Escape')
 assert not errors,errors
 print('Hosted navigation, return position, six projects, gallery and swipe passed')
