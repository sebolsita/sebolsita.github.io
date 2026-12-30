from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME') or None,args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--no-sandbox'])
 p=b.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True,reduced_motion="no-preference")
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.set_default_timeout(18000)
 def serve(route):
  u=urlparse(route.request.url)
  assert u.hostname=="test.site",u.hostname
  if u.path=="/api/config":return route.fulfill(json={})
  f=Path("."+u.path)
  if f.is_dir():f=f/"index.html"
  return route.fulfill(path=f)
 p.route("https://test.site/**",serve)
 p.goto('https://test.site/')
 p.wait_for_selector('.hero.rendered')
 assert not p.locator('#sceneStats').count()
 assert not p.locator('.hero canvas').get_attribute('data-detail')
 p.click('.hero .teaser')
 p.wait_for_selector('.opening59')
 p.locator('[data-zoom]').first.click()
 assert '1 / 4' in p.inner_text('.viewer p')
 p.keyboard.press('ArrowLeft')
 assert '4 / 4' in p.inner_text('.viewer p')
 p.keyboard.press('Escape')
 p.click('header .brand')
 p.wait_for_selector('.hero.rendered')
 assert not errors,errors
 print("Hosted WebGL and PresenceLab viewer passed")
 if os.getenv("GITHUB_REF")=="refs/heads/development":
  Path("preview").mkdir(exist_ok=True)
  desktop=b.new_page(viewport=dict(width=1440,height=900))
  desktop.route("https://test.site/**",serve)
  desktop.add_init_script("sessionStorage.setItem('ss-theme','night');sessionStorage.setItem('ss-motion','off')")
  desktop.goto("https://test.site/?debug=1")
  desktop.wait_for_selector(".hero.rendered")
  desktop.screenshot(style="#sceneStats{display:none}",path="preview/night.png")
  desktop.locator(".orb").hover(force=True)
  desktop.wait_for_timeout(900)
  desktop.screenshot(style="#sceneStats{display:none}",path="preview/night-hover.png")

  desktop.set_viewport_size(dict(width=2560,height=1440))
  desktop.wait_for_function("""()=>{
    const canvas=document.querySelector('.hero canvas');
    return canvas.width===2560 && canvas.height===1440 &&
      canvas.dataset.detail==="3342x1882" && !canvas.getContext("webgl").isContextLost();
  }""",timeout=90000)
  desktop.wait_for_function("""()=>{const t=document.querySelector("#sceneStats")?.textContent;return t?.includes("Paused") && t.includes("2560x1440") && t.includes("3342x1882")}""")
  print("QHD viewport and reconstructed layers passed")
