# Every Organization

These use cases apply to every organization, whatever its industry. Most PQC programs start here: find the cryptography, fix the easy problems, then keep the picture current.

## 1. Build your first cryptographic inventory and CBOM

**The challenge**

"Where do we use RSA and elliptic-curve cryptography?" Most organizations cannot answer this question. Cryptography sits in web servers, VPNs, SSH, certificate stores, Java keystores, application code, third-party software and devices. Spreadsheets and interviews miss most of it and are out of date the day they are finished. Without an inventory there is no migration plan, no risk assessment and no evidence for the regulator.

- **Who:** CISO, security architect, PQC program lead, auditor
- **Stage:** Discover
- **Modules:** [Scanner](../scanner/standard_scan.md), [Hosts](../hosts.md), [DevOps Analysis](../devops_analysis.md), [PCAP Insights](../pcap_insights.md), [Artifacts](../artifacts.md), [Assets](../assets.md), [Reports & Exports](../reports.md)

!!! info "Relevant regulations"
    - **USA** — OMB M-26-15: discovery phase 2026–27 and automated inventory management; earlier, OMB M-23-02 asked for an annual inventory.
    - **Saudi Arabia** — SAMA: inventory procedures by 31 Dec 2026. NCA ECC-2:2024 control 2-8: defined and reviewed cryptography requirements.
    - **UAE** — National Encryption Policy: automated discovery and an up-to-date record of cryptographic assets.
    - **EU** — PQC roadmap: inventories and dependency maps by end-2026. **UK** — NCSC: full discovery by 2028. **Singapore** — MAS: inventory of algorithms, key lengths, protocols, systems and dependencies.

**What you get**

- One list of your assets and their asset risk scores, when available.
- A PQC Readiness Score for each scan, collection or analysis that can be scored.
- A **CBOM** (Cryptographic Bill of Materials) in CycloneDX 1.7 for every scanned subject, ready for your inventory or GRC tool.
- A **Crypto inventory** PDF for management and auditors.

### Step by step

!!! abstract "Before you start"
    - **Permissions:** `scan.scan` for network scans, `hosts.manage` and `hosts.collect` for servers, `devops.add_repo` and `devops.repo_scan` for repositories, `pcap.upload` and `artefact.upload` for files, `assets.manage` to set context, `compliance.view` for the inventory report.
    - A list of your domains, public IP ranges and main internal subnets.

1. **Scan your network services.** In [Scanner](../scanner/standard_scan.md), run a **Standard** scan for each domain, IP address or subnet, for example `example.com` or `192.168.10.0/24`. This finds TLS, StartTLS, SSH and IPsec with their protocols, cipher suites, key exchange and certificates.
2. **Look inside your servers.** In [Hosts](../hosts.md), [prepare a collection account](../hosts.md#prepare-the-target-host) and [check each server's identity](../hosts.md#how-connections-are-trusted) before you add it. Select **Collect**, then [review the collection](../hosts.md#partial-and-failed-collections). This finds certificates, keystores, SSH keys and crypto libraries that a network scan cannot see.
3. **Scan your code.** In [DevOps Analysis](../devops_analysis.md), connect your main GitHub or GitLab repositories and run a scan. This finds weak crypto calls, insecure libraries and hard-coded keys.
4. **Add what you cannot scan.** Upload traffic captures to [PCAP Insights](../pcap_insights.md) and third-party software, certificate stores or firmware to [Artifacts](../artifacts.md).
5. **Give the assets business context.** In [Assets](../assets.md), select **Import CSV** to load owner, business criticality, exposure and data lifetime from your CMDB, or edit assets one by one.

    ![Asset list with asset risk scores](../assets/img/user-guide/assets.png)

6. **Export the inventory.**
    - For each scan, collection or upload, export the **CBOM** in JSON or XML — see [Reports & Exports](../reports.md#export-a-scan-or-repository-report).
    - On the [Compliance](../compliance.md#download-reports) page, select **Crypto inventory** for the PDF.

**Check your result:** the [Dashboard](../dashboard.md) shows the average PQC Readiness Score of your network and OT scans and the weak algorithms found most often. **Assets** lists your assets and their asset risk scores.

## 2. Check internet-facing services for PQC readiness

**The challenge**

Internet-facing services carry the most traffic an attacker can record today. Are your websites, APIs, mail servers and VPN gateways ready for hybrid post-quantum key exchange such as `X25519MLKEM768`? Do any of them still accept TLS 1.0 or weak cipher suites?

- **Who:** Network and security engineers, web and platform teams
- **Stage:** Discover, Prioritize
- **Modules:** [Scanner](../scanner/standard_scan.md), [Scan History & Reports](../scanner/scan_history.md), [Assets](../assets.md)

!!! info "Relevant regulations"
    - **USA** — NIST IR 8547: quantum-vulnerable public-key algorithms deprecated after 2030, disallowed after 2035.
    - **Singapore** — MAS proposal: internet-facing assets first.
    - **Australia** — ASD ISM: stop using RSA, DH, ECDH and ECDSA by end-2030.

**What you get**

- For every service: TLS versions, cipher suites, key exchange groups including post-quantum ones, certificate key and signature, SSH algorithms and IKE settings.
- A grade and PQC Readiness Score per scan, and the list of weaknesses with how to fix them.

### Step by step

!!! abstract "Before you start"
    **Permissions:** `scan.scan`, `scan.view`, `assets.manage`.

1. In [Scanner](../scanner/standard_scan.md), select **Standard** and enter a public domain, for example `www.example.com`. Change **TLS Port** if the service uses another port, for example `8443`. Select **Start Scan**.
2. When the scan is **Completed**, open it from [Scan History & Reports](../scanner/scan_history.md).
3. In **Quantum Assessment**, check **Is PQC Safe**: **Yes** means a hybrid or post-quantum key exchange was detected. In **SSL TLS Overview** and **SSL TLS Protocols**, check the key exchange and that only TLS 1.2 and 1.3 are offered. In **Overall Weaknesses**, review what to fix.

    ![TLS results of a scan](../assets/img/user-guide/scanner--result-tls.png)

4. Repeat for your other public services, or scan a public IP range in one go.
5. In [Assets](../assets.md), set **Exposure** to **Internet facing** for these assets, so their asset risk score and remediation priority reflect it.

**Check your result:** every public service has a grade, and the assets that offer only classical key exchange are visible in **Assets** and [Findings](../findings.md).

## 3. Remove weak cryptography quickly

**The challenge**

Before the post-quantum migration, most estates still have problems that are already exploitable today: SSL and TLS 1.0/1.1, 3DES and RC4 cipher suites, SHA-1 signatures, short RSA keys, expired certificates. These are cheap to fix and reduce real risk now.

- **Who:** System administrators, network team, security operations
- **Stage:** Prioritize, Remediate
- **Modules:** [Findings](../findings.md), [Remediation](../remediation.md)

!!! info "Relevant regulations"
    - **Payments** — PCI DSS v4.0: strong cryptography only.
    - **Saudi Arabia, UAE, Qatar** — national cryptographic standards list forbidden algorithms and minimum key sizes.

**What you get**

- A list of weaknesses grouped by type, with the affected assets and step-by-step fix guidance.
- A remediation plan whose first wave is configuration changes only.

### Step by step

!!! abstract "Before you start"
    **Permissions:** `findings.view`, `findings.update`, `remediation.view`, `remediation.manage`.

1. Open [Findings](../findings.md) and choose the **By weakness** view. Each row is one type of problem and the number of assets that have it.

    ![Findings grouped by weakness](../assets/img/user-guide/findings--by-weakness.png)

2. Select a weakness and open a finding to read **How to fix**.
3. In [Remediation](../remediation.md), create a plan with **Critical and high** findings. The first wave, **Configuration changes**, holds the quick wins: disable old TLS versions, remove broken cipher suites and weak SSH key exchange, rotate hard-coded secrets.
4. Work through the wave-1 tasks with the asset owners. After each fix, select **Mark fixed**. The [verification setting](../remediation.md#choose-when-tasks-are-verified) decides when it is checked. To check it now, select **Verify now**. If a scan starts, you also need permission for that type of scan.

**Check your result:** when new results confirm the fixes, the findings become **Fixed** and the tasks become **Done**.

## 4. Fix, track and verify

**The challenge**

Finding problems is the easy part. The hard part is to turn hundreds of findings into work for the right teams, in the right order, and to prove that each fix worked. Tickets closed by hand are not evidence.

- **Who:** Security engineers, IT operations, PQC program lead
- **Stage:** Remediate
- **Modules:** [Remediation](../remediation.md), [Findings](../findings.md), [Integrations](../integrations/index.md)

!!! info "Relevant regulations"
    - **USA** — OMB M-26-15: agency migration plans with priorities.
    - **Saudi Arabia** — SAMA: quantum risk assessment with action plans by 31 Mar 2027.
    - **UK** — NCSC: initial migration plan by 2028.

**What you get**

- A remediation plan in five waves: configuration, post-quantum key exchange, certificates and keys, libraries and code, then OT and vendor-dependent changes.
- Tasks in Jira with the steps, configuration and verification for each fix.
- Tasks that close when all their findings are resolved, with new scan results to help prove each fix.

### Step by step

!!! abstract "Before you start"
    - **Permissions:** `remediation.manage`, `findings.view`; `integrations.create` to set up Jira.
    - Optional — a Jira integration set up in [Integrations](../integrations/jira.md).

1. In [Remediation](../remediation.md), enter a **Plan name**, for example *Q1 PQC migration*, choose the **Findings** to include and select **Create plan**.
2. Open the plan. Tasks are ordered by wave and priority — severity, number of findings, regulatory weight and the asset's criticality, exposure and harvest-now-decrypt-later risk.

    ![Remediation task](../assets/img/user-guide/remediation--task.png)

3. Open a task and select **Push to Jira** to hand it to the owning team.
4. After the fix, select **Mark fixed** to use your [verification setting](../remediation.md#choose-when-tasks-are-verified), or **Verify now** to start checking now. If a scan starts, you also need permission for that type of scan. Findings that cannot be rescanned need a new upload or manual review.
5. When all its findings are resolved, the task becomes **Done**. If this happens after new scan results, the linked Jira issue gets a comment. If the results still show a problem, the task is **Reopened** with the findings that remain.

**Check your result:** the plan shows the progress of every wave, and the [Dashboard](../dashboard.md) shows fixed findings under **Changes this week**.

## 5. Keep the inventory current and catch expiring certificates

**The challenge**

An inventory is out of date as soon as someone deploys a new server or changes a configuration. Weaknesses that were fixed come back, and certificates expire and cause outages. Regulators now ask for an inventory that stays current, not a yearly snapshot.

- **Who:** Security operations, infrastructure team
- **Stage:** Monitor
- **Modules:** [Monitoring](../monitoring.md), [Dashboard](../dashboard.md)

!!! info "Relevant regulations"
    - **USA** — OMB M-26-15: keep the inventory continuously updated.
    - **UAE** — National Encryption Policy: near-real-time record of cryptographic assets.
    - **EU** — DORA: update cryptographic controls as cryptanalysis advances.

**What you get**

- Scheduled rescans of networks, OT devices and hosts.
- A change feed: new weaknesses, weaknesses that came back, weaknesses fixed, certificates expiring, failed runs.
- Alerts to Slack or email, and a trend of open findings over time.

### Step by step

!!! abstract "Before you start"
    **Permissions:** `monitoring.view` and `monitoring.manage`, plus `scan.scan` or `hosts.collect` for the scans the schedule starts. To schedule a host collection, you also need `hosts.view`. To choose alert channels, you need `integrations.view` and `integrations.update`.

1. In [Monitoring](../monitoring.md), select **New schedule**. Enter a **Name** such as *Weekly DMZ rescan*, choose the **Scan** type and **Target**, and set **Repeat** to **Weekly** at a quiet time, for example `02:00`.

    ![New schedule](../assets/img/user-guide/monitoring--new-schedule.png)

2. Create one schedule for each important network range and host.
3. On the **Alert rules** tab, keep the defaults or adjust them — for example, warn about certificates **30** days before expiry — and select **Save rules**.
4. Add a Slack or email integration in [Integrations](../integrations/slack_email.md) if you do not have one. Then, in [Notifications](../notifications.md), choose the channels for each event under **Monitoring** and send a test message.
5. Each week, review the **Changes** tab and the **Trends** tab.

**Check your result:** the **Monitoring** panel on the [Dashboard](../dashboard.md) shows open findings for the last 30 days, this week's changes and the next scheduled run.

## 6. Send changes to your SOC and ticketing tools

**The challenge**

Security operations teams work in their SIEM and ticketing tools, not in another console. Cryptographic changes — a new weak service, a weakness that came back, a certificate about to expire — should arrive where the team already works.

- **Who:** SOC, ITSM owner, security engineering
- **Stage:** Monitor
- **Modules:** [Integrations](../integrations/index.md), [Monitoring](../monitoring.md)

!!! info "Relevant regulations"
    - **USA** — OMB M-26-15: automation for policy enforcement and compliance reporting.
    - **EU** — DORA: ICT risk management and incident detection.

**What you get**

- Monitoring events in your SIEM (Syslog CEF), Splunk (HEC), ServiceNow or any system through a signed webhook.
- Filters by event type and minimum severity, so only the changes that matter are sent.

### Step by step

!!! abstract "Before you start"
    - **Permissions:** `integrations.create`, `integrations.view`.
    - Connection details for your tool, for example the Splunk HEC URL and token or the ServiceNow instance.

1. Open [Integrations](../integrations/security_tools.md) and, under **Security tools (SIEM, ticketing, webhooks)**, select **+ Syslog / SIEM (CEF)**, **+ Splunk HEC**, **+ Webhook** or **+ ServiceNow**.
2. Enter a **Name** and the connection fields.
3. Under **Events**, choose the events to send — for example **New weakness**, **Weakness came back** and **Certificate expiring** — and the **Minimum severity**.

    ![Webhook integration](../assets/img/user-guide/integrations--webhook.png)

4. Save, then select **Send test** on the new card and confirm the test event arrives.
5. For webhooks, verify the signature of each delivery on the receiving side — see [Verify webhook signatures](../integrations/security_tools.md#verify-webhook-signatures).

**Check your result:** the next scheduled rescan that finds a change creates an event in your tool.

## Next step

Continue with the use cases for your industry: [Government & public sector](government.md), [Banking, payments & insurance](banking.md), [Energy, utilities & manufacturing](critical_infrastructure.md), [Software & technology vendors](software_vendors.md) or [Consultants & managed service providers](consultants.md).
