// Screenshots every showcase route at 360, 768 and 1440 in dark and light, comfortable and compact, runs axe, and logs console errors.
// Start the app first (npm run build && npm start), then: npm run shots [-- --step=step-2] [--only=/foundations/seal]
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, "").split("=")));
const BASE = args.base ?? "http://localhost:3000";
const STEP = args.step ?? "step-2";
const ROUTES = args.only
  ? args.only.split(",")
  : ["/", "/foundations/color", "/foundations/typography", "/foundations/layout", "/foundations/shape", "/foundations/motion",
     "/foundations/icons", "/foundations/seal", "/foundations/logo", "/foundations/pattern", "/components", "/patterns", "/screens",
     "/screens/land-record", "/screens/capital", "/screens/permit", "/screens/verify",
     ...[...readFileSync("components/docs/component-list.ts", "utf8").matchAll(/\["([^"]+)"/g)].map((m) => `/components/${m[1]}`)];
const WIDTHS = (args.widths ?? "360,768,1440").split(",").map(Number);
const THEMES = (args.themes ?? "dark,light").split(",");
const DENSITIES = (args.densities ?? "comfortable,compact").split(",");
const out = `screenshots/${STEP}`;
mkdirSync(out, { recursive: true });

const browser = await chromium.launch(args.chrome ? { executablePath: args.chrome } : {});
const report = { violations: [], consoleErrors: [] };

for (const route of ROUTES) {
  for (const theme of THEMES) {
   for (const density of DENSITIES) {
    for (const width of WIDTHS) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce", deviceScaleFactor: 1 });
      await ctx.addInitScript(([t, d]) => { localStorage.setItem("cx-theme", t); localStorage.setItem("cx-density", d); }, [theme, density]);
      const page = await ctx.newPage();
      page.on("console", (m) => m.type() === "error" && report.consoleErrors.push({ route, theme, density, width, text: m.text() }));
      page.on("pageerror", (e) => report.consoleErrors.push({ route, theme, density, width, text: String(e) }));
      await page.goto(BASE + route, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(150);
      const slug = (route === "/" ? "overview" : route.replace(/^\//, "").replace(/\//g, "-")) + (density === "compact" ? "-compact" : "");
      await page.screenshot({ path: `${out}/${slug}-${width}-${theme}.png`, fullPage: true });
      if (width === 1440 || width === 360) {
        const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        for (const v of axe.violations)
          report.violations.push({ route, theme, density, width, id: v.id, impact: v.impact, nodes: v.nodes.slice(0, 5).map((n) => n.target.join(" ") + " :: " + n.failureSummary) });
      }
      await ctx.close();
    }
   }
  }
}
await browser.close();
writeFileSync(`${out}/report.json`, JSON.stringify(report, null, 2));
console.log(`screens: ${ROUTES.length * THEMES.length * DENSITIES.length * WIDTHS.length}, axe violations: ${report.violations.length}, console errors: ${report.consoleErrors.length}`);
