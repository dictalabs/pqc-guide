# Compliance

The Compliance page checks your estate against regulatory cryptography requirements clause by clause. Each requirement set is a **compliance pack**: the platform ships packs for the UAE Cryptographic Regulation and the Saudi NCA National Cryptographic Standards (NCS-2:2025), and you can import more packs or create one from a regulation. Use this page to see which assets fail which clause and why, to download regulator-ready reports, and to build the complete assessment package for a client or auditor.

## Accessing Compliance

From the sidebar, under **Results**, select **Compliance**.

- **Required permission:** `compliance.view`. Importing a pack, or creating and publishing one from a document, also requires `compliance.create`. Deleting a draft requires `compliance.delete`; the **Assessment package** requires `compliance.view` and `findings.view`.

![Compliance](assets/img/user-guide/compliance.png)

## Compliance packs and profiles

A **compliance pack** checks a regulation or standard clause by clause. A **compliance profile** is your own simpler check, based on required items, a minimum PQC Readiness Score, or both. They are separate, and neither contains the other.

The results on this page are for **packs**. For profile results, use the Dashboard or the report. Create profiles in [Settings](settings/compliance_profiles.md), where the list includes both packs and profiles. See the [full comparison](getting_started.md#compliance-packs-and-profiles).

## Built-in compliance packs

| Pack | Regulator | Clauses | Target |
|---|---|---|---|
| **UAE Category 1 (Government & Critical Infrastructure)** | UAE | 12 | 85 % |
| **UAE Category 2 (General / Commercial Entities)** | UAE | 9 | 75 % |
| **KSA NCS Moderate (128-bit)** | NCA (Saudi Arabia) | 13 | 100 % |
| **KSA NCS Advanced (256-bit)** | NCA (Saudi Arabia) | 13 | 100 % |

Clauses cover TLS versions and cipher suites, key sizes, forbidden algorithms, certificates, SSH and post-quantum (hybrid) key exchange — for example *RSA keys at least 3072 bits* (UAE Category 1) or *Only TLS_AES_256_GCM_SHA384 for TLS 1.3* (KSA NCS Advanced).

!!! note "What is evaluated"
    The percentages and asset lists on this page use the **latest completed network or OT scan of every target**. They do not include artifacts, hosts or imported CBOMs, which show pack results in [their own reports](#compliance-in-each-scan-report).

    Packs do not apply to repository, pull request or PCAP results. Use your own [compliance profiles](settings/compliance_profiles.md) for these.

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

## Create a pack from a document

**Packs from documents** finds possible rules in a regulation or standard. Review them, then publish the correct ones as a pack. You can do this with or without AI.

### Create a draft

1. On the Compliance page, select **Packs from documents**.
2. Enter a **Pack name** and **Regulator**.
3. Select **Choose PDF or text file**. You can use a `.pdf`, `.txt` or `.md` file of up to **30 MB**. A scanned PDF must contain readable text. If it does not, use OCR first. Text files must use UTF-8.
4. Decide whether to use AI. **Also read it with AI** is off by default. Select it only if you want to send the document text to the AI model.
5. Select **Create draft**.

The platform looks for common requirements by matching known wording. If you use AI, these rules appear first, and the page updates when AI finishes. Very long documents may not be read in full. The limits are 800 PDF pages and 3 million characters. Text files without page breaks can be cut off earlier.

!!! warning "The document text is sent to the AI model"
    If you use AI, the draft name and the text read from the document are sent to the [AI model](integrations/ai.md). Before sending the text, the platform tries to replace email addresses, IPv4 addresses and PEM key or certificate blocks. Other confidential text, such as names, internal addresses or anything in the draft name, can still be sent. **Read with AI** and **Run AI again** on the draft page also send the text. Check that you are allowed to share the document first.

### Review and publish

1. Open the draft and compare each rule with the quoted text and the original document. Check the requirement, clause and severity.
2. **Select Accept only for rules that are correct.** Correct any details you want to keep.
3. Review **Requirements to check by hand**, if shown. These are listed only when AI is used, and they are **not** included in the pack. Also check the original document for anything that was missed.
4. If **Set aside from the AI answer** appears, review the rejected items and the reasons.
5. Select **Save review**, then **Publish pack**.
6. Enter the **Pack key**, **Version** and **Target (%)**, then select **Publish**.

The pack then appears on the Compliance page. Its source shows the document, how the rules were found, who published it and the date. You cannot edit a published draft. To make a new version, upload the document again, review the rules, then publish with the same key and a higher version. The document's text stays in the draft until you delete the draft. Deleting it does not delete the published pack.

!!! warning "Check every rule before you accept it"
    Every new rule found by text matching or AI starts with **Accept** cleared. Only accepted rules are published. **If you accept a rule without checking it, a wrong rule can become part of the pack.**

    For each AI rule, the platform checks that the quote appears in the document. This does not prove that the rule, value or meaning is correct. Ask someone who knows the regulation to review every rule.

    **Run AI again** can replace AI rules and their edits. Select **Save review** first so that saved changes to rules found only by text matching are kept. Afterwards, check every rule again. New AI rules start with **Accept** cleared. A pack covers only the rules it contains, so passing it does not prove compliance with the whole regulation.

## Compliance in each report { #compliance-in-each-scan-report }

Reports from **Scanner**, **DevOps Analysis**, **PCAP Insights**, **Artifacts**, **Hosts** and **CBOM Import** have a **Compliance** section (with `compliance.view`). It opens with a verdict, for example *Not compliant: fails 1 of 3 applicable profiles.*, and lists each compliance pack and profile. The verdict may use **profiles** to mean both. Each one shows **Pass**, **Fail**, **No data** or **Not applicable** and a one-line reason:

> **KSA NCS Moderate (128-bit)** — Fail — Fails 1 of 13 clauses: 4-2-1, 4-2-2 TLS 1.2 or later only

Expand a row to see each **Requirement**, its **Result** and **Why**. How packs apply depends on the source:

| Source | How packs are checked |
|---|---|
| **Network and OT-safe scans** | All clauses that have enough data |
| **Artifacts and hosts** | Clauses about the certificates, keys, algorithms and open findings. Clauses about live TLS, SSH or IPsec settings are **Not applicable**. |
| **Imported CBOMs** | The same as artifacts and hosts. If the CBOM contains supported protocol details, such as TLS, clauses that use those details can also be checked. |
| **Repositories, pull requests and PCAP files** | **Not applicable** |

**Not applicable** does not mean **Pass**. A pack can pass even if some clauses are not applicable or have no data, so check them before you use the result as evidence. **Compliance PDF** downloads this section as a report, and **View findings** opens the findings from that result.

The **Scanner** scan history, **DevOps Analysis** repository list and **PCAP Insights** file list show the same result as a badge — for example `2/3 passed`, or `n/a` when no pack or profile applies. Hover over it to see which ones passed or failed.

![Scan compliance section](assets/img/user-guide/compliance--scan-report.png)

## Good practice

- Choose the pack that matches the entity: UAE Category 1 or 2; KSA Moderate or Advanced by data sensitivity.
- Ask someone who knows the regulation to check each pack you create from a document.
- Review **No data** results before handover, and rescan after remediation — results reflect the latest scan of each target.
- Send the assessment package encrypted, to named recipients only.

## Next step

Plan the fixes for failing clauses in [Remediation](remediation.md), or brand your reports in [Branding](settings/branding.md).
