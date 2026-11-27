# Use Cases

This section shows how organizations use QuantumShield to prepare for post-quantum cryptography (PQC). The use cases are grouped by industry. Each one starts with the problem, shows the regulations that apply, describes what you will have at the end, and finishes with a step-by-step walkthrough you can follow in the platform.

## Why act now

A large enough quantum computer will break RSA, Diffie-Hellman and elliptic-curve cryptography, which protect almost every connection, certificate, signature and VPN today. Two facts make this an urgent problem:

- **Harvest now, decrypt later.** Encrypted traffic recorded today can be decrypted later. Data that must stay confidential for many years is already exposed.
- **Migration takes years.** Cryptography is built into servers, applications, libraries, devices, firmware and third-party products. Nobody can replace what they cannot find.

Regulators have responded. Since 2025, rules in the USA, Saudi Arabia, the UAE, the EU, the UK, Singapore and elsewhere ask organizations to build a **cryptographic inventory**, prioritize what is at risk and plan the migration. Several of them ask that the inventory be **automated and kept up to date**.

## The PQC readiness journey

Every use case fits into one or more stages of the same journey:

| Stage | Question it answers | Modules |
|---|---|---|
| **1. Discover** | Where is our cryptography? | [Scanner](../scanner/standard_scan.md), [Hosts](../hosts.md), [DevOps Analysis](../devops_analysis.md), [PCAP Insights](../pcap_insights.md), [Artifacts](../artifacts.md) |
| **2. Prioritize** | What is most at risk, and what do we fix first? | [Assets](../assets.md), [Findings](../findings.md), [Dashboard](../dashboard.md) |
| **3. Comply and report** | Do we meet our regulator's requirements, and can we prove it? | [Compliance](../compliance.md), [Reports & Exports](../reports.md) |
| **4. Remediate** | How do we fix it, and how do we know it is fixed? | [Remediation](../remediation.md), [Integrations](../integrations.md) |
| **5. Monitor** | Is it getting better or worse? | [Monitoring](../monitoring.md), [Dashboard](../dashboard.md) |

## Use cases by industry

| Industry | Use cases |
|---|---|
| [**Every organization**](all_organizations.md) | Build your first cryptographic inventory and CBOM · Check internet-facing services for PQC readiness · Remove weak cryptography quickly · Fix, track and verify · Keep the inventory current and catch expiring certificates · Send changes to your SOC and ticketing tools |
| [**Government & public sector**](government.md) | Protect long-lived sensitive data first · Prove compliance with national cryptographic requirements · Report migration progress to leadership · Discover cryptography inside servers without agents · Assess restricted networks without scanning |
| [**Banking, payments & insurance**](banking.md) | Identify, classify and prioritize cryptographic assets for the regulator · Run the annual PCI DSS cipher and protocol review · Check the cryptography in third-party software · Give the board a migration plan and progress view |
| [**Energy, utilities & manufacturing (OT)**](critical_infrastructure.md) | Discover OT cryptography passively from traffic · Audit device PKI, configurations and firmware offline · Assess industrial devices without disrupting production · Track OT findings to the right owners |
| [**Software & technology vendors**](software_vendors.md) | Stop weak cryptography before it is merged · Check release binaries and code signatures · Deliver a CBOM to your customers |
| [**Consultants & managed service providers**](consultants.md) | Deliver a branded PQC readiness assessment · Track the client's migration as a managed service |

## How each use case is written

| Part | What it tells you |
|---|---|
| **The challenge** | The problem, in the words your organization would use. |
| **Who** | The roles that usually own the work. |
| **Relevant regulations** | The rules that ask for this work, with their key dates. |
| **What you get** | The result: reports, files and views you will have at the end. |
| **Step by step** | A walkthrough in the platform, with links to the module pages and the permissions you need. |

## Regulations at a glance

The table summarizes public PQC and cryptography requirements that the use cases refer to.

| Region | Requirement | What it asks for | Key dates |
|---|---|---|---|
| **USA** | OMB M-26-15, *Execution of the Migration to Post-Quantum Cryptography* | Federal agencies: migration plans; prioritize high-impact systems, high-value assets and data still sensitive in 2030; identify systems that cannot support PQC; use automation for inventory and compliance reporting. | Discovery 2026–27 · pilots 2027–28 · PQ key establishment 2028–30 · PQ signatures 2031 · all systems 2035 |
| **USA** | NIST IR 8547, *Transition to Post-Quantum Cryptography Standards* | RSA, Diffie-Hellman and elliptic-curve public-key algorithms are deprecated, then disallowed. Targets are ML-KEM (FIPS 203), ML-DSA (FIPS 204) and SLH-DSA (FIPS 205). | Deprecated after 2030 · disallowed after 2035 |
| **USA** | NSA CNSA 2.0 | National security systems and their suppliers move to ML-KEM-1024, ML-DSA-87 and LMS/XMSS for firmware signing. | New acquisitions from 2027 · mandatory by end-2031 · all systems by 2035 |
| **Saudi Arabia** | NCA National Cryptographic Standards (NCS) and Essential Cybersecurity Controls ECC-2:2024, control 2-8 | Approved algorithms and key sizes at MODERATE and ADVANCED levels; cryptography requirements implemented at least to NCS and reviewed periodically. | In force; NCS update with post-quantum algorithms |
| **Saudi Arabia** | SAMA circular on operational resilience against quantum computing risks | Banks, finance and payment companies identify and classify all cryptographic assets, map third-party dependencies and run a quantum risk assessment with action plans. | Inventory procedures by 31 Dec 2026 · risk assessment and plans by 31 Mar 2027 |
| **UAE** | National Encryption Policy and its Executive Regulation | Automated discovery of cryptographic assets with an up-to-date record; approved migration plans for government entities; crypto-agility for new systems; data with a 10–20 year confidentiality life goes first. | Approved November 2025 |
| **Qatar** | National Information Assurance Standard (NIAS) and Qatar National Cryptographic Standard | Cryptographic controls with approved algorithms and parameters. | In force |
| **European Union** | Coordinated Implementation Roadmap for the transition to PQC; DORA (RTS 2024/1774) for financial entities | Inventories and dependency maps; high-risk use cases off quantum-vulnerable public-key cryptography first. DORA: encryption policy, key lifecycle management, updates as cryptanalysis advances. | Start by end-2026 · high-risk by 2030 · others by 2035 |
| **United Kingdom** | NCSC PQC migration timelines | Discovery and an initial plan, then priority migrations, then everything. | 2028 · 2031 · 2035 |
| **Singapore** | CSA Quantum-Safe Handbook; MAS proposed circular for financial institutions | Inventory of algorithms, key lengths, protocols, systems and dependencies; internet-facing, critical and long-retention assets first; board-approved plan. | MAS proposal: plan by end-2027 · critical systems by 2030 · all by 2034 |
| **Australia** | ASD Information Security Manual, *Planning for PQC* | Stop using RSA, DH, ECDH and ECDSA. | Refined plan by end-2026 · transition from 2028 · complete by end-2030 |
| **Canada** | Roadmap for the migration to PQC (ITSM.40.001) | Departmental plans and progress reports. | High-priority systems by end-2031 · all by end-2035 |
| **Payments (global)** | PCI DSS v4.0.1, Requirement 12.3.3 | Document and review all cipher suites and protocols in use at least once a year, and keep a plan for responding to weaknesses. | Mandatory since 31 Mar 2025 |
| **Industrial (global)** | IEC 62443 (SR 4.3 / CR 4.3, use of cryptography) | Recognized, strong cryptography in industrial systems and components. | In force |

!!! warning "Guidance, not legal advice"
    These summaries are a starting point and were reviewed in November 2026. Regulations change and some are still drafts or consultations. Always check the original text and confirm with your compliance or legal team what applies to your organization.

!!! tip "Built-in and your own requirements"
    The platform includes compliance packs for the UAE and for the Saudi NCA standards — see [Compliance](../compliance.md). For any other requirement, such as an internal policy or a national standard without a built-in pack, create a [compliance profile](../settings/compliance_profiles.md) or import a pack.
