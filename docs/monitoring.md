# Monitoring

Monitoring keeps your cryptographic inventory current. Schedule network scans, OT-safe scans and host collections, see what changed between results — new weaknesses, weaknesses that came back, weaknesses fixed — get warned before certificates expire, and follow the trend of open findings over time. Use it once your first scans are done and you want to know when something gets worse.

## Accessing Monitoring

From the sidebar, under **Scans**, select **Monitoring**.

- **Required permissions:** `monitoring.view` to see schedules, changes, trends and alert rules; `monitoring.manage` to create, change, pause, run and delete schedules and to change alert rules.
- A schedule also needs the permission of the scan it starts: `scan.scan` for network and OT-safe scans, `hosts.collect` for host collections. To pick a host in a schedule you also need `hosts.view`.

![Monitoring](assets/img/user-guide/monitoring.png)

The page has four tabs:

| Tab | Purpose |
|---|---|
| **Schedules** | Recurring scans and the result of their last run. |
| **Changes** | Every change found between scans, newest first. |
| **Trends** | Open findings per day by severity. |
| **Alert rules** | Which changes can send alerts. Choose the Slack and email channels in [Notifications](notifications.md). |

## Schedules

Each run of a schedule feeds the findings, the inventory history and the change feed.

| Column | Description |
|---|---|
| **Schedule** | Name, scan type and target, for example *Network scan: 192.0.2.0/28 (deep)*. |
| **When** | For example *Every Sat at 02:00 (Europe/Berlin)*, plus the change window if one is set. |
| **Next run** | Date and time of the next run, or *Paused*. |
| **Last run** | **Queued**, **Running**, **Completed**, **Failed** or **Skipped** with the time and a message, or *Never*. |
| Actions | **Run now** (play button), **Pause** / **Resume**, **Edit** (pencil) and **Delete** (bin). |

When no schedules exist you see *No schedules yet*.

### Create a schedule

1. Select **New schedule**. The **New schedule** dialog opens.

    ![New schedule dialog](assets/img/user-guide/monitoring--new-schedule.png)

2. Fill in the form:

    | Field | Required | Example / notes |
    |---|---|---|
    | **Name** | Yes | *Weekly DMZ rescan*. |
    | **Scan** | Yes | **Network scan (TLS / SSH)**, **OT-safe scan** or **Host collection**. Only the types you have permission to run are listed. Cannot be changed later. |
    | **Target** | Network, OT | Host name, IP, CIDR or `a-b` range, up to 256 addresses, for example `www.example.com` or `192.0.2.0/28`. OT-safe: up to 16 addresses. |
    | **Host** | Host collection | Choose a host added on the [Hosts](hosts.md) page. |
    | **Depth** | Network | **Basic (fast)** or **Deep (testssl.sh, minutes)**. See [Standard Scan](scanner/standard_scan.md). |
    | **OT ports** | No (OT) | `502, 4840`. Comma separated; empty uses the common OT ports. At most 20. |
    | **Repeat** | Yes | **Hourly**, **Daily**, **Weekly** or **Monthly**. OT-safe schedules run at most once a day. |
    | **Day** / **Day of month** | Weekly / Monthly | Days 29–31 run on the last day of short months. |
    | **Time** | Yes | `02:00` (24-hour). For **Hourly**, only the minute is used. |
    | **Time zone** | Yes | Defaults to your browser's time zone. Times follow this zone, including daylight saving changes. |
    | **Only run inside a change window** | No (required for OT) | Pick the days, **Opens** and **Closes** times. A close time earlier than the open time means the next day, for example `22:00`–`04:00`. |
    | **Enabled** | — | Clear to create the schedule paused. |

3. For an OT-safe scan, select **I confirm these OT devices may be probed on this schedule**. You must confirm again whenever you change the target or ports.
4. Select **Create schedule**.

!!! warning "OT schedules"
    OT-safe schedules must have a change window, run at most daily, probe only the listed ports and never send identity queries. See [OT-Safe Scan](scanner/ot_safe_scan.md).

### How runs behave

- **No overlap.** If the previous run, or another scan of the same target or host, is still running, the slot is **Skipped** and the reason is shown under **Last run**.
- **Change window.** A run that falls outside the window waits for the next opening.
- **No catch-up.** If the platform was unavailable, missed slots are not replayed; the schedule runs once and continues from then.
- **Failures.** A run whose scan fails, or that has no result after 6 hours, is **Failed** and creates a *Scheduled run failed* change.
- **Run now** starts a run immediately. For OT-safe schedules you confirm first (**Run the OT-safe scan now?**), and the run only starts inside the change window.
- **Delete** stops future runs. Past scans, findings and changes are kept.

## Changes

The **Changes** tab lists what changed between results for the same targets. Filter by **Change**, **Severity** and **Period** (**7 days**, **30 days**, **90 days** or **1 year**).

![Changes tab](assets/img/user-guide/monitoring--changes.png)

| Change | Meaning |
|---|---|
| **First inventory** | The first scan of a target. It records the starting point and never sends an alert. |
| **New weakness** | A weakness that was never seen before on this target. |
| **Weakness came back** | A weakness that had been fixed is reported again. |
| **Fixed** | A weakness the latest scan no longer reports. |
| **Certificate expiring** | A certificate is close to its expiry date (see below). |
| **Scheduled run failed** | A schedule's run failed or did not finish. |

Each entry shows its severity, the asset (select it to open [Findings](findings.md) for that asset), the time, and *alert sent* if an alert went out. Changes are tracked for re-scannable targets — network, OT-safe and repository scans, and host collections — whether they were scheduled or started by hand. Uploaded PCAP files, artifacts and pull-request scans are not tracked. Changes older than one year are deleted.

### Certificate expiry

Once a day, the platform checks the certificates in the latest inventory of every target from network scans and host collections. A certificate creates a **Certificate expiring** change once when it comes within the number of days set in **Alert rules** (default 30, severity *medium*), and again in its last 7 days (severity *high*). Certificates that have already expired are reported as findings instead.

## Trends

The **Trends** tab charts open findings per day, stacked by **Critical**, **High**, **Medium** and **Low**, for **30 days**, **90 days**, **180 days** or **1 year**. Above the chart you see **Open now**, the change over the period, and the number of **New** and **Fixed** findings. Accepted risks and pull-request findings are left out.

The [Dashboard](dashboard.md) shows the same chart for the last 30 days, with this week's changes and the next scheduled run.

## Alert rules

In [Notifications](notifications.md), choose which Slack and email channels receive each type of change. Each channel gets one message per scan or check, with the changes selected for it. The **Alert rules** tab may still mention **Monitoring alerts** in Integrations, but channels are now chosen in **Notifications**. Every change is listed under **Changes** either way.

![Alert rules tab](assets/img/user-guide/monitoring--alert-rules.png)

| Rule | Default |
|---|---|
| **New weaknesses** — with a minimum severity (*... or worse*) | On, **high or worse** |
| **Fixed weaknesses that came back** — with a minimum severity | On, **medium or worse** |
| **Weaknesses fixed** | Off |
| **Certificates expiring within** *n* **days (and again 7 days before)** — 1 to 365 days | On, 30 days |
| **Scheduled runs that fail** | On |

Change the rules and select **Save rules**. The rules apply to the whole platform. Notifications uses the same on/off, severity and day settings, so a change on either page applies to both. SIEM, Splunk, ServiceNow and webhook integrations also receive monitoring changes, using their own filters.

## Good practice

- Schedule weekly rescans of internet-facing targets and monthly host collections of critical servers.
- Run heavy **Deep** scans at night in the target's time zone, and use change windows for production systems.
- Keep **Scheduled runs that fail** on, so a broken credential or unreachable target is noticed quickly.
- Review **Weakness came back** changes first: they often mean a configuration was rolled back.

## Next step

Prioritise what changed in [Findings](findings.md) and [Assets](assets.md).
