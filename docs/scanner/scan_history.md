# Scan History & Reports

Every scan is kept in the scan history. From there you open the **Scan Report Details** — a complete, section-by-section explanation of what the platform found on the target, how each finding was rated and how the score was reached.

## Accessing Scan History & Reports

From the sidebar, select **Scanner**, then select the **Scan History** tab. The latest scans are also listed under **Recent Scan History** at the bottom of the configuration tab.

- **Required permission:** `scan.view`.

![Scan history](../assets/img/user-guide/scanner--history.png)

## Scan history list

| Column | Description |
|---|---|
| **Target** | Domain, IP or subnet that was scanned. |
| **Type** | `domain`, `ip`, or `ipOT` for OT-safe scans. |
| **Date** | Start time (UTC). |
| **Duration** | How long the scan ran. |
| **Progress** | Percentage complete. |
| **Score** | PQC Readiness Score (0–10). `N/A` when no cryptography was observed. |
| **Issues** | Number of weaknesses found. |
| **Status** | `Queued` → `Running` → `Completed`, or `Failed` if the target could not be scanned. |
| **Compliance** | For completed scans, how many applicable compliance packs and profiles the scan passes, for example `2/3 passed`. The platform may use **profiles** to mean both. Hover over the result to see which ones passed or failed. **n/a** means that none apply to this scan. Shown only if you have `compliance.view`. |
| **Actions** | **View** opens the scan report. |

## Open a scan report

Select **View** on any row. The **Scan Report Details** dialog opens. Scroll down to move through the sections described below.

![Scan report](../assets/img/user-guide/scanner--result.png)

### Report summary

The top of the report shows:

- **Scan ID** — unique identifier of the scan. Quote it when you contact support.
- **Status** — for example `completed`.
- **Score** — overall PQC Readiness Score (0–10).
- **Grade** — letter grade derived from the score (see the table below).
- **Total Weaknesses** — number of findings across all protocols.
- **Export Report** — download the report (see [Reports & Exports](../reports.md)).

| Grade | Score | Meaning |
|---|---|---|
| **A+** | 9.0 – 10 | Very high score |
| **A** | 8.0 – 8.9 | High score |
| **B** | 7.0 – 7.9 | Good — some upgrades recommended |
| **C** | 6.0 – 6.9 | Moderate — improvements needed |
| **D** | 4.0 – 5.9 | Poor — urgent upgrades required |
| **F** | below 4.0 | Critical — immediate action required |

### Scan Metadata and Domain Resolution

- **Scan Metadata** — target, start time and completion time.
- **Domain Resolution** — the DNS record types queried (**A / AAAA**) and every **Resolved IP** address. A domain can resolve to several IPv4 and IPv6 addresses; all of them are assessed.

### Quantum Assessment

Shows whether post-quantum cryptography was detected. It does not measure your organization's overall PQC readiness:

| Field | Meaning |
|---|---|
| **Status** | For example *Pqc Safe* when standardised PQC algorithms were negotiated. |
| **Is PQC Safe** | **Yes** if a post-quantum or hybrid key exchange (for example X25519 + ML-KEM) was detected. |
| **Message** | Plain-language explanation, for example *Standardized PQC algorithms detected.* |

!!! note "PQC safe does not mean no findings"
    A server can negotiate a hybrid PQC key exchange and still offer legacy cipher suites to older clients. Review the weaknesses below even when the status is *Pqc Safe*.

### Compliance

Directly below the Quantum Assessment, the **Compliance** section shows which compliance packs and profiles this scan passes or fails, and why. The totals may use **profiles** to mean both. It is shown only if you have `compliance.view`.

- The verdict line at the top summarises the result, for example *Compliant: passes all 3 applicable profiles.* or *Not compliant: fails 1 of 3 applicable profiles.* It also shows how many packs and profiles do not apply to this type of scan.
- Each pack or profile is listed with a status: **Fail**, **Pass**, **No data** or **Not applicable**. Failed packs and profiles are listed first and open automatically.
- Expand a pack or profile to see its checks in a table: **Clause**, **Requirement**, **Result** and **Why**. The **Why** column names the evidence, so you know exactly what to change.
- **View findings** (needs `findings.view`) opens the [Findings](../findings.md) page filtered to this scan. **Compliance PDF** downloads the compliance result of this scan as a PDF.

See [Compliance](../compliance.md) for how compliance packs and profiles are checked.

### ECH Details

Shows whether the server supports **Encrypted Client Hello**, which hides the website name a client asks for:

- **Overall ECH Support** — *Supported* or *Not Supported*.
- **PQC Protection** — protection level, whether PQC security is enabled, whether the connection is visible to observers and whether the algorithm choice is protected.
- **KEM / KDF / AEAD Algorithm** — the algorithms ECH uses, when supported.

### SSL TLS Overview

![TLS overview and cipher details](../assets/img/user-guide/scanner--result-tls.png)

A summary of the main TLS connection with its own **Score** and **Grade**:

| Field | Example | What to look for |
|---|---|---|
| **Version** | TLS 1.3 | TLS 1.2 or 1.3 only. |
| **Key Exchange** | ECDHE (P-384) | Classical ECDHE is quantum-vulnerable; hybrid ML-KEM is the goal. |
| **Key Size** | 2048 | Certificate key size. RSA below 3072 is rated weak by the default profile. |
| **Signature Algorithm** | sha256WithRSAEncryption | SHA-1 signatures are insecure. |
| **Cipher Suite** | TLS_CHACHA20_POLY1305_SHA256 | The suite negotiated with a modern client. |
| **Secure** | Yes | Whether the negotiated connection is considered secure. |

### Cipher Details

- **Negotiated Cipher** — the suite chosen for a modern client.
- **All Ciphers (n)** — every suite the server accepts.
- **Cipher Details (n)** — one card per suite with its protocol version, key size, OpenSSL name and a label:

| Label | Meaning | Action |
|---|---|---|
| **RECOMMENDED** | Modern AEAD suite with forward secrecy. | Keep. |
| **WEAK** | Works but outdated — for example `TLS_RSA_WITH_*` (no forward secrecy) or CBC-mode suites. | Disable when clients allow. |
| **UNSPECIFIED** | Not classified by the scoring profile. | Review; ask an administrator to add it to the [algorithm catalogue](../settings/algorithm.md). |

!!! tip "The quickest win"
    Disabling legacy `TLS_RSA_WITH_*` and CBC suites on the server usually raises the TLS score immediately.

### SSL TLS Protocols

![TLS protocols and certificate](../assets/img/user-guide/scanner--result-protocols.png)

Shows the **Highest Supported Version** and one card per protocol version — **SSL 2.0**, **SSL 3.0**, **TLS 1.0**, **TLS 1.1**, **TLS 1.2**, **TLS 1.3** — marked **Offered** or **Not Offered**, with the number of cipher suites for each.

Only TLS 1.2 and TLS 1.3 should be **Offered**.

### Certificate Info and revocation

| Field | Meaning |
|---|---|
| **Common Name** / **Alternative Names** | Who the certificate was issued to. |
| **Issuer** | The certificate authority (CA). |
| **Key Type** / **Key Size** | For example RSA 2048 or EC 256. RSA and ECC keys are quantum-vulnerable. |
| **Signature Algorithm** | How the CA signed the certificate. |
| **Valid from / Valid until** | Validity period. |
| **Fingerprint** | SHA-256 fingerprint for identification. |

**TLS Revocation Status** shows the OCSP status (for example *good*), the OCSP responder, whether the certificate is **Revoked**, CRL status and a one-line **Summary** such as *✓ Certificate is valid (OCSP verified)*. **Certificate Chains** lists the intermediate and root certificates.

### Additional TLS Services

Other TLS services discovered on the same host — for example **SMTPS on port 465** or database ports — each with its service type, StartTLS protocol, its own score and grade, weaknesses and protocol details. Some services (for example MongoDB) use custom wire protocols and are reported with a reason instead of results.

### START TLS Status

Results for mail services that upgrade to TLS: the service (for example *smtp*), whether a StartTLS connection could be established, the TLS version and cipher suite, and the **Ports Scanned** (25, 587, 465, 2525). *Unable to establish STARTTLS connection* simply means no StartTLS mail service was found on those ports.

### SSH Security Analysis

![SSH analysis](../assets/img/user-guide/scanner--result-ssh.png)

Shown when an SSH server is found. It has its own **Score** and **Grade**:

| Section | Content |
|---|---|
| **Overview** | Protocol (SSH 2.0), host, port found, server software (for example *GitLab-SSHD*). |
| **Key Exchange (KEX)** | Algorithms such as `curve25519-sha256` or `diffie-hellman-group14-sha256`. |
| **Host Keys** | Server key types such as `ssh-ed25519`, `ssh-rsa`. |
| **Encryption** / **MAC Algorithms** / **Compression** | Ciphers, integrity algorithms and compression offered. |
| **Weak counters** | Each algorithm box shows **Weak: x / y** — how many of the offered algorithms are weak — and marks individual items such as `ssh-dss (1024)` as **WEAK**. A hybrid key exchange such as `mlkem768x25519-sha256` at the top of the list means post-quantum SSH is offered. |
| **Detected Weaknesses** | Each weak algorithm with a severity — for example *HMAC-SHA1 classified as weak* (**HIGH**) or *Diffie-Hellman classified as insecure* (**CRITICAL**). |
| **Raw SSH Analysis** | The server's identification string. |
| **Fingerprints** | SHA-256 and MD5 fingerprints of each host key. |
| **Hardening Recommendations** | Suggested configuration changes, when available. |

### IPSec Status

Results of the IKE probe on UDP ports **500** and **4500**. When a VPN responds you see the encryption and hash algorithms, authentication methods, DH groups, vendor IDs and transforms it accepts. *port_closed* means no IKE service answered.

### JARM Fingerprint Analysis

The JARM fingerprint of the TLS service on each port. Identical fingerprints across hosts indicate the same server software and configuration — useful for finding every server that shares a weak configuration.

### Overall Weaknesses

![Overall weaknesses](../assets/img/user-guide/scanner--result-weaknesses.png)

The complete list of findings for the target. Each finding shows:

- a **type** — for example **CIPHER**, **SSH ALGORITHM**, **CERTIFICATE**;
- a **severity** — derived from the scoring profile rating;
- a **description** naming the item and the rule that flagged it, for example *TLS_RSA_WITH_AES_256_GCM_SHA384 classified as weak by scoring profile 'Default Scoring Profile'*.

| Severity | Comes from rating | Typical example |
|---|---|---|
| **CRITICAL** | Insecure | 3DES, RC4, 1024-bit keys, OPC UA policy `None` |
| **HIGH** | Weak | SHA-1, HMAC-SHA1, RSA key exchange, CBC suites |
| **MEDIUM / LOW** | Lower-priority issues | Classical-only signatures, configuration hardening |

## Next step

- [Export the report](../reports.md) as PDF, CSV, JSON or CBOM.
- Open **View findings** to triage the findings of this scan in [Findings](../findings.md) and plan fixes in [Remediation](../remediation.md).
- Fix the findings and re-scan, then use [CBOM history](../reports.md#cbom-history) to confirm what changed.
