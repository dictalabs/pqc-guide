# Integrations

Integrations connect QuantumShield to the tools your teams already use. They help the right people find out about a problem, fix it and keep track of the work. All integrations are optional, so set up only the ones you need.

## Which integration do I need?

| Integration | What it is for | How it helps | Example |
|---|---|---|---|
| **[Jira](#jira)** | Turn scan results and remediation tasks into tickets. | Teams can assign and track fixes in the tool they already use. | A server still allows TLS 1.0. The server team gets a ticket with the steps to fix it. |
| **[Slack](#slack)** | Send short messages to a team channel. | The team can see a problem and discuss it without checking the platform all day. | A scheduled scan fails overnight. The security channel gets a message. |
| **[Email](#email)** | Send updates to one or more email addresses. | People who do not use Slack, or rarely sign in, still get important updates. | A certificate expires in 30 days. Its owner gets an email. |
| **[AI model](#ai-model)** | Suggest compliance rules from regulations and write remediation guidance. | Your team starts with a draft instead of a blank page. **Someone must check the draft before it is used.** | There is no specific playbook for a finding. AI drafts the steps for an engineer to check. |
| **[Security tools](#security-tools-siem-splunk-webhooks-and-servicenow)** | Send monitoring changes to a SIEM, Splunk, ServiceNow or your own service. | Your security team can see these changes with its other alerts, or manage them as ServiceNow incidents. | A fixed weakness comes back. Your SIEM receives an event with the available asset risk details. |

You can use more than one. For example, use **Slack** to tell the team about a problem, **Jira** to track the fix and **Email** to send updates to the manager.

## Accessing Integrations

From the sidebar, under **Administration**, select **Integrations**.

- **Required permissions:**

    | Permission | Allows |
    |---|---|
    | `integrations.view` | Open the page, see integrations and the **Deliveries** log. Saved passwords, tokens and Slack webhook URLs are not shown. |
    | `integrations.create` | Add integrations. To add an AI model, you also need `integrations.update`. |
    | `integrations.update` | Edit, enable or disable and test integrations, change notification settings and retry deliveries. |
    | `integrations.delete` | Delete integrations. |

    See [Roles & Permissions](access_management/roles.md#permissions-reference).

![Integrations](assets/img/user-guide/integrations.png)

## Jira, Slack and Email

### Jira

**Use Jira to make sure each fix has an owner and can be tracked.** A finding shows what is wrong, and a ticket helps the right team plan and complete the work.

There are two ways to create tickets:

| Method | What is in the ticket | Best for |
|---|---|---|
| **Push to Jira** in a [remediation task](remediation.md#jira) | The asset, severity and findings. If guidance is available, it also includes the risk, steps to fix the problem, suggested settings and checks. | Planned work. You choose which tasks to send. |
| **Automatic tickets** after a scan | A scan summary or the details of one finding. See [Automatic Jira tickets](#automatic-jira-tickets). | Creating tickets without sending each one yourself. |

**How this helps:**

- Developers and system owners can work in Jira without signing in to QuantumShield.
- You can use Jira to set the owner, due date and priority, and to track progress.
- Tickets sent with **Push to Jira** can include steps to fix the problem, so the team does not have to look for them.
- For tickets sent with **Push to Jira**, the platform tries to add a comment when new scan results close or reopen the task. With **1 per finding**, it tries to add a comment when a rescan marks the finding as fixed.

!!! note "QuantumShield does not close Jira tickets"
    It adds comments but does not change the ticket's status in Jira. Closing a ticket in Jira does not close the finding or task in QuantumShield. Check the fix in QuantumShield, then close the Jira ticket.

### Slack

**Use Slack to tell a team about something quickly.** Messages go to a channel where people can discuss the problem and decide who will deal with it.

**How this helps:**

- The whole team sees the same message, so people do not have to forward it.
- You can send different updates to different teams. Add a Slack integration for each channel, then choose its events in [Notifications](notifications.md). For example, send failed scans to IT operations and new weaknesses to the security team.
- Messages can include a link to QuantumShield when its web address is set up. People need to sign in and have permission to see the details.

Slack does not assign work or track a fix. Use Jira or a [remediation plan](remediation.md) for that.

### Email

**Use Email to update people who do not use Slack or sign in often.** This can include managers, system owners, auditors and outside teams that are allowed to receive the information.

**How this helps:**

- Recipients do not need a QuantumShield account to read the email.
- You can send updates to a shared mailbox, so they do not depend on one person being available.
- Your email system can keep a copy, based on your organization's email retention rules.
- You can set up different recipient lists. For example, send certificate warnings to certificate owners and overdue tasks to managers.

Emails contain short updates, not full reports. To share a full report, use [Reports & Exports](reports.md).

!!! tip "Do not rely only on Slack or Email for urgent alerts"
    The platform does not automatically retry these messages or show a delivery log for them. For urgent monitoring changes, also use a [security tool](#security-tools-siem-splunk-webhooks-and-servicenow). These integrations have a **Deliveries** log, and temporary sending problems are retried. With syslog over UDP, **Sent** does not prove that the message arrived, so use TCP or TLS for important alerts.

Slack messages, emails and Jira tickets can contain system names and details of weaknesses. Send them only to people who are allowed to see this information.

### Add an integration

1. Under **Create Integration**, select the **Jira**, **Slack** or **Email** card. The matching dialog opens.
2. Fill in the fields for the tool (see the tabs below).
3. For Jira only, choose the **Ticket Mode**, the **Notify on** events and at least one option under **Apply to scan types**. See [Automatic Jira tickets](#automatic-jira-tickets).
4. Leave **Integration Status** set to **Active** and select **Save**.
5. For Slack or Email, open [Notifications](notifications.md), check the selected events and send a test message.

=== "Jira"

    | Field | Required | Example / notes |
    |---|---|---|
    | **Integration Name** | Yes | *Jira – PQC project*. |
    | **Jira Instance URL** | Yes | `https://example.atlassian.net` — must use HTTPS. |
    | **Jira Email** | Yes | The Atlassian account that creates tickets, e.g. `pqc-bot@example.com`. |
    | **API Token** | Yes | Create one at id.atlassian.com. When editing, leave blank to keep the existing token. |
    | **Project Key** | Yes | `PQC` — starts with a letter; letters, digits and underscores only. |
    | **Issue Type** | Yes | `Task` (default). |
    | **Assignee (optional)** | No | Atlassian account ID; leave blank for the project default. |
    | **Ticket Mode** | — | **1 per scan** or **1 per finding**. See [Automatic Jira tickets](#automatic-jira-tickets). |
    | **Duplicate Ticket Policy** | — | For **1 per scan** only: **Always create new**, **Skip if open ticket exists** or **Update existing ticket**. |

=== "Slack"

    | Field | Required | Example / notes |
    |---|---|---|
    | **Integration Name** | Yes | *SOC channel*. |
    | **Channel (optional)** | No | `#pqc-alerts` — overrides the webhook's default channel. |
    | **Incoming Webhook URL** | Yes | `https://hooks.slack.com/services/...` — create it at api.slack.com/apps → Incoming Webhooks. Must use HTTPS. When editing, leave blank to keep the saved URL. |

=== "Email"

    | Field | Required | Example / notes |
    |---|---|---|
    | **Integration Name** | Yes | *Security team mail*. |
    | **SMTP Host** | Yes | `smtp.example.com`. |
    | **Port** | Yes | `587` (default). |
    | **SMTP Username (sender email)** | Yes | `alerts@example.com` — must be an email address. |
    | **SMTP Password** | Yes | An app password or SMTP password. When editing, leave blank to keep the saved password. |
    | **Recipients (comma-separated)** | Yes | `team@example.com, security@example.com`. |

### Automatic Jira tickets

**Ticket Mode** controls when tickets are created and what they contain:

| | 1 per scan | 1 per finding |
|---|---|---|
| **Purpose** | Get a summary of each scan. | Track each serious problem separately. |
| **Created for** | Completed standard network and OT-safe scans | Results from the scan types you select: network and OT-safe scans (**IP/Domain Scan**), repositories and pull requests (**Repository Scan**), or PCAP files (**PCAP Analysis**) |
| **What is in the ticket** | Target, score, weak algorithms and status | The problem, asset, type, severity and recommendation |
| **Which results** | All completed scans of these types, even if no weaknesses are found | **Open** findings that are critical or high by default and do not already have a linked ticket. This can include older findings that are found again. |
| **Limit** | One ticket for each scanned target, depending on the duplicate policy | Up to **25** findings each time results are processed. Others may get tickets if they are found again later. |
| **Duplicates** | Uses your **Duplicate Ticket Policy** | Links an open Jira ticket for the same finding if there is one. Otherwise, it creates a ticket. **Duplicate Ticket Policy** is not used. |
| **Settings to select** | **On complete** and **IP/Domain Scan** | The scan types you want. Turning off **On complete** does **not** stop these tickets. |

**On failure** does not create Jira tickets. To hear about failed scans, use Slack or Email. Artifact, host and imported CBOM findings do not create automatic tickets with the choices on this page. You can add them to a remediation plan and use **Push to Jira**.

The Jira form may still say *One ticket per weak algorithm (max 10)* for **1 per finding**. The table above shows how it currently works.

!!! tip "Avoid too many tickets"
    If you are not sure, start with **Push to Jira**, because you choose what to send. To avoid automatic tickets, select **1 per scan** and turn off **On complete**. Leave the integration **Active** so that **Push to Jira** still works.

    Before you turn on **1 per finding**, review your findings and mark accepted risks and false positives.

### Manage Jira, Slack and Email

Configured integrations appear under **Active Integrations** as cards showing the type, name, **Active** or **Inactive**, **Scan Types** and **On complete** / **On failure**. For Slack and Email, use [Notifications](notifications.md) to see which events are selected. Their cards may show older settings.

| Action | Effect |
|---|---|
| **Run Test** | Sends a sample notification marked *TEST*. For Jira this creates a real ticket in the project. |
| **Disable** / **Enable** | Stops or resumes notifications without losing the configuration. |
| **Edit** | Opens the settings. Saved passwords, tokens and Slack webhook URLs are not shown. Leave these fields blank to keep the saved values. |
| **Delete** | Permanently removes the configuration after confirmation (**Delete Integration**). |

## AI model

**Use an AI model to prepare first drafts for your team to check.** It is optional. Scans, scores, built-in playbooks and compliance checks work without it.

| Task | Without AI | With AI | What your team must do |
|---|---|---|---|
| **[Create a compliance pack](compliance.md#create-a-pack-from-a-document)** | The platform suggests rules by looking for known wording. | AI can suggest more rules, with quotes from the document. It can also list requirements that need a manual check. | Compare every rule with the original document, clear **Accept** for any that are wrong, and look for anything missed. |
| **[Fix a finding](remediation.md#ai-remediation)** | The platform uses a specific built-in playbook or general guidance. | AI can write guidance for that type of finding, including steps and ways to check or undo the change. It can also include commands when needed. Depending on your settings, the guidance can be used again for similar findings. | Review and test the guidance before making changes. |

**How this helps:**

- It can save time when your team reads long regulations or starts writing a fix.
- It can provide a starting point when there is no specific built-in playbook.
- You can use a cloud provider or a model on your own server.

**What it does not do:** AI does not scan your systems, calculate scores or make changes to your systems. It is not used for OT findings, and it does not replace your security, compliance or legal experts.

!!! warning "Read this before you turn it on"
    When the AI model is ready, finding details can be sent **automatically**. **Also read it with AI** can also be selected by default when you upload a regulation. Get approval for the provider and read [AI features](security.md#ai-features) first.

    If you do not want automatic requests, open **Settings** in [Remediation](remediation.md#ai-remediation) and select **Use built-in playbooks only** **before** you turn on the model.

### Add an AI model

You need `integrations.view`, `integrations.create` and `integrations.update`. Only one AI model can be set up at a time.

1. Under **Create Integration**, select **AI model**.
2. Choose a **Provider**:

    | Group | Providers |
    |---|---|
    | **Cloud** | OpenRouter, OpenAI, Anthropic (Claude), Google Gemini, Mistral AI, Groq, DeepSeek, xAI (Grok), Together AI, Fireworks AI |
    | **Your own server** | Ollama, LM Studio, vLLM, or another server that works with the OpenAI API |

3. Check the **Base URL**. For your own server, enter an address that the platform can reach. For another OpenAI-compatible service, check where it is hosted, because it may be outside your network. Use `https://` where possible, because `http://` does not encrypt data sent over the network.
4. Enter the **API key**. Cloud providers need one. It is optional for providers under **Your own server**, unless the server requires it.
5. Select **Fetch models** and choose a model, or enter its ID. This step contacts the provider and sends the API key, if there is one. If prices are available, they appear in the list.
6. Choose whether to select **Turn on the AI integration**, then select **Save**. It is selected by default for a new model. Clear it if you are not ready to use AI.
7. If the model is on, select **Test**. This sends a short message and may cost money.

Choose a model that supports structured output, if the list shows this. If a model does not return answers in the required format, AI features may fail.

### Manage the AI model

| Action | What happens |
|---|---|
| **Edit** | Changes the settings. Leave **API key** empty to keep the saved key for the same provider. If you change the provider without entering a new key, the old key is removed. |
| **Test** | Checks that the model works. The model must be ready. |
| **Turn off** / **Turn on** | Stops or allows new requests from all AI features. Requests already in progress may still finish. |
| **Remove** (bin icon) | Removes the settings and API key. Drafts, published packs and AI-written playbooks stay in the platform. |

If you change the **Base URL** but keep the same provider and leave the key empty, the saved key is sent to the **new address** when you fetch models, test or use AI. Check the address carefully. If you do not trust it, do not continue.

Turning off or removing the model does not stop the use of saved AI-written playbooks. To use only built-in and general playbooks, select **Use built-in playbooks only** in Remediation.

## Security tools: SIEM, Splunk, webhooks and ServiceNow

**Use these tools to add monitoring changes to your security team's normal work:**

| Tool | Use it to |
|---|---|
| **Syslog / SIEM** or **Splunk** | Search these changes with your other security events and create your own alerts. |
| **ServiceNow** | Create an incident for each weakness or expiring certificate. If a rescan shows that a weakness is fixed, its incident is resolved. If it comes back, the incident is reopened. |
| **Webhook** | Send changes to your own service or automation tool. |

The **Security tools (SIEM, ticketing, webhooks)** section sends monitoring events. Events are produced when a rescan of a network target, OT target, host or repository finds a change, when a certificate is about to expire, and when a scheduled run fails — see [Monitoring](monitoring.md). One-off uploads (traffic captures, artifacts) and pull requests do not produce these events.

### Events

| Event (in the form) | Event type sent | Sent when |
|---|---|---|
| **New weakness** | `finding.new` | A rescan reports a weakness never seen before. |
| **Weakness came back** | `finding.regression` | A weakness that was fixed is reported again. |
| **Fixed** | `finding.fixed` | A rescan no longer reports a weakness. |
| **Certificate expiring** | `certificate.expiring` | A certificate approaches its expiry date. |
| **Scheduled run failed** | `schedule.failed` | A scheduled scan could not run. |
| **First inventory** | `asset.baseline` | The first scan of a target (one summary event instead of one per finding). Off by default; not available for ServiceNow. |

**Minimum severity** (default **medium or worse**) filters new and returning weaknesses and expiring certificates. **Fixed**, **Scheduled run failed** and **First inventory** events are always sent when selected.

### Add a security tool

1. Select **+ Syslog / SIEM (CEF)**, **+ Splunk HEC**, **+ Webhook** or **+ ServiceNow**.
2. Enter a **Name**, then the connection fields from the tabs below.
3. Under **Events**, select the events to send and the **Minimum severity**.
4. For HTTPS and TLS connections, keep **Verify the TLS certificate** selected. Turn it off only for a self-signed certificate on a trusted network.
5. Keep **Enabled** selected and select **Save**. Secrets are stored encrypted and never shown again; when editing, leave a secret field empty to keep the stored value.
6. Select **Send test** on the new card and confirm the test event arrives.

![Add a security tool](assets/img/user-guide/integrations--webhook.png)

=== "Syslog / SIEM (CEF)"

    For QRadar, ArcSight, Microsoft Sentinel, Elastic and other syslog receivers.

    | Field | Example / notes |
    |---|---|
    | **Host** | `siem.example.com` or `192.0.2.20`. |
    | **Port** | Default **514** for UDP/TCP, **6514** for TLS. |
    | **Protocol** | **UDP**, **TCP** or **TLS (RFC 5425)**. |
    | **Format** | **CEF (ArcSight)** or **JSON**. |

    Messages use the RFC 5424 syslog header with facility *authpriv*. Over UDP each event is one datagram, cut at 8 KB; over TCP and TLS messages are octet-counted. In CEF, the severity is 10 (critical), 8 (high), 5 (medium), 3 (low) or 1 (info), and the extension carries `cat` (event type), `msg`, `dhost` (asset key), `cs1` asset, `cs2` algorithm, `cs3` findingId, `cn1` riskScore, `cs4` hndl and `externalId` (event ID). The JSON format carries the full event described under **Webhook**.

=== "Splunk HEC"

    | Field | Example / notes |
    |---|---|
    | **HEC URL** | `https://splunk.example.com:8088`. `/services/collector/event` is added if the path is missing. |
    | **HEC token** | The HTTP Event Collector token. |
    | **Index (optional)** | `security`. Empty uses the token's default index. |
    | **Source type** | `pqc:event` (default). |

    Each event arrives with source `pqc-scanner`; the event body is the full event described under **Webhook**.

=== "Webhook"

    Signed JSON for SOAR platforms, chat-ops or your own service.

    | Field | Example / notes |
    |---|---|
    | **URL** | `https://soar.example.com/hooks/pqc`. |
    | **Signing secret (optional)** | A long random value shared with the receiver. With a secret, every request is signed. |

    Each event is an HTTP `POST` with `Content-Type: application/json` and these headers:

    | Header | Content |
    |---|---|
    | `X-PQC-Event` | The event type, e.g. `finding.new`. |
    | `X-PQC-Delivery` | Delivery ID — the same on retries, so use it to ignore duplicates. |
    | `X-PQC-Timestamp` | Unix time (seconds) when the request was signed. Only with a secret. |
    | `X-PQC-Signature` | `sha256=` + hex HMAC-SHA256 of *timestamp* + `.` + *raw body*, keyed with the secret. Only with a secret. |

    The body contains `id`, `type`, `kind`, `occurred_at`, `severity`, `title`, `message`, `asset` (`key`, `name`, `type`, `risk_score`, `criticality`, `internet_facing`, `hndl`), `finding` (`id`, `type`, `category`, `algorithm`, `status`, `asset_key`, or `null`), `source`, `details` and `product`.

=== "ServiceNow"

    | Field | Example / notes |
    |---|---|
    | **Instance URL** | `https://example.service-now.com` — must use HTTPS. |
    | **Table** | `incident` (default). A ServiceNow table name in lower case. |
    | **User** / **Password** | A ServiceNow account allowed to create and update records in the table. |
    | **Assignment group (optional)** | The group that receives the incidents. |

    ServiceNow keeps **one incident per weakness** (or certificate): it is opened on a new or returning weakness, resolved (*Solved (Permanently)*) when a rescan shows it fixed, and reopened with a work note when it comes back. Incidents are titled *[PQC] title on asset*, use category *security*, and include the asset's risk score, criticality and HNDL status. Urgency / impact follow severity: critical `1/1`, high `1/2`, medium `2/2`, low `3/3`.

!!! warning "ServiceNow tests create real incidents"
    **Send test** on a ServiceNow integration creates a real test incident (the message shows its number). Close it in ServiceNow afterwards.

### Verify webhook signatures

On the receiver, recompute the signature over the **raw** request body (before any JSON parsing), compare it in constant time, and reject old timestamps to stop replayed requests:

```python
import hashlib, hmac, time

def is_valid(secret: str, timestamp: str, signature: str, raw_body: bytes, max_age: int = 300) -> bool:
    if abs(time.time() - int(timestamp)) > max_age:
        return False
    mac = hmac.new(secret.encode(), timestamp.encode() + b"." + raw_body, hashlib.sha256)
    return hmac.compare_digest("sha256=" + mac.hexdigest(), signature)

# is_valid(SECRET, headers["X-PQC-Timestamp"], headers["X-PQC-Signature"], request_body_bytes)
```

### Manage security tools and deliveries

Each card shows the name, type, **Enabled** or **Disabled**, and *Sent · Pending · Failed* counts.

| Action | Effect |
|---|---|
| **Send test** | Sends a test event (*TEST - TLS 1.0 enabled* on `test.example`) and shows the result. |
| **Deliveries** | Opens the delivery log. |
| **Disable** / **Enable** | Stops or resumes sending. |
| Pencil icon | Edits the integration. |
| Bin icon | Deletes it after confirmation. Queued deliveries are dropped; incidents already created in ServiceNow stay there. |

**Deliveries: *name*** lists each event with its status (filter by **Status**):

| Status | Meaning |
|---|---|
| **Pending** | Waiting to be sent, or waiting for a retry (*next* shows when). |
| **Sent** | Delivered: accepted with an HTTP 2xx response, or written to the syslog connection. |
| **Failed** | Gave up. The error is shown under the event. |
| **Skipped** | Nothing to send — for example the integration was disabled, or ServiceNow already had an open incident for it. |

Temporary problems (timeouts, connection errors, HTTP 408, 425, 429 and 5xx) are retried after 1, 2, 4, 8 and 16 minutes; a `Retry-After` header from the receiver is respected. Permanent errors — a rejected token or password (401/403), 404, a redirect, or an untrusted TLS certificate — fail at once. Select **Retry** on a **Failed** or **Skipped** delivery to send it again. Redirects are never followed, so always enter the final URL.

!!! danger "Protect integration credentials"
    Use dedicated service accounts and tokens with the least rights needed, and rotate them if they may have been exposed. Always set a signing secret for webhooks that reach beyond your own network.

## Good practice

- Start with **Minimum severity** at **high or worse** and widen it once the volume is understood.
- Check **Deliveries** after the first real scan, not only after **Send test**.
- Deduplicate webhook events on `X-PQC-Delivery`, and verify every signature.
- Use `risk_score` and `hndl` in the event to prioritise in your SIEM or SOAR, matching the ranking on [Assets](assets.md).

## Next step

Set up scheduled rescans in [Monitoring](monitoring.md) so the security tools receive changes automatically.
