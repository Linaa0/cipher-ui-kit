// Loads every page in several browser time zones and fails on any console error, hydration included.
// Build and serve with TZ=UTC to match production. Usage: node scripts/hydration.mjs --base=http://localhost:3000 [--chrome=path]
import { chromium } from "playwright";
import { readFileSync } from "node:fs";

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, "").split("=")));
const BASE = args.base ?? "http://localhost:3000";
const ZONES = (args.zones ?? "Africa/Kigali,America/Los_Angeles").split(",");
const ROUTES = [
  "/", "/foundations/color", "/foundations/typography", "/foundations/layout", "/foundations/shape", "/foundations/motion",
  "/foundations/icons", "/foundations/seal", "/foundations/logo", "/foundations/pattern", "/components", "/patterns", "/blocks",
  "/landing", "/screens", "/screens/land-record", "/screens/capital", "/screens/permit", "/screens/verify",
  ...[...readFileSync("components/docs/component-list.ts", "utf8").matchAll(/\["([^"]+)"/g)].map((m) => `/components/${m[1]}`),
];
const browser = await chromium.launch(args.chrome ? { executablePath: args.chrome } : {});
let bad = 0;
for (const timezoneId of ZONES) {
  const ctx = await browser.newContext({ timezoneId, viewport: { width: 1280, height: 900 } });
  for (const route of ROUTES) {
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    try {
      const res = await page.goto(BASE + route, { waitUntil: "load", timeout: 60000 });
      if (res.status() !== 200) errors.push(`status ${res.status()}`);
      await page.waitForTimeout(700);
    } catch (e) {
      errors.push(String(e).split("\n")[0]);
    }
    if (errors.length) {
      bad++;
      console.log(`FAIL ${timezoneId} ${route}: ${errors[0].slice(0, 160)}`);
    }
    await page.close();
  }
  await ctx.close();
}
await browser.close();
console.log(`${ROUTES.length * ZONES.length - bad}/${ROUTES.length * ZONES.length} page loads without errors`);
process.exitCode = bad ? 1 : 0;
