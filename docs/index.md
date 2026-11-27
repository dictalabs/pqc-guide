# QuantumShield User Guide

## Overview

**QuantumShield PQC Manager** (the PQC Scanner) builds an inventory of the cryptography your organisation relies on, scores how ready it is for the post-quantum era, and checks it against your compliance targets.

A large enough quantum computer will break the public-key cryptography that protects almost all digital communication today. Preparing takes years — so it starts with knowing where that cryptography is. QuantumShield addresses this by offering:

- **Network scanning** — assess TLS, StartTLS, SSH and IPsec on domains, IPs and subnets, or probe industrial devices safely with OT-safe mode.
- **Source code analysis** — connect GitHub or GitLab repositories and find weak crypto, hard-coded keys and insecure libraries.
- **Traffic analysis** — upload PCAP files for zero-touch analysis of TLS, SSH, OPC UA, Modbus and MQTT sessions.
- **Artifact audit** — analyse executables, packages, certificate stores, OPC UA PKI folders, device configs and firmware offline.
- **Host discovery** — read the certificate stores, keystores, SSH keys and crypto libraries inside servers over read-only SSH or WinRM, without installing anything.
- **Continuous monitoring** — schedule rescans, see what changed between runs and get alerted before certificates expire.
- **Risk and remediation** — rank assets by risk and harvest-now-decrypt-later exposure, triage every finding in one place and turn findings into an ordered remediation plan.
- **Scoring & compliance** — every finding is rated against a configurable scoring profile and checked clause by clause against UAE and KSA cryptographic requirements, with a ready-made assessment package for auditors.

The platform collects cryptographic evidence from independent sources and combines it into one readiness picture on the **Dashboard**:

| Source | Module | What it inspects | Touches live systems? |
|---|---|---|---|
| Network endpoints | **Scanner** | TLS, StartTLS, SSH and IPsec on domains, IPs and CIDR ranges | Yes — active connection |
| Industrial devices | **Scanner → OT-safe** | OPC UA policies and certificates, plaintext OT protocols | Yes — minimal, read-only |
| Source code | **DevOps Analysis** | Weak crypto functions, insecure libraries, hard-coded keys | No — reads repository |
| Network traffic | **PCAP Insights** | Protocols and algorithms observed in captured traffic | No — offline file |
| Files and software | **Artifacts** | Executables, libraries, packages, certificate stores, configs, firmware images | No — offline file |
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
| — | **Dashboard** | Overall PQC readiness, compliance progress, OT summary, recommendations and monitoring trend — see [Dashboard](dashboard.md). |
| **Scans** | **Scanner** | Scan domains, IPs and subnets; OT-safe scanning; scan history — see [Scanner](scanner/standard_scan.md). |
| | **DevOps Analysis** | Connect repositories and scan source code — see [DevOps Analysis](devops_analysis.md). |
| | **PCAP Insights** | Upload and analyse network traffic captures — see [PCAP Insights](pcap_insights.md). |
| | **Artifacts** | Offline analysis of executables, packages, certificates, configs and firmware — see [Artifacts](artifacts.md). |
| | **Hosts** | Agentless discovery inside servers over read-only SSH or WinRM — see [Hosts](hosts.md). |
| | **Monitoring** | Scheduled rescans, changes, trends and alert rules — see [Monitoring](monitoring.md). |
| **Results** | **Assets** | Every scanned asset ranked by risk, with business context — see [Assets](assets.md). |
| | **Findings** | All weaknesses from every source, with triage — see [Findings](findings.md). |
| | **Remediation** | Remediation plans and tasks with step-by-step fix guidance — see [Remediation](remediation.md). |
| | **Compliance** | UAE and KSA requirements checked clause by clause; assessment package — see [Compliance](compliance.md). |
| **Administration** | **Access Management** | Users, roles and permissions — see [Users](access_management/users.md). |
| | **Integrations** | Jira, Slack, Email, SIEM, Splunk, ServiceNow and webhooks — see [Integrations](integrations.md). |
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
