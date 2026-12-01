# Energy, Utilities & Manufacturing (OT)

Power, water, oil and gas, transport and manufacturing run industrial control systems that stay in service for 15 to 30 years. Devices cannot be scanned like IT servers, many protocols carry no encryption at all, and firmware updates depend on the vendor. Quantum-vulnerable certificates and firmware signatures deployed today may still be in use when quantum computers arrive. Start with the [use cases for every organization](all_organizations.md), then continue here.

!!! warning "Agree every OT activity with the plant operator"
    Follow your site's change management for any activity on an OT network. The methods below are ordered from no contact with devices (traffic captures and offline files) to minimal, read-only contact (OT-safe scan). See [Choosing the right OT method](../scanner/ot_safe_scan.md#choosing-the-right-ot-method).

## 1. Discover OT cryptography passively from traffic

**The challenge**

The plant cannot accept any new traffic on the control network, but the security team needs to know which devices talk in plaintext, which OPC UA security policies are really used and which certificates the devices present.

- **Who:** OT security engineer, control system engineer, SOC
- **Stage:** Discover
- **Modules:** [PCAP Insights](../pcap_insights.md), [Dashboard](../dashboard.md)

!!! info "Relevant regulations"
    - **Industrial (global)** — IEC 62443 (SR 4.3 / CR 4.3): use of recognized, strong cryptography in industrial systems and components.
    - **EU** — PQC roadmap: high-risk use cases, including critical infrastructure, first (2030).
    - **Singapore** — CSA Quantum-Safe Handbook for critical information infrastructure owners; MAS proposal: critical information infrastructure by end-2029.
    - **UAE** — Category 1 requirements for government and critical infrastructure.

**What you get**

- The OT devices observed on the network, with protocol, address, security (plaintext or encrypted), certificate and quantum risk.
- The share of OT traffic in plaintext and the devices that accept plaintext.
- The OPC UA security policies **Used** in real sessions compared with those **Offered** by servers.

### Step by step

!!! abstract "Before you start"
    - **Permissions:** `pcap.upload`, `pcap.view`.
    - A SPAN / mirror port or network TAP on the control network, approved by the plant operator.

1. Start the capture before clients connect, so the handshakes are included — ideally across a controller restart or reconnect cycle. For example: `tcpdump -i eth0 -w plant.pcap port 4840 or port 502 or port 1883 or port 8883`. Keep files under 25 MB.
2. In [PCAP Insights](../pcap_insights.md), drag the file onto **Upload PCAP Files** and wait for **Completed**.
3. Open the capture and read **Industrial (OT) Protocols**: **OT devices**, **Plaintext traffic**, **Need PQC migration** and **OPC UA security policies**.

    ![Industrial (OT) protocols](../assets/img/user-guide/pcap--ot.png)

4. In the device table, note every device with **Security** = *Plaintext* and every device whose **Quantum risk** is *Migrate (RSA/ECC)*.
5. If OPC UA `None` or `Basic128Rsa15` appears under **Used**, real sessions are unprotected — raise this with the control system owner first.

**Check your result:** the **Industrial (OT) Devices** panel on the [Dashboard](../dashboard.md) shows the OT devices found, devices accepting plaintext, the share of plaintext OT traffic and the devices that need RSA/ECC migration.

## 2. Audit device PKI, configurations and firmware offline

**The challenge**

Device certificates, trust lists, broker configurations and firmware images decide how secure an OT system is, and how hard it will be to migrate. Engineers can export them, but nobody reviews them.

- **Who:** OT security engineer, device vendor manager
- **Stage:** Discover
- **Modules:** [Artifacts](../artifacts.md)

!!! info "Relevant regulations"
    - **USA** — CNSA 2.0: LMS/XMSS for software and firmware signing; NIST IR 8547: RSA and ECC signatures deprecated after 2030.
    - **Industrial (global)** — IEC 62443-4-2: component requirements for cryptography and software integrity.

**What you get**

- Every certificate in the device PKI (own, trusted, rejected and issuers), with key type and size, signature algorithm and validity.
- Configured protocols, ciphers and plaintext listeners from files such as `mosquitto.conf`, `sshd_config` or `ipsec.conf`.
- For each firmware image: **classical signatures only** or **post-quantum signature referenced**.

### Step by step

!!! abstract "Before you start"
    - **Permissions:** `artefact.upload`, `artefact.view`.
    - The files exported by the engineer: for an OPC UA server, ZIP the whole `pki/` folder; also configuration files and firmware images.

1. In [Artifacts](../artifacts.md), under **Upload an artifact**, select **Choose File** and pick the ZIP of the `pki/` folder.
2. Wait for **Completed** and open the artifact. Review **Certificates**: RSA 2048 or ECC certificates are quantum-vulnerable; expired or SHA-1 certificates need attention now.

    ![Artifact analysis](../assets/img/user-guide/ot-artifacts--details.png)

3. Upload the configuration files and review **Configurations** for plaintext listeners and weak ciphers.
4. Upload the firmware images and review **Firmware images** for the signature scheme.
5. Download the **CBOM** of each artifact. Use **CBOM history** later to prove what changed after the vendor's update.

**Check your result:** the device's weaknesses appear in [Findings](../findings.md) and the device has a recorded cryptographic profile, without connecting to it.

## 3. Assess industrial devices without disrupting production

**The challenge**

Traffic captures show only what devices actually use. To confirm what a device **offers** — for example whether an OPC UA server still accepts policy `None` — the team must ask the device directly. Normal IT scanners send thousands of probes and can crash fragile controllers.

- **Who:** OT security engineer, with the plant operator
- **Stage:** Discover, Monitor
- **Modules:** [OT-safe Scan](../scanner/ot_safe_scan.md), [Monitoring](../monitoring.md)

!!! info "Relevant regulations"
    - **Industrial (global)** — IEC 62443: security assessments that do not affect the safety and availability of the process.
    - **Saudi Arabia** — NCA Operational Technology Cybersecurity Controls (OTCC-1:2022), together with the National Cryptographic Standards.
    - **UAE** — Category 1 requirements for critical infrastructure.

**What you get**

- The OPC UA security policies and message security modes offered by each device, its server certificate, TLS on OT ports and plaintext protocol exposure.
- Optional read-only device identity: vendor, product and firmware version.
- A scheduled, low-impact rescan inside an agreed change window.

### Step by step

!!! abstract "Before you start"
    - **Permissions:** `scan.scan`, `scan.view`; `monitoring.manage` for schedules.
    - Approval from the plant operator, the device addresses, the ports to test and an agreed time window.

1. In [Scanner](../scanner/standard_scan.md), select **OT-safe** under **Scan mode**.
2. Enter the device address, for example `172.31.250.10`, and list only the ports to test in **OT ports**, for example `4840, 502`.
3. Turn on **Read device identity** only if the operator agreed. It sends one read-only request per device.
4. Select **I confirm these OT devices may be probed**, then **Start OT-safe Scan**.

    ![OT-safe scan](../assets/img/user-guide/scanner--ot-safe.png)

5. Open the result from [Scan History & Reports](../scanner/scan_history.md) (type **ipOT**). Check the OPC UA policies, the certificate and the plaintext exposure.
6. To repeat it, create an **OT-safe scan** schedule in [Monitoring](../monitoring.md). OT schedules require a change window, run at most once a day, test only the listed ports and never send identity requests.

**Check your result:** the device's offered policies and certificate are recorded, and only the listed ports were touched, one connection at a time.

## 4. Track OT findings to the right owners

**The challenge**

OT fixes are slow: they depend on maintenance windows, device vendors and safety approvals. Mixed with IT findings, they block IT progress or are forgotten. Each zone and cell has a different owner.

- **Who:** OT security lead, plant engineering, vendor management
- **Stage:** Prioritize, Remediate
- **Modules:** [Assets](../assets.md), [Remediation](../remediation.md)

!!! info "Relevant regulations"
    - **Industrial (global)** — IEC 62443-2-1 and 62443-3-2: a security program for the asset owner, with the system divided into zones.
    - **EU** — PQC roadmap: critical infrastructure in the 2030 high-risk group.

**What you get**

- OT assets with their zone, owner and criticality.
- OT and vendor-dependent changes in their own wave of the remediation plan, separate from quick IT fixes.
- Confirmation before verification starts an OT-safe scan. Findings from uploaded files or PCAP files need a new upload or manual review.

### Step by step

!!! abstract "Before you start"
    **Permissions:** `assets.manage`, `remediation.manage`, `scan.scan`.

1. In [Assets](../assets.md), open each OT asset and select **Edit context**. Set **OT zone** (for example *Level 1 cell A*), **Owner** and **Business criticality**. Use **Import CSV** for a whole site.
2. In [Remediation](../remediation.md), select the site's assets under **Assets (optional, all when empty)** before you create the plan. Check the selection, because leaving it empty includes **all** assets.
3. Wave 5, **OT and vendor-dependent changes**, holds actions such as *require signed and encrypted OPC UA*, *protect plaintext industrial protocols* and *move firmware signing to quantum-safe signatures*. Assign them to the owners with due dates that match the maintenance windows.

    ![Remediation task](../assets/img/user-guide/remediation--task.png)

4. After the change, use **Verify now** at the time agreed with the operator. For findings from an OT-safe scan, tick the confirmation when it appears, then select **Verify now** again. Do not use **Mark fixed** with the default batched setting unless the approved time also covers a delayed scan. If a finding came from an uploaded file, upload it again. Findings from PCAP files need manual review. See [Verify a fix](../remediation.md#verify-a-fix).

**Check your result:** the plan includes only the assets you selected. Each finding from an OT-safe scan is **Fixed** after a new scan no longer finds it. This plan does not control who can see other sites' plans.

## Next step

See [OT-safe Scan](../scanner/ot_safe_scan.md#interpreting-common-findings) for how to interpret common OT findings.
