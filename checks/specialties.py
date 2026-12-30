"""Check home snapshot, cadence, manual selection and motion preferences."""
from layout import os, serve, sync_playwright
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROME") or None,
                                args=["--disable-webgl", "--no-sandbox"])
    p = browser.new_page(viewport={"width":1366,"height":768}, reduced_motion="no-preference")
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.route("**/*", serve)
    p.goto("https://test.site/")
    p.evaluate("document.fonts.ready")
    title = p.locator('.headline[aria-hidden=false]')
    assert title.inner_text().startswith("XR")
    buttons = p.locator(".slideControls button")
    top = p.locator(".copy .actions").bounding_box()["y"]
    for delay, expected in [(8000,"Web"), (6000,"PC"), (6000,"XR")]:
        p.wait_for_function("""()=>document.querySelector('.slideControls [aria-pressed=true] i')
            .getAnimations()[0]?.playState==='running'""")
        assert p.evaluate("""()=>{const a=document.querySelector('.slideControls [aria-pressed=true] i')
            .getAnimations()[0];a.finish();return a.effect.getTiming().duration}""")==delay
        p.wait_for_function("s=>document.querySelector('.headline[aria-hidden=false]').textContent.startsWith(s)",arg=expected)
        assert abs(top-p.locator(".copy .actions").bounding_box()["y"])<1
    buttons.nth(2).click()
    assert "3D printing" in title.text_content()
    buttons.nth(2).press("ArrowRight")
    assert title.text_content().startswith("XR")
    buttons.first.press("ArrowLeft")
    assert "3D printing" in title.text_content()
    assert p.evaluate("document.querySelector('.slideControls [aria-pressed=true] i').getAnimations()[0].playState")=="paused"
    p.emulate_media(reduced_motion="reduce")
    p.reload()
    p.wait_for_selector(".slidePause")
    assert p.evaluate("document.querySelector('.slideControls i').getAnimations()[0].playState")=="paused"
    assert not errors,errors
    print("Home rotation passed")
