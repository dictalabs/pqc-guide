# QuantumShield — Documentation

**Post-Quantum Cryptography Readiness**

User Guide (single guide covering every module), built with [MkDocs Material](https://squidfunk.github.io/mkdocs-material/) and published to GitHub Pages.

## Preview locally

```bash
pip install -r requirements.txt
mkdocs serve          # http://127.0.0.1:8000
```

## Publish

Every push to `main` runs `.github/workflows/deploy-docs.yml`, which builds the site with `--strict` and publishes it to the `gh-pages` branch, which GitHub Pages serves at https://dictalabs.github.io/pqc-guide/.

Pages source: **Settings → Pages → Deploy from a branch → `gh-pages` / root**. To publish manually: `mkdocs gh-deploy --force`.

## Refresh screenshots

Screenshots are captured from the live app with Playwright. Credentials are read from environment variables only — never commit them.

```powershell
cd scripts
npm install
npx playwright install chromium
$env:PQC_URL="https://pqc.dictalabs.com"; $env:PQC_USER="<user>"; $env:PQC_PASS="<password>"
npm run screenshots                    # everything
$env:PQC_ONLY="dashboard"; npm run screenshots   # one page
```

Use a dedicated demo account with demo data, so no customer data appears in screenshots.

## Writing conventions

- One page = one topic: **task** (how to), **concept** (why / what) or **reference** (tables).
- Every module page has an **Accessing <Module>** section (how to open it + required permissions).
- UI labels in **bold**, exactly as shown on screen. Permissions in `code`.
- Second person, present tense, active voice.

## Structure

```
docs/
  index.md               overview, accessing, login, interface
  getting_started.md     key concepts + first scan + setup order
  dashboard.md
  scanner/               standard scan, OT-safe scan, history & reports
  devops_analysis.md  pcap_insights.md  ot_artifacts.md  reports.md
  access_management/     users, roles & permissions (+ permissions reference)
  settings/              protocol & scoring, compliance, algorithm, api keys
  user_profile.md  faq.md  glossary.md
internal/
  release-notes.md       internal only — not published
```
