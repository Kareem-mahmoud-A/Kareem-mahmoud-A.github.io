from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    p = b.new_page(viewport={"width": 1200, "height": 750})
    p.goto("https://kareem-mahmoud-a.github.io/medical-assessment-assistant/?thumb=1", wait_until="networkidle")
    p.wait_for_timeout(1200)
    p.mouse.move(4, 4)
    p.screenshot(path="/tmp/med-thumb.png")
    b.close()
