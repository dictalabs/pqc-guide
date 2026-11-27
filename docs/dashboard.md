# Dashboard

The Dashboard summarises your organisation's post-quantum readiness across every scan, repository, traffic capture and artifact. It is the best place to answer three questions: *How ready are we?*, *Are we compliant?* and *What should we fix first?*

## Accessing Dashboard

From the sidebar, select **Dashboard**. It is also the page that opens after you sign in.

- The Dashboard shows data only after at least one scan, PCAP upload or artifact analysis has completed. If it is empty, start with [Getting Started → Your first scan](getting_started.md#your-first-scan).

![Dashboard](assets/img/user-guide/dashboard-full.png)

The page is made of the following panels, from top to bottom:

| Panel | Answers the question |
|---|---|
| **Dashboard Insights** (time range) | Which period am I looking at? |
| **PQC Readiness Score** | How ready is the organisation overall? |
| **Compliance progress** | Are we meeting our regulatory targets? |
| **Industrial (OT) Devices** | How exposed are our industrial systems? |
| **Crypto Protocol Usage Heatmap** | Which protocol versions are used, and where? |
| **Top Weak Algorithms** | Which weak algorithms appear most often? |
| **Recent Scan Results** | What was scanned recently and how did it score? |
| **Recommendations** | What should we do next? |
| **Monitoring** | Is our posture improving week by week? |

## Choose the time range

Use the time range selector in the top-right corner (default **Last 7 days**) to change the period covered by trend-based widgets — the readiness score, heatmap, weak algorithms and recent scans.

!!! note "Compliance is not time-filtered"
    Compliance progress always reflects the latest compliance evaluation. Changing the time range does not change it. A banner on the page — *Compliance data is independent of the time filter* — reminds you of this.

**Tip:** use a short range (for example 7 days) to see the effect of recent remediation, and a longer range to see the overall picture.

## PQC Readiness Score

The large gauge shows the organisation's average **PQC Readiness Score** out of 10 across all scored assets in the selected period. Select the **ⓘ** icon next to the title for a short explanation.

Below the gauge:

| Metric | Meaning | Example |
|---|---|---|
| **Total assets** | Number of scanned assets included in the score. | `3` — three targets were scored in the period. |
| **Weak protocols** | Share of assets using weak or deprecated protocols. | |
| **Compliant assets** | Share of assets that meet the active compliance profiles. | |
| **Quantum-Ready** | Share of assets scoring **8.0 or higher**. | |
| **Transition-Ready** | Share of assets scoring **5.0 – 7.9**. | |
| **Critical Risk** | Share of assets scoring **below 5.0**. | |

**How to read it**

- A score of **8 or more** means most of your estate already uses post-quantum or hybrid algorithms.
- A score between **5 and 8** is typical for well-configured classical systems (TLS 1.3, ECDHE): secure today, but quantum-vulnerable.
- A score **below 5** means weak or insecure algorithms are still in use (for example RSA key exchange, SHA-1, 3DES). Start there.

Select **View Recommendations** to jump to the prioritised actions at the bottom of the page.

## Compliance progress

Each [compliance profile](settings/compliance_profiles.md) and compliance rule pack (for example a UAE or KSA pack) is shown as a progress bar. The value reads **passed/evaluated · current% (target%)**, for example:

> **UAE Category 2 (General / Commercial Entities)** — `5/6 · 83.33% (target 75%)`

- `5/6` — 5 of the 6 evaluated scans or assets pass.
- **83.33%** — the current pass rate.
- **target 75%** — the pass rate the profile requires.
- **Green** bar — the current value meets or exceeds the target.
- **Red** bar — the organisation is below the target.

Under each bar a short line says exactly what was counted. There are two kinds:

| Kind | What is counted | Passes when |
|---|---|---|
| **Compliance profile** (created in Settings) | Every completed scan — network, repository, pull request and PCAP. | The scan contains at least one of the profile's required items **and**, if a minimum PQC score is set, reaches that score. |
| **Compliance rule pack** (for example UAE, KSA) | Each target once, using its latest network or OT scan. Targets without TLS, SSH or IPsec data are not counted. | The asset meets **every** clause of the pack. |

Rule packs also show a **Clause details** link that opens the [Compliance](compliance.md) page, where you can see which clause failed for which asset. To see why a single scan passes or fails, open the scan report — see [Compliance in the scan report](scanner/scan_history.md#compliance).

If a bar says *Not computed yet; it updates after the next completed scan*, no evaluation has run since the profile was created.

## Industrial (OT) Devices

Summarises OT evidence from traffic captures and OT-safe scans. The line in the top-right corner shows where the data comes from, for example *From 3 traffic capture(s) and 2 OT-safe scan(s)*.

| Tile | Meaning | Why it matters |
|---|---|---|
| **OT devices found** | Distinct industrial devices observed. | Your OT inventory as seen on the network. |
| **Devices accepting plaintext** | Devices that accept unencrypted industrial protocols. | Anyone on the network can read or alter these commands. |
| **OT traffic in plaintext** | Percentage of OT sessions with no encryption. | The lower, the better. |
| **Need RSA/ECC migration** | Devices whose certificates or policies rely on quantum-vulnerable RSA/ECC. | These need a PQC migration plan. |

Two links take you further:

- **View OT traffic in PCAP Insights** — opens [PCAP Insights](pcap_insights.md) with the industrial protocol details.
- **Run an OT-safe scan** — opens the [OT-safe Scan](scanner/ot_safe_scan.md) form.

## Crypto Protocol Usage Heatmap

![Heatmap and top weak algorithms](assets/img/user-guide/dashboard--ot-heatmap.png)

Shows how many assets use each protocol version (rows, for example **TLS 1.3**, **SSH v2**) per service type (columns: **API Servers**, **Databases**, **Auth Services**, **Infra Services**, **VPN Services**, **Mail Servers**, **CDN**, **Monitoring**). Highlighted cells contain at least one asset; the number is the asset count.

Use the heatmap to spot outdated protocol versions in a particular part of your infrastructure — for example TLS 1.0 still enabled on mail servers.

## Top Weak Algorithms

Lists the weak or quantum-vulnerable algorithms found most often, with the protocol they were found in and how many times — for example *ECDH (all curves) classified as insecure* or *Diffie-Hellman classified as insecure*. Each entry names the scoring profile rule that flagged it.

Fixing the top entries usually raises the organisation score the most.

## Recent Scan Results

![Recent scan results and recommendations](assets/img/user-guide/dashboard--recent.png)

The latest scans, each showing:

- **Target** — domain or IP address.
- **Scan type and time** — `basic` for a standard scan or `ot` for an OT-safe scan.
- **Score** — PQC Readiness Score out of 10, or `N/A` when no cryptography was observed.
- **Protocols** — protocols detected (for example *TLS 1.3, SSH v2*).
- **Issues** — number of weaknesses found.

Open the full report from [Scan History & Reports](scanner/scan_history.md).

## Recommendations

Prioritised, plain-language actions generated from your findings. Each recommendation has:

- a **title** — what to do, for example *Strengthen SSH configurations*;
- a **description** — why, with the number of affected assets, for example *1 assets have SSH weaknesses. Consider updating to Ed25519 keys and modern KEX algorithms*;
- a **benefit** — what you gain, for example *Improves SSH security posture and prepares for PQC SSH standards*.

Recommendations are colour-coded by urgency: red for quantum-vulnerable or insecure primitives, amber for hardening actions.

## Monitoring

At the bottom of the Dashboard, two panels summarise [Monitoring](monitoring.md). They appear only if you have `monitoring.view`.

![Monitoring panels on the Dashboard](assets/img/user-guide/dashboard--monitoring.png)

| Panel | What it shows |
|---|---|
| **Open findings, last 30 days** | A trend line of open findings per day. A falling line means fixes are landing faster than new issues appear. Select **Monitoring** to open the full page. |
| **Changes this week** | Three counters for the last 7 days: **New** (new weaknesses), **Came back** (weaknesses that were fixed but reappeared) and **Fixed**. Below them are the latest events, for example *Certificate expiring: …*, with their severity. |
| **Next run** | The next scheduled scan, its target and when it runs. If none exist you see *No scheduled scans.* with a **Create one** link. |

If a schedule failed on its last run, a red line says how many, for example *1 schedule(s) failed on their last run.* Open [Monitoring](monitoring.md) to see why.

