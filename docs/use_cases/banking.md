# Banking, Payments & Insurance

Banks, payment processors, exchanges and insurers hold customer and transaction data that must stay confidential for many years, depend on many third-party products, and answer to financial regulators who now ask directly about quantum risk. Start with the [use cases for every organization](all_organizations.md), then continue here.

## 1. Identify, classify and prioritize cryptographic assets for the regulator

**The challenge**

The regulator asks for a documented inventory of cryptographic assets, classified by sensitivity and migration priority, with third-party dependencies and a risk assessment. The bank has thousands of systems across data centers, branches, digital channels and vendors. Collecting this by questionnaire is slow, incomplete and impossible to keep current.

- **Who:** CISO, technology risk, operational resilience, compliance
- **Stage:** Discover, Prioritize, Comply and report
- **Modules:** [Scanner](../scanner/standard_scan.md), [Hosts](../hosts.md), [Assets](../assets.md), [Compliance](../compliance.md), [Reports & Exports](../reports.md)

!!! info "Relevant regulations"
    - **Saudi Arabia** — SAMA circular on operational resilience against quantum computing risks: identify and classify all cryptographic assets by sensitivity and migration priority, map third-party dependencies, and assess the strength of priority assets. Inventory procedures by **31 Dec 2026**; risk assessment and action plans by **31 Mar 2027**.
    - **Singapore** — MAS proposed circular: inventory of algorithms, key lengths, protocols, systems and dependencies; internet-facing, critical and long-retention assets first.
    - **EU** — DORA (RTS 2024/1774): encryption policy, full key lifecycle management and a register of certificates and keys.
    - **USA** — NIST IR 8547 algorithm deadlines (2030 / 2035), used as the reference by many US financial regulators and auditors.

**What you get**

- A complete inventory of network services, servers and their cryptography, with business context on every asset.
- A classification by criticality, exposure and data lifetime, and an asset risk score and harvest-now-decrypt-later verdict per asset.
- CBOMs, a **Crypto inventory** report and a **Quantum risk and action plan** report as evidence for the regulator.

### Step by step

!!! abstract "Before you start"
    - **Permissions:** `scan.scan`, `hosts.manage`, `hosts.collect`, `assets.manage`, `compliance.view`, `findings.view`.
    - An export from your CMDB or asset register with host names, owners and the classification of each system.

1. **Discover.** Scan your digital channels, APIs, VPN gateways and internal subnets in [Scanner](../scanner/standard_scan.md), and collect from your core servers in [Hosts](../hosts.md).
2. **Classify.** In [Assets](../assets.md), select **Import CSV**. Download the template, fill in **criticality**, **exposure**, **data lifetime** and **owner** from your CMDB, select **Preview**, then **Import**.

    ![Import asset context](../assets/img/user-guide/assets--import.png)

3. **Set the assumptions.** Select **HNDL assumptions** and set the quantum threat year and years to migrate agreed by your risk committee.
4. **Prioritize.** The asset list is now sorted by asset risk score. Use **HNDL at risk only** to list the systems whose data outlives the threat year — typically customer records, account data and long-term archives.
5. **Map third-party dependencies.** Upload vendor software and appliance certificate stores to [Artifacts](../artifacts.md) — see [use case 3](#3-check-the-cryptography-in-third-party-software).
6. **Produce the evidence.** On the [Compliance](../compliance.md) page, select **Assessment package**. It contains the crypto inventory, the quantum risk and action plan, the remediation plan, the open findings and the CBOMs.

**Check your result:** every system in scope has an owner, a classification, an asset risk score and a documented reason for its priority — the basis of the regulator's inventory and risk assessment.

## 2. Run the annual PCI DSS cipher and protocol review

**The challenge**

PCI DSS v4.0.1 requires a documented review of every cipher suite and protocol in use, at least once a year. Teams usually rebuild a spreadsheet from configuration files and interviews. It takes weeks, misses services and gives the assessor no evidence that the list is complete.

- **Who:** PCI compliance team, payments security, network team
- **Stage:** Discover, Comply and report
- **Modules:** [Scanner](../scanner/standard_scan.md), [Hosts](../hosts.md), [Compliance Profiles](../settings/compliance_profiles.md), [Reports & Exports](../reports.md), [Monitoring](../monitoring.md)

!!! info "Relevant regulations"
    - **Payments (global)** — PCI DSS v4.0.1, Requirement 12.3.3: document and review all cipher suites and protocols in use, at least once every 12 months, including where and why they are used, and keep a plan to respond to changes in their strength. Mandatory since 31 Mar 2025. Requirement 4.2.1.1 asks for an inventory of trusted keys and certificates.
    - **Saudi Arabia, UAE, Qatar** — national cryptographic standards apply to payment systems in addition to PCI DSS.

**What you get**

- For every service in the cardholder data environment: every protocol version and cipher suite offered, with its rating.
- CSV and PDF exports that document the review, plus CBOMs for the key and certificate inventory.
- A compliance profile that checks for at least one approved item and a minimum PQC Readiness Score. You still need to review the full cipher list.

### Step by step

!!! abstract "Before you start"
    - **Permissions:** `scan.scan`, `scan.view`, `hosts.collect`, `compliance.create`, `monitoring.manage`.
    - The list of systems in your cardholder data environment (CDE) and your approved cipher policy.

1. **Define your policy.** In [Compliance Profiles](../settings/compliance_profiles.md#create-a-compliance-profile), create a profile such as *PCI cipher policy* with the approved protocols and algorithms — for example TLS 1.3 and AES-256-GCM — and a minimum PQC Readiness Score. If you list several required items, the profile needs to find only **one** of them. It does not check that all of them are used or that weak ones are missing, so review the full cipher list as well.
2. **Scan the CDE.** In [Scanner](../scanner/standard_scan.md), run a **Standard** scan of every CDE address range. Add the CDE servers to [Hosts](../hosts.md) and collect, to include SCHANNEL settings, crypto libraries, keystores and certificates.
3. **Review each system.** Open each scan report. **SSL TLS Protocols** shows the versions offered; **Cipher Details** lists every suite labeled **RECOMMENDED**, **WEAK** or **UNSPECIFIED**; the **Compliance** section shows whether the scan meets your *PCI cipher policy*.

    ![Export menu](../assets/img/user-guide/scanner--result-export.png)

4. **Document the review.** For each scan, select **Export Report** and choose **CSV** for the list of findings and **PDF** for the formatted report. Export the **CBOM** for the inventory of keys and certificates.
5. **Plan the response.** Create a plan in [Remediation](../remediation.md) for the weak suites and protocols found. Download it as **PDF** or **CSV** for the review record.
6. **Keep it current.** In [Monitoring](../monitoring.md), schedule a monthly rescan of the CDE so new services and changes are caught between annual reviews.

**Check your result:** the assessor receives the review, the evidence that it was produced by scanning the actual systems, and the plan for every weakness found.

## 3. Check the cryptography in third-party software

**The challenge**

Banks run hundreds of vendor products: core banking, card management, HSM clients, mobile SDKs, branch and ATM software. The bank is responsible for their cryptography but rarely knows what it is. Vendor answers to questionnaires cannot be verified.

- **Who:** Third-party risk, procurement, application security
- **Stage:** Discover
- **Modules:** [Artifacts](../artifacts.md)

!!! info "Relevant regulations"
    - **Saudi Arabia** — SAMA: map third-party dependencies of cryptographic assets.
    - **EU** — DORA: ICT third-party risk management; the PQC roadmap includes the supply chain in dependency maps.
    - **USA** — CISA list of product categories for post-quantum cryptography, for procurement decisions.

**What you get**

- The crypto libraries inside each product, their versions and end-of-life status, for example *OpenSSL 1.1.1 reached end of life on 2023-09-11*.
- The algorithms the software uses, tagged **weak** or **PQC**.
- An offline check of the code signature: valid, invalid, expired or not signed, and the signer.

### Step by step

!!! abstract "Before you start"
    - **Permissions:** `artefact.upload`, `artefact.view`.
    - The installer, executable, library, JAR or APK as delivered by the vendor. Upload JAR, WAR, EAR and APK files on their own, not inside a ZIP.

1. In [Artifacts](../artifacts.md), under **Upload an artifact**, select **Choose File** and pick the vendor file.
2. Wait until the status is **Completed**, then open the artifact.
3. In **Executables and libraries**, open the **Libraries** tab for embedded crypto libraries and their support status, then the **Algorithms** tab for the algorithms found.

    ![Executables and libraries](../assets/img/user-guide/artifacts--binary.png)

4. Open the **Signing** tab to check that the package is signed by the expected vendor and has not been changed.
5. Download the **CBOM JSON** and attach it to the vendor record in your third-party risk system. If the vendor gives you its own CycloneDX CBOM, add it in [CBOM Import](../cbom_import.md) (needs `cbom.view` and `cbom.import`). Use the same **System** name for each complete update from that product.
6. Raise the findings with the vendor and ask for their PQC roadmap.

**Check your result:** each vendor product has a recorded cryptographic profile, and products with end-of-life libraries or weak algorithms are visible in [Findings](../findings.md).

## 4. Give the board a migration plan and progress view

**The challenge**

The board must approve the quantum migration plan and oversee its progress. It needs a clear plan with priorities and a regular view of progress, not technical scan data.

- **Who:** CISO, CRO, board risk committee
- **Stage:** Remediate, Comply and report
- **Modules:** [Remediation](../remediation.md), [Compliance](../compliance.md), [Dashboard](../dashboard.md)

!!! info "Relevant regulations"
    - **Singapore** — MAS proposed circular: board-approved quantum migration plan; plan by end-2027, critical systems by 2030, all systems by 2034.
    - **Saudi Arabia** — SAMA: enterprise quantum risk assessment with action plans by 31 Mar 2027.
    - **EU** — DORA: the management body is responsible for ICT risk.

**What you get**

- A remediation plan in five waves, ordered by risk, as PDF and CSV.
- The **Quantum risk and action plan** report.
- A Dashboard view of the PQC Readiness Score for network and OT scans, compliance progress and open findings for each board meeting.

### Step by step

!!! abstract "Before you start"
    **Permissions:** `remediation.manage`, `compliance.view`, `scan.view`, `monitoring.view`.

1. In [Remediation](../remediation.md), create a plan named for the board cycle, for example *Board plan 2027*, with **Medium and above** findings.
2. Open the plan and download it as **PDF**. The summary states how many findings, assets, actions and waves the plan has, and where to start.

    ![Remediation plan](../assets/img/user-guide/remediation.png)

3. On the [Compliance](../compliance.md#download-reports) page, download the **Quantum risk and action plan** report.
4. Before each board meeting, open the [Dashboard](../dashboard.md) and record the PQC Readiness Score, compliance progress and the open findings trend. Open the plan to show its progress percentage.

**Check your result:** the board receives the same plan and the same measures each time, so progress can be compared from meeting to meeting.

## Next step

See also [Software & technology vendors](software_vendors.md) if you build your own digital channels, and [Every organization](all_organizations.md#4-fix-track-and-verify) for the remediation workflow.
