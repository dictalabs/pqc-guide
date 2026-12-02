# Consultants & Managed Service Providers

Consulting firms, auditors, system integrators and managed security service providers (MSSPs) run PQC readiness assessments for their clients and support them through the migration. They need repeatable results, reports under their own name and a clean handover. Start with the [use cases for every organization](all_organizations.md), then continue here.

## 1. Deliver a branded PQC readiness assessment

**The challenge**

A client asks for a PQC readiness assessment against their national requirements, in a few weeks. The consultant must discover the client's cryptography, assess it against the regulator's clauses, propose a prioritized plan and hand over a professional report package — under the consultancy's name, and in a form the client's auditor can verify.

- **Who:** Consultant, engagement lead, MSSP analyst
- **Stage:** All stages
- **Modules:** [Branding](../settings/branding.md), [Scanner](../scanner/standard_scan.md), [Hosts](../hosts.md), [Assets](../assets.md), [Compliance](../compliance.md), [Remediation](../remediation.md)

!!! info "Relevant regulations"
    Depends on the client:

    - **Saudi Arabia** — NCA National Cryptographic Standards and ECC-2:2024 control 2-8; SAMA circular for financial clients.
    - **UAE** — Category 1 (government and critical infrastructure) or Category 2 (other entities); National Encryption Policy.
    - **Qatar** — NIAS and the Qatar National Cryptographic Standard, using a compliance profile.
    - **USA, EU, UK and others** — see [Regulations at a glance](index.md#regulations-at-a-glance).

**What you get**

- Reports with your organization name, logo, accent color and footer, such as *Confidential – prepared for Example Bank*.
- An assessment package (ZIP) with the crypto inventory, the quantum risk and action plan, a clause-by-clause report per pack, the remediation plan, open findings and CBOMs.
- A `manifest.json` with the SHA-256 checksum of every file, so the client can verify the package.

### Step by step

!!! abstract "Before you start"
    - **Permissions:** `branding.update`, `scan.scan`, `hosts.manage`, `hosts.collect`, `assets.manage`, `compliance.view`, `findings.view`, `remediation.manage`.
    - A signed scope and rules of engagement from the client: domains, IP ranges, servers, read-only accounts and, for OT, the approved methods and time windows.
    - Your logo as PNG or JPEG, at most 512 KB.

1. **Brand the reports.** In **Settings → Branding**, enter the **Organization name**, **Accent color**, **Footer text** (for example *Confidential – prepared for Example Bank*) and upload the **Logo**. Select **Save branding**.

    ![Branding](../assets/img/admin-guide/settings--branding.png)

2. **Discover.** Scan the agreed domains and ranges in [Scanner](../scanner/standard_scan.md), collect from the agreed servers in [Hosts](../hosts.md), and add repositories, captures and files as agreed.
3. **Add client context.** In [Assets](../assets.md), import the client's asset register with **Import CSV**, and set the **HNDL assumptions** with the client.
4. **Assess.** On the [Compliance](../compliance.md) page, select the packs that match the client — for example **KSA NCS Moderate (128-bit)**. Review every failing clause and every **No data** result; rescan if a scan missed ports.
5. **Plan.** In [Remediation](../remediation.md), create a plan named for the engagement, for example *Example Bank – PQC plan*.
6. **Hand over.** On the [Compliance](../compliance.md#assessment-package) page, select **Assessment package**, choose the packs, keep **CBOMs** and **Open findings (CSV)**, and select **Download ZIP**.

    ![Assessment package](../assets/img/user-guide/compliance--assessment-package.png)

7. Send the package encrypted, to named recipients only.

**Check your result:** every report in the package carries your branding, and the client can verify each file with the checksums in `manifest.json`.

!!! tip "One installation per client"
    Branding, HNDL assumptions and alert rules apply to the whole installation. Use a separate installation for each client, or update the branding before each engagement.

## 2. Track the client's migration as a managed service

**The challenge**

After the assessment, the client wants ongoing support: regular rescans, alerts when something gets worse, help with fixes and a monthly report. The service provider needs to deliver this efficiently for many clients.

- **Who:** MSSP analyst, service manager
- **Stage:** Remediate, Monitor
- **Modules:** [Monitoring](../monitoring.md), [Integrations](../integrations/index.md), [Remediation](../remediation.md), [Dashboard](../dashboard.md)

!!! info "Relevant regulations"
    - **USA** — OMB M-26-15 and **UAE** — National Encryption Policy: an inventory that is kept up to date.
    - **Saudi Arabia** — SAMA and **Singapore** — MAS: action plans with tracked progress.

**What you get**

- Scheduled rescans and a change feed for the client's estate.
- Alerts and events in the client's or your own SOC tools.
- Verified fixes and a monthly view of progress.

### Step by step

!!! abstract "Before you start"
    **Permissions:** `monitoring.manage`, `scan.scan`, `hosts.collect`, `integrations.view`, `integrations.create`, `integrations.update`, `remediation.manage`.

1. In [Monitoring](../monitoring.md), create schedules for the client's networks and servers — see [Keep the inventory current](all_organizations.md#5-keep-the-inventory-current-and-catch-expiring-certificates).
2. In [Integrations](../integrations/index.md), connect your SOC tool (SIEM, Splunk or webhook) or the client's ServiceNow, and Slack or email. Then choose the Slack and email alerts in [Notifications](../notifications.md).
3. Work the remediation plan with the client's teams; use **Push to Jira**, then **Mark fixed** or **Verify now** after each fix — see [Fix, track and verify](all_organizations.md#4-fix-track-and-verify).
4. Each month, record the **Dashboard** measures and send the client the **Quantum risk and action plan** report and the plan's progress.

    ![Monitoring changes](../assets/img/user-guide/monitoring--changes.png)

**Check your result:** the client receives the same measures each month and sees changes as they happen.

## Next step

Read [Branding](../settings/branding.md) and [Compliance → Assessment package](../compliance.md#assessment-package) for the details of each report.
