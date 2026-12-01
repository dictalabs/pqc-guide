# Getting Started

This page explains the key concepts behind QuantumShield and walks you from a fresh login to your first scan report.

## Key terms

These terms have the same meaning throughout this guide. Some labels in the platform are different, and those are explained below.

### PQC readiness and asset risk

**PQC readiness** means how prepared your organization is to move to post-quantum cryptography (PQC). It includes knowing what cryptography you use, having a plan, making the changes and checking them. **No single score can show all of this.**

The **PQC Readiness Score** and **asset risk score** measure different things:

| | PQC Readiness Score | Asset risk score |
|---|---|---|
| **Question** | How does the cryptography we found rate against our scoring profile? | Which asset should we fix first? |
| **Applies to** | One scan, host collection, or PCAP or artifact analysis. The Dashboard shows an average for network and OT scans. | One asset |
| **Based on** | The rules in the default scoring profile | Open and in-progress findings, business importance, internet exposure and HNDL risk |
| **Scale** | 0–10, or 0–8 for PCAP. **Higher is better.** | 0–100. **Lower is better.** |
| **Use it to** | Review and compare cryptography ratings | Decide what to fix first |

The two scores are calculated separately, so **one cannot be converted into the other**. An asset's latest result can have a high PQC Readiness Score while the asset still has a high asset risk score. This can happen when an important, internet-facing system has a serious finding. See [How scores are calculated](scores.md).

| Label in the platform | Meaning |
|---|---|
| **Quantum-Ready**, **Transition-Ready**, **Critical Risk** | [Readiness bands](#readiness-bands) for PQC Readiness Scores on the Dashboard. **Critical Risk** is not an asset risk score. |
| **Critical** finding | The severity of one finding. |
| **Critical** business criticality | How important an asset is to your organization. |
| **PQC Code Readiness** | The PQC Readiness Score for a repository. |
| **Post-quantum ready** in Hosts | Whether a package version can support post-quantum cryptography. It does not show that the feature is in use. |
| **Is PQC Safe** in a network scan report | Whether a post-quantum or hybrid key exchange was detected. It does not mean that the whole system is ready or has no weaknesses. |

### Scan, collection, analysis and import

Choose the term based on **how the platform gets its data**:

| Term | What happens | Where it is used |
|---|---|---|
| **Scan** | The platform checks a network target, a repository or a pull request. A network or OT-safe scan connects to the target. A repository or pull request scan checks source code. | **Scanner** and **DevOps Analysis** |
| **Host collection** | The platform signs in to a server, reads the data it needs and analyzes it. | **Hosts** |
| **Analysis** | The platform examines a file you upload. It does not connect to the system the file came from. | **PCAP Insights** and **Artifacts** |
| **CBOM import** | The platform adds and checks a CBOM from another tool or supplier. | **CBOM Import** |

- Each of these gives you a **result**. Scans and collections also analyze data, but in this guide, **an analysis** on its own means a PCAP or artifact analysis.
- To check something again, run another **scan** (called a **rescan**) or **host collection**. For an analysis, **upload** a new file. For a CBOM, **import** an updated file.
- An **assessment** is a wider review. It can use several results, along with information about your business and compliance.

Some platform labels group these together. The **Scans** menu also includes collections, analyses and Monitoring. **DevOps Analysis** is where you scan repositories and pull requests. **Host discovery** means results from host collections. Schedules, reports and notifications may also use **scan** as a general word.

### Compliance packs and profiles

Compliance **packs** and **profiles** are separate ways to check compliance. **A profile does not contain a pack, and a pack does not contain a profile.**

| | Compliance pack | Compliance profile |
|---|---|---|
| **Purpose** | Check a regulation or standard clause by clause | Check your own simpler rules |
| **What it contains** | A set of clauses, each with its own rule | Required items, a minimum PQC Readiness Score, or both. If there are several required items, finding **one** is enough for that check. |
| **Where it comes from** | Included with the platform, imported, or created from a document | Created in **Settings → Compliance Profiles** |
| **How to change it** | You cannot edit a built-in pack. For other packs, import or publish a newer version with the same key. | Select **Edit** in **Settings** |
| **Main results** | The **Compliance** page and Dashboard use the latest network or OT scan of each target. | The Dashboard uses completed network, repository and pull request scans, and PCAP analyses. |

Reports can show results for both packs and profiles. Some checks may not apply to every type of result.

The **Compliance Profiles** tab lists both. Report totals such as *2/3 passed* also use **profiles** to mean both. Neither one is a **scoring profile**, which sets the ratings used for PQC Readiness Scores. See [Compliance](compliance.md) and [Compliance Profiles](settings/compliance_profiles.md#compliance-packs-and-profiles).

## Why PQC readiness matters

A large enough quantum computer will break the public-key cryptography that protects almost all digital communication today.

| Type | Examples | Quantum impact |
|---|---|---|
| **Public-key key exchange** | RSA key transport, Diffie-Hellman, ECDH (X25519, P-256) | **Broken** by Shor's algorithm |
| **Digital signatures** | RSA, ECDSA, EdDSA | **Broken** by Shor's algorithm |
| **Symmetric encryption** | AES-128, AES-256, ChaCha20 | Weakened (Grover); AES-256 remains safe |
| **Hash functions** | SHA-256, SHA-384, SHA-3 | Weakened; larger outputs remain safe |

**Harvest now, decrypt later.** Attackers can record encrypted traffic today and decrypt it once quantum computers are available. Any data that must stay confidential for years — government, health, financial, industrial designs — is already exposed if it travels over quantum-vulnerable key exchange.

### The new standards

In 2024 NIST published the first post-quantum standards:

| Standard | Algorithm | Purpose |
|---|---|---|
| **FIPS 203** | ML-KEM (Kyber) | Key encapsulation (replaces RSA / ECDH key exchange) |
| **FIPS 204** | ML-DSA (Dilithium) | Digital signatures |
| **FIPS 205** | SLH-DSA (SPHINCS+) | Hash-based digital signatures |

During the transition, **hybrid** key exchange (for example X25519 + ML-KEM-768 in TLS 1.3) combines a classical and a post-quantum algorithm so that a connection is safe if either one holds.

## PQC Readiness Score

The **PQC Readiness Score** rates the cryptography found by scans, host collections, and PCAP and artifact analyses. Items that match a rule in the default [scoring profile](settings/scoring_profiles.md) are scored, and the results are averaged. See [How scores are calculated](scores.md) for the rules and examples.

- Higher-rated items raise the average, and lower-rated items reduce it.
- Strong classical cryptography can also score highly, so a high score does not prove that a system uses post-quantum cryptography.

| Where | Scale |
|---|---|
| Network and OT scans, repositories, artifacts, hosts, Dashboard | 0 – 10 |
| PCAP captures | 0 – 8 |

A score of **N/A** means nothing found could be scored. It does not mean the system is safe, so check the findings, including any unencrypted services.

### Readiness bands

The Dashboard uses these bands to group the PQC Readiness Scores of network and OT scans. They do not measure your organization's overall readiness or asset risk.

| Band | Score | What to do |
|---|---|---|
| **Quantum-Ready** | 8.0 – 10 | Check which algorithms are in use, fix any findings and monitor for changes. |
| **Transition-Ready** | 5.0 to below 8.0 | Review the findings and plan the move to hybrid or PQC algorithms. |
| **Critical Risk** | below 5.0 | Review first and fix the most serious findings. |

### Letter grades

Reports also show letter grades (**A+** to **F**) for the overall result and per protocol (TLS, SSH). A grade summarises the same information as the score in a familiar format for management reports.

### Why scores change

- There is a new result for the same target.
- An administrator changed the [scoring profile](settings/scoring_profiles.md) or [algorithm standards](settings/algorithm.md).
- The Dashboard time range includes a different set of scans.

## Compliance

Compliance turns regulatory requirements into measurable targets. Four **compliance packs** are built in, and the Compliance page checks each one against the latest network or OT scan of every target:

| Pack | Regulator | Target |
|---|---|---|
| **UAE Category 1** (Government & Critical Infrastructure) | UAE | 85% |
| **UAE Category 2** (General / Commercial Entities) | UAE | 75% |
| **KSA NCS Moderate (128-bit)** | NCA (Saudi Arabia) | 100% |
| **KSA NCS Advanced (256-bit)** | NCA (Saudi Arabia) | 100% |

Administrators can also create their own **compliance profiles** — simpler checks such as "contains ML-KEM and scores at least 8". The Dashboard tracks progress against every pack and profile, and each scan report explains which ones the scan passes or fails, and why. See [Compliance](compliance.md) and [Compliance Profiles](settings/compliance_profiles.md).

## Findings, assets and remediation

A weakness found by a scan, host collection, analysis or CBOM import becomes a **finding**. Findings are linked to the **asset** they were found on, so you see one list per server or application instead of one per scan.

- [Assets](assets.md) ranks assets by their asset risk score. Add business context (criticality, internet exposure, data lifetime) so the most important systems rise to the top. An asset is **HNDL at risk** (*harvest now, decrypt later*) when its data must stay secret longer than quantum-vulnerable encryption is expected to last.
- [Findings](findings.md) is where you triage: mark findings in progress, accepted risk or false positive.
- [Remediation](remediation.md) turns open findings into an ordered plan with step-by-step fix guidance. A task closes automatically when a verification rescan no longer reports its findings.

## Cryptographic Bill of Materials (CBOM)

A CBOM is a machine-readable inventory of the cryptographic assets a system uses — algorithms, keys, certificates and protocols — and how they relate to each other.

- **Inventory** — regulators and PQC migration programmes start by asking “where do we use RSA and ECC?”. A CBOM answers that.
- **Change tracking** — compare CBOMs over time to prove that weak algorithms were removed.
- **Interoperability** — the platform exports CBOMs in the **CycloneDX** format, which security, asset-management and GRC tools can import.

| Element | Example |
|---|---|
| Algorithms | `ECDHE (P-384)`, `AES-256-GCM`, `sha256WithRSAEncryption` |
| Certificates | Subject, issuer, key type and size, validity |
| Keys | Type and size (never key material) |
| Protocols | TLS 1.3 with its cipher suites, SSH, OPC UA policies |
| Quantum risk | Whether each asset needs PQC migration |

## Your first scan

Scan a public domain, read its PQC Readiness Score and download a report — in about ten minutes.

!!! note "Before you begin"
    - Your role includes the `scan.scan` and `scan.view` permissions.
    - You are authorised to scan the target. Only scan systems you own or have written permission to test.

**Step 1 — Start a scan**

1. In the sidebar, select **Scanner**.
2. Under **Scan mode**, keep **Standard** selected.
3. In **Target URL or IP Address**, enter a domain you own — for example `www.example.com`.
4. Leave the port fields empty to use the defaults (TLS 443, SSH 22).
5. Select **Start Scan**.

The scan appears under **Active Scans** with a progress bar. Most domain scans finish in under a minute; a target that offers many legacy ciphers can take longer.

**Step 2 — Open the result**

1. When the status changes to **Completed**, find the row in **Recent Scan History**.
2. Select **View**.

The **Scan Report Details** dialog shows the overall **Score** (0–10), a letter **Grade**, the number of **Total Weaknesses** and a detailed breakdown per protocol.

**Step 3 — Export the report**

1. In the report dialog, select **Export Report**.
2. Choose **PDF** for a shareable report, **CSV** / **JSON** for further analysis, or **CBOM** for a machine-readable crypto inventory.

## Recommended setup order

If you're setting up QuantumShield for the first time, this order gets you from a fresh login to useful results about your PQC readiness:

1. **[User Profile](user_profile.md)** — change the default administrator password.
2. **[Protocol & Scoring](settings/scoring_profiles.md)** — review the default scoring profile and adjust it to your policy.
3. **[Compliance](compliance.md)** — check which built-in packs apply to your organisation; add your own [compliance profiles](settings/compliance_profiles.md) if needed.
4. **[Roles & Permissions](access_management/roles.md)** — create roles for analysts, auditors and other administrators.
5. **[Users](access_management/users.md)** — create user accounts and assign them roles.
6. **[Standard Scan](scanner/standard_scan.md)**, **[DevOps Analysis](devops_analysis.md)**, **[PCAP Insights](pcap_insights.md)**, **[Artifacts](artifacts.md)**, **[Hosts](hosts.md)**, **[CBOM Import](cbom_import.md)** — collect evidence.
7. **[Assets](assets.md)** — add business context so the risk ranking reflects what matters most.
8. **[Dashboard](dashboard.md)**, **[Findings](findings.md)** and **[Compliance](compliance.md)** — review PQC Readiness Scores, triage findings and check compliance.
9. **[Remediation](remediation.md)** — create a plan and assign tasks.
10. **[Monitoring](monitoring.md)** — schedule rescans so the picture stays current.

### Optional

- **[API Keys](settings/api_keys.md)** — only if other systems need programmatic access to the platform.
- **[Integrations](integrations.md)** — connect Jira, Slack, Email, your SIEM, Splunk, ServiceNow, a webhook or an AI model.
- **[Notifications](notifications.md)** — choose which events go to each Slack and email channel.
- **[Branding](settings/branding.md)** — put your organization's name and logo on reports.
- **[OT-safe Scan](scanner/ot_safe_scan.md)** — only if you assess industrial devices.
