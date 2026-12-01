# Government & Public Sector

Ministries, agencies, regulators, defense organizations and their contractors hold data that must stay secret for decades: citizen records, classified material, diplomatic and security information. They are also the first organizations that national PQC programs address. Start with the [use cases for every organization](all_organizations.md), then continue here.

## 1. Protect long-lived sensitive data first

**The challenge**

An adversary can record encrypted government traffic today and decrypt it once a quantum computer is available ("harvest now, decrypt later"). Not every system is equally exposed: a public information website is low risk, while a system that carries citizen identity data or classified reports is high risk. With limited budget and staff, which systems must move first?

- **Who:** CISO, risk management, data owners, PQC program lead
- **Stage:** Prioritize
- **Modules:** [Assets](../assets.md), [Findings](../findings.md), [Remediation](../remediation.md)

!!! info "Relevant regulations"
    - **USA** — OMB M-26-15: prioritize high-impact systems, high-value assets, PKI-based access control and data that will still be sensitive in 2030. Executive Order 14412 (June 2026) speeds up the federal migration.
    - **UAE** — National Encryption Policy: data with a 10–20 year confidentiality life moves first.
    - **EU** — PQC roadmap: high-risk use cases off quantum-vulnerable public-key cryptography by 2030.
    - **Canada** — high-priority systems migrated by end-2031.

**What you get**

- A harvest-now-decrypt-later (HNDL) verdict for every network and OT asset, with the reason and the calculation.
- An asset risk score that combines weaknesses, business criticality, exposure and HNDL.
- A remediation plan that puts the most exposed systems first.

### Step by step

!!! abstract "Before you start"
    - **Permissions:** `assets.view`, `assets.manage`, `remediation.manage`.
    - Network scans of the systems in scope — see [Build your first cryptographic inventory](all_organizations.md#1-build-your-first-cryptographic-inventory-and-cbom).
    - From the data owners: how many years the data in each system must stay confidential.

1. In [Assets](../assets.md), select **HNDL assumptions**. Set the **Quantum threat year** your organization plans for (default **2030**) and the **Years to migrate** (default **2**). Select **Save and recalculate**.
2. Open each important asset and select **Edit context**. Set **Business criticality**, **Exposure** and **Data lifetime (years)** — for example `25` for a citizen registry or `1` for a public news site. For many assets at once, use **Import CSV**.

    ![Asset details with HNDL verdict](../assets/img/user-guide/assets--details.png)

3. The asset list is sorted by asset risk score, highest first. Select **HNDL at risk only** to see the assets with the purple **HNDL** badge: they use classical key exchange, and their data must stay confidential beyond the threat year. The details panel names each endpoint and shows the calculation, for example *Data must stay confidential 25 year(s) + 2 year(s) to migrate > 4 year(s) until 2030*.
4. In [Remediation](../remediation.md), create a plan. Tasks on critical, internet-facing and HNDL-exposed assets get a higher priority, and wave 2, **Post-quantum key exchange**, enables hybrid key exchange where it matters most.

**Check your result:** the high-risk systems are at the top of the asset list and the plan, each with a documented reason that you can show to the data owners and auditors.

## 2. Prove compliance with national cryptographic requirements

**The challenge**

National cybersecurity authorities define which algorithms, key sizes and protocols are allowed. An auditor asks: "Show me which systems do not meet the national standard, and why." Answering by hand, system by system, takes weeks and is out of date by the time it is finished.

- **Who:** Compliance officer, internal audit, CISO office
- **Stage:** Comply and report
- **Modules:** [Compliance](../compliance.md), [Compliance Profiles](../settings/compliance_profiles.md), [Reports & Exports](../reports.md)

!!! info "Relevant regulations"
    - **Saudi Arabia** — NCA National Cryptographic Standards (MODERATE and ADVANCED levels) and ECC-2:2024 control 2-8.
    - **UAE** — national cryptographic requirements for government and critical infrastructure (Category 1) and for other entities (Category 2); the National Encryption Policy asks government entities for approved migration plans.
    - **Qatar** — National Information Assurance Standard (NIAS) and the Qatar National Cryptographic Standard.
    - **USA** — NIST IR 8547 and the FIPS 203/204/205 algorithms; CNSA 2.0 for national security systems.

**What you get**

- A clause-by-clause result for every asset: **Pass**, **Fail** or **No data**, with the evidence for each failure.
- Regulator-ready PDF reports per compliance pack.
- An **assessment package**: one ZIP with the inventory, risk and action plan, compliance reports, remediation plan, open findings and CBOMs, with SHA-256 checksums.

### Step by step

!!! abstract "Before you start"
    - **Permissions:** `compliance.view`, `findings.view`; `compliance.create` to add your own profile or import a pack.
    - Recent network scans of the systems in scope. Compliance packs use the latest network or OT scan of every target.

1. Open [Compliance](../compliance.md) and select the pack for your entity:
    - **UAE Category 1** (government and critical infrastructure) or **UAE Category 2** (other entities);
    - **KSA NCS Moderate (128-bit)** or **KSA NCS Advanced (256-bit)**, depending on the classification of the data.
2. Read the tiles: the compliance percentage against the target, compliant and non-compliant assets, and assets with **No data**.
3. In **Clauses**, select a failing requirement to see each failing asset with its evidence, for example `tls:443` TLS 1.0 · below TLS 1.2.

    ![Compliance pack results](../assets/img/user-guide/compliance.png)

4. Check every asset with **No data** — it may mean the scan did not reach the right ports. Rescan if needed.
5. For a requirement without a built-in pack — for example the Qatar standard, CNSA 2.0 or an internal policy — create a [compliance profile](../settings/compliance_profiles.md#create-a-compliance-profile) with the required algorithms and a minimum PQC Readiness Score, or **Import pack** if you have one in YAML or JSON.
6. Select **Report (PDF)** for the clause-by-clause report, or **Assessment package** for the complete handover to the auditor.

**Check your result:** the auditor receives one package, and the `manifest.json` checksums let them verify that nothing was changed after it was built.

## 3. Report migration progress to leadership

**The challenge**

Ministers, agency heads and oversight bodies ask simple questions: "How ready are we? Are we improving? When will we be done?" Technical scan results do not answer them.

- **Who:** CISO, PQC program lead, executive leadership
- **Stage:** Comply and report, Monitor
- **Modules:** [Dashboard](../dashboard.md), [Compliance](../compliance.md), [Monitoring](../monitoring.md)

!!! info "Relevant regulations"
    - **USA** — OMB M-26-15: agency migration plans and progress reporting.
    - **Canada** — departmental plans and annual progress reports.
    - **UK** — NCSC: goals and an initial plan by 2028, priority migrations by 2031.

**What you get**

- The average PQC Readiness Score of your network and OT scans, and the share of scans in each readiness band. These figures cover only these scans and do not measure the whole organization's readiness.
- Progress towards the target for each compliance pack and profile.
- A trend of open findings and the changes of the week.
- Two management PDFs: **Crypto inventory** and **Quantum risk and action plan**.

### Step by step

!!! abstract "Before you start"
    **Permissions:** `scan.view`, `compliance.view`, `monitoring.view`.

1. Open the [Dashboard](../dashboard.md). Choose a time range with the selector in the top-right corner, for example **Last 30 days**.
2. Report the **PQC Readiness Score** as the average for network and OT scans. Include the share of scans in the **Quantum-Ready**, **Transition-Ready** and **Critical Risk** bands, and list what is not covered. Use migration plans and checked fixes to show overall PQC readiness.

    ![Dashboard](../assets/img/user-guide/dashboard.png)

3. Use **Compliance progress** to show each target, for example `5/6 · 83.33% (75%)`.
4. Use the **Monitoring** panel to show the trend: open findings for the last 30 days and **New**, **Came back** and **Fixed** this week.
5. On the [Compliance](../compliance.md#download-reports) page, download **Crypto inventory** and **Quantum risk and action plan** and attach them to the leadership report.

**Check your result:** repeat the same steps every month or quarter. Compare the same scope and settings each time. Report scores, compliance, open findings and completed migration work separately.

## 4. Discover cryptography inside servers without agents

**The challenge**

A network scan sees only what a server offers on the wire. It does not see the certificates and keys stored on disk, the Java keystores used by applications, the SSH keys of service accounts or the crypto libraries that are out of support. Government change control often does not allow new agents on production servers.

- **Who:** Infrastructure and server teams, security architects
- **Stage:** Discover
- **Modules:** [Hosts](../hosts.md), [Monitoring](../monitoring.md)

!!! info "Relevant regulations"
    - **UAE** — National Encryption Policy: automated discovery of cryptographic assets, including key management and data at rest.
    - **USA** — OMB M-26-15: identify systems that cannot support PQC (for example, out-of-support crypto libraries).
    - **Saudi Arabia** — NCA ECC-2:2024 control 2-8: key lifecycle management.

**What you get**

- For Linux: crypto libraries with versions and end-of-life status, OpenSSL and OpenSSH versions, certificates, the location of Java keystores (their certificates are optional), SSH keys and the files that hold private keys (path, owner and permissions only).
- For Windows: certificate stores, SCHANNEL protocol settings, cipher suite order and the .NET strong-crypto setting.
- Findings such as out-of-support libraries, private key files readable by other users and legacy protocols, and a CBOM per collection.

### Step by step

!!! abstract "Before you start"
    - **Permissions:** `hosts.manage`, `hosts.collect`, `hosts.view`.
    - A read-only service account on each server, for example `pqc-scan`, without sudo. Network access to SSH (port `22`) or WinRM over HTTPS (port `5986`).

1. In [Hosts](../hosts.md), select **Add host**. Enter a **Name**, the **Operating system**, the **Address** and the **User name**. For Linux, choose **Scanner-managed key (recommended)**.

    ![Add host](../assets/img/user-guide/hosts--add.png)

2. For a scanner-managed key, install the key once — with a one-time password, which is not stored, or by adding the key line yourself.
3. Select **Collect**. The status moves from **Queued** to **Collecting** to **Completed**.
4. Open the host and review **Host inventory**, the **Crypto packages** table (look for libraries that are not **Post-quantum ready** or are out of support) and **Findings**.
5. In [Monitoring](../monitoring.md), create a **Host collection** schedule so the inventory stays current.

**Check your result:** the server appears in [Assets](../assets.md) and its weaknesses in [Findings](../findings.md). No agent was installed on the server. Check [how private keys and keystores are handled](../hosts.md#what-is-collected) before you collect from sensitive servers.

## 5. Assess restricted networks without scanning

**The challenge**

In classified, air-gapped or highly sensitive networks, active scanning is often not allowed. The security team still has to know which protocols and algorithms are in use.

- **Who:** Network security, SOC, accreditation teams
- **Stage:** Discover
- **Modules:** [PCAP Insights](../pcap_insights.md), [Artifacts](../artifacts.md)

!!! info "Relevant regulations"
    - **USA** — OMB M-26-15: complete inventory, with unknown public-key algorithms treated as vulnerable. CNSA 2.0 for national security systems.
    - **Qatar** — NIAS: cryptographic controls for classified information.

**What you get**

- The protocols, versions, cipher suites and key exchange actually negotiated in the captured traffic, per host.
- A PQC Readiness Score for the capture, if it can be scored, and a CBOM, without sending a single packet to the network.

### Step by step

!!! abstract "Before you start"
    - **Permissions:** `pcap.upload`, `pcap.view`.
    - A traffic capture approved by the network owner, taken on a SPAN port or network TAP. Start it before clients connect so the handshakes are included.

1. Take the capture with your approved tool, for example `tcpdump -i eth0 -w segment.pcap port 443 or port 22 or port 500 or port 4500`. Keep files under 25 MB.
2. Move the file to the platform according to your data transfer procedure.
3. In [PCAP Insights](../pcap_insights.md), drag the file onto **Upload PCAP Files** and wait for **Completed**.
4. Read the **Protocol Summary**, **Cryptographic Strength Heatmap** and **Quantum Resistance Scores** to find the hosts that use weak or classical-only cryptography.

    ![Network flow analysis](../assets/img/user-guide/pcap--flows.png)

5. For certificate stores or configuration files exported from the network, use [Artifacts](../artifacts.md).
6. Export the **CBOM** for the inventory.

**Check your result:** the weak sessions appear in [Findings](../findings.md) with the hosts involved, and the network was never actively probed.

## Next step

See also [Banking, payments & insurance](banking.md) and [Energy, utilities & manufacturing](critical_infrastructure.md), which cover many public-sector operators of critical infrastructure.
