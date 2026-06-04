const pwUrl = new URL("file:///" + (process.env.PW_PATH || "").replace(/\\/g, "/") + "/playwright/index.js");
const pw = await import(pwUrl.href);
const chromium = pw.chromium || pw.default?.chromium;
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 900 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
await page.addInitScript(() => { try { localStorage.setItem("theme", "dark"); } catch {} });
await page.goto("http://localhost:5175/", { waitUntil: "networkidle" });
await page.getByText("Metro-Karte", { exact: false }).first().click();
await page.waitForTimeout(800);
const info = await page.evaluate(() => {
  const c = document.querySelector('[data-w]');
  const cb = c.getBoundingClientRect();
  const cards = [...document.querySelectorAll('button[aria-label^="Phase "]')];
  const rects = cards.slice(0, 4).map(el => { const r = el.getBoundingClientRect(); return { lbl: el.getAttribute('aria-label').slice(7, 9), l: Math.round(r.left - cb.left), r: Math.round(r.right - cb.left), w: Math.round(r.width) }; });
  return { innerW: window.innerWidth, scrollW: document.documentElement.scrollWidth, dataW: c.getAttribute('data-w'), per: c.getAttribute('data-per'), colw: c.getAttribute('data-colw'), containerW: Math.round(cb.width), rects };
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
