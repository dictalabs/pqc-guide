# CBOM Import

CBOM Import adds Cryptographic Bills of Materials (CBOMs) from other tools and suppliers. The platform checks the algorithms, certificates, protocols and keys in each file and adds any problems to [Findings](findings.md). You can also download one inventory that combines imported CBOMs with the CBOMs from your own scans.

## Accessing CBOM Import

From the sidebar, under **Results**, select **CBOM Import**.

| Permission | Allows |
|---|---|
| `cbom.view` | View imported CBOMs and download the combined inventory. |
| `cbom.import` | Import CBOMs and delete imports. You also need `cbom.view` to open the page. |

![CBOM Import](assets/img/user-guide/cbom-import.png)

## Supported files

| Item | Supported |
|---|---|
| **Format** | CycloneDX 1.4 to 1.7, in JSON or XML |
| **File types** | `.json`, `.xml`, `.cdx`, `.bom` |
| **Size** | Up to **25 MB** on this page |

Each file is checked against its CycloneDX version and converted to CycloneDX 1.7. Nothing in the file is run, and links in it are not opened.

If a file is not valid, nothing is imported. The message starts with *Not imported:* and gives the reason. Ask the supplier for a corrected file.

## Import a CBOM

1. Optional: in **Source (optional)**, enter where the file came from, for example *Vendor X*.
2. Optional: in **System (optional)**, enter the system it describes, for example *Card management 8.2*. If you leave this empty, the platform uses the component named in the CBOM. If there is none, it uses the source or the file name.
3. Select **Choose CBOM file** and pick the file. The import starts immediately.

The message *CBOM imported* shows the number of findings, and the details open below the list.

!!! warning "Use one name for each system"
    Importing a CBOM for the same **System** name works like a rescan. Findings that are no longer in the new file are marked **Fixed**. Capital letters and extra spaces are ignored.

    Use the same name for each new CBOM of a system, and different names for different systems. Otherwise, one system can close another system's findings. Make sure each new file is complete, because missing items can also mark findings as **Fixed**.

## Review an import

**Imported CBOMs** shows each import's **System**, **Source**, **CycloneDX** version, **Crypto assets**, **Findings** and **Imported** date. Select a system name to open its details:

| Section | What it shows |
|---|---|
| **Summary** | Number of algorithms, weak algorithms, quantum-vulnerable algorithms, certificates, protocols and findings |
| **Open the findings of this import** | A link to the findings from this import |
| **Compliance** | Results for your compliance packs and profiles. See [Compliance in each scan report](compliance.md#compliance-in-each-scan-report). |
| **Items** | Each item with its **Type**, **Quantum status** and **Issues** |

Use **Type** or **Only items with issues** to filter the items. The page loads up to 500 items, and the filters apply only to those items. Use [Findings](findings.md) to review every problem.

### What is checked

| Item | Examples of problems |
|---|---|
| **Algorithms** | Weak or quantum-vulnerable algorithms |
| **Certificates** | Expired certificates, MD5 or SHA-1 signatures, short keys |
| **Protocols** | SSL, TLS 1.0 or 1.1, SSHv1, IKEv1, weak cipher suites |
| **Keys and other crypto material** | Short, compromised or expired keys |
| **Vulnerabilities** | Vulnerabilities listed in the CBOM |

In [Findings](findings.md), these problems have the source **Imported CBOM**. **Imported from** shows the available details, such as the source, tool, supplier and file name. In [Assets](assets.md), the system has the type **Imported CBOM**.

Imported CBOMs do not have a PQC Readiness Score and are not part of the Dashboard score. Results depend on what the supplier put in the file. The platform does not connect to the system to confirm them.

## Download the combined inventory

Select **Inventory JSON** or **Inventory XML**. The CycloneDX 1.7 file contains the **latest** CBOM of each scanned or imported system, and shows where each one came from.

It includes only the sources you have permission to view. For example, network results need `scan.view`. A user with fewer permissions may get a smaller file, so check your permissions before you use it as evidence.

The same system can appear more than once if it has results from different sources. Do not use the number of entries as a count of unique systems.

## Delete an import

Select the bin icon and confirm.

| Import you delete | What happens |
|---|---|
| **The latest one for a system** | The import, its saved CBOM and the system's imported findings are deleted. If there is an earlier import, it becomes current and its findings are created again. Earlier status changes and notes on these findings are not kept. |
| **An older one** | The import and its saved CBOM are deleted. Current findings do not change. |

## Good practice

- Ask suppliers for a new CBOM with each release.
- Enter a **Source** and a clear **System** name for each import.
- Compare imported results with your own scans. A CBOM shows what the supplier reported, not what is running today.
- Store and share the combined inventory as sensitive information.

## Next step

Review the results in [Findings](findings.md), or see [Reports & Exports](reports.md) for other ways to export data.
