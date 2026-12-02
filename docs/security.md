# Security & Data Handling

This page explains what Quantosys connects to, what data it reads and keeps, and how to protect that data. Use it for your security review before you run a scan or host collection, or upload a file.

## At a glance

| Question | Answer |
|---|---|
| Does it install an agent? | No. |
| Does it change the systems it checks? | Scans and analysis do not change system settings. Some [optional features](#optional-features-that-make-changes) make changes that you request. |
| Can a scan affect a system? | A standard scan is active testing. It creates traffic and log entries and can trigger security alerts. |
| Can it read private keys? | It does not need them, but some files it reads can contain them. See [Private keys and secrets](#private-keys-and-secrets). |
| Are saved credentials protected? | Yes. See [Credentials](#credentials). |

## What each module accesses

| Module | Access | What it reads |
|---|---|---|
| **Standard scan** | Connects to network services. It can check common ports and services, as well as the ports you enter. | Protocols, algorithms, certificates and service details |
| **OT-safe scan** | Connects to the OT ports you list, with no write or control commands. Optional device identity checks send a read-only request. | OPC UA and TLS security settings, certificates, open unencrypted services and optional device details |
| **Hosts** | Signs in to Linux over SSH (default port `22`) or Windows over WinRM (default port `5986`). | Certificates, SSH public keys, crypto settings, software versions and details of key files. Java keystores with the listed extensions are copied only if you choose this option. See [What is collected](hosts.md#what-is-collected). |
| **DevOps Analysis** | Connects to GitHub or GitLab and makes a temporary copy of the repository. | Source code, libraries and hard-coded secrets |
| **PCAP Insights** | Uses the file you upload. Sends nothing to the captured systems. | Captured network traffic |
| **Artifacts** | Uses the file you upload. Uploaded programs are not run. | Certificates, settings, firmware, software and code signatures |
| **CBOM Import** | Uses the file you upload. Links in the file are not opened. | Algorithms, certificates, protocols, keys, vulnerabilities and other details in the CBOM |
| **Packs from documents** | Uses the regulation you upload. AI is optional. | Text in the document |

Get approval from the system owner before a scan or host collection. For OT devices, also agree a time with the plant operator.

### Optional features that make changes

| Feature | What changes |
|---|---|
| **Install key** or **Rotate key** in Hosts | Updates the service account's `~/.ssh/authorized_keys` file. You can add the first key yourself instead. |
| **PR-triggered scans** | Can add a pull-request webhook to a GitHub repository. |
| **Jira and ServiceNow integrations** | Create or update records in those systems. |

Deleting a host in Quantosys does **not** remove its key from the server. Remove that line from `authorized_keys` yourself.

### Other connections

- **TLS checks, including OT-safe:** can contact the certificate's OCSP and CRL addresses to check revocation.
- **Standard scans:** can send DNS requests.
- **DevOps Analysis:** connects to your Git provider and uses code-scanning rules from an online registry.
- **Integrations:** send data to the services you set up.
- **AI model (optional):** sends data to the AI provider or server you choose. See [AI features](#ai-features).

## AI features

AI is off until someone adds an [AI model](integrations/ai.md) and turns it on. Scans and scores do not need it.

| Feature | What is sent | When it is sent |
|---|---|---|
| **Packs from documents** | The draft name and the text read from the document. Before sending the text, the platform tries to replace email addresses, IPv4 addresses and PEM key or certificate blocks. **Other confidential text can still be sent.** Long documents are sent in parts. | When you create a draft with **Also read it with AI** selected, or select **Read with AI** or **Run AI again**. **Also read it with AI** is off by default. |
| **Remediation** | Finding type, category, source, severity, algorithm, protocol, platform or product, programming language, title and description. | Only if an **Allow AI remediation** option is selected in Remediation. Then it is sent when someone selects **Remediation from AI**, and **automatically** after a plan is created. |
| **Fetch models** and **Test** | Your API key, if you use one. **Test** also sends a short test message. | When you select the button. |

Remediation sends nothing to the AI by default. The default setting is **Use built-in playbooks only (nothing is sent to the AI)**. With either **Allow AI remediation** option, creating a plan sends requests **automatically** for up to 20 types of finding that have no built-in or AI-written playbook yet. Opening **How to fix** does not send anything by itself.

Before finding details are sent, the platform tries to replace host names, IP addresses and file paths in the platform, title and description. This is automatic and **may miss some details**, such as internal names or text in other fields. OT findings and findings from OT-safe scans are not sent for AI remediation. AI-written playbooks are used for other findings only after someone approves them.

!!! warning "Before you turn on AI"
    - Get approval for the provider, its location, and how it keeps and uses your data. To keep requests on your network, use an approved model on your own server. Check where it runs and whether it sends data anywhere else.
    - Leave **Also read it with AI** off for confidential documents, and do not select **Read with AI** later.
    - Check the setting in Remediation before you turn on a model. **Use built-in playbooks only** stops all AI remediation requests, including **Remediation from AI**, but not document reading. To stop new requests from all AI features, select **Turn off** for the AI model in [Integrations](integrations/ai.md). Requests already in progress may still finish.
    - AI can be wrong. Check every rule, command and setting before you use it.

## Data that is kept

| Data | What is kept |
|---|---|
| **Scans and host collections** | Results, findings, CBOMs and asset details |
| **Repositories** | Results that can include file paths and short code extracts. Detected secrets are masked, but some may be missed. The temporary copy of the repository is normally deleted after the scan. |
| **PCAP files** | Analysis results, which can include connection details. Known email and FTP sign-in details are hidden, but other sensitive details can remain. The uploaded file is normally deleted after processing. |
| **Artifacts** | Analysis results. The uploaded file is normally deleted after processing. |
| **Imported CBOMs** | The converted CBOM, checked items and findings. |
| **Packs from documents** | The text read from the document, suggested rules, the review and, if used, details of the AI request. The draft keeps this after the pack is published. Deleting the draft does not delete its published pack. |
| **AI-written playbooks** | The playbook, its review status, the AI model and, if available, the cost. |
| **Monitoring events** | Kept for 365 days. |

Results are stored in the platform's own database. Scan results, findings and CBOMs have no automatic age limit, but they can be replaced or deleted. If processing stops unexpectedly, a temporary file can remain.

Deleting an item may not delete every related record, so do not use deletion as proof that all data was erased. Keep your own copies of the reports you need for audits. See [How are historical reports retained?](faq.md#security-and-data) in the FAQ.

## Private keys and secrets

| Source | How private keys and secrets are handled |
|---|---|
| **Windows hosts** | Only whether a certificate has a private key is recorded. Keys are not exported. |
| **Linux hosts: key files** | `.key`, `.p12` and `.pfx` files are not copied. Other text-format (PEM) private keys that are detected are skipped, or removed on the host before the file is read. |
| **Linux hosts: Java keystores** | `.jks`, `.keystore`, `.jceks` and `.bks` files are not copied by default. If **Read keystore certificates** is on, readable files within the collection limits are copied in full, **including any private keys**. Private keys are not kept in the results. |
| **Artifacts** | An uploaded key is read to find its type, size and protection. The key itself is not kept in the results. |
| **Source code** | Secrets found by the secret scanner are replaced with their length and part of a SHA-256 fingerprint. Code lines from secret-related checks are also masked, but some values may be missed. Other code extracts are not masked. |
| **PCAP files** | Sign-in details in recognized IMAP, SMTP and FTP commands are hidden. Other sensitive details, or sign-in details in a different format, can remain. |

!!! warning "Before you collect or upload"
    - Review the [Linux files collected](hosts.md#linux-data) with the server owner.
    - Keep **Read keystore certificates** off unless you have approval. If a file must not leave a Linux server, do not give the service account permission to read it.
    - Remove private keys from uploads when they are not needed.
    - Limit captures to the traffic you need.
    - Replace any real secret found in code or in a capture. Masking or deleting the result does not make the secret safe again.

## Credentials

| Credential | Protection |
|---|---|
| **User passwords** | Stored as Argon2 hashes, not as readable text. |
| **Host credentials, repository tokens and integration settings** | Encrypted in the database. The encryption key is kept outside the database. Saved integration passwords, tokens and Slack webhook URLs are not shown when you edit an integration. Leave the field empty to keep the saved value. |
| **AI model API key** | Encrypted in the database and not shown again. If you change the provider without entering a new key, the saved key is removed. |
| **API keys** | Stored as an Argon2 hash and an encrypted copy. The owner can show the key again if their role has `api_keys.view`. |
| **One-time password for Install key** | Used once and not stored. |

This protects these credentials, not all the data in the database.

For Linux hosts, the server's SSH key is checked before credentials are sent. If no key is pinned and there is no expected fingerprint, the first connection trusts the key it receives. For a stronger check, enter the **Expected host key fingerprint** before the first collection or **Install key**.

For Windows hosts, use WinRM over HTTPS and keep certificate checking on. See [How connections are trusted](hosts.md#how-connections-are-trusted) and [How credentials are protected](hosts.md#how-credentials-are-protected).

## Who can see the data

Access depends on the permissions in each user's role. Give these permissions only to people who need them:

| Permission | Why it is sensitive |
|---|---|
| `devops.view` | Can show code extracts. Secret masking can miss some values. |
| `pcap.view` | Can show captured traffic details. Some sensitive details can remain. |
| `integrations.view` | Can show integration settings, such as server addresses and email recipients. Saved passwords, tokens and Slack webhook URLs are hidden. |
| `integrations.update` | Can change where data is sent, including the AI provider, and choose Slack and email events. |
| `compliance.create` | Can upload regulations, send their text to a ready AI model and publish packs. |
| `remediation.manage` | Can allow AI remediation, ask AI for fixes and approve AI-written playbooks. If AI remediation is allowed, creating a plan can also send AI requests. |
| `cbom.view` | Can show imported CBOMs and download a combined inventory of the sources the user can view. |
| `hosts.manage` | Can change host connections and credentials, install keys and delete hosts. |
| `hosts.collect` | Can start a collection that reads files from a host. |
| `api_keys.view` | Lets users show their own API keys again. |

See the [Permissions reference](access_management/roles.md#permissions-reference) for the full list.

Reports, CBOMs and integration messages can contain details of your systems and weaknesses. Once data leaves the platform, its protection depends on where it is stored and who can access it.

## Security review checklist

- [ ] Get written approval, and agree the systems and a time for the scan.
- [ ] For OT, start with uploaded files or captured traffic. Do not rely on **Stop** as a safety control.
- [ ] Use read-only service accounts without sudo, and tokens with the minimum access. If you want PR-triggered scans with automatic webhooks, approve the extra webhook permission.
- [ ] Check which files each service account can read, and which hosts have **Read keystore certificates** turned on.
- [ ] Approve the AI provider before anyone adds it, then check the AI setting in Remediation.
- [ ] Check the SSH fingerprint, and keep TLS certificate checking on.
- [ ] Review who has the sensitive permissions above.
- [ ] Review uploads, exports, integrations and notification channels before you share data.
- [ ] Agree who replaces exposed secrets, and how long reports and data are kept.

## Next step

Review [Roles & Permissions](access_management/roles.md), then read [What is collected](hosts.md#what-is-collected) before you add a host.
