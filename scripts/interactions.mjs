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

// ---- Phase 3: Cipher components ----

// Hash chip copies and morphs to a check
{
  const { ctx, page } = await open("/components/hash-chip");
  await ctx.grantPermissions(["clipboard-read", "clipboard-write"], { origin: BASE });
  const chip = preview(page).getByRole("button", { name: /Copy hash/ }).first();
  await chip.click();
  await page.waitForTimeout(300);
  check("Hash chip: copied state shows check", (await chip.getAttribute("data-copied")) !== null);
  const clip = await page.evaluate(() => navigator.clipboard.readText().catch(() => ""));
  check("Hash chip: copies the full hash", clip.startsWith("0x7f3a") && clip.length > 20, clip);
  await page.screenshot({ path: `${OUT}/hash-copied.png`, clip: await clipAround(page, chip, 420, 160) });
  await ctx.close();
}

// Command palette: Ctrl+K, search by ID segment, run
{
  const { ctx, page } = await open("/components/command-palette");
  await page.keyboard.press("Control+k");
  const dlg = page.getByRole("dialog");
  await dlg.waitFor();
  check("Command palette: Ctrl+K opens", await dlg.isVisible());
  await page.keyboard.type("1003");
  await page.waitForTimeout(250);
  const opts = await dlg.getByRole("option").allTextContents();
  check("Command palette: finds a record by ID segment", opts.length >= 1 && opts.every((o) => o.includes("1003")), opts.join("|"));
  await page.screenshot({ path: `${OUT}/command-palette.png`, clip: { x: 240, y: 60, width: 800, height: 520 } });
  await axe(page, "Command palette");
  await page.keyboard.press("Enter");
  await page.waitForTimeout(300);
  check("Command palette: Enter runs and closes", (await dlg.count()) === 0 && (await preview(page).textContent()).includes("Ran: Opened"));
  await ctx.close();
}

// Data table: virtualised, sort, expand, keyboard resize
{
  const { ctx, page } = await open("/components/data-table");
  const grid = preview(page).getByRole("grid");
  check("Data table: 10,000 rows announced", (await grid.getAttribute("aria-rowcount")) === "10001");
  const rendered = await grid.locator('[role=row][aria-rowindex]').count();
  check("Data table: virtualised (few rows in the DOM)", rendered < 60, String(rendered));
  await grid.getByRole("button", { name: "Area (m²)", exact: true }).click();
  await page.waitForTimeout(200);
  const sort = await grid.locator('[role=columnheader][aria-sort="ascending"]').count();
  check("Data table: sorts ascending", sort === 1);
  const sep = grid.getByRole("separator", { name: "Resize Owner column" });
  const w0 = Number(await sep.getAttribute("aria-valuenow"));
  await sep.focus();
  await page.keyboard.press("ArrowRight");
  const w1 = Number(await sep.getAttribute("aria-valuenow"));
  check("Data table: arrow key resizes column", w1 === w0 + 16, `${w0} → ${w1}`);
  await grid.getByRole("button", { name: "Show details" }).first().click();
  await page.waitForTimeout(300);
  check("Data table: row expands", (await grid.getByRole("button", { name: /Copy hash/ }).count()) > 0);
  await grid.locator("[role=row][aria-rowindex] input[type=checkbox], [role=row][aria-rowindex] button[role=checkbox]").nth(2).click();
  await page.waitForTimeout(200);
  await page.screenshot({ path: `${OUT}/data-table.png`, clip: await clipAround(page, grid, 900, 520) });
  await grid.evaluate((el) => (el.scrollTop = el.scrollHeight));
  await page.waitForTimeout(300);
  const last = await grid.locator("[role=row][aria-rowindex]").last().getAttribute("aria-rowindex");
  check("Data table: scrolls to the last row", Number(last) >= 9990, last);
  await ctx.close();
}

// Verification flow to sealed
{
  const { ctx, page } = await open("/components/verification-flow");
  await preview(page).getByRole("button", { name: "Continue" }).click();
  await preview(page).getByRole("button", { name: "Continue" }).click();
  await preview(page).getByRole("button", { name: "Seal this record" }).click();
  await page.waitForTimeout(1600);
  check("Flow: final step shows the sealed record", (await preview(page).getByText("Verified. Owned by Jean Mukamana").count()) > 0);
  await preview(page).screenshot({ path: `${OUT}/flow-sealed.png` });
  await axe(page, "Flow sealed");
  await ctx.close();
}

// Document viewer tamper check
{
  const { ctx, page } = await open("/components/document-viewer", { theme: "light" });
  await preview(page).getByRole("button", { name: "Check for tampering" }).click();
  await page.waitForTimeout(1800);
  check("Document viewer: tamper check stamps a match", (await preview(page).getByText("Matches the registered hash").count()) > 0);
  await preview(page).screenshot({ path: `${OUT}/tamper-match.png` });
  await ctx.close();
}

// Verify by QR on a phone
{
  const { ctx, page } = await open("/components/verify-by-qr", { viewport: { width: 390, height: 844 }, touch: true });
  await preview(page).getByRole("button", { name: "Valid certificate" }).click();
  await page.waitForTimeout(1200);
  check("QR: result sheet rises with the seal", (await preview(page).getByText("Verified title").count()) > 0);
  await preview(page).screenshot({ path: `${OUT}/qr-result-mobile.png` });
  await ctx.close();
}

// App shell: collapse, and the tab bar on phones
{
  const { ctx, page } = await open("/components/app-shell", { theme: "light" });
  // The demo starts collapsed in narrow cards: expand, then collapse again.
  await page.waitForTimeout(300);
  const expand = preview(page).getByRole("button", { name: "Expand sidebar" });
  if (await expand.count()) await expand.click();
  await page.waitForTimeout(600);
  const collapse = preview(page).getByRole("button", { name: "Collapse sidebar" });
  check("App shell: sidebar expands", (await collapse.getAttribute("aria-expanded")) === "true");
  await collapse.click();
  await page.waitForTimeout(600);
  check("App shell: sidebar collapses", (await expand.getAttribute("aria-expanded")) === "false");
  await preview(page).getByRole("button", { name: /Switch product/ }).click();
  await page.getByRole("menuitem", { name: "Cipher Capital" }).click();
  await page.waitForTimeout(300);
  check("App shell: product switcher sets data-product", (await preview(page).locator("[data-product=capital]").count()) > 0);
  await page.screenshot({ path: `${OUT}/shell-collapsed.png`, clip: await clipAround(page, preview(page), 900, 600) });
  await ctx.close();
  const m = await open("/components/app-shell", { viewport: { width: 390, height: 844 }, touch: true });
  const tabs = m.page.locator("#preview nav.fixed");
  check("App shell: bottom tab bar on phones", await tabs.isVisible());
  await m.ctx.close();
}

// Activity feed live entry
{
  const { ctx, page } = await open("/components/activity-feed");
  const before = await preview(page).locator("li").count();
  await preview(page).getByRole("button", { name: "Add live entry" }).click();
  await page.waitForTimeout(500);
  check("Activity feed: live entry added at top", (await preview(page).locator("li").count()) === before + 1);
  await ctx.close();
}

// ---- Phase 4: patterns and screens ----

// Form pattern: error summary takes focus and links to fields
{
  const { ctx, page } = await open("/patterns");
  await page.getByRole("button", { name: "Add owner" }).click();
  await page.waitForTimeout(400);
  const focused = await page.evaluate(() => document.activeElement?.textContent ?? "");
  check("Patterns: error summary takes focus", focused.includes("2 things to fix"), focused.slice(0, 60));
  check("Patterns: field errors shown", (await page.locator("form").getByText("A national ID has 16 digits").count()) === 1);
  await ctx.close();
}

// Land record screen: Ctrl+K palette, tabs, toast
{
  const { ctx, page } = await open("/screens/land-record", { viewport: { width: 1440, height: 900 } });
  await page.keyboard.press("Control+k");
  await page.getByRole("dialog").waitFor();
  await page.keyboard.type("download");
  await page.keyboard.press("Enter");
  await page.waitForTimeout(600);
  check("Land screen: palette runs “Download proof” and toasts", (await page.locator("[data-sonner-toast]").count()) === 1);
  await page.getByRole("tab", { name: "Documents" }).click();
  check("Land screen: documents tab", (await page.getByRole("button", { name: "Check for tampering" }).count()) === 1);
  await page.getByRole("tab", { name: "Parcel" }).click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/screen-land-record.png` });
  await axe(page, "Land screen");
  await ctx.close();
}

// Permit flow ends pending, without the lock-in
{
  const { ctx, page } = await open("/screens/permit", { viewport: { width: 1280, height: 1000 } });
  const cont = page.getByRole("button", { name: "Continue" });
  await page.getByLabel("Parcel UPI").fill("1/02/05");
  await cont.click();
  check("Permit: invalid UPI blocks with a fix", (await page.getByText("Enter the UPI as it appears").count()) === 1);
  await page.getByLabel("Parcel UPI").fill("1/02/05/03/3417");
  await cont.click();
  await page.waitForTimeout(300);
  await cont.click();
  await page.waitForTimeout(300);
  await page.getByRole("button", { name: "Attach site plan" }).click();
  await cont.click();
  await page.waitForTimeout(300);
  await page.getByRole("button", { name: "Submit application" }).click();
  check("Permit: submit needs confirmation", (await page.getByText("Confirm the details before you submit.").count()) === 1);
  await page.getByRole("checkbox").click();
  await page.getByRole("button", { name: "Submit application" }).click();
  await page.waitForTimeout(1400);
  check("Permit: ends pending", (await page.getByText("Pending. Under review by Gasabo district.").count()) === 1);
  check("Permit: no lock-in for pending", (await page.locator('[data-animate="lock"]').count()) === 0);
  await page.screenshot({ path: `${OUT}/screen-permit-submitted.png` });
  await ctx.close();
}

// Capital dashboard and Verify on a phone
{
  const { ctx, page } = await open("/screens/capital", { viewport: { width: 1440, height: 1000 } });
  check("Capital: loans table sorted by amount", (await page.locator('[role=columnheader][aria-sort="descending"]').count()) === 1);
  await page.screenshot({ path: `${OUT}/screen-capital.png` });
  await axe(page, "Capital screen");
  await ctx.close();
  const v = await open("/screens/verify", { viewport: { width: 390, height: 844 }, touch: true });
  await v.page.waitForTimeout(3200);
  check("Verify screen: result rises after a scan", (await v.page.getByText("Verified title").count()) > 0);
  await v.page.screenshot({ path: `${OUT}/screen-verify-mobile.png` });
  await v.page.getByRole("button", { name: "Type the record ID instead" }).click();
  await v.page.waitForTimeout(500);
  check("Verify screen: typing fallback opens", await v.page.getByRole("dialog").isVisible());
  await axe(v.page, "Verify drawer");
  await v.ctx.close();
}

// ---- Phase 5: brand ----
{
  const { ctx, page } = await open("/landing", { viewport: { width: 1440, height: 900 } });
  await page.waitForTimeout(1800);
  await page.screenshot({ path: `${OUT}/landing-hero.png` });
  const price = page.locator("#pricing");
  await price.scrollIntoViewIfNeeded();
  const before = await price.locator(".cx-roll .sr-only").nth(1).textContent();
  await price.getByRole("radio", { name: "Monthly" }).click();
  await page.waitForTimeout(500);
  const after = await price.locator(".cx-roll .sr-only").nth(1).textContent();
  check("Landing: pricing toggle changes prices", before !== after, `${before} → ${after}`);
  await page.locator("#faq").getByRole("button").first().click();
  await page.waitForTimeout(400);
  check("Landing: FAQ expands", (await page.getByText("Scan the QR code or type the record ID").count()) > 0);
  await page.screenshot({ path: `${OUT}/landing-pricing.png`, clip: await clipAround(page, price.locator("ul").first(), 1280, 700) });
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
