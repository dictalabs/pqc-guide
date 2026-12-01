# Glossary

AEAD
:   Authenticated Encryption with Associated Data — encryption that also guarantees integrity, e.g. AES-GCM, ChaCha20-Poly1305.

Algorithm standards
:   The platform's catalogue of recognised cryptographic items, organised as category → sub-category → item. See [Algorithm standards](settings/algorithm.md).

Analysis
:   A check of an uploaded PCAP file or artifact. The platform does not connect to the system the file came from. See [Key terms](getting_started.md#scan-collection-analysis-and-import).

Assessment package
:   A ZIP for auditors with the inventory, risk, compliance and remediation reports, open findings and CBOMs, plus checksums. See [Compliance](compliance.md#assessment-package).

Asset
:   Anything the platform found cryptography on — a network endpoint, a repository, a file or a host. Findings are grouped per asset. See [Assets](assets.md).

Asset risk score
:   A score from 0 to 100 that helps you decide which asset to fix first. A lower score is better. It uses open and in-progress findings, business importance, internet exposure and HNDL risk. It is separate from the PQC Readiness Score. See [How scores are calculated](scores.md#asset-risk-score).

CBOM
:   Cryptographic Bill of Materials — a machine-readable inventory of cryptographic assets, exported in CycloneDX format. See [CBOM](getting_started.md#cryptographic-bill-of-materials-cbom).

CBOM import
:   Adding a CBOM from another tool or supplier to your findings and inventory. See [CBOM Import](cbom_import.md).

CIDR
:   Notation for an IP range, e.g. `192.168.1.0/24` (256 addresses).

Cipher suite
:   The combination of key exchange, authentication, encryption and hash used by a TLS connection, e.g. `TLS_AES_256_GCM_SHA384`.

Code signature
:   A digital signature on an executable or package that proves who published it and that it was not changed. Checked offline in [Artifacts](artifacts.md).

Compliance pack
:   A set of rules for checking a regulation or standard clause by clause. It can be built in, imported or created from a document. It is separate from a compliance profile. The Compliance page checks the latest network or OT scan of every target. Reports for artifacts, hosts and imported CBOMs also show results. See [Compliance](compliance.md).

Compliance profile
:   Your own compliance check, based on required items, a minimum PQC Readiness Score, or both, with a target percentage. It is separate from a compliance pack. The platform sometimes uses **profiles** to mean both. See [Compliance packs and profiles](settings/compliance_profiles.md#compliance-packs-and-profiles).

Critical Risk
:   The Dashboard readiness band for network and OT scans with a PQC Readiness Score below 5.0. It is not an asset risk score.

Drift
:   A change between two results for the same target — a new weakness, one that came back, or one that was fixed. Shown in [Monitoring](monitoring.md).

ECH
:   Encrypted Client Hello — a TLS extension that hides which site a client is connecting to.

Finding
:   One weakness on one asset, found by a scan, host collection, analysis or CBOM import, with a severity and a status. See [Findings](findings.md).

Forward secrecy
:   A property of key exchanges (e.g. ECDHE) where a stolen long-term key cannot decrypt past sessions. Suites starting `TLS_RSA_WITH_` lack it.

Harvest now, decrypt later (HNDL)
:   Recording encrypted data today to decrypt it once a capable quantum computer exists.

Host collection
:   A check where the platform signs in to a server, reads the data it needs and analyzes it. Some screens call this **Host discovery**. See [Hosts](hosts.md).

Hybrid key exchange
:   Combining a classical and a post-quantum algorithm (e.g. X25519 + ML-KEM-768) so a connection stays secure if either one holds.

KEM
:   Key Encapsulation Mechanism — the post-quantum replacement for RSA / Diffie-Hellman key exchange, e.g. ML-KEM.

ML-KEM / ML-DSA / SLH-DSA
:   NIST post-quantum standards FIPS 203, 204 and 205 for key encapsulation and digital signatures.

Modbus / OPC UA / MQTT / BACnet / EtherNet/IP
:   Industrial and IoT communication protocols. OPC UA supports security policies; Modbus TCP has no built-in encryption.

OPC UA security policy
:   The algorithm set an OPC UA connection uses, e.g. `None` (no security), `Basic128Rsa15` (deprecated), `Basic256Sha256`, `Aes256_Sha256_RsaPss`.

OT
:   Operational Technology — systems that monitor and control industrial equipment (PLCs, HMIs, SCADA).

OT-safe scan
:   A minimal, read-only scan mode for industrial devices. See [Run an OT-safe scan](scanner/ot_safe_scan.md).

PCAP
:   A packet capture file (`.pcap`, `.pcapng`) recorded with tools such as Wireshark or tcpdump.

PQC
:   Post-Quantum Cryptography — algorithms designed to resist attacks by quantum computers.

PQC readiness
:   How prepared an organization is to move to post-quantum cryptography. It includes its inventory, plans, changes and checks. No single score can show all of this.

PQC Readiness Score
:   A rating of the cryptography found, based on the default scoring profile. The scale is 0–10, or 0–8 for PCAP. A higher score is better. It does not measure an organization's overall PQC readiness, asset risk or migration progress. See [How scores are calculated](scores.md#pqc-readiness-score).

Quantum-Ready
:   The Dashboard readiness band for network and OT scans with a PQC Readiness Score of 8.0 or higher. It does not prove that post-quantum cryptography is in use.

Readiness band
:   A group used on the Dashboard for the PQC Readiness Scores of network and OT scans: **Quantum-Ready**, **Transition-Ready** or **Critical Risk**.

Remediation plan
:   An ordered list of tasks, grouped in waves, built from open findings. See [Remediation](remediation.md).

Scan
:   A check of a network target, repository or pull request. See [Key terms](getting_started.md#scan-collection-analysis-and-import).

Scoring profile
:   The rule set that rates each algorithm as Recommended, Strong, Weak or Insecure. See [Scoring profiles](settings/scoring_profiles.md).

StartTLS
:   A command that upgrades a plaintext connection (e.g. SMTP, IMAP) to TLS on the same port.

Transition-Ready
:   The Dashboard readiness band for network and OT scans with a PQC Readiness Score from 5.0 to below 8.0.

WinRM
:   Windows Remote Management, used by [Hosts](hosts.md) to read Windows servers.
