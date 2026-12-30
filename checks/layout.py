"""Offline responsive checks. Exercise the same routing and language code as Pages."""
import os
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
def serve(route):
    u=urlparse(route.request.url)
    if u.hostname!="test.site":return route.abort()
    if u.path=="/api/config":return route.fulfill(json={})
    f=root/u.path.lstrip("/")
    if f.is_dir():f=f/"index.html"
    if not f.is_file() or root not in f.resolve().parents:return route.abort()
    route.fulfill(path=f)

if __name__=="__main__":
 with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv("CHROME") or None,args=['--disable-webgl','--no-sandbox'])
    p=b.new_page(reduced_motion='reduce')
    p.route("**/*",serve)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.goto('https://test.site/portfolio/')
    if os.getenv("AXE"):p.add_script_tag(path=os.getenv("AXE"))
    count=0
    for width,height in [(320,760),(360,800),(673,841),(768,1024),(844,390),(1024,768),(1366,768),(1920,1080),(3440,1440),(5120,1440)]:
        p.set_viewport_size(dict(width=width,height=height))
        for locale in ['en','pl','de','uk']:
            for key in p.evaluate("Object.keys(routes)"):
                res=p.evaluate("""([k,l])=>{
                 lang=langs.indexOf(l);history.replaceState({},'',routes[k]);render();
                 const bad=[...main.querySelectorAll("a[href]")].filter(a=>a.origin===location.origin && !Object.values(routes).includes(a.pathname) && !a.hasAttribute("data-zoom"));
                 return [document.documentElement.scrollWidth-innerWidth,document.documentElement.lang,!!main.querySelector('h1'),bad.map(a=>a.pathname)];
                }""",[key,locale])
                count+=1
                assert res==[0,locale,True,[]],(width,locale,key,res)
                if os.getenv("AXE") and width==360 and locale=="en":
                    v=p.evaluate("""async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>[v.id,v.nodes.length,v.nodes[0].target.join('').slice(0,83)])""")
                    assert not v,(key,v)
    assert not errors,errors[:3]
    print(count,"layouts")
