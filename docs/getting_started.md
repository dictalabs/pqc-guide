# Getting Started

This page explains the key concepts behind QuantumShield and walks you from a fresh login to your first scan report.

## Why post-quantum readiness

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

Every scan, repository, traffic capture and artifact receives a **PQC Readiness Score**. The score is calculated by rating every cryptographic item found (protocol version, cipher suite, key exchange, signature, key size, curve, hash …) against the active [scoring profile](settings/scoring_profiles.md), then combining the ratings.

- Items rated **Recommended** raise the score.
- Items rated **Weak** or **Insecure** lower it — insecure items heavily.
- Standardised post-quantum algorithms (ML-KEM, ML-DSA, SLH-DSA) are the only way to reach the top of the scale.

| Where | Scale |
|---|---|
| Network scans, repositories, artifacts, Dashboard | 0 – 10 |
| PCAP captures | 0 – 8 |

A score of **N/A** means no cryptography was observed — for example an OT device that only speaks plaintext protocols. Check the findings: plaintext is often a bigger problem than weak crypto.

### Readiness bands

| Band | Score | What to do |
|---|---|---|
| **Quantum-Ready** | 8.0 – 10 | Maintain; monitor for regressions. |
| **Transition-Ready** | 5.0 – 7.9 | Plan migration to hybrid / PQC algorithms. |
| **Critical Risk** | below 5.0 | Remediate first — weak or insecure crypto present. |

### Letter grades

Reports also show letter grades (**A+** to **F**) for the overall result and per protocol (TLS, SSH). A grade summarises the same information as the score in a familiar format for management reports.

### Why scores change

- New scan results for the same asset.
- An administrator changed the [scoring profile](settings/scoring_profiles.md) or [algorithm standards](settings/algorithm.md).
- The Dashboard time range includes a different set of scans.

## Compliance

Compliance turns regulatory requirements into measurable targets. Four **compliance packs** are built in, each checked clause by clause against the latest scan of every asset:

| Pack | Regulator | Target |
|---|---|---|
| **UAE Category 1** (Government & Critical Infrastructure) | UAE | 85% |
| **UAE Category 2** (General / Commercial Entities) | UAE | 75% |
| **KSA NCS Moderate (128-bit)** | NCA (Saudi Arabia) | 100% |
| **KSA NCS Advanced (256-bit)** | NCA (Saudi Arabia) | 100% |

Administrators can also create their own **compliance profiles** — simpler checks such as "contains ML-KEM and scores at least 8". The Dashboard tracks progress against every pack and profile, and each scan report explains which ones the scan passes or fails, and why. See [Compliance](compliance.md) and [Compliance Profiles](settings/compliance_profiles.md).

## Findings, assets and remediation

Every weakness found by any module — a scan, a repository, a PCAP, an artifact or a host — becomes a **finding**. Findings are linked to the **asset** they were found on, so you see one list per server or application instead of one per scan.

- [Assets](assets.md) ranks assets by risk. Add business context (criticality, internet exposure, data lifetime) so the most important systems rise to the top. An asset is **HNDL at risk** (*harvest now, decrypt later*) when its data must stay secret longer than quantum-vulnerable encryption is expected to last.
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

Scan a public domain, read its PQC score and download a report — in about ten minutes.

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

If you're setting up QuantumShield for the first time, this order gets you from a fresh login to a meaningful readiness picture:

1. **[User Profile](user_profile.md)** — change the default administrator password.
2. **[Protocol & Scoring](settings/scoring_profiles.md)** — review the default scoring profile and adjust it to your policy.
3. **[Compliance](compliance.md)** — check which built-in packs apply to your organisation; add your own [compliance profiles](settings/compliance_profiles.md) if needed.
4. **[Roles & Permissions](access_management/roles.md)** — create roles for analysts, auditors and other administrators.
5. **[Users](access_management/users.md)** — create user accounts and assign them roles.
6. **[Standard Scan](scanner/standard_scan.md)**, **[DevOps Analysis](devops_analysis.md)**, **[PCAP Insights](pcap_insights.md)**, **[Artifacts](artifacts.md)**, **[Hosts](hosts.md)** — collect evidence.
7. **[Assets](assets.md)** — add business context so the risk ranking reflects what matters most.
8. **[Dashboard](dashboard.md)**, **[Findings](findings.md)** and **[Compliance](compliance.md)** — review readiness, triage findings and check compliance.
9. **[Remediation](remediation.md)** — create a plan and assign tasks.
10. **[Monitoring](monitoring.md)** — schedule rescans so the picture stays current.

### Optional

- **[API Keys](settings/api_keys.md)** — only if other systems need programmatic access to the platform.
- **[Integrations](integrations.md)** — send alerts and tickets to Jira, Slack, Email, your SIEM, Splunk, ServiceNow or a webhook.
- **[Branding](settings/branding.md)** — put your organization's name and logo on reports.
- **[OT-safe Scan](scanner/ot_safe_scan.md)** — only if you assess industrial devices.
