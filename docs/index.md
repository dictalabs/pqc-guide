# QuantumShield User Guide

**Post-Quantum Cryptography Readiness**

Find, assess and improve the cryptography your organisation uses, and prepare for post-quantum cryptography.

<div class="grid cards" markdown>

-   :material-rocket-launch:{ .lg .middle } **Start here**

    ---

    Learn the basics and run your first scan.

    [Getting Started :octicons-arrow-right-24:](getting_started.md)

-   :material-briefcase-outline:{ .lg .middle } **Use cases**

    ---

    Find step-by-step guides for your industry.

    [Browse use cases :octicons-arrow-right-24:](use_cases/index.md)

-   :material-radar:{ .lg .middle } **Run a scan**

    ---

    Check the cryptography on your websites, servers and networks.

    [Standard Scan :octicons-arrow-right-24:](scanner/standard_scan.md)

-   :material-chart-box-outline:{ .lg .middle } **Review your results**

    ---

    See what was found and what to fix first.

    [Findings :octicons-arrow-right-24:](findings.md)

-   :material-calculator-variant-outline:{ .lg .middle } **Understand the scores**

    ---

    See how PQC Readiness Scores, asset risk scores and HNDL results are calculated.

    [How scores are calculated :octicons-arrow-right-24:](scores.md)

-   :material-shield-lock-outline:{ .lg .middle } **Security and data**

    ---

    See what the platform accesses, keeps and protects.

    [Security & data handling :octicons-arrow-right-24:](security.md)

</div>

## Overview

**QuantumShield** helps your organisation find the cryptography it uses, rate what it finds, check compliance and plan its move to post-quantum cryptography.

A large enough quantum computer will break the public-key cryptography that protects almost all digital communication today. Preparing takes years — so it starts with knowing where that cryptography is. QuantumShield addresses this by offering:

- **Network scanning** — assess TLS, StartTLS, SSH and IPsec on domains, IPs and subnets, or probe industrial devices safely with OT-safe mode.
- **Source code scanning** — connect GitHub or GitLab repositories and find weak crypto, hard-coded keys and insecure libraries.
- **Traffic analysis** — upload PCAP files for zero-touch analysis of TLS, SSH, OPC UA, Modbus and MQTT sessions.
- **Artifact analysis** — analyse executables, packages, certificate stores, OPC UA PKI folders, device configs and firmware offline.
- **Host collection** — read the certificate stores, keystores, SSH keys and crypto libraries inside servers over read-only SSH or WinRM, without installing anything.
- **CBOM import** — add CBOMs from other tools and suppliers, and download one combined inventory.
- **Continuous monitoring** — schedule rescans, see what changed between runs and get alerted before certificates expire.
- **Risk and remediation** — rank assets by risk and harvest-now-decrypt-later exposure, triage every finding in one place and turn findings into an ordered remediation plan.
- **Scoring & compliance** — rate cryptography with a scoring profile, check requirements with compliance packs and profiles, and prepare an assessment package for auditors.

The platform collects cryptographic evidence from independent sources to help you understand your PQC readiness. **Findings** shows the weaknesses found. The **PQC Readiness Score** on the **Dashboard** uses only network and OT scans:

| Source | Module | What it inspects | Touches live systems? |
|---|---|---|---|
| Network endpoints | **Scanner** | TLS, StartTLS, SSH and IPsec on domains, IPs and CIDR ranges | Yes — active connection |
| Industrial devices | **Scanner → OT-safe** | OPC UA policies and certificates, plaintext OT protocols | Yes — minimal, read-only |
| Source code | **DevOps Analysis** | Weak crypto functions, insecure libraries, hard-coded keys | No — reads repository |
| Network traffic | **PCAP Insights** | Protocols and algorithms observed in captured traffic | No — offline file |
| Files and software | **Artifacts** | Executables, libraries, packages, certificate stores, configs, firmware images | No — offline file |
| Other tools and suppliers | **CBOM Import** | CycloneDX CBOMs | No — uploaded file |
| Servers | **Hosts** | Certificate stores, keystores, SSH keys, crypto libraries and TLS/SSH configuration inside the server | Yes — read-only sign-in over SSH or WinRM |

## Accessing QuantumShield

Access the platform through a standard web browser, at the URL provided by your organisation.

- **Supported browsers:** current versions of Google Chrome, Microsoft Edge, Mozilla Firefox, or Safari.
- **Network requirements:** your device needs HTTPS access to the QuantumShield server; make sure any VPN or firewall rules allow this.

## Login

![Sign-in page](assets/img/getting-started/login.png)

1. On the **Welcome back** page, enter your **Email or Username**.
2. Enter your **Password**. Select the eye icon to show or hide what you typed.
3. Select **Login**.

When sign-in succeeds, a **Login successful** notification appears and the **Dashboard** opens. Use the sun / moon icon in the top-right corner to switch between light and dark mode.

Change the password your administrator gave you as soon as you sign in for the first time — see [User Profile](user_profile.md#update-password).

| Message | What to do |
|---|---|
| *Invalid email/username or password.* | Check Caps Lock and try your email instead of your username (or vice-versa). |
| *User account disabled.* | Your administrator has disabled the account. Ask them to re-enable it. |

The platform rate-limits sign-in attempts; after repeated failures, wait a few minutes before trying again.

## Interface

![Main layout of the platform](assets/img/user-guide/dashboard.png)

### Sidebar

The sidebar on the left lists the modules you have permission to use. Items you don't have access to are hidden.

It is grouped into sections:

| Section | Item | Purpose |
|---|---|---|
| — | **Dashboard** | PQC Readiness Score for network and OT scans, compliance progress, OT summary, recommendations and monitoring trend — see [Dashboard](dashboard.md). |
| **Scans** | **Scanner** | Scan domains, IPs and subnets; OT-safe scanning; scan history — see [Scanner](scanner/standard_scan.md). |
| | **DevOps Analysis** | Connect repositories and scan source code — see [DevOps Analysis](devops_analysis.md). |
| | **PCAP Insights** | Upload and analyse network traffic captures — see [PCAP Insights](pcap_insights.md). |
| | **Artifacts** | Offline analysis of executables, packages, certificates, configs and firmware — see [Artifacts](artifacts.md). |
| | **Hosts** | Agentless discovery inside servers over read-only SSH or WinRM — see [Hosts](hosts.md). |
| | **Monitoring** | Scheduled rescans, changes, trends and alert rules — see [Monitoring](monitoring.md). |
| **Results** | **Assets** | Assets ranked by their asset risk score, with business context — see [Assets](assets.md). |
| | **CBOM Import** | CBOMs from other tools and suppliers, and one combined inventory — see [CBOM Import](cbom_import.md). |
| | **Findings** | All weaknesses from every source, with triage — see [Findings](findings.md). |
| | **Remediation** | Remediation plans and tasks with step-by-step fix guidance — see [Remediation](remediation.md). |
| | **Compliance** | UAE and KSA requirements checked clause by clause; assessment package — see [Compliance](compliance.md). |
| **Administration** | **Access Management** | Users, roles and permissions — see [Users](access_management/users.md). |
| | **Integrations** | Jira, Slack, Email, AI model, SIEM, Splunk, ServiceNow and webhooks — see [Integrations](integrations.md). |
| | **Notifications** | Which events go to each Slack and email channel — see [Notifications](notifications.md). |
| | **Settings** | Scoring, compliance profiles, algorithm standards, API keys and report branding — see [Settings](settings/scoring_profiles.md). |

At the bottom of the sidebar:

- **Your name and role** — opens [User Profile](user_profile.md).
- **Logout** — ends your session. Always sign out on shared computers.
- **Collapse / Expand** (arrow) — shrinks the sidebar to icons to give the workspace more room.

### Header

- **Search** — quickly find pages and items.
- **Theme toggle** (sun / moon) — switch between dark and light mode. Your choice is remembered in this browser.
- **Settings** (gear) — shortcut to the Settings page.

### Common controls

| Control | Where you'll see it | Behaviour |
|---|---|---|
| **View** | Tables | Opens a detail dialog for that row. |
| **Items per page** | Below tables | Changes how many rows are listed (for example 5, 10, 20). |
| **Search & Filter** | Users, roles, API keys | Narrow lists by text, status or role. **Clear** resets filters. |
| **Export Report** | Scan and repository reports | Downloads the report as CSV, JSON, PDF or CBOM. |

Short confirmation and error messages appear in the bottom-right corner (for example, *Login successful*). They close automatically.

Continue with [Getting Started](getting_started.md).
