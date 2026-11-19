# Reports & Exports

Every result in the platform can be exported — as a readable report for management and auditors, as data for your own tools, or as a Cryptographic Bill of Materials (CBOM). The CBOM history also lets you compare results over time and prove that weak algorithms were removed.

## Accessing Reports & Exports

Reports are exported from the module where the result lives — the **Scanner** scan report, the **DevOps Analysis** repository report, a **PCAP Insights** capture or an **OT Artifacts** analysis.

- **Required permission:** the `view` permission of that module, for example `scan.view` or `pcap.view`.

## Available formats

| Format | Content | Best for | Available from |
|---|---|---|---|
| **PDF** | Formatted report with scores, grades, findings and recommendations. | Management, auditors, regulators. | Scan report, repository report |
| **CSV** | One row per finding. | Spreadsheets, filtering and pivot tables. | Scan report, repository report |
| **JSON** | Complete structured result. | Automation, SIEM / GRC import. | Scan report, repository report |
| **CBOM** (JSON / XML) | CycloneDX inventory of algorithms, certificates, keys and protocols. | Crypto inventory tools, PQC migration programmes. | Scan report, PCAP capture, OT artifact |

## Export a scan or repository report

1. Open the report — **Scanner → View**, or **DevOps Analysis → See Details**.
2. Select **Export Report**. A menu opens.

    ![Export menu](assets/img/user-guide/scanner--result-export.png)

3. Choose **CSV**, **JSON** or **PDF**. The file downloads to your browser's download folder.
4. To export a CBOM, select **CBOM**, then choose **JSON** or **XML** in the **Select CBOM Format** dialog.

## Export a CBOM for a PCAP or artifact

- **PCAP Insights** — on the uploaded file, use the CBOM export and choose **JSON** or **XML**.
- **OT Artifacts** — open the artifact and select **CBOM JSON** or **CBOM XML**.

## CBOM history

![CBOM history](assets/img/user-guide/scanner--result-cbom.png)

Every scan of the same target (and every analysis of the same capture or artifact) is saved as a CBOM snapshot, so you can see how its cryptography changes over time. The CBOM dialog shows the history in a table:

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
    Reports describe weaknesses in your infrastructure. Store and share them according to your organisation's data-classification policy.

- Export a **PDF** before and after a remediation project to show progress.
- Keep **CBOM** snapshots as audit evidence for regulators.
- Use **CSV** to assign findings to system owners.
