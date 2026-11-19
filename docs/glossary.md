# Glossary

AEAD
:   Authenticated Encryption with Associated Data — encryption that also guarantees integrity, e.g. AES-GCM, ChaCha20-Poly1305.

Algorithm standards
:   The platform's catalogue of recognised cryptographic items, organised as category → sub-category → item. See [Algorithm standards](settings/algorithm.md).

CBOM
:   Cryptographic Bill of Materials — a machine-readable inventory of cryptographic assets, exported in CycloneDX format. See [CBOM](getting_started.md#cryptographic-bill-of-materials-cbom).

CIDR
:   Notation for an IP range, e.g. `192.168.1.0/24` (256 addresses).

Cipher suite
:   The combination of key exchange, authentication, encryption and hash used by a TLS connection, e.g. `TLS_AES_256_GCM_SHA384`.

Compliance profile
:   A set of cryptographic requirements and a target percentage the organisation must meet. See [Compliance profiles](settings/compliance_profiles.md).

Critical Risk
:   An asset with a PQC Readiness Score below 5.0.

ECH
:   Encrypted Client Hello — a TLS extension that hides which site a client is connecting to.

Forward secrecy
:   A property of key exchanges (e.g. ECDHE) where a stolen long-term key cannot decrypt past sessions. Suites starting `TLS_RSA_WITH_` lack it.

Harvest now, decrypt later (HNDL)
:   Recording encrypted data today to decrypt it once a capable quantum computer exists.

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

PQC Readiness Score
:   The platform's 0–10 rating of how prepared an asset is for post-quantum cryptography. See [Scores and grades](getting_started.md#pqc-readiness-score).

Quantum-Ready
:   An asset with a PQC Readiness Score of 8.0 or higher.

Scoring profile
:   The rule set that rates each algorithm as Recommended, Strong, Weak or Insecure. See [Scoring profiles](settings/scoring_profiles.md).

StartTLS
:   A command that upgrades a plaintext connection (e.g. SMTP, IMAP) to TLS on the same port.

Transition-Ready
:   An asset with a PQC Readiness Score from 5.0 to 7.9.
