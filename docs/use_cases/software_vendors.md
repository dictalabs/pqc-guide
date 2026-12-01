# Software & Technology Vendors

Software companies, device makers, SaaS providers and in-house development teams build the products that everyone else must migrate. Customers and government buyers increasingly ask suppliers how their products use cryptography and when they will support post-quantum algorithms. Start with the [use cases for every organization](all_organizations.md), then continue here.

## 1. Stop weak cryptography before it is merged

**The challenge**

Every week, developers add code that uses MD5, SHA-1, DES, static IVs or a hard-coded key, often copied from an old example. Each one found after release costs far more to fix than one found in the pull request. Security reviews at the end of a release cycle come too late.

- **Who:** DevOps and platform engineers, application security, development leads
- **Stage:** Discover, Remediate
- **Modules:** [DevOps Analysis](../devops_analysis.md), [Findings](../findings.md)

!!! info "Relevant regulations"
    - **USA** — CNSA 2.0: software and firmware signing should prefer quantum-safe algorithms from 2025; new acquisitions for national security systems must support CNSA 2.0 from 2027. NIST IR 8547: RSA and ECC deprecated after 2030.
    - **EU** — Cyber Resilience Act: products with digital elements must be secure by design and use state-of-the-art cryptography.
    - **UAE** — National Encryption Policy: new systems must be crypto-agile.

**What you get**

- A scan of every new pull request, with weak functions, weak crypto libraries, hard-coded keys and non-random IVs, down to the file and line.
- A PQC Readiness Score for each repository, shown as **PQC Code Readiness**, and a scheduled scan of the main branch.

### Step by step

!!! abstract "Before you start"
    - **Permissions:** `devops.add_repo`, `devops.repo_scan`, `devops.view`.
    - For a private repository: a personal access token with read-only scope. To register the pull-request webhook automatically, the token also needs permission to manage webhooks; otherwise a maintainer adds it by hand.

1. In [DevOps Analysis](../devops_analysis.md), select **Add Repository**. Choose **GitHub** or **GitLab**, the **Repository Type** and enter the **Repository URL**, for example `https://github.com/org/payments-api.git`.
2. Select **Validate Repository** and choose the **Branch**, usually `main`.
3. Under **Scan Triggers**, turn on **PR-triggered scans on pull requests**. Optionally turn on **Enable scheduled scans**, for example **weekly**.

    ![Connect New Repository](../assets/img/user-guide/devops--add-repo.png)

4. Select **Add Repository**. If the webhook could not be created, give the **Payload URL** shown to a repository maintainer.
5. Select **Run Scan** for a first baseline of the branch, then review **Repo Issues** and the **Detection Summary**.
6. When developers open pull requests, review the results under **PR Issues** and ask for changes before merging.

    ![PR issues](../assets/img/user-guide/devops--pr-issues.png)

**Check your result:** new weak cryptography is caught in the pull request, and the **PQC Code Readiness** score of the repository improves over time.

## 2. Check release binaries and code signatures

**The challenge**

What ships to the customer is the built binary, not the source code. It also contains third-party libraries that developers did not write, and it must be correctly signed. Is the release built against an out-of-support OpenSSL? Is the installer signed with a valid certificate, and does the signature still verify after packaging?

- **Who:** Release engineering, product security, application security
- **Stage:** Discover
- **Modules:** [Artifacts](../artifacts.md)

!!! info "Relevant regulations"
    - **USA** — CNSA 2.0: LMS/XMSS and ML-DSA for software and firmware signing. CISA list of product categories for post-quantum cryptography, which buyers use in procurement.
    - **EU** — Cyber Resilience Act: secure by design, with security updates for the product's lifetime.
    - **Industrial (global)** — IEC 62443-4-1 and 4-2: secure development and software integrity for industrial components.

**What you get**

- The crypto libraries linked into each executable, with version and end-of-life status.
- The algorithms the binary uses, tagged **weak** or **PQC**.
- An offline verification of the code signature for Windows (Authenticode), macOS, Java (JAR) and Android (APK v1, v2 and v3): file hash, signature, chain and timestamp.

### Step by step

!!! abstract "Before you start"
    - **Permissions:** `artefact.upload`, `artefact.view`.
    - The release file exactly as it will ship. Upload JAR, WAR, EAR and APK files on their own, not inside a ZIP.

1. In [Artifacts](../artifacts.md), under **Upload an artifact**, select **Choose File** and pick the release file, for example `product-setup-4.2.0.exe`.
2. Wait for **Completed** and open the artifact.
3. In **Executables and libraries**, check the **Libraries** tab for end-of-life libraries (shown in red) and the **Algorithms** tab for weak algorithms.
4. Open the **Signing** tab. Every signature should be **signature valid** with **trusted root**, and every check — **File hash**, **Signature**, **Chain** and **Timestamp** — should be *ok*.

    ![Code signing](../assets/img/user-guide/artifacts--signing.png)

5. Fix anything that fails before the release, then upload the new build. A new upload of the same artifact closes the findings it no longer reports.

**Check your result:** the release has no end-of-life crypto libraries and a valid signature, and you have a record of it for each version.

!!! note "Offline verification"
    Revocation (CRL / OCSP) is not checked, and trust is checked against built-in public root CAs and any private CA your administrator added. See [Code signing](../artifacts.md#code-signing).

## 3. Deliver a CBOM to your customers

**The challenge**

Customers in government, banking and critical infrastructure now ask suppliers: "Which cryptography does your product use, and what is your PQC roadmap?" They need the answer in a standard format they can load into their own inventory.

- **Who:** Product management, product security, sales engineering
- **Stage:** Comply and report
- **Modules:** [DevOps Analysis](../devops_analysis.md), [Artifacts](../artifacts.md), [Reports & Exports](../reports.md)

!!! info "Relevant regulations"
    - **Customers' regulations** — SAMA (third-party dependencies), DORA (ICT third-party risk), the EU PQC roadmap (supply-chain dependency maps) and OMB M-26-15 (inventory and procurement) all lead customers to ask their suppliers for this information.

**What you get**

- A **CBOM** in CycloneDX 1.7 (JSON or XML) for the source code and for each release binary: algorithms, certificates, keys and protocols.
- **CBOM history**, to show customers what changed between versions — for example that SHA-1 was removed.

### Step by step

!!! abstract "Before you start"
    **Permissions:** `devops.view`, `artefact.upload`, `artefact.view`.

1. For the source code, open the repository in [DevOps Analysis](../devops_analysis.md), select **See Details**, then **Export Report** and **CBOM**. Choose **JSON** or **XML**.
2. For the release, upload it to [Artifacts](../artifacts.md) and select **CBOM JSON** or **CBOM XML**.

    ![CBOM history](../assets/img/user-guide/ot-artifacts--cbom-history.png)

3. For each new version, upload the new release and use **CBOM history** to compare two snapshots.
4. Share the CBOM with the customer, together with your PQC roadmap.

**Check your result:** the customer can load the CBOM into any tool that supports CycloneDX 1.7.

## Next step

See [Reports & Exports](../reports.md#cbom-history) for CBOM history and comparison.
