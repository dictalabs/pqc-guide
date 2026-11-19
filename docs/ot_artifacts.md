# OT Artifacts

OT Artifacts analyses files collected from industrial devices — certificate stores, OPC UA PKI folders, device configuration files and firmware images — completely offline. Nothing is sent to plant devices. It is ideal when you cannot scan or capture traffic, or when you want to assess the cryptography a device *stores*, not just what it negotiates.

## Accessing OT Artifacts

From the sidebar, select **OT Artifacts**.

- **Required permissions:** `artefact.upload` to upload, `artefact.view` to view results.
- Files collected from the device or engineering workstation (maximum **100 MB** per upload).

![OT Artifacts](assets/img/user-guide/ot-artifacts.png)

## Supported files

| Type | Examples | What is analysed |
|---|---|---|
| **Archives** | ZIP or TAR of a certificate store or an OPC UA PKI folder (`own/`, `trusted/`, `rejected/`) | Every certificate, key and config inside, with its PKI store. |
| **Certificates** | PEM, DER, P7B, P12 | Subject, key type and size, signature algorithm, validity. |
| **Configurations** | `sshd_config`, nginx, OpenSSL, strongSwan (`ipsec.conf`), Mosquitto (`mosquitto.conf`) | Configured protocols, ciphers, key exchange, plaintext listeners. |
| **Firmware** | Firmware images (`.bin`) | Signature schemes referenced in the image. |

!!! note "Private keys are never stored"
    If an archive contains a private key, the platform records only its type, size and whether it is password-protected. The key material itself is discarded.

!!! note "Password-protected files"
    Password-protected PKCS#12 (`.p12`) files are not opened. They are listed under **Not analyzed** with the reason *PKCS#12 is password protected (not opened)*.

### Collecting files from an OPC UA device

Most OPC UA servers keep their PKI in a folder with this structure — zip the whole folder and upload it:

```
pki/
├── own/        certs/ private/   ← the device's own certificate and key
├── trusted/    certs/ crl/       ← certificates the device trusts
├── rejected/   certs/            ← certificates the device has refused
└── issuers/    certs/ crl/       ← CA certificates
```

## Upload an artifact

1. Under **Upload an artifact**, select **Choose File** and pick the file.
2. The artifact appears in **Analyzed artifacts** and is analysed in the background.
3. When the status is **Completed**, select the artifact to open its analysis.

Each entry in **Analyzed artifacts** shows the file name, the detected type (for example *OPC UA PKI store*), the upload time, the number of certificates and firmware images, the score out of 10 and the status.

## Review the analysis

![Artifact details](assets/img/user-guide/ot-artifacts--details.png)

The header shows the file name, type, time and **Score**, with **CBOM JSON** and **CBOM XML** download buttons.

### Summary tiles

| Tile | Meaning |
|---|---|
| **Files analyzed** | Files found and analysed inside the artifact. |
| **Certificates** | Certificates found. |
| **Need PQC migration** | Certificates whose RSA or ECC keys are quantum-vulnerable. |
| **Private keys exposed** | Private keys found in the artifact. |
| **Expired certificates** | Certificates past their expiry date. |
| **Firmware with PQC signatures** | Firmware images that reference a post-quantum signature scheme, for example *1 / 2*. |

### Certificates

| Column | Example |
|---|---|
| **Subject** | `O=Plant, CN=Line PLC OPC UA Server` (and application URI) |
| **File** | `opcua/pki/own/certs/plc-server.der` |
| **OPC UA store** | `own`, `trusted`, `rejected` or `--` |
| **Key** | RSA 2048, RSA 1024, EC 256 |
| **Signature** | `sha256WithRSAEncryption`, `ecdsa-with-SHA256` |
| **Valid to** | Expiry date, marked *(expired)* when past |
| **Quantum risk** | *Migrate (RSA/ECC)* |

**Tip:** certificates in the `rejected` store show devices that tried to connect but were refused — an unknown engineering laptop here deserves investigation.

### Keys

Private keys found, with key type and size, file path and whether they are **protected** by a password. *Not protected* keys are a critical finding: anyone with the file can impersonate the device.

### Configurations

The algorithms and settings found in each configuration file, for example:

- **openssh** (`sshd_config`) — key exchange (X25519, DH-2048), ciphers (AES-128-CBC, AES-256-GCM), MACs (HMAC-SHA1, HMAC-SHA256);
- **mosquitto** (`mosquitto.conf`) — *plaintext listener on 1883*, TLS 1.2;
- **strongswan** (`ipsec.conf`) — AES-256-CBC, SHA-256, DH-2048, SHA-1.

### Firmware images

Each image with its size and signature status:

- **classical signatures only** — for example SHA256withRSA; quantum-vulnerable.
- **post-quantum signature referenced** — for example HSS/LMS.

Signature schemes are identified from algorithm identifiers inside the image; their presence shows the scheme is referenced, not that the image signature was verified.

### Findings

![Artifact findings](assets/img/user-guide/ot-artifacts--findings.png)

Every problem found, with severity, description and a recommended fix — for example:

| Severity | Finding | Recommendation |
|---|---|---|
| **CRITICAL** | *Certificate … RSA-2048 classified as insecure by the scoring profile* | Plan certificate migration to ML-DSA once supported by the stack. |
| **CRITICAL** | *Private key found in the artefact, not password protected* | Keep private keys in an HSM/TPM or protected store; rotate the key. |
| **HIGH** | *strongswan configs/ipsec.conf: AES-128 classified as weak* | Use algorithms recommended by your scoring profile. |
| **MEDIUM** | *firmware: only classical signature schemes referenced (RSA)* | Plan firmware signing with LMS/XMSS (NIST SP 800-208) or ML-DSA (CNSA 2.0). |

### Not analyzed

Files that could not be opened, with the reason — for example password-protected PKCS#12 files.

### CBOM history

![CBOM history](assets/img/user-guide/ot-artifacts--cbom-history.png)

Every analysis of the same artifact is kept, so you can track progress over time. See [Reports & Exports → CBOM history](reports.md#cbom-history).
