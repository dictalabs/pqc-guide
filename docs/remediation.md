# Remediation

Remediation turns your open findings into an ordered action plan. Findings are grouped into actions — one fix on one asset, so a single server change that removes five weak cipher suites is one action — and the actions are ordered in waves: configuration changes first, then post-quantum key exchange, certificates, libraries and finally OT. Each action is tracked as a task with an owner, due date, step-by-step guidance and an optional Jira issue. Tasks close automatically when a verification rescan no longer reports their findings.

## Accessing Remediation

From the sidebar, under **Results**, select **Remediation**.

- **Required permissions:** `remediation.view` to see plans, tasks and guidance, and to download plans; `remediation.manage` to create and delete plans, update tasks, request verification and push tasks to Jira. See [Roles & Permissions](access_management/roles.md#permissions-reference).
- A verification rescan starts a real scan, so it also needs the scan permission of the findings' source: `scan.scan` for network and OT-safe findings, `devops.repo_scan` for repository findings, `hosts.collect` for host findings.
- Plans are built from findings. Review and triage them first in [Findings](findings.md).

![Remediation](assets/img/user-guide/remediation.png)

## How plans are built

The platform has a built-in catalog of remediation **playbooks**. Each finding is matched to the most specific playbook for its type of weakness, for example *Disable SSL and TLS 1.0/1.1*, *Enable hybrid post-quantum key exchange (X25519MLKEM768)* or *Replace weak SSH host keys*. All findings on the same asset that share a playbook become one action.

Actions are placed in five waves:

| Wave | Label | Typical actions |
|---|---|---|
| 1 | **Configuration changes** | Disable old TLS versions, remove broken cipher suites, remove weak SSH key exchange, rotate hard-coded secrets. |
| 2 | **Post-quantum key exchange** | Enable hybrid post-quantum key exchange for TLS and SSH. |
| 3 | **Certificates and keys** | Renew expired certificates, replace weak or quantum-vulnerable keys. |
| 4 | **Libraries, code and firmware** | Upgrade end-of-life crypto libraries, replace weak hash and cipher calls in code. |
| 5 | **OT and vendor-dependent changes** | Require signed and encrypted OPC UA, protect plaintext industrial protocols, move firmware signing to quantum-safe signatures. |

Within a wave, an action never comes before its prerequisite on the same asset. Otherwise, actions are ordered by priority: the worst severity of their findings, the number of findings, regulatory weight (KSA and UAE references count more) and the asset's business context from [Assets](assets.md) — criticality, internet exposure and harvest-now-decrypt-later exposure.

## Create a plan

1. In the plan form at the top of the page, enter a **Plan name**, for example *Q1 PQC migration*. If you leave it empty, the plan is named *Remediation plan*.
2. Choose which **Findings** to include:

    | Option | Includes |
    |---|---|
    | **Critical and high** (default) | Open findings of severity critical or high. |
    | **Medium and above** | Critical, high and medium. |
    | **All open findings** | Every open finding, including low and info. |

3. Optional — enter **Asset contains (optional)** to limit the plan to matching assets, for example `example.com` or `vpn`.
4. Select **Create plan**. The button shows *Building...* while the plan is generated; the message *Plan created* shows the plan summary.

Only **Open** and **In progress** findings are included; findings marked **Fixed**, **Accepted risk** or **False positive** are left out. A plan can include up to 10,000 findings — if more match, you see *More than 10000 open findings match; narrow the filters.*

!!! note "Plans are snapshots"
    A plan contains the findings that matched when it was created. Findings found later are not added; create a new plan to include them. If nothing matches, the plan is created empty with the summary *No open findings: nothing to remediate.*

## Plans

Each plan is shown as a card with its name, creation date, progress (%) and number of actions. Select a card to open the plan. When there are no plans you see *No plans yet — Create a plan from the open findings.*

The open plan shows:

- the progress line, for example *3 of 12 actions closed (25%) · playbooks 4f2a9c1b7e30* — the last value identifies the playbook catalog version used;
- a progress bar — tasks that are **Done** or **Won't fix** count as closed;
- the summary, for example *14 open findings on 3 assets are grouped into 6 actions in 3 waves. Wave 1 (Configuration changes): 3 actions, 2 critical/high; start with 'Disable SSL and TLS 1.0/1.1' on app.example.com:443.*

| Button | Effect |
|---|---|
| **PDF** | Downloads the plan as a PDF report. |
| **CSV** | Downloads the tasks as a spreadsheet: order, wave, severity, priority, status, asset, title, playbook, number of findings, owner, due date, Jira issue and notes. |
| Delete (bin icon) | Deletes the plan and its tasks after the confirmation *Delete this plan and its tasks? Findings are not changed.* Needs `remediation.manage`. |

Use **Show** to filter tasks: **Active tasks** (default), **All tasks**, or a single status. Tasks are listed by wave, for example **Wave 1: Configuration changes**. Each task row shows the title, asset, number of findings, severity, owner and due date, and its status.

## Work on a task

Select a task to open its panel.

![Task details](assets/img/user-guide/remediation--task.png)

The panel shows the task status, title, asset, wave and severity, followed by:

| Item | Description |
|---|---|
| **Start** | Sets the task to **In progress** (*Task started*). |
| **Mark fixed and verify** | Queues a verification rescan of the task's targets (*Verification rescan queued*). See [Verify a fix](#verify-a-fix). |
| **Push to Jira** / **Update Jira link** | Creates or links a Jira issue (*Jira issue linked*). See [Jira](#jira). |
| **Won't fix** | Closes the task without fixing it (*Marked as won't fix*). Its findings are not changed. |
| **Owner**, **Due date**, **Notes** | Who is responsible, by when, and any comments, for example *Network team — change window 14 March*. Select **Save details** to store them (*Task saved*). |
| **Findings (n)** | The findings covered by this task, with severity and current status. |
| Guidance | The same playbook guidance as **How to fix** on the [Findings](findings.md#how-to-fix) page: platform selector, risk, target, steps, configuration, commands, verify and rollback. |
| **History** | Every change with date and user, for example *created*, *status in_progress*, *verification requested*, *closed*. |

The action buttons are shown only with `remediation.manage` and only while the task is not closed.

### Task statuses

| Status | Meaning |
|---|---|
| **Open** | Not started. |
| **In progress** | Someone is working on it. |
| **Verifying** | A verification rescan is running. |
| **Done** | All findings of the task are resolved (fixed, accepted risk or false positive). |
| **Reopened** | The verification rescan still reported a finding, or a finding of a done task came back. |
| **Won't fix** | Closed by a user without a fix. |

## Verify a fix

1. Apply the fix using the task guidance.
2. Select **Mark fixed and verify**. The task moves to **Verifying** and a targeted rescan starts for the task's network target, OT-safe target, repository branch or host.
3. When the rescan finishes:
    - if it no longer reports the findings, they become **Fixed** and the task becomes **Done**;
    - if a finding is still reported, the task becomes **Reopened** and **History** shows how many findings remain.
4. If the rescan fails or does not finish within 6 hours, the task returns to **In progress** with *verification failed* in **History**. Fix the cause and verify again.

If all findings of the task are already resolved, **Mark fixed and verify** closes the task immediately.

!!! warning "OT findings"
    Verifying OT findings starts an OT-safe scan of the device. The first attempt shows a message asking you to confirm; tick *I confirm an OT-safe scan of this device may run now (listed ports only, one connection at a time).* and select **Mark fixed and verify** again. Agree the timing with the plant operator first — see [OT-safe Scan](scanner/ot_safe_scan.md).

!!! note "PCAP, pull-request and Artifact findings"
    These findings cannot be re-checked by a rescan. **History** asks you to upload a new capture or Artifact instead. A new upload of the same Artifact closes the findings it no longer reports; PCAP and pull-request findings are never closed by a scan, so mark them **Accepted risk** or **False positive** in [Findings](findings.md) when appropriate, or close the task as **Won't fix**.

## Jira

**Push to Jira** creates an issue for the task in the project of your active Jira integration. Set it up first under [Integrations](integrations.md) with the **Jira Instance URL**, **Jira Email**, **API Token**, **Project Key** and **Issue Type**; otherwise you see *No active Jira integration is configured.*

The issue contains:

- the title *[PQC] task title — asset*;
- the asset, wave, severity, risk, target state, steps, configuration and verification steps for the playbook;
- the list of findings;
- a priority from the task severity: critical → **Highest**, high → **High**, medium → **Medium**, low → **Low**, info → **Lowest**.

If an open issue already exists for the task, it is linked instead of creating a duplicate, and the button changes to **Update Jira link**. The issue key appears in the panel as a link, for example *Jira: PQC-123*. When the task later closes or reopens, the platform adds a comment to the issue.

If Jira refuses the request, the message explains why — for example *Jira rejected the credentials (check email and API token).* or *The Jira user may not create issues in this project.*

## Good practice

- Triage findings before creating a plan, so accepted risks and false positives are left out.
- Create focused plans — one per team or environment using **Asset contains** — rather than one plan for everything.
- Work wave by wave: wave 1 changes are usually low effort and remove the most critical weaknesses.
- Always set an **Owner** and **Due date**, and use **Mark fixed and verify** instead of closing tasks by hand, so every closed task is backed by a rescan.
- Share the **PDF** with management and the **CSV** with teams that track work in spreadsheets.

## Next step

- Review the findings behind each task in [Findings](findings.md).
- Adjust asset criticality and exposure in [Assets](assets.md) to change plan priorities.
- Track the effect on your regulatory targets in [Compliance](compliance.md).
