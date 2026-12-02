# Remediation

Remediation turns your open findings into an ordered action plan. Findings are grouped into actions — one fix on one asset, so a single server change that removes five weak cipher suites is one action — and the actions are ordered in waves: configuration changes first, then post-quantum key exchange, certificates, libraries and finally OT. Each action is tracked as a task with an owner, due date, step-by-step guidance and an optional Jira issue. Tasks close automatically when new results show that all their findings are resolved.

## Accessing Remediation

From the sidebar, under **Results**, select **Remediation**.

- **Required permissions:** `remediation.view` to see plans, tasks and guidance, and to download plans; `remediation.manage` to create and delete plans, update and verify tasks, push tasks to Jira, change remediation settings, and request and review AI-written playbooks. See [Roles & Permissions](access_management/roles.md#permissions-reference).
- **Verify now** and **Verify wave** can start real scans. So can **Mark fixed**, unless you use the next-scan option. These actions also need the scan permission of the findings' source: `scan.scan` for network and OT-safe findings, `devops.repo_scan` for repository findings, `hosts.collect` for host findings.
- Plans are built from findings. Review and triage them first in [Findings](findings.md).

![Remediation](assets/img/user-guide/remediation.png)

## How plans are built

The platform has built-in remediation **playbooks** and can also use [AI-written playbooks](#ai-remediation). Each finding is matched to a playbook for its type of weakness, for example *Disable SSL and TLS 1.0/1.1*, *Enable hybrid post-quantum key exchange (X25519MLKEM768)* or *Replace weak SSH host keys*. All findings on the same asset that share a playbook become one action.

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

3. Optional: under **Assets (optional, all when empty)**, search for and select the assets to include. Each asset shows its number of open and in-progress findings. Leave this empty to include all assets.
4. Select **Create plan**. The button shows *Building...* while the plan is generated; the message *Plan created* shows the plan summary.

Only **Open** and **In progress** findings are included; findings marked **Fixed**, **Accepted risk** or **False positive** are left out. A plan can include up to 10,000 findings — if more match, you see *More than 10000 open findings match; narrow the filters.*

!!! note "Plans are snapshots"
    A plan contains the findings that matched when it was created. Findings found later are not added; create a new plan to include them. If nothing matches, the plan is created empty with the summary *No open findings: nothing to remediate.*

## Plans

Each plan is shown as a card with its name, creation date, progress (%) and number of actions. Select a card to open the plan. If AI remediation is allowed and an AI model is ready, creating a plan can also **send AI requests automatically**. See [AI remediation](#ai-remediation). When there are no plans you see *No plans yet — Create a plan from the open findings.*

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
| **Mark fixed** | Records that the fix is complete (*Task marked fixed*). Your verification setting decides when it is checked. See [Verify a fix](#verify-a-fix). |
| **Verify now** | Starts checking now (*Verification started*). Findings that cannot be rescanned need a new upload or manual review. |
| **Push to Jira** / **Update Jira link** | Creates or links a Jira issue (*Jira issue linked*). See [Jira](#jira). |
| **Won't fix** | Closes the task without fixing it (*Marked as won't fix*). Its findings are not changed. |
| **Owner**, **Due date**, **Notes** | Who is responsible, by when, and any comments, for example *Network team — change window 14 March*. Select **Save details** to store them (*Task saved*). |
| **Findings (n)** | The findings covered by this task, with severity and current status. |
| Guidance | The playbook for this task: platform selector, risk, target, steps, configuration, commands, verify and rollback. To request AI remediation, open **How to fix** on the [Findings](findings.md#how-to-fix) page. |
| **History** | Every change with date and user, for example *created*, *status in_progress*, *marked fixed*, *verification requested*, *closed*. |

The action buttons are shown only with `remediation.manage` and only while the task is not closed.

### Task statuses

| Status | Meaning |
|---|---|
| **Open** | Not started. |
| **In progress** | Someone is working on it. |
| **Awaiting verification** | Marked fixed, but not confirmed yet. It is waiting for a check, a new upload or manual review. |
| **Verifying** | A verification rescan is queued or running. |
| **Done** | All findings of the task are resolved (fixed, accepted risk or false positive). |
| **Reopened** | A scan still found a problem in a task marked fixed, or a finding in a completed task came back. |
| **Won't fix** | Closed by a user without a fix. |

## Verify a fix

1. Apply the fix and check that the change is complete.
2. Choose how to verify it:

    - **Mark fixed** changes the task to **Awaiting verification**. The setting below decides when it is checked.
    - **Verify now** starts checking now. For findings that can be rescanned, the task changes to **Verifying**.

3. When new results arrive:

    - If all findings in the task are resolved, the task becomes **Done**. They can be fixed, accepted risks or false positives.
    - If a problem is still found after verification finishes, the task becomes **Reopened**. **History** shows how many findings remain.

If a rescan fails or does not finish within 6 hours, the task returns to **In progress**, and **History** shows *verification failed*. Find the cause, then verify again. If all findings are already resolved, **Verify now** closes the task without a rescan.

A task in **Awaiting verification** is also reopened if any scan still finds one of its problems.

!!! warning "Wait for scans that started before the fix"
    To avoid repeat scans, verification can use a rescan that is already queued or running for the same network target, repository branch or host. If it checked the system before your fix, it may still find the old problem. Wait for it to finish before you select **Verify now**. OT-safe verification always starts a new scan.

### Choose when tasks are verified

With `remediation.manage`, go to **Settings** and choose an option under **Verify tasks marked fixed**. It applies to all plans:

| Option | What happens |
|---|---|
| **Batched: one rescan per target** (default) | Once the oldest task has waited for the time you set, up to 500 waiting tasks are checked together. The default is **15 minutes**. You can choose 1 to 1,440. |
| **Immediately when marked fixed** | Verification starts when you select **Mark fixed**. |
| **By the next scheduled or manual scan** | **Mark fixed** does not start a scan. The next scan of the same target, branch or host checks the task. |

Tasks for the same network target, OT-safe target, repository branch or host share one rescan. **Verify now** starts verification with any option.

### Verify several tasks

- **Selected tasks:** tick the tasks, then select **Mark fixed** or **Verify now**.
- **One wave:** select **Verify wave** and the wave number, for example **Verify wave 1**, then confirm.

!!! warning "Verify wave includes unfinished tasks"
    **Verify wave** marks **every** open, in-progress and reopened task in that wave as fixed. It then checks these tasks and any already awaiting verification. This includes tasks hidden by the **Show** filter. Use it only when all the fixes in that wave are complete.

!!! warning "OT findings"
    Verifying a finding from an OT-safe scan starts another OT-safe scan. First, agree a time with the plant operator. See [OT-safe Scan](scanner/ot_safe_scan.md).

    You must confirm the scan before you use **Verify now**, or **Mark fixed** with the batched or immediate option. Select the button, tick the confirmation that appears, then select the button again. Batched scans can start later, so make sure the approved time covers the wait. With the next-scan option, **Mark fixed** does not ask for confirmation or start a scan. Before you change to the batched option, use **Verify now** for waiting OT tasks. Tasks without the confirmation are skipped.

!!! note "PCAP, pull-request, Artifact and imported CBOM findings"
    These findings cannot be rescanned automatically. After a verification attempt, **History** can ask for a new upload. Uploading the same Artifact again, or importing a new CBOM with the same **System** name, closes findings that are no longer reported; PCAP and pull-request findings are never closed by a scan, so mark them **Accepted risk** or **False positive** in [Findings](findings.md) when appropriate, or close the task as **Won't fix**.

## AI remediation

You can use an AI model to write playbooks. This helps most for types of finding that have no specific built-in playbook. First, add a model in [Integrations](integrations/ai.md) and turn it on. Read [AI features](security.md#ai-features) to see what can be sent to the model. AI is not used for OT findings.

### Choose how AI is used

With `remediation.manage`, go to **Settings** and choose an option under **When a finding has no playbook**:

| Option | Which playbook is used | AI requests |
|---|---|---|
| **Use built-in playbooks only (nothing is sent to the AI)** (default) | Built-in and general playbooks. | None. **Remediation from AI** is not shown. |
| **Allow AI remediation (built-in playbooks first)** | A specific built-in playbook. If there isn't one, an approved AI-written playbook. If neither exists, the general playbook. | When someone selects **Remediation from AI**, and automatically after a plan is created. |
| **Allow AI remediation and prefer approved AI playbooks** | An approved AI-written playbook, even if a specific built-in one exists. If there isn't one, the built-in or general playbook. | The same as the option above. |

Below the setting, the page shows which AI model is used. If there is no AI model, only built-in and general playbooks are used.

!!! warning "Creating a plan can send requests automatically"
    With either **Allow AI remediation** option and a ready AI model, creating a plan sends finding details without anyone selecting an AI button. AI then writes playbooks in the background for up to 20 types of finding in the plan that have no built-in or AI-written playbook yet. These requests can cost money.

    Opening **How to fix** does not send anything by itself. To stop all new AI remediation requests, select **Use built-in playbooks only**. To stop new requests from all AI features, turn off the model in [Integrations](integrations/ai.md). Requests already in progress may still finish.

AI writes one playbook for each **type** of finding. A new playbook starts as **Not reviewed**. The person who selected **Remediation from AI** sees the answer, marked as not reviewed. For other findings, plans, tasks and issues created with **Push to Jira**, it is used **only after someone approves it**. The platform does not apply the changes to your systems.

### Review AI-written playbooks

**AI-written playbooks** appears at the bottom of the page when there is at least one. Open it, then select a playbook title to see the risk, target, steps and configuration. Its commands, verification and rollback steps are shown in **How to fix** to the person who asked for it. Check these parts too before you approve it.

| Action | What happens |
|---|---|
| **Approve** | The playbook can be used for other findings of the same type, if an **Allow AI remediation** option is selected. |
| **Reject** | The playbook is not used. AI cannot write a new one for this type of finding until the rejected playbook is deleted. |
| Delete (bin icon) | Deletes the playbook. AI can write a new one the next time it is needed. |

!!! warning "Review before you approve"
    **Approved** means someone reviewed the playbook, not that it has been tested. Test the steps and commands before anyone follows them.

    **Ask the AI again** replaces the saved playbook for that type of finding, even an approved one. The new version goes back to **Not reviewed** and is not used for other findings until someone approves it again.

## Jira

**Push to Jira** creates an issue for the task in the project of your active Jira integration. Set it up first under [Integrations](integrations/jira.md) with the **Jira Instance URL**, **Jira Email**, **API Token**, **Project Key** and **Issue Type**; otherwise you see *No active Jira integration is configured.*

The issue contains:

- the title *[PQC] task title — asset*;
- the asset, wave, severity, risk, target state, steps, configuration and verification steps for the playbook;
- the list of findings;
- a priority from the task severity: critical → **Highest**, high → **High**, medium → **Medium**, low → **Low**, info → **Lowest**.

If an open issue already exists for the task, it is linked instead of creating a duplicate, and the button changes to **Update Jira link**. The issue key appears in the panel as a link, for example *Jira: PQC-123*. When the task later closes or reopens, the platform adds a comment to the issue.

If Jira refuses the request, the message explains why — for example *Jira rejected the credentials (check email and API token).* or *The Jira user may not create issues in this project.*

## Good practice

- Triage findings before creating a plan, so accepted risks and false positives are left out.
- Create focused plans — one per team or environment using **Assets** — rather than one plan for everything.
- Work wave by wave: wave 1 changes are usually low effort and remove the most critical weaknesses.
- Always set an **Owner** and **Due date**, and verify fixes instead of closing tasks by hand. Before you report a task as fixed, check that its findings are **Fixed**, not accepted risks or false positives.
- Review AI-written playbooks before anyone uses them.
- Share the **PDF** with management and the **CSV** with teams that track work in spreadsheets.

## Next step

- Review the findings behind each task in [Findings](findings.md).
- Adjust asset criticality and exposure in [Assets](assets.md) to change plan priorities.
- Track the effect on your regulatory targets in [Compliance](compliance.md).
