# Artifacts

Artifacts analyses the cryptography inside files you upload, completely offline: executables and libraries, Java and Android packages, firmware images, certificate stores, OPC UA PKI folders, keys and device configuration files. Files are parsed, never executed, and nothing is sent to any device. Use it when you cannot scan or capture traffic, or to assess the cryptography a system *stores* or *ships*.

## Accessing Artifacts

From the sidebar, under **Scans**, select **Artifacts**.

- **Required permissions:** `artefact.upload` to upload, `artefact.view` to view results.
- Files collected from the device, server or engineering workstation (maximum **100 MB** per upload).

![Artifacts](assets/img/user-guide/ot-artifacts.png)

## Supported files

| Type | Examples | What is analysed |
|---|---|---|
| **Archives** | ZIP or TAR (`.zip`, `.tar`, `.tgz`, `.gz`) of a certificate store or an OPC UA PKI folder (`own/`, `trusted/`, `rejected/`) | Every certificate, key, config and binary inside, with its PKI store. |
| **Certificates and keys** | PEM, DER, CRT, CER, P7B, P12/PFX, KEY, PUB, CSR | Subject, key type and size, signature algorithm, validity. |
| **Configurations** | `sshd_config`, nginx, OpenSSL, strongSwan (`ipsec.conf`), Mosquitto (`mosquitto.conf`) | Configured protocols, ciphers, key exchange, plaintext listeners. |
| **Firmware** | Firmware images (`.bin`, `.img`, `.fw`, `.hex`, `.rom`, `.upd`, `.swu` and similar) | Signature schemes and certificates referenced in the image. |
| **Executables and libraries** | `.exe`, `.dll`, `.sys`, `.ocx`, `.efi`, `.so` (also `libssl.so.3`), `.dylib`, ELF and Mach-O executables | Crypto libraries, algorithms and code signature — see [Binary analysis](#binary-analysis). |
| **Java and Android** | `.jar`, `.war`, `.ear`, `.apk`, `.class`, `.dex` | Algorithms and package signature — see [Code signing](#code-signing). |

Executables inside a ZIP or TAR archive are recognised by their content and analysed too.

!!! note "How private keys are handled"
    If an archive contains a private key, the platform records only its type, size and whether it is password-protected. The key is read to find these details, but is not kept in the results.

!!! note "Password-protected files"
    Password-protected PKCS#12 (`.p12`) files are not opened. They are listed under **Not analyzed** with the reason *PKCS#12 is password protected (not opened)*.

### Limits inside an upload

Each file can be up to **64 MB** (on its own or inside an archive), with at most **500** files and **256 MB** unpacked per upload. Files beyond these limits, encrypted ZIP entries, links, unsafe paths and suspected zip bombs are skipped and listed under **Not analyzed** with the reason.

!!! tip "Upload packages directly"
    A JAR, WAR, EAR or APK inside a ZIP is a nested archive and is not expanded. Upload the package on its own. A self-extracting installer is analysed as an executable, not unpacked.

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

Each entry in **Analyzed artifacts** shows the file name, the detected type (for example *OPC UA PKI store*, *Executables and libraries* or *Android package*), the upload time, certificate and firmware counts, the score out of 10, a compliance badge and the status.

If an analysis hits a time or memory limit it shows **Analysis failed**; split the upload and try again.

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
| **Invalid signatures** | Shown for uploads with executables: code signatures that are invalid or corrupt. |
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

Certificates embedded in executables are listed here too.

**Tip:** certificates in the `rejected` store show devices that tried to connect but were refused — an unknown engineering laptop here deserves investigation.

### Keys

Private keys found, with key type and size, file path and whether they are **protected** by a password. *Not protected* keys are a critical finding: anyone with the file can impersonate the device.

### Configurations

The algorithms and settings found in each configuration file, for example:

- **openssh** (`sshd_config`) — key exchange (X25519, DH-2048), ciphers (AES-128-CBC, AES-256-GCM), MACs (HMAC-SHA1, HMAC-SHA256);
- **mosquitto** (`mosquitto.conf`) — *plaintext listener on 1883*, TLS 1.2;
- **strongswan** (`ipsec.conf`) — AES-256-CBC, SHA-256, DH-2048, SHA-1.

### Binary analysis

![Executables and libraries](assets/img/user-guide/artifacts--binary.png)

When the upload contains executables, libraries, Java classes or Android DEX files, the **Executables and libraries** section appears (*Parsed statically in a sandbox; nothing was executed.*), listing the first files with format, type, architecture and size. It has four tabs:

| Tab | Shows |
|---|---|
| **Libraries** | **Library**, **Version**, **Detected by** (*linked …* or *version string*) and **Used by**. End-of-life releases are marked in red, for example *OpenSSL 1.1.1 reached end of life on 2023-09-11*. If the exact OpenSSL version is not found, a series such as *1.0.x* may be shown. The tab can also show C/C++ runtimes, libraries loaded only when needed, and files that pass calls to another library. |
| **Algorithms** | **Algorithm**, **Binary**, **Confidence** and **Evidence**. Weak algorithms are tagged **weak** and listed first; post-quantum ones are tagged **PQC**. |
| **Curves** | Named elliptic curves with their size, OID, file and evidence. Curves below 224 bits are marked **weak**. A listed curve may be supported but not used. |
| **Signing** | Code signatures — see [Code signing](#code-signing). |

Recognised libraries include OpenSSL, LibreSSL, BoringSSL, mbed TLS, wolfSSL, GnuTLS, liboqs, Bouncy Castle, Java JCA and Windows CNG / CryptoAPI.

**PKCS#11 modules** connect software to devices such as smart cards, tokens and HSMs. If one is found, its interface and any mechanisms named in the file appear above the tabs. If it passes calls to another library, upload that library too. If no mechanisms are named, check the device, because they may be available only when it is running.

**Confidence** tells you how strong the evidence is:

- **high** — the binary imports a crypto function for the algorithm (for example *imports EVP_md5*). Imports are read from Windows (PE) and Linux (ELF) files.
- **medium** — the algorithm name, a PKCS#11 mechanism name or a well-known constant (for example the *AES S-box*) appears in the file. It may be unused code.

| Tag | Algorithms |
|---|---|
| **weak** | MD5, MD4, SHA-1, DES, 3DES, RC4, RC2, Blowfish, DSA, ECB mode |
| **PQC** | ML-KEM, ML-DSA, SLH-DSA, Falcon |
| Classical public-key (no tag, quantum-vulnerable) | RSA, DSA, ECDSA, ECDH, DH, X25519, Ed25519 |

### Code signing

![Code signing](assets/img/user-guide/artifacts--signing.png)

The **Signing** tab verifies code signatures **offline**, using only the uploaded file:

| Format | Signature checked |
|---|---|
| Windows (PE) | Authenticode, including dual signatures and data not covered by the signature. |
| macOS (Mach-O) | Code-page hashes and developer signature, per architecture. |
| Java (JAR, WAR, EAR) | **JAR signature (v1)**: signature block, manifest and every entry digest. |
| Android (APK) | **APK signature v2/v3** over the whole file, and **JAR signature (v1)** when present. |

Packages get a heading such as *Android package: signed*, *signed, verification failed* or *not signed*. Linux (ELF) files carry no code signature and are not listed.

Each signature card shows a status:

| Status | Meaning |
|---|---|
| **signature valid** | The file hash, signature and certificate chain verify. Trust in the root is shown separately. |
| **signature invalid** | The file was changed after signing, the signature does not verify, the chain is broken, the timestamp is invalid, or unsigned data was added. |
| **signature corrupt** | A signature is present but cannot be read. |
| **signature expired** | The file is intact, but the signer certificate was not valid at signing time, or it has expired and the signature has no valid timestamp. |
| **ad-hoc signed** | macOS only: signed without a developer identity — anyone can produce it. |
| **not signed** | No signature was found. |
| **signed (not verified, upload again to verify)** | Analysed before signature verification was available. Upload the file again. |

Next to the status, trust is shown as **trusted root**, **untrusted root** or **trust unknown (issuer not available offline)**. Each signature lists its checks — **File hash**, **Signature**, **Chain** and **Timestamp** — as *ok*, *failed* or *not checked*, then the signer, chain and timestamp. Issues are listed by severity; **Certificates** expands the certificates with their role.

!!! warning "What offline verification does not check"
    - **Revocation** (CRL / OCSP) is not checked. A valid signature from a revoked certificate still shows **signature valid**.
    - Trust is checked against built-in public root CAs plus any private CA your administrator has added; otherwise it is *unknown*.
    - Windows **catalog (.cat) signatures** are not in the file, so an unsigned file may still be trusted by Windows.
    - Android chain trust is not evaluated: app signing keys are normally self-signed.
    - On macOS, Info.plist, resources, entitlements and notarisation are not checked.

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

Binary and signing findings use these severities:

| Severity | Raised when |
|---|---|
| **CRITICAL** | The file was modified after signing, the signature does not verify, the chain is forged, or an APK's v2/v3 signature was stripped. |
| **HIGH** | Weak algorithm imported; end-of-life library; corrupt signature, unsigned data added, invalid timestamp or expired signer without timestamp; MD5/SHA-1 digests; signer key below RSA-2048 or DSA. |
| **MEDIUM** | Weak algorithm in strings or constants only; weak curve, unless the LOW rule below applies; end-of-life C/C++ runtime; unsigned file or package; APK with v1 signing only; untrusted root; ad-hoc signature; certificate not issued for code signing. |
| **LOW** | Weak curve in a file that lists six or more curves; only classical public-key cryptography, or a classical signing key that a quantum computer could forge. |

### Not analyzed

Files that could not be opened or were skipped, with the reason — for example password-protected PKCS#12 files, files over the limits, or a binary whose analysis stopped on a time limit.

### Compliance

The **Compliance** section checks the file against your compliance packs and profiles. Pack clauses about live TLS, SSH or IPsec settings show **Not applicable**. See [Compliance → Compliance in each scan report](compliance.md#compliance-in-each-scan-report).

### CBOM history

![CBOM history](assets/img/user-guide/ot-artifacts--cbom-history.png)

Every analysis of the same artifact is kept, so you can track progress over time. The CBOM includes executables and packages with their libraries, algorithms and signature status. See [Reports & Exports → CBOM history](reports.md#cbom-history).

## Good practice

- Treat **signature invalid** or **signature corrupt** as an incident: do not run the file; get a fresh copy from the publisher.
- Check revocation separately for important signers, because offline verification cannot.
- Use the **Libraries** tab to plan upgrades, end-of-life releases first.

## Next step

Export the results from [Reports & Exports](reports.md), or compare device evidence with live results from an [OT-safe scan](scanner/ot_safe_scan.md).
