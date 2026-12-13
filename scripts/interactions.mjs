// Interaction smoke test for the component pages. Usage:
// node scripts/interactions.mjs --base=http://localhost:3100 --chrome=<path> [--out=screenshots/phase-2]
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { mkdirSync } from "node:fs";

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, "").split("=")));
const BASE = args.base ?? "http://localhost:3000";
const OUT = args.out ?? "screenshots/interactions";
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch(args.chrome ? { executablePath: args.chrome } : {});
const results = [];
const errors = [];
const check = (name, ok, detail = "") => results.push({ name, ok: Boolean(ok), detail });

async function open(path, opts = {}) {
  const ctx = await browser.newContext({ viewport: opts.viewport ?? { width: 1280, height: 860 }, hasTouch: opts.touch, deviceScaleFactor: 2 });
  await ctx.addInitScript((t) => localStorage.setItem("cx-theme", t), opts.theme ?? "dark");
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(`${path}: ${e}`));
  page.on("console", (m) => m.type() === "error" && errors.push(`${path}: ${m.text()}`));
  await page.goto(BASE + path, { waitUntil: "networkidle" });
  return { ctx, page };
}
const axe = async (page, name) => {
  const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  check(`${name}: axe with overlay open`, r.violations.length === 0, r.violations.map((v) => v.id).join(", "));
};
const preview = (page) => page.locator("#preview figure");

// Button loading keeps width
{
  const { ctx, page } = await open("/components/button");
  const b = preview(page).getByRole("button", { name: "Verify title" });
  const w0 = (await b.boundingBox()).width;
  await b.click();
  const busy = await b.getAttribute("aria-busy");
  const w1 = (await b.boundingBox()).width;
  check("Button: loading sets aria-busy", busy === "true");
  check("Button: width unchanged while loading", Math.abs(w0 - w1) < 0.5, `${w0} → ${w1}`);
  await page.waitForTimeout(150);
  await preview(page).screenshot({ path: `${OUT}/button-loading.png` });
  await ctx.close();
}

// Dropdown menu: keyboard open, typeahead, escape returns focus, origin-aware
{
  const { ctx, page } = await open("/components/dropdown-menu");
  const trigger = preview(page).getByRole("button", { name: "More actions" });
  const clip = await clipAround(page, trigger, 560, 380);
  await trigger.focus();
  await page.keyboard.press("Enter");
  const menu = page.getByRole("menu");
  await menu.waitFor();
  await page.waitForTimeout(300);
  const origin = await menu.evaluate((el) => getComputedStyle(el).getPropertyValue("--cx-origin").trim());
  check("Menu: opens from keyboard", await menu.isVisible());
  check("Menu: origin-aware (transform origin set from trigger)", origin.length > 0, origin);
  await page.keyboard.type("d");
  const focused = await page.evaluate(() => document.activeElement?.textContent);
  check("Menu: typeahead jumps to “Download proof”", focused?.includes("Download proof"), focused);
  await page.screenshot({ path: `${OUT}/menu-open.png`, clip });
  await axe(page, "Menu");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(250);
  const back = await page.evaluate(() => document.activeElement?.getAttribute("aria-label"));
  check("Menu: Escape returns focus to trigger", back === "More actions", back);
  await ctx.close();
}

// Select: opens, picks with keyboard
{
  const { ctx, page } = await open("/components/select");
  const trig = preview(page).getByRole("combobox").first();
  const clip = await clipAround(page, trig, 420, 340);
  await trig.click();
  await page.getByRole("listbox").waitFor();
  await page.locator("[role=option][data-highlighted]").waitFor(); // Radix focuses the chosen option once positioned
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${OUT}/select-open.png`, clip });
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await page.waitForTimeout(200);
  const trig2 = preview(page).getByRole("combobox").first();
  check("Select: keyboard choice updates value", (await trig2.textContent())?.includes("Northern"), await trig.textContent());
  await ctx.close();
}

// Combobox: filter
{
  const { ctx, page } = await open("/components/combobox");
  const trig = preview(page).getByRole("combobox");
  await trig.click();
  await page.keyboard.type("muh");
  await page.waitForTimeout(200);
  const items = await page.getByRole("option").allTextContents();
  check("Combobox: filters to Muhanga", items.length === 1 && items[0].includes("Muhanga"), items.join("|"));
  await page.screenshot({ path: `${OUT}/combobox-filter.png`, clip: await clipAround(page, trig, 420, 300) });
  await page.keyboard.press("Enter");
  await page.waitForTimeout(200);
  check("Combobox: Enter chooses", (await trig.textContent())?.includes("Muhanga"));
  await ctx.close();
}

// OTP: type, paste, success flash
{
  const { ctx, page } = await open("/components/otp");
  const input = preview(page).locator("input[autocomplete=one-time-code]");
  await input.focus();
  await page.keyboard.type("12a3");
  check("OTP: non-digits ignored", (await input.inputValue()) === "123", await input.inputValue());
  await page.screenshot({ path: `${OUT}/otp-typing.png`, clip: await clipAround(page, input, 460, 200) });
  await input.fill("");
  await page.evaluate(() => {
    const el = document.querySelector("#preview input[autocomplete=one-time-code]");
    const dt = new DataTransfer();
    dt.setData("text", "482 913");
    el.dispatchEvent(new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true }));
  });
  await page.waitForTimeout(120);
  const state = await preview(page).locator(".cx-otp").getAttribute("data-state");
  check("OTP: paste fills all cells and completes", (await input.inputValue()) === "482913" && state === "success", `${await input.inputValue()} ${state}`);
  await page.screenshot({ path: `${OUT}/otp-success.png`, clip: await clipAround(page, input, 460, 200) });
  await input.fill("111111");
  await page.waitForTimeout(400);
  const err = await page.getByText("That code didn't match").isVisible();
  check("OTP: wrong code shows announced error", err);
  await ctx.close();
}

// Tabs and segmented control
{
  const { ctx, page } = await open("/components/tabs");
  const first = preview(page).getByRole("tab", { name: "Summary" });
  await first.focus();
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(400);
  check("Tabs: arrow key selects next tab", (await preview(page).getByRole("tab", { name: "History" }).getAttribute("aria-selected")) === "true");
  await preview(page).screenshot({ path: `${OUT}/tabs.png` });
  await ctx.close();
}

// Dialog: focus trap, escape, return focus
{
  const { ctx, page } = await open("/components/dialog");
  const trig = preview(page).getByRole("button", { name: "Revoke access" });
  await trig.click();
  const dlg = page.getByRole("dialog");
  await dlg.waitFor();
  await page.waitForTimeout(350);
  check("Dialog: named by its title", (await dlg.getAttribute("aria-labelledby")) !== null);
  for (let i = 0; i < 5; i++) await page.keyboard.press("Tab");
  const inside = await page.evaluate(() => !!document.activeElement?.closest("[role=dialog]"));
  check("Dialog: focus stays inside", inside);
  await page.screenshot({ path: `${OUT}/dialog.png` });
  await axe(page, "Dialog");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  check("Dialog: Escape returns focus", (await page.evaluate(() => document.activeElement?.textContent)) === "Revoke access");
  await ctx.close();
}

// Sheet
{
  const { ctx, page } = await open("/components/sheet");
  await preview(page).getByRole("button", { name: "Open record" }).click();
  await page.getByRole("dialog").waitFor();
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/sheet.png` });
  check("Sheet: opens", await page.getByRole("dialog").isVisible());
  await ctx.close();
}

// Drawer: drag to dismiss on a phone
{
  const { ctx, page } = await open("/components/drawer", { viewport: { width: 390, height: 780 }, touch: true });
  await preview(page).getByRole("button", { name: "Share proof" }).click();
  const d = page.getByRole("dialog");
  await d.waitFor();
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${OUT}/drawer-mobile.png` });
  const box = await d.boundingBox();
  const x = box.x + box.width / 2;
  const y = box.y + 12;
  await page.mouse.move(x, y);
  await page.mouse.down();
  for (let i = 1; i <= 10; i++) {
    await page.mouse.move(x, y + i * 40);
    await page.waitForTimeout(16);
  }
  await page.mouse.up();
  await page.waitForTimeout(800);
  check("Drawer: drag down dismisses", (await page.getByRole("dialog").count()) === 0);
  await ctx.close();
}

// Toast with seal
{
  const { ctx, page } = await open("/components/toast");
  await preview(page).getByRole("button", { name: "Verified toast" }).click();
  await preview(page).getByRole("button", { name: "Pending toast" }).click();
  await preview(page).getByRole("button", { name: "Neutral toast" }).click();
  await page.waitForTimeout(700);
  const n = await page.locator("[data-sonner-toast]").count();
  check("Toast: three toasts stacked", n === 3, String(n));
  await page.locator("[data-sonner-toast]").first().hover();
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/toasts.png`, clip: { x: 820, y: 480, width: 460, height: 380 } });
  await ctx.close();
}

// Tooltip on icon button via keyboard
{
  const { ctx, page } = await open("/components/icon-button", { theme: "light" });
  await preview(page).getByRole("button", { name: "Search records" }).focus();
  await page.waitForTimeout(700);
  const tip = page.getByRole("tooltip");
  check("Tooltip: shows on keyboard focus", (await tip.count()) > 0);
  await page.screenshot({ path: `${OUT}/tooltip-light.png`, clip: await clipAround(page, preview(page).getByRole("button", { name: "Search records" }), 360, 200) });
  await ctx.close();
}

// Popover in light, compact
{
  const { ctx, page } = await open("/components/popover", { theme: "light" });
  const t = preview(page).getByRole("button", { name: "Filters" });
  await t.click();
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${OUT}/popover-light.png`, clip: await clipAround(page, t, 420, 380) });
  await axe(page, "Popover");
  await ctx.close();
}

async function clipAround(page, locator, w, h) {
  const b = await locator.boundingBox();
  const vp = page.viewportSize();
  const x = Math.max(0, Math.min(b.x - w + b.width + 40, vp.width - w));
  const y = Math.max(0, Math.min(b.y - 40, vp.height - h));
  return { x, y, width: w, height: h };
}

await browser.close();
for (const r of results) console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.name}${r.detail && !r.ok ? `  (${r.detail})` : ""}`);
console.log(`\n${results.filter((r) => r.ok).length}/${results.length} passed, ${errors.length} console errors`);
for (const e of errors.slice(0, 10)) console.log("ERR", e);
process.exitCode = results.every((r) => r.ok) && errors.length === 0 ? 0 : 1;
