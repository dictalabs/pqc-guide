# Compliance

The Compliance page checks your estate against regulatory cryptography requirements clause by clause. Each requirement set is a **compliance pack**: the platform ships packs for the UAE Cryptographic Regulation and the Saudi NCA National Cryptographic Standards (NCS-2:2025), and you can import additional packs. Use this page to see which assets fail which clause and why, to download regulator-ready reports, and to build the complete assessment package for a client or auditor.

## Accessing Compliance

From the sidebar, under **Results**, select **Compliance**.

- **Required permission:** `compliance.view`. Importing a pack also requires `compliance.create`; the **Assessment package** requires `compliance.view` and `findings.view`.

![Compliance](assets/img/user-guide/compliance.png)

## Built-in compliance packs

| Pack | Regulator | Clauses | Target |
|---|---|---|---|
| **UAE Category 1 (Government & Critical Infrastructure)** | UAE | 12 | 85 % |
| **UAE Category 2 (General / Commercial Entities)** | UAE | 9 | 75 % |
| **KSA NCS Moderate (128-bit)** | NCA (Saudi Arabia) | 13 | 100 % |
| **KSA NCS Advanced (256-bit)** | NCA (Saudi Arabia) | 13 | 100 % |

Clauses cover TLS versions and cipher suites, key sizes, forbidden algorithms, certificates, SSH and post-quantum (hybrid) key exchange — for example *RSA keys at least 3072 bits* (UAE Category 1) or *Only TLS_AES_256_GCM_SHA384 for TLS 1.3* (KSA NCS Advanced).

!!! note "What is evaluated"
    Packs check network services — TLS, SSH and IPsec endpoints. They use the **latest completed network or OT scan of every target**. Repositories, PCAP captures and artifacts are evaluated against your own [compliance profiles](settings/compliance_profiles.md) instead.

## Pack cards

The top of the page shows one card per pack: regulator and version (for example *NCA (Saudi Arabia) · v2025.1*), the pack name, the current compliance percentage, the status, and *target 100% · 13 clauses*. Select a card to open its results below.

| Status | Meaning |
|---|---|
| **On track** | The current percentage meets or exceeds the target. |
| **Monitor** | Below target, but at least 70 % of it. |
| **At risk** | Below 70 % of the target. |
| **Not evaluated** | No asset has data this pack can check yet. |

## Read the pack results

The results panel shows the pack details (regulator, version, **built-in** or **imported**, source) and four tiles:

| Tile | Meaning |
|---|---|
| **Compliant** | Compliant assets as a percentage of the assets that could be evaluated, with the target. |
| **Compliant assets** | Assets that fail no clause. |
| **Non-compliant** | Assets that fail at least one clause. |
| **No data** | Assets whose scan holds no data for any clause in the pack. They are not counted in the percentage. |

An asset is compliant only when **no clause fails** and at least one clause could be checked. One failing endpoint fails the whole asset — for example, a host whose port 443 is strong but whose port 8443 still offers TLS 1.0 is non-compliant.

**Example:** 8 assets scanned, 5 compliant, 2 non-compliant, 1 with no data → **Compliant** shows `71.43%` (5 of 7 evaluated). Against a target of 85 % the pack is at **Monitor**.

### Clauses

The **Clauses** table lists every requirement with its **Clause** reference, **Requirement**, **Severity** and the number of assets that **Pass**, **Fail** or have **No data**. Select a requirement to expand it: you see the clause description (when the pack provides one) and each failing asset with the evidence, for example:

> `app.example.com` — `tls:443` TLS 1.0 · below TLS 1.2

!!! tip
    The expanded clause lists failing assets from the asset page currently shown below. If it says *No failing assets on this page.*, move to another page of **Assets** or filter by **Non-compliant**.

### Assets

**Assets (n)** lists every evaluated target with the number of failed clauses, the scan date and a status of **Compliant**, **Non-compliant** or **No data**. Use **Asset status** (**All assets**, **Compliant**, **Non-compliant**, **No data**) to filter; **Previous** and **Next** page through long lists.

Select an asset to see each clause marked **Pass**, **Fail** or **No data**, with the evidence for failures and a note when a clause could not be checked (for example *No SSH service in the scan.*). When open findings support the failures, **View *n* related findings** opens them on the [Findings](findings.md) page.

!!! warning "No data is not a pass"
    **No data** means the scan could not see that part of the asset — for example, no SSH service was reachable. Check that the scan covered the right ports before reporting the asset as compliant.

## Download reports

| Button | File | Content |
|---|---|---|
| **Crypto inventory** | PDF | Protocols, cipher suites, certificates, key exchange and PQC support per asset. |
| **Quantum risk and action plan** | PDF | Harvest-now-decrypt-later exposure and actions from open findings. |
| **Report (PDF)** (in the pack results) | PDF | Clause-by-clause results for the selected pack, with the changes required. |

While a report is generated the button shows **Preparing...**. All three use your organization's [report branding](settings/branding.md).

## Assessment package

The assessment package is one ZIP with everything an assessment hands over.

1. Select **Assessment package**.

    ![Assessment package dialog](assets/img/user-guide/compliance--assessment-package.png)

2. Under **Compliance reports**, select the packs to include. Active packs are selected by default.
3. Under **Also include**, keep or clear **CBOMs (latest per scanned asset)** and **Open findings (CSV)**.
4. Select **Download ZIP**. The button shows **Building...** until the file is ready, then *Assessment package downloaded* appears.

| File | Content |
|---|---|
| `README.txt` | What is inside and summary counts. |
| `manifest.json` | Size and SHA-256 checksum of every file, so the recipient can verify nothing was changed. |
| `01-crypto-inventory.pdf`, `02-quantum-risk-and-action-plan.pdf` | The two reports above. |
| `03-compliance-<pack>.pdf` | One clause-by-clause report per selected pack. |
| `04-remediation-plan.pdf` / `.csv` | Ordered actions built from the open findings (wave 1 configuration to wave 5 OT/vendor). |
| `05-open-findings.csv` | Every open finding (if included). |
| `cbom/*.json` | CycloneDX 1.7 CBOM of every scanned subject (if included). |

## Import a pack

1. Select **Import pack** and choose a `.yaml`, `.yml` or `.json` file of up to 256 KB.
2. The pack is checked and, if valid, *Pack created* appears and its card is selected.

Importing a pack with the same key and a **newer** version upgrades it (*Pack upgraded*). The import is refused when the version is not newer than the installed one, when the pack name is already used by another profile, or when it would replace a built-in pack. To remove an imported pack, delete it in [Compliance Profiles](settings/compliance_profiles.md) (requires `compliance.delete`).

## Compliance in each scan report

Every completed scan report — **Scanner**, **DevOps Analysis**, **PCAP Insights**, **Artifacts** and **Hosts** — has a **Compliance** section (with `compliance.view`). It opens with a verdict, for example *Not compliant: fails 1 of 3 applicable profiles.*, and lists every pack and profile with **Pass**, **Fail**, **No data** or **Not applicable** and a one-line reason:

> **KSA NCS Moderate (128-bit)** — Fail — Fails 1 of 13 clauses: 4-2-1, 4-2-2 TLS 1.2 or later only

Expand a row to see each **Requirement**, its **Result** and **Why**. Packs show as **Not applicable** for repositories, captures, artifacts and hosts because they check network services only. **Compliance PDF** downloads this section as a report, and **View findings** opens the scan's findings.

The **Scanner** scan history, **DevOps Analysis** repository list and **PCAP Insights** file list show the same result as a badge — for example `2/3 passed`, or `n/a` when no profile applies. Hover over it to see which profiles passed and failed.

![Scan compliance section](assets/img/user-guide/compliance--scan-report.png)

## Good practice

- Choose the pack that matches the entity: UAE Category 1 or 2; KSA Moderate or Advanced by data sensitivity.
- Review **No data** results before handover, and rescan after remediation — results reflect the latest scan of each target.
- Send the assessment package encrypted, to named recipients only.

## Next step

Plan the fixes for failing clauses in [Remediation](remediation.md), or brand your reports in [Branding](settings/branding.md).
