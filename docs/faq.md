# FAQ

## General

??? question "Does scanning affect my production systems?"
    A **standard** scan opens normal TLS / SSH connections, similar to a client connecting — the same load as a few browser visits per cipher tested. For industrial devices use **OT-safe** mode, or use **PCAP Insights** and **Artifacts** for zero-touch analysis.

??? question "Which scan should I use for industrial (OT) networks?"
    In order of safety: **Artifacts** (offline files) → **PCAP Insights** (captured traffic) → **OT-safe scan** (minimal live probing, in an agreed window). Never use a standard scan on OT devices.

??? question "Does the platform store my source code or private keys?"
    Repository scans analyse the code to produce findings. For artifacts, private key material is never stored — only the key type, size and protection status.

??? question "What does a score of 10 mean?"
    The asset uses standardised post-quantum (or hybrid) algorithms and no weak or insecure items were found under your scoring profile.

??? question "Why does my TLS 1.3 site score below 8?"
    TLS 1.3 with classical key exchange (ECDHE / X25519) is secure today but quantum-vulnerable. Enabling hybrid ML-KEM key exchange and removing legacy cipher suites raises the score.

??? question "Can I change how algorithms are rated?"
    Yes — administrators can edit the [scoring profile](settings/scoring_profiles.md). Changes apply to future scoring.

??? question "Which compliance frameworks are included?"
    Four packs are built in: UAE Category 1, UAE Category 2, KSA NCS Moderate (128-bit) and KSA NCS Advanced (256-bit). Further packs can be imported on the [Compliance](compliance.md) page, and administrators can create their own [compliance profiles](settings/compliance_profiles.md).

??? question "Can I automate scans?"
    Yes. [Monitoring](monitoring.md) runs network, OT-safe and host scans on a schedule and alerts you when something changes. Repositories can be scanned on a schedule or on every pull request. Other systems can integrate using [API keys](settings/api_keys.md).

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

??? question "Can a finding be ignored?"
    Yes, with `findings.update` you can mark a finding **Accepted risk** or **False positive** on the [Findings](findings.md) page, with a note. It stays on record for auditors.

??? question "How do I know a fix really worked?"
    In [Remediation](remediation.md), select **Mark fixed and verify** on the task. The platform rescans the asset and closes the task only if the findings are gone.

??? question "Does host discovery install an agent?"
    No. [Hosts](hosts.md) signs in over read-only SSH (Linux) or WinRM (Windows), reads what it needs and changes nothing. Private keys never leave the host.

??? question "Why can't I see Access Management or Settings?"
    These pages appear only if your role includes the matching `view` permission (for example `users.view` or `scoring.view`). Check **My Profile → Permissions** and see the [Permissions reference](access_management/roles.md#permissions-reference).

??? question "Who can see the API keys I create?"
    API keys are personal — each user sees and manages only the keys they created.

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
