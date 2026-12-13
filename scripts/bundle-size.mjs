// Reports gzipped JS per route: first load (scripts in the initial HTML) and everything loaded by network idle.
// Start the app first. Usage: node scripts/bundle-size.mjs --base=http://localhost:3000 [--only=/,/foundations/motion] [--chrome=path]
import { chromium } from "playwright";
import { gzipSync } from "node:zlib";

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, "").split("=")));
const BASE = args.base ?? "http://localhost:3000";
const ROUTES = (args.only ?? "/,/foundations/motion,/foundations/shape,/foundations/color").split(",");
const gz = async (url) => gzipSync(Buffer.from(await (await fetch(url)).arrayBuffer())).length;
const kb = (n) => (n / 1024).toFixed(1);

const browser = await chromium.launch(args.chrome ? { executablePath: args.chrome } : {});
const rows = [];
for (const route of ROUTES) {
  const html = await (await fetch(BASE + route)).text();
  const first = [...new Set([...html.matchAll(/<script[^>]+src="([^"]+\.js[^"]*)"/g)].map((m) => m[1]))];
  let firstBytes = 0;
  for (const s of first) firstBytes += await gz(new URL(s, BASE).href);
  const page = await browser.newPage();
  const all = new Set();
  page.on("request", (r) => r.resourceType() === "script" && all.add(r.url()));
  await page.goto(BASE + route, { waitUntil: "networkidle" });
  await page.close();
  let allBytes = 0;
  for (const s of all) allBytes += await gz(s);
  rows.push({ route, firstLoadKB: kb(firstBytes), afterIdleKB: kb(allBytes), files: all.size });
}
await browser.close();
console.table(rows);
