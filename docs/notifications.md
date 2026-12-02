# Notifications

Use Notifications to choose which events are sent to each Slack and email channel. Events include completed and failed scans, host collections and analyses, as well as CBOM imports, monitoring changes and remediation updates.

Jira is not set up here. Its ticket settings are in [Jira](integrations/jira.md). SIEM, Splunk, ServiceNow and webhook integrations also have their own event settings.

## Accessing Notifications

From the sidebar, under **Administration**, select **Notifications**.

| Permission | Allows |
|---|---|
| `integrations.view` | View the notification settings. |
| `integrations.update` | Change the settings and send test messages. |

Add at least one Slack or email integration in [Integrations](integrations/slack_email.md) first. Until then, you see *No Slack or email channel yet*.

![Notifications before a channel is added](assets/img/admin-guide/notifications.png)

## Choose what to send

1. Find the event under **Scans**, **Monitoring** or **Remediation**.
2. Select the box under each channel that should receive it. This also turns the event **On**.
3. If there is an option under **Options**, set the minimum severity or the number of days.
4. Select **Save changes**.

A message is sent only if the event is **On**, at least one channel is selected for it and that channel is active in Integrations. If one channel fails, the others can still receive the message.

!!! note "Check new channels"
    After you add a Slack or email integration, open this page and check which events are selected for it.

    - **Before the first save on this page or in Monitoring's Alert rules**, selections come from the integrations' scan settings and the monitoring alert settings. Some events may already be selected.
    - **After that first save**, a new channel receives nothing until you select its events here.

    The Slack and email cards in Integrations link to this page. Choose their events here.

## Events

### Scans

There is one event for **completed** and one for **failed** for each of these:

- Network scan
- OT-safe scan
- Repository scan
- Pull request scan
- PCAP analysis
- Artifact analysis
- Host discovery (host collections)

**CBOM imported** is sent after a successful [CBOM import](cbom_import.md).

### Monitoring

| Event | Sent when | Option |
|---|---|---|
| **New weakness** | A scan finds a weakness that was not there before. | Minimum severity |
| **Weakness came back** | A fixed weakness is found again. | Minimum severity |
| **Weakness fixed** | A rescan no longer finds a weakness. | — |
| **Certificate expiring** | A scanned certificate will expire soon. | 1 to 365 days before |
| **Scheduled scan failed** | A scheduled scan could not run, failed or did not finish in time. | — |

[Monitoring](monitoring.md#alert-rules) uses the same on/off, severity and day settings. A change on either page applies to both. Choose the channels on this page.

### Remediation

| Event | Sent when |
|---|---|
| **Task verified and closed** | A scan or new upload updates the findings and all findings in the task are now resolved. They can be fixed, accepted risks or false positives. |
| **Task reopened** | A scan still finds a problem in a task that was marked fixed, being verified or already closed. |
| **Task overdue** | A task is past its due date. This is checked once a day. After a message is sent successfully to at least one channel, the same due date is not reported again. |

## Send a test message

Select the send icon next to a channel. If the message is sent, you see *Test message sent to* and the channel name. Check that it arrived. If sending fails, the message explains why.

The test checks the channel, not your event choices.

## Good practice

- Start with failed scans, high-severity weaknesses and expiring certificates. Add other events if you need them.
- Use private channels. Messages can contain system names, scores and details of weaknesses.
- Send a test message after you change a channel.
- Check this page when you add, replace or remove a channel.

## Next step

Set up regular scans in [Monitoring](monitoring.md), or track fixes in [Remediation](remediation.md).
