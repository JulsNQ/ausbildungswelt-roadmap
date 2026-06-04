const pwUrl = new URL("file:///" + (process.env.PW_PATH || "").replace(/\/g, "/") + "/playwright/index.js");
const pw = await import(pwUrl.href);
const chromium = pw.chromium || pw.default?.chromium;
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 900 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
await page.addInitScript(() => { try { localStorage.setItem("theme", "dark"); } catch {} });
await page.goto("http://localhost:5175/", { waitUntil: "networkidle" });
await page.getByText("Metro-Karte", { exact: false }).first().click();
await page.waitForTimeout(900);
const info = await page.evaluate(() => {
  const c = document.querySelector('[data-w]');
  return { dataW: c?.getAttribute('data-w'), per: c?.getAttribute('data-per'), colw: c?.getAttribute('data-colw'), measuredW: Math.round(c?.getBoundingClientRect().width) };
});
console.log(JSON.stringify(info));
await browser.close();
