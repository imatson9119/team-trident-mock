/**
 * Capture full-page screenshots of every route in the static export and run
 * basic interaction checks. Requires the export to be served, e.g.:
 *   npx serve out -l 4173   then   node scripts/screenshots.mjs
 *
 * Env:
 *   BASE_URL  (default http://localhost:4173)
 *   SHOT_DIR  (default ./screenshots)
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const BASE = process.env.BASE_URL ?? "http://localhost:4173";
const OUT = process.env.SHOT_DIR ?? "./screenshots";

const routes = [
  "/",
  "/employers/",
  "/employers/recruiting/",
  "/employers/staffing/",
  "/employers/offshore/",
  "/jobseekers/",
  "/jobseekers/veterans/",
  "/jobs/",
  "/jobs/rov-technician/",
  "/about/",
  "/about/mission/",
  "/about/team/",
  "/news/",
  "/news/veteran-spotlight-marcus-miller/",
  "/faq/employers/",
  "/faq/jobseekers/",
  "/faq/offshore/",
  "/contact/",
];

const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

let failures = 0;
const fail = (msg) => {
  failures++;
  console.error(`  ✗ ${msg}`);
};

// Use the environment's preinstalled Chromium when the default download is absent.
const executablePath = process.env.CHROMIUM_PATH;
const browser = await chromium.launch(
  executablePath ? { executablePath } : undefined,
);
await mkdir(OUT, { recursive: true });

// ---------- Screenshots + console/title checks ----------
for (const vp of viewports) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const consoleErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(`${page.url()}: ${msg.text()}`);
  });
  page.on("pageerror", (err) => consoleErrors.push(`${page.url()}: ${err.message}`));

  for (const route of routes) {
    await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
    const title = await page.title();
    if (!title) fail(`${route} has an empty <title>`);
    const slug = route === "/" ? "home" : route.replaceAll("/", "-").replace(/^-|-$/g, "");
    await page.screenshot({
      path: path.join(OUT, `${vp.name}--${slug}.png`),
      fullPage: true,
    });
    console.log(`  ✓ [${vp.name}] ${route} — "${title}"`);
  }

  if (consoleErrors.length) {
    for (const e of consoleErrors) fail(`console error: ${e}`);
  }
  await context.close();
}

// ---------- Interaction checks (desktop) ----------
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

console.log("\nInteraction checks:");

// 1. Contact form: empty submit -> errors; valid submit -> success panel
await page.goto(`${BASE}/contact/`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Send message" }).click();
if ((await page.getByRole("alert").count()) === 0) {
  fail("contact form empty submit produced no inline errors");
} else console.log("  ✓ contact form shows inline validation errors");

await page.getByLabel("Full name").fill("Test Person");
await page.getByLabel("Email").fill("test@example.com");
await page.getByLabel("How can we help today?").selectOption("General Questions");
await page.getByLabel(/I agree to allow Team Trident/).check();
await page.getByRole("button", { name: "Send message" }).click();
try {
  await page.getByText("Message sent").waitFor({ timeout: 5000 });
  console.log("  ✓ contact form valid submit reaches success panel");
} catch {
  fail("contact form valid submit did not reach success panel");
}

// 2. Jobs search filters
await page.goto(`${BASE}/jobs/`, { waitUntil: "networkidle" });
const allCount = await page.locator("a[href^='/jobs/']").count();
await page.getByRole("searchbox").fill("ROV");
await page.waitForTimeout(300);
const rovCount = await page.locator("main a[href^='/jobs/']").count();
if (rovCount === 0 || rovCount >= allCount) {
  fail(`jobs search did not filter (before=${allCount}, after=${rovCount})`);
} else console.log(`  ✓ jobs search filters results (${rovCount} ROV matches)`);

// 3. FAQ accordion toggles
await page.goto(`${BASE}/faq/offshore/`, { waitUntil: "networkidle" });
const secondQ = page.getByRole("button", { name: /part-time as a trainee/i });
await secondQ.click();
if ((await secondQ.getAttribute("aria-expanded")) !== "true") {
  fail("FAQ accordion did not expand on click");
} else console.log("  ✓ FAQ accordion expands");

// 4. Cookie banner persists choice across reload
await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Accept all" }).click();
await page.reload({ waitUntil: "networkidle" });
if (await page.getByRole("dialog", { name: "Cookie preferences" }).isVisible().catch(() => false)) {
  fail("cookie banner reappeared after accepting");
} else console.log("  ✓ cookie consent persists across reload");

// 5a. Top-level menu label navigates to hub page
await page.locator("header").getByRole("link", { name: "Employers" }).click();
await page.waitForURL(/\/employers\/$/);
console.log("  ✓ top-level menu item navigates");

// 5b. Dropdown chevron opens submenu and links navigate
await page.getByRole("button", { name: "Employers submenu" }).click();
await page
  .locator("header")
  .getByRole("link", { name: /Offshore Staffing/ })
  .click();
await page.waitForURL(/employers\/offshore/);
console.log("  ✓ header dropdown navigation works");

// 6. Mobile menu opens
const mob = await browser.newContext({ viewport: { width: 390, height: 844 } });
const mpage = await mob.newPage();
await mpage.goto(`${BASE}/`, { waitUntil: "networkidle" });
await mpage.getByRole("button", { name: "Open menu" }).click();
if (!(await mpage.getByRole("dialog", { name: "Menu" }).isVisible())) {
  fail("mobile menu did not open");
} else console.log("  ✓ mobile menu opens");
await mob.close();

await ctx.close();
await browser.close();

if (failures) {
  console.error(`\n${failures} check(s) failed`);
  process.exit(1);
}
console.log(`\nAll checks passed. Screenshots in ${OUT}`);
