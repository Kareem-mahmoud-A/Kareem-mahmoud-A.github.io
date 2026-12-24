import { chromium } from "playwright";
const base = "https://kareem-mahmoud-a.github.io/?stranger=1";
const out = "/downloads/home/live";
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, bypassCSP: false });
const page = await ctx.newPage();
const errors = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
page.on("pageerror", (e) => errors.push(String(e)));
const log = [];
const t0 = Date.now();
await page.goto(base, { waitUntil: "networkidle" });
log.push("first paint to networkidle: " + (Date.now() - t0) + "ms");
log.push("title: " + (await page.title()));
log.push("claim: " + (await page.locator("h1").innerText()).replace(/\s+/g, " ").slice(0, 90));
log.push("figures: " + JSON.stringify(await page.locator(".fig-value").allInnerTexts()));
log.push("figure links: " + JSON.stringify(await page.locator(".figures a").evaluateAll((as) => as.map((a) => a.getAttribute("href")))));
log.push("count on load: " + (await page.locator(".count").innerText()).replace(/\n/g, " "));
log.push("rows on load: " + (await page.locator(".row-title").count()));
log.push("fonts: Fraunces=" + (await page.evaluate(() => document.fonts.check("16px Fraunces"))) + " Inter=" + (await page.evaluate(() => document.fonts.check("16px Inter"))));
log.push("thumbs loaded: " + JSON.stringify(await page.locator(".card img").evaluateAll((is) => is.map((i) => i.currentSrc.split("/").pop() + ":" + i.naturalWidth + "x" + i.naturalHeight))));
await page.mouse.move(4, 4);
await page.screenshot({ path: `${out}/live-1440.png` });
await page.screenshot({ path: `${out}/live-1440-full.png`, fullPage: true });
// hero links resolve
for (const href of await page.locator(".figures a").evaluateAll((as) => as.map((a) => a.href))) {
  const r = await ctx.request.get(href, { maxRedirects: 5 });
  log.push("hero link " + r.status() + " " + href);
}
// filter driven live
await page.getByRole("button", { name: "Applied ML", exact: true }).click();
log.push("chip Applied ML: " + (await page.locator(".count").innerText()).replace(/\n/g, " "));
await page.fill("#q", "forecast");
log.push("+ forecast: " + (await page.locator(".count").innerText()).replace(/\n/g, " "));
await page.getByRole("button", { name: "In development", exact: true }).click();
log.push("+ in development: " + (await page.locator(".count").innerText()).replace(/\n/g, " ") + " empty=" + (await page.locator(".empty").isVisible()));
await page.mouse.move(4, 4);
await page.locator("#work").scrollIntoViewIfNeeded();
await page.screenshot({ path: `${out}/live-empty-1440.png` });
await page.getByRole("button", { name: "Clear filters" }).first().click();
log.push("clear: " + (await page.locator(".count").innerText()).replace(/\n/g, " "));
// keyboard
await page.keyboard.press("Tab");
let hops = 0, onChip = false;
for (let i = 0; i < 14; i++) {
  const t = await page.evaluate(() => ({ tag: document.activeElement?.tagName, txt: (document.activeElement?.innerText || "").trim().slice(0, 24) }));
  if (t.tag === "BUTTON" && t.txt) { onChip = true; hops = i; break; }
  await page.keyboard.press("Tab");
}
log.push("tab reached a control after " + hops + " hops: " + onChip);
await page.keyboard.press("Enter");
log.push("after Enter: " + (await page.locator(".count").innerText()).replace(/\n/g, " "));
await page.keyboard.press("Enter");
log.push("after Enter again: " + (await page.locator(".count").innerText()).replace(/\n/g, " "));
// mobile
const m = await ctx.newPage();
await m.setViewportSize({ width: 420, height: 900 });
await m.goto(base, { waitUntil: "networkidle" });
await m.waitForTimeout(400);
log.push("420 overflow: " + (await m.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)));
const geo = await m.locator(".chips").first().evaluate((el) => ({ h: el.clientHeight, sw: el.scrollWidth, cw: el.clientWidth }));
log.push("420 chip row: h=" + geo.h + " scrollable=" + (geo.sw > geo.cw));
log.push("420 rows on load: " + (await m.locator(".row-title").count()));
await m.mouse.move(2, 2);
await m.screenshot({ path: `${out}/live-420.png` });
await m.screenshot({ path: `${out}/live-420-full.png`, fullPage: true });
log.push("console errors: " + JSON.stringify(errors));
console.log(log.join("\n"));
await b.close();
