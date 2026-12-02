# Integrations

Integrations connect Quantosys to the tools your teams already use. They help the right people find out about a problem, fix it and keep track of the work. All integrations are optional, so set up only the ones you need.

## Which integration do I need?

| Integration | What it is for | How it helps | Example |
|---|---|---|---|
| <span id="jira"></span><span id="automatic-jira-tickets"></span>**[Jira](jira.md)** | Turn scan results and remediation tasks into tickets. | Teams can assign and track fixes in the tool they already use. | A server still allows TLS 1.0. The server team gets a ticket with the steps to fix it. |
| <span id="slack"></span><span id="jira-slack-and-email"></span><span id="add-an-integration"></span>**[Slack](slack_email.md#slack)** | Send short messages to a team channel. | The team can see a problem and discuss it without checking the platform all day. | A scheduled scan fails overnight. The security channel gets a message. |
| <span id="email"></span>**[Email](slack_email.md#email)** | Send updates to one or more email addresses. | People who do not use Slack, or rarely sign in, still get important updates. | A certificate expires in 30 days. Its owner gets an email. |
| <span id="ai-model"></span><span id="add-an-ai-model"></span><span id="manage-the-ai-model"></span>**[AI model](ai.md)** | Suggest compliance rules from regulations and write remediation guidance. | Your team starts with a draft instead of a blank page. **Someone must check the draft before it is used.** | There is no specific playbook for a finding. AI drafts the steps for an engineer to check. |
| <span id="security-tools-siem-splunk-webhooks-and-servicenow"></span><span id="events"></span><span id="add-a-security-tool"></span><span id="verify-webhook-signatures"></span><span id="manage-security-tools-and-deliveries"></span>**[Security tools](security_tools.md)** | Send monitoring changes to a SIEM, Splunk, ServiceNow or your own service. | Your security team can see these changes with its other alerts, or manage them as ServiceNow incidents. | A fixed weakness comes back. Your SIEM receives an event with the available asset risk details. |

You can use more than one. For example, use **Slack** to tell the team about a problem, **Jira** to track the fix and **Email** to send updates to the manager.

## Accessing Integrations

From the sidebar, under **Administration**, select **Integrations**.

- **Required permissions:**

    | Permission | Allows |
    |---|---|
    | `integrations.view` | Open the page, see integrations and the **Deliveries** log. Saved secrets, such as passwords and tokens, are not shown. |
    | `integrations.create` | Add integrations. To add an AI model, you also need `integrations.update`. |
    | `integrations.update` | Edit, enable or disable and test integrations, connect an email account with OAuth 2.0, change notification settings and retry deliveries. |
    | `integrations.delete` | Delete integrations. |

    See [Roles & Permissions](../access_management/roles.md#permissions-reference).

![Integrations](../assets/img/user-guide/integrations.png)

The page has three areas:

| Area | What it is for |
|---|---|
| **Create Integration** | Add Jira, Slack, Email or an AI model. |
| **Active Integrations** | Test, edit, turn off or delete them. |
| **Security tools (SIEM, ticketing, webhooks)** | Add and manage Syslog / SIEM, Splunk, webhooks and ServiceNow. |

## Manage Jira, Slack and Email

Each integration has a card under **Active Integrations**. It shows the type, name and whether it is **Active** or **Inactive**. Jira cards also show **Scan Types** and **On complete** / **On failure**. For Slack and Email, choose the events in [Notifications](../notifications.md).

| Action | Effect |
|---|---|
| **Run Test** | Sends a sample marked *TEST*. For Jira, this can create or update a real ticket. If an email test fails, the message explains why. For Slack and Jira, check that the test arrived, even if you see a success message. |
| **Disable** / **Enable** | Stops or allows use of the integration without losing its settings. |
| **Edit** | Opens the settings. Leave a saved secret empty to keep it, unless the page for that integration says you need to enter it again. |
| **Delete** | Permanently removes the settings after you confirm (**Delete Integration**). |

The [AI model](ai.md#manage-the-ai-model) and [security tools](security_tools.md#manage-security-tools-and-deliveries) have their own actions.

!!! danger "Protect integration credentials"
    Use separate accounts and tokens with only the access they need. Replace them if they may have been exposed.

## Good practice

- Start with the integrations your team will use, and send a test from each one.
- Send data only to people and services that are allowed to receive it. It can include system names and details of weaknesses.
- Review the settings, channels and recipients regularly, and remove integrations you no longer need.

## Next step

Choose an integration to set up: [Jira](jira.md), [Slack and Email](slack_email.md), an [AI model](ai.md), or a [SIEM or other tool](security_tools.md).
