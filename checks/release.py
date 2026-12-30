"""Isolated browser checks for recovery paths and resource loading."""
from layout import os, root, serve, sync_playwright, urlparse

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.getenv("CHROME") or None,
                           args=["--disable-webgl", "--no-sandbox"])
    p = b.new_page(viewport={"width":390,"height":844}, reduced_motion="reduce")
    p.set_default_timeout(10000)
    p.route("**/*", serve)
    errors, requests = [], []
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.on("request", lambda r: requests.append(urlparse(r.url).path))
    p.goto("https://test.site/portfolio/presencelab/")
    slides = p.locator("a[data-zoom] img")
    assert slides.count() == 4
    for i, image in enumerate(slides.all(), 5):
        path = f"PresenceLab_slide_{i:02}"
        assert image.get_attribute("src").endswith(path+".webp")
        assert (root/(path+".webp")).stat().st_size < 50000
        assert (root/(path+".png")).is_file()
    slides.first.scroll_into_view_if_needed()
    p.wait_for_function("document.querySelector('a[data-zoom] img').naturalWidth===800")
    assert not any("PresenceLab_slide_" in u and u.endswith(".png") for u in requests)
    slides.first.click()
    p.wait_for_function("document.querySelector('.viewer img')?.naturalWidth>1500")
    p.keyboard.press("Escape")
    for lang in ["pl","en","de","uk"]:
        p.evaluate("lang=>sessionStorage.setItem('ss-lang',lang)",lang)
        p.goto("https://test.site/404.html")
        assert p.locator("html").get_attribute("lang") == lang
        assert p.locator("nav a").evaluate_all("aa=>aa.map(a=>a.pathname)") == ["/","/portfolio/","/services/"]
        for w,h in [(320,640),(844,390),(1024,768),(3440,1440)]:
            p.set_viewport_size(dict(width=w,height=h))
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        if lang=="en" and os.getenv("GITHUB_REF")=="refs/heads/development":
            (root/"preview").mkdir(exist_ok=True)
            p.set_viewport_size(dict(width=1440,height=900))
            p.screenshot(path=root/"preview/404.png")
    p.goto("https://test.site/about/")
    held=[]
    p.route("**/library.js",lambda route:held.append(route))
    p.locator("header [data-route=portfolio]").click()
    p.wait_for_selector("#articleProgress")
    held.pop().abort()
    p.wait_for_selector(".retryLoad")
    assert not p.locator("#articleProgress").count()
    p.locator(".retryLoad").click()
    p.wait_for_selector("#articleProgress")
    p.locator("header [data-route=about]").click()
    serve(held.pop())
    p.wait_for_function("typeof books!=='undefined'")
    assert p.url.endswith("/about/") and not p.locator("#articleProgress").count()
    assert not errors,errors
    print("Thumbnails, full gallery, 404, interrupted loading and retry passed")
