# Findings

Findings brings every weakness found by the platform into one list: network and OT-safe scans, host collections, PCAP and artifact analyses, repository and pull request scans, and imported CBOMs. The same weakness seen again by a later scan updates the existing finding instead of creating a duplicate, so the list shows *what is wrong now* across your whole estate. Use it to see which assets are most at risk, to triage findings (in progress, accepted risk, false positive) and to read step-by-step guidance on how to fix each one.

## Accessing Findings

From the sidebar, under **Results**, select **Findings**.

- **Required permissions:** `findings.view` to see findings, `findings.update` to change a finding's status and note. The **How to fix** guidance also needs `remediation.view`. See [Roles & Permissions](access_management/roles.md#permissions-reference).
- Findings appear after at least one scan, capture, Artifact, host collection or repository scan has completed. Until then you see *No findings — Run a scan or upload a capture, artifact or repository to see findings here.*

![Findings](assets/img/user-guide/findings.png)

You can also open Findings already filtered from other pages:

| From | Link | Opens |
|---|---|---|
| A scan report's **Compliance** section ([Scan History & Reports](scanner/scan_history.md#compliance)) | **View findings** | Only the findings reported by that scan, in every status. |
| [Assets](assets.md) | **All *n* open findings** | The findings of that asset. |
| [Compliance](compliance.md) | Asset links | The findings of that asset. |

## Summary tiles

The tiles at the top count findings that are **Open** or **In progress** across all sources:

| Tile | Meaning |
|---|---|
| **Open** | All active findings (open + in progress). |
| **Critical**, **High**, **Medium**, **Low**, **Info** | Active findings per severity. Select a tile to filter the list to that severity; select it again to clear the filter. |

## Choose a view

Use the view switch above the filters:

| View | Shows | Use it to |
|---|---|---|
| **By asset** (default) | One row per asset, riskiest first. | Decide which system to fix first. |
| **By weakness** | One row per type of weakness. | Fix one problem everywhere at once. |
| **All findings** | Every finding as its own row. | Triage individual findings. |

Select a row in **By asset** or **By weakness** to open the matching findings in **All findings**. A chip such as **Asset: app.example.com** or **Weakness: tls.cipher-deprecated** shows the drill-down; select **×** on the chip to go back.

!!! note "One host, one asset"
    For network and OT-safe scans, all TLS (every port), SSH and certificate findings of a host are counted together as one asset, so `app.example.com` appears once even when ports 443 and 8443 both have issues.

### By asset

| Column | Description |
|---|---|
| **Asset** | Host, repository and branch, capture, Artifact or host name. |
| **Risk** | The asset's risk score from 0 to 100 (red 70+, orange 40–69, yellow 15–39, green below 15). An **HNDL** badge means recorded traffic could be decrypted by a future quantum computer (*harvest now, decrypt later*). See [Assets](assets.md). |
| **Critical** … **Info** | Number of findings per severity on the asset. |
| **Total** | All findings of the asset that match the filters. |
| **Sources** | Where the findings came from, for example *Network scan, PCAP*. |
| **Last seen** | When a scan last reported a finding on this asset. |

Assets are sorted by asset risk score, then by the number of critical, high, medium, low and info findings.

### By weakness

![Findings by weakness](assets/img/user-guide/findings--by-weakness.png)

The same severity, **Total** and **Last seen** columns, plus the **Weakness** (a readable title with the weakness identifier below it) and **Assets** — how many assets have it, for example *12 assets*.

### All findings

| Column | Description |
|---|---|
| **Severity** | **critical**, **high**, **medium**, **low** or **info**. |
| **Finding** | The title, with the category and algorithm below it, for example *TLS · TLS_RSA_WITH_3DES_EDE_CBC_SHA*. Select the title to open its details. |
| **Asset** | The affected asset, for example `app.example.com:443`. |
| **Source** | **Network scan**, **OT scan**, **PCAP**, **Artifact**, **Host discovery**, **Repository**, **Pull request** or **Imported CBOM**. **Host discovery** means a host collection. |
| **Status** | See [Finding statuses](#finding-statuses). |
| **Last seen** | When the finding was last reported. |

Lists show 25 rows per page; use **Previous** and **Next** to page through.

## Filter findings

| Filter | Options |
|---|---|
| **Search** | Free text matched against the asset, title, description, algorithm and weakness identifier — for example `SHA-1` or `vpn.example.com`. |
| **Severity** | **All severities** or one severity. |
| **Status** | **Open + in progress** (default), **All statuses**, or one status. |
| **Category** | **TLS**, **SSH**, **IPsec**, **Certificates**, **Keys**, **OT**, **Configuration**, **Firmware**, **Source code**, **Secrets**, **Vulnerabilities**, **Binaries** or **Imported inventory**. |
| **Source** | **All sources** or one source. |

Select **Reset** to clear all filters and return to open and in-progress findings.

!!! tip "Findings of one scan"
    When you open Findings with **View findings** from a scan report, a **Scan:** chip shows the scan and the status filter is cleared, so findings that scan no longer reports appear as **Fixed** — a quick way to see what changed. Switching to **By asset** or **By weakness** removes the scan filter.

## Finding details

Select a finding's title to open the details panel.

![Finding details](assets/img/user-guide/findings--detail.png)

| Item | Meaning |
|---|---|
| Severity, title and identifier | The identifier names the type of weakness, for example `tls.cipher-deprecated`. |
| Description | What was found and why it matters. |
| **Recommendation** | A short fix suggestion from the scan, when available. |
| **How to fix** | Step-by-step remediation guidance (see below). Not shown for fixed findings. |
| **Asset**, **Source**, **Category**, **Algorithm**, **Protocol**, **Platform** | Where the finding is and what was detected. |
| **First seen**, **Last seen**, **Fixed** | When it first appeared, was last reported and was resolved. |
| **Compliance** | Related compliance references, when available. |
| **Imported from** | For an imported CBOM, the available source, tool, supplier and file details. |
| Evidence | Extra details recorded by the scan, such as port or file location. |

Select **×** (**Close details**) to close the panel.

### How to fix

Expand **How to fix** to see the remediation playbook for the finding. A label shows where the guidance came from:

| Label | Meaning |
|---|---|
| **Built-in playbook** | Included with the platform for this kind of finding. |
| **General playbook** | General guidance. There is no specific playbook for this kind of finding yet. The label also says if an AI-written playbook for it is waiting for review or was rejected. |
| **AI answer, not reviewed** | Shown after you select **Remediation from AI**. Check it before use. It is used for other findings only after someone approves it. |
| **AI-written playbook, approved** | Written by AI and approved by a user. Still test it before use. |

If an **Allow AI remediation** option is selected in [Remediation](remediation.md#choose-how-ai-is-used) and an AI model is ready, users with `remediation.manage` can select **Remediation from AI** or **Ask the AI again**. This sends finding details to the model and replaces any saved AI-written playbook for that type of finding. The button is not shown if the AI-written playbook for that type was rejected.

Opening **How to fix** does not send anything to the AI by itself. AI is not used for OT findings.

The guidance includes:

- **Wave**, label and **effort** — where the fix sits in a [remediation plan](remediation.md#how-plans-are-built), for example *Wave 1 · Configuration changes · effort low*.
- **Platform** — the guidance is tailored to the detected server or language, marked *(detected)*, for example *nginx (detected)*. Choose another platform such as **Apache httpd**, **Microsoft IIS / SCHANNEL**, **OpenSSH** or **Any platform** if the detection is wrong.
- **Risk** and **Target** — why it matters and what a good configuration looks like.
- **Steps**, **Configuration** and **Commands** — what to change; use the copy button to copy a configuration or command block.
- **Verify** — how to confirm the fix; **Rollback** — how to undo it.
- **References** — related standards, for example *NIST SP 800-52r2*.

!!! warning "Review before applying"
    Guidance is generic for the selected platform, and AI-written guidance can be wrong. Test configuration changes in a non-production environment and follow your change-management process.

## Triage a finding

1. Open the finding's details.
2. Under **Triage**, choose a **Status**.
3. Optional — enter a **Note**, for example *Accepted until the legacy client is retired in Q3 — owner: network team*.
4. Select **Save**. The message *Finding updated* confirms the change.

Without `findings.update`, the status and note are read-only.

### Finding statuses

| Status | Set by | Meaning |
|---|---|---|
| **Open** | Platform | A scan reported the weakness. |
| **In progress** | You | Someone is working on it. Still counts as active. |
| **Fixed** | Platform only | A rescan of the same target no longer reports it. If the weakness comes back, the finding reopens as **Open** automatically. |
| **Accepted risk** | You | The risk is known and accepted. The status is kept on later scans. |
| **False positive** | You | The finding does not apply. The status is kept on later scans. |

Findings with **Accepted risk** or **False positive** no longer count toward the asset's risk score. You cannot set a **Fixed** finding back to **Open** or **In progress** — it reopens by itself if a scan reports it again.

!!! note "When findings close automatically"
    Rescanning the same network target, OT-safe target, repository branch or host marks findings it no longer reports as **Fixed**. The same happens when you upload the same Artifact again, or import a new CBOM with the same **System** name. PCAP captures and pull-request scans never close findings, because a capture only shows the traffic it happened to record. If part of a network scan returned no data (for example SSH was unreachable), findings of that part are not closed.

## Good practice

- Start with **By asset**: fix the top assets first, because the asset risk score already weighs severity and business context.
- Use **By weakness** to fix one misconfiguration across all assets in a single change.
- Always add a **Note** with the reason and owner when you set **Accepted risk** or **False positive**, so auditors can follow the decision.
- Rescan after a fix instead of closing findings by hand — a finding becomes **Fixed** only when the platform confirms it.

## Next step

- Turn open findings into an ordered plan in [Remediation](remediation.md).
- Review asset risk and business context in [Assets](assets.md).
- Review compliance pack results in [Compliance](compliance.md).
