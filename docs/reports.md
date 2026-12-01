# Reports & Exports

Every result in the platform can be exported — as a readable report for management and auditors, as data for your own tools, or as a Cryptographic Bill of Materials (CBOM). Compliance reports and the assessment package bundle results for regulators and clients, and the CBOM history lets you compare results over time and prove that weak algorithms were removed.

## Accessing Reports & Exports

Reports are exported from the module where the result lives — the **Scanner** scan report, the **DevOps Analysis** repository report, a **PCAP Insights** capture, an **Artifacts** analysis or a **Hosts** collection. Organization-wide reports and the assessment package are on the [Compliance](compliance.md) page.

- **Required permission:** the `view` permission of that module, for example `scan.view` or `pcap.view`. Compliance reports require `compliance.view`; the assessment package requires `compliance.view` and `findings.view`.

## Available formats

| Format | Content | Best for | Available from |
|---|---|---|---|
| **PDF** | Formatted report with scores, grades, findings, recommendations and, for network scans, a compliance section. | Management, auditors, regulators. | Scan report, repository report |
| **CSV** | One row per finding. | Spreadsheets, filtering and pivot tables. | Scan report, repository report |
| **JSON** | Complete structured result. | Automation, SIEM / GRC import. | Scan report, repository report |
| **CBOM** (JSON / XML) | CycloneDX 1.7 inventory of algorithms, certificates, keys and protocols. | Crypto inventory tools, PQC migration programs. | Scan report, repository report, PCAP capture, artifact, host collection |
| **Combined inventory** (JSON / XML) | The latest CBOM of each scanned or imported system, for the sources you can view. | One inventory for tools and migration planning. | [CBOM Import](cbom_import.md#download-the-combined-inventory) |
| **Compliance PDF** | Which compliance packs and profiles one scan passes or fails, and why. | Evidence for a single system. | **Compliance** section of each scan report |
| **Compliance reports** (PDF) | Crypto inventory, quantum risk and action plan, and clause-by-clause results per pack. | Regulators, compliance teams. | [Compliance](compliance.md) page |
| **Assessment package** (ZIP) | Compliance reports, remediation plan, open findings and CBOMs, with a SHA-256 manifest. | Handover to a client or auditor. | [Compliance](compliance.md) page |

## Export a scan or repository report

1. Open the report — **Scanner → View**, or **DevOps Analysis → See Details**.
2. Select **Export Report**. A menu opens.

    ![Export menu](assets/img/user-guide/scanner--result-export.png)

3. Choose **CSV**, **JSON** or **PDF**. The file downloads to your browser's download folder.
4. To export a CBOM, select **CBOM**, then choose **JSON** or **XML** in the **Select CBOM Format** dialog.

The network scan report PDF includes the scan's compliance results. To export only those, select **Compliance PDF** in the report's **Compliance** section — see [Compliance in each scan report](compliance.md#compliance-in-each-scan-report).

## Export a CBOM for a PCAP, artifact or host

- **PCAP Insights** — on the uploaded file, use the CBOM export and choose **JSON** or **XML**.
- **Artifacts** — open the artifact and select **CBOM JSON** or **CBOM XML**.
- **Hosts** — open a completed collection and select **CBOM JSON** or **CBOM XML**.

!!! note "CycloneDX 1.7"
    New CBOMs follow CycloneDX 1.7. Snapshots saved before the upgrade keep their original CycloneDX 1.6 content when downloaded as JSON; XML downloads are produced in 1.7. Check that your inventory tool accepts CycloneDX 1.7.

## Compliance reports and the assessment package

On the [Compliance](compliance.md) page you can download:

- **Crypto inventory** and **Quantum risk and action plan** — for the latest scan of every asset.
- **Report (PDF)** — clause-by-clause results for one compliance pack, with the changes required.
- **Assessment package** — one ZIP with the reports above, the remediation plan (PDF and CSV) and, optionally, open findings (CSV) and the latest CBOM of every scanned subject. Its `manifest.json` lists the SHA-256 checksum of every file, so the recipient can verify that nothing was changed.

![Assessment package dialog](assets/img/user-guide/reports--assessment-package.png)

These reports, the scan **Compliance PDF** and remediation plan PDFs carry your organization's name, accent color, logo and footer. Set them in [Settings → Branding](settings/branding.md).

### Downloads

These reports are generated when you request them, so they always reflect current data. While a file is prepared the button shows **Preparing...** (**Building...** for the assessment package). File names carry the date, for example `crypto-inventory-20261127.pdf` or `assessment-package-20261127.zip`. If a download fails, a message explains why — for example *You don't have permission to perform this action.* or *The scan has not completed yet*.

## CBOM history

![CBOM history](assets/img/user-guide/scanner--result-cbom.png)

Each completed scan or host collection of the same target, and each completed analysis of the same capture or artifact, is saved as a CBOM snapshot, so you can see how its cryptography changes over time. The CBOM dialog shows the history in a table:

| Column | Meaning |
|---|---|
| **Scanned** | Date and time of the snapshot. *(this scan)* marks the one you opened. |
| **Algorithms** | Count of algorithms by quantum status. |
| **Download** | Download that snapshot's CBOM. |

Algorithms are grouped by quantum status:

| Status | Meaning |
|---|---|
| **Quantum-safe** | Resistant to known quantum attacks — post-quantum algorithms and strong symmetric / hash algorithms such as AES-256 and SHA-384. |
| **Hybrid PQC** | A classical and a post-quantum algorithm combined, for example X25519 + ML-KEM-768. |
| **Quantum-vulnerable** | Secure today but broken by a quantum computer — RSA, ECDH, ECDSA, Diffie-Hellman. |
| **Weak** | Already weak today — for example SHA-1 or small keys. |
| **Unknown** | Not classified by the scoring profile. |

### Compare two snapshots

1. In **Compare from**, select the older snapshot.
2. In **to**, select the newer snapshot.
3. Select **What changed?**

The result lists the algorithms **Added** and **Removed** between the two snapshots (*Nothing new* / *Nothing removed* when there is no change). Use it after remediation to show, for example, that `TLS_RSA_WITH_AES_128_CBC_SHA` was removed and `X25519MLKEM768` was added.

## Good practice

!!! warning "Handle exports as sensitive"
    Reports describe weaknesses in your infrastructure. Store and share them according to your organization's data-classification policy, and send the assessment package encrypted, to named recipients only.

- Export a **PDF** before and after a remediation project to show progress.
- Keep **CBOM** snapshots as audit evidence for regulators.
- Use **CSV** to assign findings to system owners.
- Set up [Branding](settings/branding.md) before you produce reports for a client.
