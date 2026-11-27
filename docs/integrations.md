# Integrations

Integrations deliver results to the tools your teams already use. The page has two parts:

- **Scan notifications** — **Jira**, **Slack** and **Email** receive a message or ticket when a scan completes or fails, and Slack and Email can also carry monitoring alerts.
- **Security tools** — your **SIEM** (syslog), **Splunk**, **ServiceNow** or a **signed webhook** receive each monitoring change as it happens (new, returning and fixed weaknesses, expiring certificates, failed scheduled runs), together with the asset's risk context.

## Accessing Integrations

From the sidebar, under **Administration**, select **Integrations**.

- **Required permissions:**

    | Permission | Allows |
    |---|---|
    | `integrations.view` | Open the page, see integrations and the **Deliveries** log. |
    | `integrations.create` | Add integrations. |
    | `integrations.update` | Edit, enable/disable and test integrations, and retry deliveries. |
    | `integrations.delete` | Delete integrations. |

    See [Roles & Permissions](access_management/roles.md#permissions-reference).

![Integrations](assets/img/user-guide/integrations.png)

## Scan notifications: Jira, Slack and Email

### Add a notification integration

1. Under **Create Integration**, select the **Jira**, **Slack** or **Email** card. The matching dialog opens.
2. Fill in the fields for the tool (see the tabs below).
3. Under **Notify on**, choose **On complete**, **On failure** or both.
4. Under **Apply to scan types**, select at least one of **IP/Domain Scan**, **Repository Scan**, **PCAP Analysis** and — for Slack and Email only — **Monitoring alerts**.
5. Leave **Integration Status** set to **Active** and select **Save**.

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
    | **Ticket Mode** | — | **1 per scan** (one ticket for the whole scan result) or **1 per finding** (one ticket per weak algorithm, max 10). |
    | **Duplicate Ticket Policy** | — | **Always create new**, **Skip if open ticket exists** or **Update existing ticket**. |

=== "Slack"

    | Field | Required | Example / notes |
    |---|---|---|
    | **Integration Name** | Yes | *SOC channel*. |
    | **Channel (optional)** | No | `#pqc-alerts` — overrides the webhook's default channel. |
    | **Incoming Webhook URL** | Yes | `https://hooks.slack.com/services/...` — create it at api.slack.com/apps → Incoming Webhooks. Must use HTTPS. |

=== "Email"

    | Field | Required | Example / notes |
    |---|---|---|
    | **Integration Name** | Yes | *Security team mail*. |
    | **SMTP Host** | Yes | `smtp.example.com`. |
    | **Port** | Yes | `587` (default). |
    | **SMTP Username (sender email)** | Yes | `alerts@example.com` — must be an email address. |
    | **SMTP Password** | Yes | An app password or SMTP password. |
    | **Recipients (comma-separated)** | Yes | `team@example.com, security@example.com`. |

### Manage notification integrations

Configured integrations appear under **Active Integrations** as cards showing the type, name, **Active** or **Inactive**, the selected **Scan Types** and the **On complete** / **On failure** events.

| Action | Effect |
|---|---|
| **Run Test** | Sends a sample notification marked *TEST*. For Jira this creates a real ticket in the project. |
| **Disable** / **Enable** | Stops or resumes notifications without losing the configuration. |
| **Edit** | Opens the dialog with the current settings. |
| **Delete** | Permanently removes the configuration after confirmation (**Delete Integration**). |

## Security tools: SIEM, Splunk, webhooks and ServiceNow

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
| **pending** | Waiting to be sent, or waiting for a retry (*next* shows when). |
| **sent** | Delivered: accepted with an HTTP 2xx response, or written to the syslog connection. |
| **failed** | Gave up. The error is shown under the event. |
| **skipped** | Nothing to send — for example the integration was disabled, or ServiceNow already had an open incident for it. |

Temporary problems (timeouts, connection errors, HTTP 408, 425, 429 and 5xx) are retried after 1, 2, 4, 8 and 16 minutes; a `Retry-After` header from the receiver is respected. Permanent errors — a rejected token or password (401/403), 404, a redirect, or an untrusted TLS certificate — fail at once. Select **Retry** on a **failed** or **skipped** delivery to send it again. Redirects are never followed, so always enter the final URL.

!!! danger "Protect integration credentials"
    Use dedicated service accounts and tokens with the least rights needed, and rotate them if they may have been exposed. Always set a signing secret for webhooks that reach beyond your own network.

## Good practice

- Start with **Minimum severity** at **high or worse** and widen it once the volume is understood.
- Check **Deliveries** after the first real scan, not only after **Send test**.
- Deduplicate webhook events on `X-PQC-Delivery`, and verify every signature.
- Use `risk_score` and `hndl` in the event to prioritise in your SIEM or SOAR, matching the ranking on [Assets](assets.md).

## Next step

Set up scheduled rescans in [Monitoring](monitoring.md) so the security tools receive changes automatically.
