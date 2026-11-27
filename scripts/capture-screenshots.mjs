// Captures documentation screenshots (and page text for writers) from the PQC Scanner web app.
//
// Usage (PowerShell):
//   $env:PQC_URL="https://pqc.dictalabs.com"; $env:PQC_USER="..."; $env:PQC_PASS="..."
//   npm run screenshots
//
// Credentials are read from environment variables only — never commit them.
// Output:
//   ../docs/assets/img/<section>/<name>.png   screenshots used by the docs
//   ./_capture/<name>.txt                      visible page text (writer reference, git-ignored)

import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const IMG = path.resolve(here, "../docs/assets/img");
const TXT = path.resolve(here, "_capture");

const BASE = (process.env.PQC_URL || "https://pqc.dictalabs.com").replace(/\/$/, "");
const USER = process.env.PQC_USER;
const PASS = process.env.PQC_PASS;
const ONLY = process.env.PQC_ONLY; // optional: "flows", one name, or comma-separated names/prefixes
const ONLY_LIST = ONLY && ONLY !== "flows" ? ONLY.split(",").map((x) => x.trim()) : null;
const wanted = (n) => !ONLY_LIST || ONLY_LIST.some((x) => n === x || n.startsWith(x));

if (!USER || !PASS) {
  console.error("Set PQC_USER and PQC_PASS environment variables.");
  process.exit(1);
}

const PAGES = [
  { name: "dashboard", section: "user-guide", route: "/" },
  { name: "scanner", section: "user-guide", route: "/scanner" },
  { name: "devops", section: "user-guide", route: "/devops-analysis" },
  { name: "pcap", section: "user-guide", route: "/pcap-analyzer" },
  { name: "ot-artifacts", section: "user-guide", route: "/artifacts" },
  { name: "artifacts", section: "user-guide", route: "/artifacts" },
  { name: "hosts", section: "user-guide", route: "/hosts" },
  { name: "monitoring", section: "user-guide", route: "/monitoring" },
  { name: "assets", section: "user-guide", route: "/", nav: "Assets" },
  { name: "findings", section: "user-guide", route: "/findings" },
  { name: "remediation", section: "user-guide", route: "/remediation" },
  { name: "compliance", section: "user-guide", route: "/compliance" },
  { name: "integrations", section: "user-guide", route: "/integrations" },
  { name: "my-profile", section: "user-guide", route: "/my-profile" },
  { name: "access-management", section: "admin-guide", route: "/access-management" },
  { name: "settings", section: "admin-guide", route: "/settings" },
];

const HIDE_TOASTS = `
  [data-sonner-toaster], [aria-label^="Notifications"] li, [role="status"] { display:none !important; }
`;

// The app scrolls inside an inner container; unroll it so full-page shots include everything.
// Strategy: grow the viewport to fit the tallest inner scroll container (the layout is h-screen).
async function unrollScroll(page) {
  const extra = await page.evaluate(() => {
    let max = 0;
    for (const el of document.querySelectorAll("main, main *, [class*='overflow']")) {
      const s = getComputedStyle(el);
      if (/(auto|scroll)/.test(s.overflowY)) max = Math.max(max, el.scrollHeight - el.clientHeight);
    }
    return max;
  });
  const h = Math.min(900 + extra + 40, 12000);
  await page.setViewportSize({ width: 1440, height: h });
  await page.waitForTimeout(800);
}

async function resetViewport(page) {
  await page.setViewportSize({ width: 1440, height: 900 });
}

async function settle(page) {
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.waitForTimeout(1500);
}

async function shoot(page, section, name) {
  fs.mkdirSync(path.join(IMG, section), { recursive: true });
  fs.mkdirSync(TXT, { recursive: true });
  await page.addStyleTag({ content: HIDE_TOASTS });
  // viewport shot (what the user sees first)
  await page.screenshot({ path: path.join(IMG, section, `${name}.png`) });
  // full shot (entire page content)
  await unrollScroll(page);
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(IMG, section, `${name}-full.png`), fullPage: true });
  const text = await page.locator("main").innerText().catch(() => page.innerText("body"));
  fs.writeFileSync(path.join(TXT, `${name}.txt`), text);
  await resetViewport(page);
  // /assets is served as a static folder by the web server, so it can't be reloaded directly.
  if (!new URL(page.url()).pathname.startsWith("/assets")) await page.reload();
  await settle(page);
  console.log("  ✓", `${section}/${name}`);
}

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();

// Login
await page.goto(`${BASE}/login`);
await settle(page);
if (!ONLY) await shoot(page, "getting-started", "login");
await page.getByLabel(/email or username/i).or(page.getByPlaceholder(/username/i)).first().fill(USER);
await page.locator('input[type="password"]').fill(PASS);
await page.getByRole("button", { name: /^login$/i }).click();
await page.waitForURL((u) => !u.pathname.startsWith("/login"), { timeout: 20000 });
await settle(page);

for (const p of PAGES) {
  if (ONLY && (ONLY === "flows" || !wanted(p.name))) continue;
  console.log(p.route);
  await page.goto(BASE + p.route);
  await settle(page);
  if (p.nav) { await page.getByRole("link", { name: p.nav, exact: true }).first().click(); await settle(page); }
  await shoot(page, p.section, p.name);

  // Capture every tab on the page
  const tabs = page.getByRole("tab");
  const count = await tabs.count();
  const labels = [];
  for (let i = 0; i < count; i++) labels.push((await tabs.nth(i).innerText()).trim());
  for (const label of labels) {
    if (!label) continue;
    const tab = page.getByRole("tab", { name: label, exact: true }).first();
    if (!(await tab.isVisible().catch(() => false))) continue;
    await tab.click();
    await settle(page);
    await shoot(page, p.section, `${p.name}--${slug(label)}`);
    // re-select the same tab after reload is not needed; next loop clicks its own tab
  }
}

// ---------------------------------------------------------------------------
// Flows: dialogs, detail views and button-style sub-tabs that need a click first.
// Each flow opens a route, performs one action, then captures (no reload before shot).
// ---------------------------------------------------------------------------
const btn = (name) => (page) => page.getByRole("button", { name, exact: true }).first().click();
const text = (t) => (page) => page.getByText(t, { exact: true }).first().click();

const ART = process.env.PQC_ARTIFACT || "LocalSend-1.19.0-windows-x86-64.exe";
const openArt = async (page) => { await text(ART)(page); await settle(page); };
const scrollTo = (t) => async (page) => { await page.getByText(t).first().scrollIntoViewIfNeeded(); };

const FLOWS = [
  { name: "dashboard--recommendations", section: "user-guide", route: "/", act: btn("View Recommendations") },
  { name: "scanner--ot-safe", section: "user-guide", route: "/scanner", act: text("OT-safe") },
  { name: "scanner--history", section: "user-guide", route: "/scanner", act: text("Scan History") },
  { name: "scanner--result", section: "user-guide", route: "/scanner", act: btn("View") },
  { name: "devops--add-repo", section: "user-guide", route: "/devops-analysis", act: btn("Add Repository") },
  { name: "devops--details", section: "user-guide", route: "/devops-analysis", act: btn("See Details") },
  { name: "ot-artifacts--details", section: "user-guide", route: "/artifacts", act: text(ART) },
  { name: "my-profile--password", section: "user-guide", route: "/my-profile", act: btn("Update Password") },
  { name: "access-management--add-user", section: "admin-guide", route: "/access-management", act: btn("Add User") },
  { name: "access-management--view-user", section: "admin-guide", route: "/access-management", act: btn("View") },
  {
    name: "access-management--add-role", section: "admin-guide", route: "/access-management",
    act: async (page) => { await page.getByText("Roles & Permissions", { exact: true }).first().click(); await settle(page); await btn("Add Role")(page); },
  },
  {
    name: "access-management--view-role", section: "admin-guide", route: "/access-management",
    act: async (page) => { await page.getByText("Roles & Permissions", { exact: true }).first().click(); await settle(page); await btn("View")(page); },
  },
  { name: "settings--scoring", section: "admin-guide", route: "/settings", act: text("Protocol & Scoring") },
  { name: "settings--compliance", section: "admin-guide", route: "/settings", act: text("Compliance Profiles") },
  { name: "settings--algorithm", section: "admin-guide", route: "/settings", act: text("Algorithm") },
  { name: "settings--api-keys", section: "admin-guide", route: "/settings", act: text("API Keys") },

  // --- second pass: forms, deeper report sections, packet details, CBOM history ---
  { name: "settings--api-keys-generate", section: "admin-guide", route: "/settings",
    act: async (page) => { await text("API Keys")(page); await settle(page); await btn("Generate API Key")(page); } },
  { name: "settings--scoring-add", section: "admin-guide", route: "/settings",
    act: async (page) => { await btn("Add Scoring Profile")(page); } },
  { name: "settings--scoring-view", section: "admin-guide", route: "/settings",
    act: async (page) => { await text("Default Scoring Profile")(page); } },
  { name: "settings--compliance-add", section: "admin-guide", route: "/settings",
    act: async (page) => { await text("Compliance Profiles")(page); await settle(page); await btn("Add Compliance Profile")(page); } },
  { name: "settings--compliance-view", section: "admin-guide", route: "/settings",
    act: async (page) => { await text("Compliance Profiles")(page); await settle(page); await text("UAE Category 1 (Government & Critical Infrastructure)")(page); } },
  { name: "settings--algorithm-add", section: "admin-guide", route: "/settings",
    act: async (page) => { await text("Algorithm")(page); await settle(page); await btn("Add Algorithm Standards")(page); } },
  { name: "settings--algorithm-category", section: "admin-guide", route: "/settings",
    act: async (page) => { await text("Algorithm")(page); await settle(page); await text("Cipher Suites (TLS/SSL)")(page); } },
  { name: "devops--add-repo-private", section: "user-guide", route: "/devops-analysis",
    act: async (page) => {
      await btn("Add Repository")(page); await settle(page);
      await page.getByRole("dialog").getByRole("combobox").nth(1).click();
      await page.getByRole("option", { name: "Private" }).click();
      await page.getByRole("dialog").getByText("Scheduled", { exact: false }).first().click().catch(() => {});
    } },
  { name: "scanner--result-export", section: "user-guide", route: "/scanner",
    act: async (page) => { await btn("View")(page); await settle(page); await page.getByRole("button", { name: /Export Report/ }).first().click(); } },
  { name: "scanner--result-cbom", section: "user-guide", route: "/scanner",
    act: async (page) => { await btn("View")(page); await settle(page); await page.getByRole("button", { name: /Export Report/ }).first().click(); await page.getByRole("button", { name: /^CBOM$/ }).first().click(); } },
  { name: "scanner--result-tls", section: "user-guide", route: "/scanner",
    act: async (page) => { await btn("View")(page); await settle(page); await page.getByText("SSL TLS Overview").first().scrollIntoViewIfNeeded(); } },
  { name: "scanner--result-protocols", section: "user-guide", route: "/scanner",
    act: async (page) => { await btn("View")(page); await settle(page); await page.getByText("SSL TLS Protocols").first().scrollIntoViewIfNeeded(); } },
  { name: "scanner--result-ssh", section: "user-guide", route: "/scanner",
    act: async (page) => { await btn("View")(page); await settle(page); await page.getByText("SSH Security Analysis").first().scrollIntoViewIfNeeded(); } },
  { name: "scanner--result-weaknesses", section: "user-guide", route: "/scanner",
    act: async (page) => { await btn("View")(page); await settle(page); await page.getByText("Overall Weaknesses").first().scrollIntoViewIfNeeded(); } },
  { name: "pcap--ot", section: "user-guide", route: "/pcap-analyzer",
    act: async (page) => { await page.getByText("Industrial (OT) Protocols").first().scrollIntoViewIfNeeded(); } },
  { name: "pcap--flows", section: "user-guide", route: "/pcap-analyzer",
    act: async (page) => { await page.getByText("Network Flow Analysis").first().scrollIntoViewIfNeeded(); } },
  { name: "pcap--packet", section: "user-guide", route: "/pcap-analyzer",
    act: async (page) => {
      const row = page.locator("table").last().locator("tbody tr").first();
      await row.scrollIntoViewIfNeeded();
      await row.locator("button").last().click();
    } },
  { name: "ot-artifacts--findings", section: "user-guide", route: "/artifacts",
    act: async (page) => { await text(ART)(page); await settle(page); await page.getByText(/^Findings \(/).first().scrollIntoViewIfNeeded(); } },
  { name: "ot-artifacts--cbom-history", section: "user-guide", route: "/artifacts",
    act: async (page) => { await text(ART)(page); await settle(page); await page.getByText("CBOM history").first().scrollIntoViewIfNeeded(); } },
  { name: "dashboard--ot-heatmap", section: "user-guide", route: "/",
    act: async (page) => { await page.getByText("Crypto Protocol Usage Heatmap").first().scrollIntoViewIfNeeded(); } },
  { name: "dashboard--recent", section: "user-guide", route: "/",
    act: async (page) => { await page.getByText("Recent Scan Results").first().scrollIntoViewIfNeeded(); } },
  // --- modules added in the November 2026 release ---
  { name: "artifacts--binary", section: "user-guide", route: "/artifacts",
    act: async (page) => { await openArt(page); await page.getByText(/^Executables and libraries \(/).first().evaluate((el) => el.scrollIntoView({ block: "start" })); } },
  { name: "artifacts--signing", section: "user-guide", route: "/artifacts",
    act: async (page) => { await openArt(page); await page.getByRole("tab", { name: /Signing/ }).or(page.getByRole("button", { name: /^Signing/ })).first().click(); await settle(page); await page.getByText(/^Executables and libraries \(/).first().evaluate((el) => el.scrollIntoView({ block: "start" })); } },
  { name: "assets--details", section: "user-guide", route: "/", nav: "Assets",
    act: async (page) => { await text("google.com")(page); await settle(page); await scrollTo(/Open findings/)(page); } },
  { name: "assets--import", section: "user-guide", route: "/", nav: "Assets", act: btn("Import CSV") },
  { name: "compliance--assessment-package", section: "user-guide", route: "/compliance", act: btn("Assessment package") },
  { name: "compliance--scan-report", section: "user-guide", route: "/scanner",
    act: async (page) => { await btn("View")(page); await settle(page); await page.getByRole("dialog").getByText("Compliance", { exact: true }).first().scrollIntoViewIfNeeded(); } },
  { name: "dashboard--monitoring", section: "user-guide", route: "/", act: scrollTo("Changes this week") },
  { name: "findings--detail", section: "user-guide", route: "/findings",
    act: async (page) => { await page.getByRole("tab", { name: "All findings" }).click(); await settle(page);
      await page.locator("table tbody tr").first().locator("button, a").first().click(); await settle(page);
      const h = page.getByRole("button", { name: /How to fix/ }); if (await h.count()) await h.first().click(); } },
  { name: "hosts--add", section: "user-guide", route: "/hosts", act: btn("Add host") },
  { name: "integrations--webhook", section: "user-guide", route: "/integrations",
    act: async (page) => { await scrollTo("Security tools (SIEM, ticketing, webhooks)")(page); await page.getByRole("button", { name: /Webhook/ }).first().click(); } },
  { name: "monitoring--new-schedule", section: "user-guide", route: "/monitoring", act: btn("New schedule") },
  { name: "remediation--task", section: "user-guide", route: "/remediation",
    act: async (page) => { await page.getByText(/^Remove broken/).first().click(); } },
  { name: "settings--branding", section: "admin-guide", route: "/settings", act: text("Branding") },
];

async function shootNoReload(page, section, name, full = true) {
  fs.mkdirSync(path.join(IMG, section), { recursive: true });
  await page.addStyleTag({ content: HIDE_TOASTS });
  await page.screenshot({ path: path.join(IMG, section, `${name}.png`) });
  const dialog = page.getByRole("dialog");
  const isDialog = await dialog.isVisible().catch(() => false);
  const t = isDialog ? await dialog.innerText() : await page.locator("main").innerText().catch(() => "");
  fs.writeFileSync(path.join(TXT, `${name}.txt`), t);
  if (full && !isDialog) {
    await unrollScroll(page);
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(IMG, section, `${name}-full.png`), fullPage: true });
    await resetViewport(page);
  }
  console.log("  ✓", `${section}/${name}${isDialog ? " (dialog)" : ""}`);
}

for (const f of FLOWS) {
  if (ONLY && ONLY !== "flows" && !wanted(f.name)) continue;
  if (!ONLY && process.env.PQC_SKIP_FLOWS) continue;
  try {
    await page.goto(BASE + f.route);
    await settle(page);
    if (f.nav) { await page.getByRole("link", { name: f.nav, exact: true }).first().click(); await settle(page); }
    await f.act(page);
    await settle(page);
    await shootNoReload(page, f.section, f.name);
  } catch (e) {
    console.log("  ✗", f.name, "-", e.message.split("\n")[0]);
  }
}

await browser.close();
console.log("Done.");
