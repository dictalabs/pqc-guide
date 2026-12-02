# FAQ

## General

??? question "Does scanning affect my production systems?"
    A **standard** scan opens normal TLS / SSH connections, similar to a client connecting — the same load as a few browser visits per cipher tested. For industrial devices use **OT-safe** mode, or use **PCAP Insights** and **Artifacts** for zero-touch analysis.

??? question "Which option should I use for industrial (OT) networks?"
    In order of safety: **Artifacts** (offline files) → **PCAP Insights** (captured traffic) → **OT-safe scan** (minimal live probing, in an agreed window). Never use a standard scan on OT devices.

??? question "Does the platform store my source code?"
    The repository is copied temporarily for analysis, and the copy is normally deleted afterwards. The findings stay in the platform and can include file paths and short code extracts. Detected secrets are masked, but some may be missed. See [Security and data](#security-and-data).

??? question "What does a score of 10 mean?"
    Everything that was scored received the highest rating in your scoring profile. It does not prove that the whole system has moved to post-quantum cryptography, because some items may not have been scanned or scored.

??? question "Why does my TLS 1.3 site score below 8?"
    TLS 1.3 with classical key exchange (ECDHE / X25519) is secure today but quantum-vulnerable. Enabling hybrid ML-KEM key exchange and removing legacy cipher suites raises the score.

??? question "Can I change how algorithms are rated?"
    Yes — administrators can edit the [scoring profile](settings/scoring_profiles.md). Changes apply to future scoring.

??? question "Which compliance frameworks are included?"
    Four packs are built in: UAE Category 1, UAE Category 2, KSA NCS Moderate (128-bit) and KSA NCS Advanced (256-bit). On the [Compliance](compliance.md) page, you can import more packs or [create one from a regulation](compliance.md#create-a-pack-from-a-document), and administrators can create their own [compliance profiles](settings/compliance_profiles.md).

??? question "Can I automate scans?"
    Yes. [Monitoring](monitoring.md) runs network scans, OT-safe scans and host collections on a schedule and alerts you when something changes. Repositories can be scanned on a schedule or on every pull request. Other systems can integrate using [API keys](settings/api_keys.md).

??? question "Which export should I give an auditor?"
    The **Assessment package** from the [Compliance](compliance.md) page: it bundles the crypto inventory, the quantum risk and action plan, a clause-by-clause report per compliance pack, the remediation plan and, optionally, the open findings and CBOMs in one ZIP with checksums. For a single target, the scan report **PDF** for people and the **CBOM** for tools.


??? question "Can I scan a whole subnet?"
    Yes. Enter a CIDR range such as `192.168.1.0/24` in **Target URL or IP Address**. Each live host is scanned individually, so start with a small range to estimate timing.

??? question "Which source code platforms are supported?"
    **GitHub** and **GitLab**, both public and private repositories. Private repositories need an access token with read access.

??? question "Which protocols does PCAP Insights recognise?"
    TLS, SSH and IPsec, plus industrial and IoT protocols such as OPC UA, Modbus TCP and MQTT. Other protocols seen in the capture (for example SMTP or FTP) are listed on the uploaded file.

??? question "What is the difference between PCAP Insights and an OT-safe scan?"
    **PCAP Insights** analyses traffic you have already captured — nothing is sent to any device. An **OT-safe scan** connects to the devices you list, one port at a time, with read-only requests. Prefer PCAP Insights when the plant operator does not allow active probing.

??? question "What file types can I upload to Artifacts?"
    ZIP or TAR archives of certificate stores or OPC UA PKI folders, single certificates (PEM, DER, P7B, P12), configuration files (`sshd_config`, nginx, OpenSSL, strongSwan, Mosquitto), firmware images, and executables, libraries and packages (EXE, DLL, SYS, SO, DYLIB, JAR, WAR, APK, CLASS, DEX) — up to 100 MB per upload. See [Artifacts → Supported files](artifacts.md#supported-files).

??? question "How do I know a fix really worked?"
    After you apply the fix, select **Mark fixed** on the task in [Remediation](remediation.md). Your verification setting decides when it is checked. To start checking it now, select **Verify now**. Some findings need a new upload or manual review instead of a rescan.

    **Done** means that all findings in the task are resolved. They can be fixed, accepted risks or false positives. Check the findings if you need proof of a fix.

??? question "Does a host collection install an agent?"
    No. [Hosts](hosts.md) signs in over read-only SSH (Linux) or WinRM (Windows), and a collection changes nothing on the host. Installing or rotating a scanner key does update the account's `authorized_keys` file. See [Security and data](#security-and-data) for how private keys are handled.

??? question "Why can't I see Access Management or Settings?"
    These pages appear only if your role includes the matching `view` permission (for example `users.view` or `scoring.view`). Check **My Profile → Permissions** and see the [Permissions reference](access_management/roles.md#permissions-reference).

??? question "Who can see the API keys I create?"
    API keys are personal — each user sees and manages only the keys they created.

??? question "What is the difference between a PQC Readiness Score and actual PQC migration?"
    The **score** rates the cryptography that was found. **Migration** is the work of replacing quantum-vulnerable cryptography and checking that the replacement works. A score of 8/10 does **not** mean that 80% of the migration is complete.

    | | PQC Readiness Score | Actual PQC migration |
    |---|---|---|
    | **Question** | How does the cryptography we found rate against our scoring profile? | Have our systems moved to approved post-quantum cryptography? |
    | **Covers** | On the Dashboard: scored network and OT scans in the selected period, including repeat scans. Not hosts, source code, PCAP files or artifacts. | All systems in scope, including applications, certificates, keys, devices and suppliers |
    | **Changes when** | Scans, the selected period or the scoring profile change | Systems are upgraded, tested and verified |
    | **Evidence** | Scan results and scores | Algorithms in use, test results, rescans, CBOMs and owner approval |

    The score also includes the strength of today's classical cryptography, so it can improve without any move to PQC. **Quantum-Ready** on the Dashboard is a score range (8 or higher), not proof of migration or a certification. If there are no completed scans, the Dashboard shows a notice and a score of zero. This zero is not a rating.

    A remediation plan's percentage shows **closed tasks**, and **Won't fix** also counts as closed. Accepted risks and false positives can close tasks too. To confirm migration, define the systems in scope, then check the algorithms and evidence for each one.

## Security and data

For the full details, see [Security & Data Handling](security.md).

??? question "Does Quantosys modify customer systems?"
    Scanning and analysis do not change the configuration of your systems. What each module does:

    | Module | What happens on your systems |
    |---|---|
    | **Standard scan** | Connects to network services and tests them. This is active testing: it creates traffic and log entries and can trigger security alerts. Agree a time with the system owner. |
    | **OT-safe scan** | Checks only the ports you list. It sends no write or control commands. |
    | **Hosts** | Signs in and reads information. A collection writes nothing to the host. |
    | **DevOps Analysis** | Makes a temporary copy of the repository and does not change the code. |
    | **PCAP Insights**, **Artifacts**, **CBOM Import** | Analyze uploaded files only. Nothing is sent to the source systems, and uploaded programs are not run. |

    Some features make a change because you set them up:

    - **Install key** and **Rotate key** in Hosts update the service account's `~/.ssh/authorized_keys` file. You can add the line yourself instead. Deleting a host from the platform does not remove this line, so remove it on the server.
    - PR-triggered scans can add a pull-request webhook to a GitHub repository.
    - Integrations such as Jira and ServiceNow create or update records in those systems.

??? question "Does it collect private keys?"
    The platform does not need your private keys, but some files it analyzes can contain them:

    - **Windows hosts:** only whether a certificate has a private key is recorded. Keys are not exported.
    - **Linux hosts:** `.key`, `.p12` and `.pfx` files are not copied. Other text-format (PEM) private keys that are detected are skipped, or removed on the host before the file is read. **Java keystores** (`.jks`, `.keystore`, `.jceks`, `.bks`) are not copied by default. If **Read keystore certificates** is on for a host, readable files within the collection limits are copied in full, including any private keys. Private keys are not kept in the results.
    - **Artifacts:** an uploaded key is read to find its type, size and protection. The key itself is not kept in the results.
    - **Source code:** detected secrets are masked in the results, but some may be missed. Limit who has `devops.view`, and replace any real secret that is found.
    - **PCAP files:** sign-in details in recognized IMAP, SMTP and FTP commands are hidden. Other sensitive details can remain, so limit who has `pcap.view`.

    See [Private keys and sensitive files](hosts.md#private-keys-and-sensitive-files) for how each file type is handled. If any file must not leave a server, do not give the service account permission to read it.

??? question "Where are results stored?"
    In the platform's own database.

    Uploaded PCAP files and artifacts are kept in temporary storage and normally deleted after processing. If processing stops unexpectedly, a file can remain. Data also leaves the platform when you export it, send it through an integration or notification, or use an AI model on another server.

??? question "Does the platform send data to an AI provider?"
    Not unless someone adds an AI model and turns it on. The model can be a cloud service or run on your own server.

    - **Packs from documents:** the draft name and document text are sent when you use AI. **Also read it with AI** is off by default. The platform tries to replace email addresses, IPv4 addresses and key or certificate blocks first, but other confidential text can still be sent.
    - **Remediation:** nothing is sent by default. If an **Allow AI remediation** option is selected in Remediation, finding details are sent when someone selects **Remediation from AI**, and **automatically** after a plan is created. The platform tries to remove host names, IP addresses and file paths, but may miss some. OT findings are not sent for AI remediation.

    **Use built-in playbooks only** in Remediation stops all AI remediation requests. To stop new requests from all AI features, turn off the AI model in [Integrations](integrations/ai.md). Requests already in progress may still finish. See [AI features](security.md#ai-features).

??? question "How are credentials protected?"
    | Credential | Protection |
    |---|---|
    | User passwords | Stored as Argon2 hashes, not as readable text. |
    | Host credentials, repository tokens and integration settings | Encrypted in the database. The encryption key is kept outside the database. |
    | API keys | Stored as an Argon2 hash and an encrypted copy. The owner can show the key again if their role has `api_keys.view`. |
    | One-time password for **Install key** | Used once and not stored. |

    Saved integration passwords, tokens, Slack webhook URLs and AI model API keys are encrypted. They are not shown when you edit the settings. Leave a secret field empty to keep its saved value. If you change the AI provider, enter its API key if it needs one.

    This protects these credentials, not the whole database. Users with `integrations.view` can still see other settings, such as server addresses and email recipients. Use accounts and tokens with the minimum access and, for Windows hosts, WinRM over HTTPS with certificate checking on.

??? question "How are historical reports retained?"
    The platform keeps the **data** used to create reports, not a copy of every report you download. Save the PDF, CSV and ZIP files you need for audits in your own records system.

    | Data | How long it is kept |
    |---|---|
    | Scan results, findings and CBOMs | No automatic age limit, but data can be replaced or deleted |
    | Monitoring events | 365 days |

    - **Repository rescans:** a rescan can replace earlier results and the earlier CBOM. Export them first if you need a record of each version.
    - **Deletion:** deleting a host also deletes its collections, CBOMs and findings. For other items, some related records can remain, so do not use deletion in the platform as proof that all data was erased.

    There is no setting for how long scan results are kept. If you must keep or delete data for a fixed period, agree a process with your administrator and provider.

## Sign-in and access

??? question "“Invalid email/username or password.”"
    Check Caps Lock, then try signing in with your email instead of your username (or the reverse). If you still can't sign in, ask an administrator to reset your password.

??? question "“User account disabled.”"
    An administrator has disabled your account. Ask them to enable it in **Access Management → Users**.

??? question "A page or button described in this guide is missing"
    Your role doesn't include the permission. Open **My Profile → Permissions**, compare with the [Permissions reference](access_management/roles.md#permissions-reference), and ask an administrator to update your role.

??? question "I'm signed out unexpectedly"
    Sessions expire after a period of inactivity. Sign in again. If it happens repeatedly, check that your browser accepts storage for the site.

## Scanner

??? question "The scan stays in Queued"
    Scans run in the background. If several scans are already running, new scans wait their turn. If a scan stays queued for a long time, contact your administrator.

??? question "The scan fails or finds nothing"
    - Check the target spelling and that it resolves in DNS.
    - Make sure the platform can reach the target — firewalls often block scanning from outside networks.
    - Check the port numbers; services on non-standard ports need the **TLS Port**, **SSH Port** or **Start TLS Port** fields.

??? question "The score is N/A"
    No cryptographic protocol was observed — for example an OT device that only accepts plaintext Modbus. Review the findings: plaintext exposure is itself a risk.

??? question "A scan takes a long time"
    Targets that support many legacy cipher suites take longer to enumerate (several minutes is normal). Large CIDR ranges scan every live host.

??? question "What happens if a scan, collection or analysis is interrupted?"
    It does not continue from where it stopped. What to do depends on the type:

    | Type | What happens | What to do |
    |---|---|---|
    | **Network and OT-safe scans** | Not retried automatically. Most scan errors mark the scan **Failed**. By default, a scan still **Queued** or **Running** after 4 hours is also marked **Failed** at the next check, **even if it is slow or still waiting**. Checks run every 10 minutes, and your administrator can change the 4-hour limit. | Check the system and the cause, then scan again. For large targets, use smaller ranges. For OT devices, agree a new time with the plant operator. |
    | **Host collections and artifact analyses** | Not retried automatically. A stuck job is marked failed after about 20 minutes, when its status is next checked. | Collect or upload again. |
    | **PCAP analyses and repository scans** | Some processing errors are retried automatically. An unexpected failure can still leave the job unfinished. | If it fails or stays unfinished, contact your administrator, then upload or scan again. |

    For host collections, see [Partial and failed collections](hosts.md#partial-and-failed-collections).

    You can select **Stop** for a network or OT-safe scan. It may not stop immediately: a step already in progress can finish, and the scan can still complete. For OT devices, do not rely on **Stop** as a safety control. Scheduled runs that were missed are not run later.

??? question "How does it handle false positives?"
    A user with `findings.update` can review the evidence on the [Findings](findings.md#triage-a-finding) page, set the status to **False positive** and add a note. Always add the reason, because the note is optional.

    - The status is kept when the same finding appears in a later scan.
    - It applies to that finding only, not to every similar one.
    - It does not change the original scan report or its score.
    - Use **Accepted risk** when the finding is correct but your organization has decided to accept it.

    Accepted risks do not expire automatically, so review them regularly.

??? question "Can it scan systems without internet access?"
    Yes, the systems being scanned do not need internet access. The platform only needs to reach them over your network. If it cannot, use [PCAP Insights](pcap_insights.md) or [Artifacts](artifacts.md) with files transferred through your approved process.

    Some features of the platform use internet access or connect to other services:

    - **DevOps Analysis:** uses code-scanning rules from an online registry and needs access to your Git provider.
    - **TLS scans, including OT-safe:** can contact the certificate's OCSP and CRL addresses to check revocation. Without access, the revocation result may be unavailable.
    - **Integrations:** need access to the connected service.
    - **AI model:** optional. A cloud model needs internet access, but a model on your own network may not.

    Code signatures are checked offline, without a revocation check.

## DevOps analysis

??? question "Validate Repository fails"
    - The URL must match the selected **Provider** (GitHub or GitLab).
    - For **Private** repositories, the access token must be valid, not expired and have read access to the repository.

??? question "Too many “Hardcoded Keys” findings"
    Test fixtures and sample files often contain example keys. Review the paths; findings in test data can usually be accepted, but real secrets must be rotated.

## PCAP Insights

??? question "My file is rejected"
    Only `.pcap` and `.pcapng` files are accepted. Export from Wireshark using one of these formats.

??? question "Protocols show as “Not decoded” or crypto details are missing"
    The capture probably started after the sessions were established. Start capturing **before** clients connect so the handshakes are recorded.

## Artifacts

??? question "Upload fails"
    The maximum size is 100 MB. Split large certificate stores or upload configs and firmware separately.

## Dashboard

??? question "Compliance didn't change when I changed the time range"
    This is expected: compliance reflects the latest evaluation and is independent of the time filter.

??? question "The Dashboard is empty"
    Run at least one scan, PCAP upload or artifact analysis, then refresh.
