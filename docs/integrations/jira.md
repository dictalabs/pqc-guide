# Jira

**Use Jira to make sure each fix has an owner and can be tracked.** A finding shows what is wrong, and a ticket helps the right team plan and complete the work.

There are two ways to create tickets:

| Method | What is in the ticket | Best for |
|---|---|---|
| **Push to Jira** in a [remediation task](../remediation.md#jira) | The asset, severity and findings. If guidance is available, it also includes the risk, steps to fix the problem, suggested settings and checks. | Planned work. You choose which tasks to send. |
| **Automatic tickets** after a scan | A scan summary or the details of one finding. See [Automatic tickets](#automatic-tickets). | Creating tickets without sending each one yourself. |

**How this helps:**

- Developers and system owners can work in Jira without signing in to Quantosys.
- You can use Jira to set the owner, due date and priority, and to track progress.
- Tickets sent with **Push to Jira** can include steps to fix the problem, so the team does not have to look for them.
- For tickets sent with **Push to Jira**, the platform tries to add a comment when new scan results close or reopen the task. With **1 per finding**, it tries to add a comment when a rescan marks the finding as fixed.

!!! note "Quantosys does not close Jira tickets"
    It adds comments but does not change the ticket's status in Jira. Closing a ticket in Jira does not close the finding or task in Quantosys. Check the fix in Quantosys, then close the Jira ticket.

Jira tickets can contain system names and details of weaknesses. Choose a project that only the right people can open.

## Before you begin

- In Quantosys, you need `integrations.view` and `integrations.create`. To edit or test the integration later, you need `integrations.update`.
- In Jira, use an account that can find, create and comment on issues in the project. To use **Update existing ticket**, it must also be able to edit them.
- Create an API token for that account.

## Add Jira

1. In **Integrations**, under **Create Integration**, select **Jira**.

    ![Jira integration](../assets/img/user-guide/integrations--jira.png)

2. Fill in the fields below.
3. Choose the **Ticket Mode**, the **Notify on** events and at least one option under **Apply to scan types**. See [Automatic tickets](#automatic-tickets).
4. Leave **Integration Status** set to **Active** and select **Save**.

| Field | Required | Example / notes |
|---|---|---|
| **Integration Name** | Yes | *Jira – PQC project*. |
| **Jira Instance URL** | Yes | `https://example.atlassian.net` — must use HTTPS. |
| **Jira Email** | Yes | The Atlassian account that creates tickets, e.g. `pqc-bot@example.com`. |
| **API Token** | Yes | Create one at id.atlassian.com. When editing, leave blank to keep the existing token. |
| **Project Key** | Yes | `PQC` — starts with a letter; letters, digits and underscores only. |
| **Issue Type** | Yes | `Task` (default). |
| **Assignee (optional)** | No | Atlassian account ID; leave blank for the project default. |
| **Ticket Mode** | — | **1 per scan** or **1 per finding**. See [Automatic tickets](#automatic-tickets). |
| **Duplicate Ticket Policy** | — | For **1 per scan** only: **Always create new**, **Skip if open ticket exists** or **Update existing ticket**. |

To check the connection, select **Run Test** on the card, then check Jira. With **1 per scan**, the test can create or update a real ticket, depending on the duplicate policy. With **1 per finding**, the test **does not create a ticket**, even if you see a success message. Use **Push to Jira** on a suitable task to check the connection instead. This creates a real ticket.

## Automatic tickets

**Ticket Mode** controls when tickets are created and what they contain:

| | 1 per scan | 1 per finding |
|---|---|---|
| **Purpose** | Get a summary of each result. | Track each serious problem separately. |
| **Created for** | Completed or failed results of the types you select | Open findings in results of the types you select |
| **What is in the ticket** | Target and status. The score and weak algorithms are included if available. | The problem, asset, type, severity and recommendation |
| **Which results** | Completed results, even with no weaknesses, if **On complete** is on. Failed results if **On failure** is on. | **Open** findings that are critical or high by default and do not already have a linked ticket. This can include older findings that are found again. |
| **Limit** | One ticket for each result, depending on the duplicate policy | Up to **25** findings each time results are processed. Others may get tickets if they are found again later. |
| **Duplicates** | Uses your **Duplicate Ticket Policy** | Links an open Jira ticket for the same finding if there is one. Otherwise, it creates a ticket. **Duplicate Ticket Policy** is not used. |
| **On complete** and **On failure** | Choose which results create tickets. | Not used. Turning them off does **not** stop these tickets, and failed scans do not create tickets. |

Choose one or more types under **Apply to scan types**:

| Option | Includes |
|---|---|
| **Network and OT scans** | Standard network scans and OT-safe scans |
| **Repository Scan** | Repository and pull request scans |
| **PCAP Analysis** | Uploaded PCAP files |

Artifact analyses, host collections and CBOM imports do not create automatic tickets. You can add their findings to a remediation plan and use **Push to Jira**.

The Jira form may still say *One ticket per weak algorithm (max 10)* for **1 per finding**. The table above shows how it currently works.

!!! tip "Avoid too many tickets"
    If you are not sure, start with **Push to Jira**, because you choose what to send. To avoid automatic tickets, select **1 per scan** and turn off both **On complete** and **On failure**. Leave the integration **Active** so that **Push to Jira** still works.

    Before you turn on **1 per finding**, review your findings and mark accepted risks and false positives.

To edit, turn off or delete Jira, see [Manage Jira, Slack and Email](index.md#manage-jira-slack-and-email).

## Next step

Create a [remediation plan](../remediation.md), then use **Push to Jira** to send a task to the team that will fix it.
