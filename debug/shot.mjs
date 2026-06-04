// Reusable screenshot helper (uses npx-cached Playwright via NODE_PATH).
// Usage: node debug/shot.mjs <url> <out.png> [w] [h] [theme] [clicksJson] [fullPage]
const pwUrl = new URL("file:///" + (process.env.PW_PATH || "").replace(/\\/g, "/") + "/playwright/index.js");
const pw = await import(pwUrl.href);
const chromium = pw.chromium || pw.default?.chromium;

const [, , url, out, w = "390", h = "844", theme = "dark", clicksJson = "[]", fullPage = "true"] = process.argv;

const clicks = JSON.parse(clicksJson); // array of selectors or {text} to click in order

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: Number(w), height: Number(h) },
  deviceScaleFactor: 2,
});
const page = await ctx.newPage();
await page.addInitScript((t) => {
  try { localStorage.setItem("theme", t); } catch {}
}, theme);
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(700);

for (const c of clicks) {
  try {
    if (typeof c === "string") await page.click(c, { timeout: 3000 });
    else if (c.text) await page.getByText(c.text, { exact: false }).first().click({ timeout: 3000 });
    await page.waitForTimeout(500);
  } catch (e) {
    console.error("click failed:", JSON.stringify(c), e.message);
  }
}

await page.screenshot({ path: out, fullPage: fullPage === "true" });
console.log("saved", out);
await browser.close();
