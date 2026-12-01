# Roles & Permissions

Roles bundle permissions. Every user has exactly one role, and the role decides which pages appear in the sidebar, which buttons are available and which actions the user can perform. Create one role per job function — for example analyst, auditor or OT engineer — and assign it to users instead of granting permissions one by one.

## Accessing Roles & Permissions

From the sidebar, select **Access Management**, then the **Roles & Permissions** tab (*Access control matrix*).

- **Required permissions:** `roles.view`, plus `roles.create`, `roles.update` or `roles.delete` for each action.

![Roles & Permissions](../assets/img/admin-guide/access-management--roles-permissions-access-control-matrix.png)

## Roles overview

| Card | Meaning |
|---|---|
| **Total roles** | All roles, across all pages. |
| **Active roles** | Active roles on the current page. |
| **Inactive roles** | Disabled roles on the current page. |
| **Permissions** | Total permissions assigned across the visible roles. |

Use **Search & Filter Roles** to search by name and filter by status; **Clear** resets the filters.

## Roles list

| Column | Description |
|---|---|
| **Role** | Role name and description. |
| **Permissions** | Number of permissions granted to the role. |
| **Status** | **Active** or **Inactive**. |
| **Created At** | When the role was created. |
| **Actions** | **View**, edit (pencil icon, **Edit Role**) and **Disable** / **Enable**. |

The platform ships with a **default** role that holds all permissions. It is assigned to the initial administrator.

## Create a role

1. Select **Add Role**. The **Create Role** dialog opens.

    ![Create Role dialog](../assets/img/admin-guide/access-management--add-role.png)

2. Enter a **Role Name**, for example *Security Analyst*.
3. Optional — enter a **Description** (up to 255 characters) explaining who the role is for.
4. Under **Permissions**, select what the role may do. Permissions are grouped by module — **Api Keys**, **Artefact**, **Compliance**, **Devops**, **Pcap**, **Roles**, **Scan**, **Scoring** and **Users** — and each permission has a one-line description. The counter (*n selected*) shows how many you have chosen; **Select All** selects every permission.
5. Select **Create Role**.

The role can now be assigned to users in [Users](users.md).

!!! tip "View before change"
    Most modules have a `view` permission and separate `create` / `update` / `delete` (or `upload` / `scan`) permissions. Grant `view` alone for read-only access.

## Suggested roles

| Role | Typical permissions | Can do |
|---|---|---|
| **Security Analyst** | `scan.*`, `devops.*`, `pcap.*`, `artefact.*`, `hosts.view`, `hosts.collect`, `assets.view`, `findings.*`, `remediation.*`, `scoring.view`, `compliance.view` | Run all scans and uploads, triage findings and work on remediation tasks. |
| **Auditor (read-only)** | `scan.view`, `devops.view`, `pcap.view`, `artefact.view`, `hosts.view`, `assets.view`, `findings.view`, `remediation.view`, `monitoring.view`, `scoring.view`, `compliance.view` | Read every result and policy; change nothing. |
| **OT Engineer** | `scan.*`, `pcap.*`, `artefact.*`, `findings.view` | OT-safe scans, PCAP uploads and artifact analysis. |
| **Infrastructure Owner** | `hosts.*`, `monitoring.*`, `assets.*`, `scan.scan`, `scan.view` | Register servers, schedule rescans and maintain asset context. |
| **Crypto Policy Owner** | `scoring.*`, `compliance.*`, plus all `*.view` | Maintain scoring, algorithm and compliance policy. |
| **Platform Administrator** | All permissions | Everything, including users, roles and API keys. |

`scan.*` means all permissions of the Scan group (`scan.view` and `scan.scan`).

## View, edit or disable a role

- **View** — shows the role's name, description, status and every permission it holds.
- **Edit Role** (pencil icon) — change the name, description or permissions. Changes apply to every user with that role.
- **Disable** / **Enable** — deactivates or reactivates the role. Reassign its users to another role before disabling it.

!!! warning "Don't lock yourself out"
    Before removing `roles.*` or `users.*` permissions from a role, make sure at least one active administrator account still has them.

## Permissions reference

Permissions are grouped by module below. They follow the pattern `module.action`. A user sees a page only if their role has that module's `view` permission.

### Network scanning

| Permission | Allows |
|---|---|
| `scan.view` | View scan status and results. |
| `scan.scan` | Start and stop active scans (standard and OT-safe). |

### DevOps

| Permission | Allows |
|---|---|
| `devops.view` | View repositories, scan results and exports. |
| `devops.add_repo` | Connect and remove repositories. |
| `devops.repo_scan` | Run repository and pull-request scans. |

### PCAP

| Permission | Allows |
|---|---|
| `pcap.view` | View PCAP analysis, packets and exports. |
| `pcap.upload` | Upload and process PCAP files. |

### Artifacts

| Permission | Allows |
|---|---|
| `artefact.view` | View artifact analyses and exports. |
| `artefact.upload` | Upload artifacts (executables, packages, certificates, OPC UA PKI, configs, firmware) for offline analysis. |

### CBOM Import

| Permission | Allows |
|---|---|
| `cbom.view` | View imported CBOMs and download the combined inventory for the sources you can view. |
| `cbom.import` | Import CBOMs from other tools and suppliers, and delete imports. |

### Hosts

| Permission | Allows |
|---|---|
| `hosts.view` | View hosts and their collection results, and download their CBOM. |
| `hosts.manage` | Add, edit and delete hosts and their credentials; install, rotate or reset keys. |
| `hosts.collect` | Run read-only host collections (also needed for host collection schedules). |

### Monitoring

| Permission | Allows |
|---|---|
| `monitoring.view` | View scan schedules, changes, trends and alert rules, and the Monitoring panels on the Dashboard. |
| `monitoring.manage` | Create, change, pause, run and delete schedules, and save alert rules. Network and OT-safe schedules also need `scan.scan`. |

### Assets

| Permission | Allows |
|---|---|
| `assets.view` | View assets, their context, asset risk score and harvest-now-decrypt-later (HNDL) exposure; export CSV. |
| `assets.manage` | Edit asset context (criticality, exposure, owner …), import it from CSV and save HNDL assumptions. |

### Findings

| Permission | Allows |
|---|---|
| `findings.view` | View findings from every scan source, and the **View findings** links in scan reports. |
| `findings.update` | Change a finding's status (for example accepted risk or false positive) and notes. |

### Remediation

| Permission | Allows |
|---|---|
| `remediation.view` | View remediation plans, tasks and fix guidance. |
| `remediation.manage` | Create and delete plans, update and verify tasks, push tickets to Jira, change remediation settings, and request and review AI-written playbooks. Verification that starts a scan also needs the permission for that scan. |

### Scoring

Also controls **Settings → Algorithm**.

| Permission | Allows |
|---|---|
| `scoring.view` | View scoring categories and profiles. |
| `scoring.create` | Create scoring categories and profiles. |
| `scoring.update` | Update scoring categories and profiles. |
| `scoring.delete` | Delete scoring categories and profiles. |

### Compliance

| Permission | Allows |
|---|---|
| `compliance.view` | View the Compliance page, compliance packs and profiles, and compliance results in reports. |
| `compliance.create` | Create compliance profiles, import compliance packs, and create, review and publish packs from documents, including with AI. |
| `compliance.update` | Update compliance profiles. |
| `compliance.delete` | Delete compliance profiles, imported or published packs, and drafts created from documents. Built-in packs cannot be deleted. |

### Users

| Permission | Allows |
|---|---|
| `users.view` | View users and user details. |
| `users.create` | Create users. |
| `users.update` | Update users (including enable / disable). |
| `users.delete` | Delete users. |

### Roles

| Permission | Allows |
|---|---|
| `roles.view` | View roles and their assigned permissions. |
| `roles.create` | Create roles with permission assignments. |
| `roles.update` | Update roles and their permission assignments. |
| `roles.delete` | Delete roles. |

### Integrations

| Permission | Allows |
|---|---|
| `integrations.view` | View integrations, the delivery log, the AI model settings and the Notifications page. Saved passwords, tokens, API keys and Slack webhook URLs are not shown. |
| `integrations.create` | Create integrations. To add an AI model, you also need `integrations.update`. |
| `integrations.update` | Update, enable or disable, test and retry integrations. Change the AI model and notification settings. |
| `integrations.delete` | Delete integrations, including the AI model. |

### Branding

| Permission | Allows |
|---|---|
| `branding.update` | View and change report branding (name, color, logo) under **Settings → Branding**. |

### API keys

| Permission | Allows |
|---|---|
| `api_keys.view` | View API keys and usage logs. |
| `api_keys.create` | Create API keys. |
| `api_keys.update` | Update and rotate (regenerate) API keys. |
| `api_keys.delete` | Revoke API keys. |

### Page access matrix

| Page | Required to view | Required to act |
|---|---|---|
| Dashboard | any signed-in user | — |
| Scanner | `scan.view` | `scan.scan` |
| DevOps Analysis | `devops.view` | `devops.add_repo`, `devops.repo_scan` |
| PCAP Insights | `pcap.view` | `pcap.upload` |
| Artifacts | `artefact.view` | `artefact.upload` |
| Hosts | `hosts.view` | `hosts.manage`, `hosts.collect` |
| Monitoring | `monitoring.view` | `monitoring.manage` |
| Assets | `assets.view` | `assets.manage` |
| CBOM Import | `cbom.view` | `cbom.import` |
| Findings | `findings.view` | `findings.update` |
| Remediation | `remediation.view` | `remediation.manage` |
| Compliance | `compliance.view` | `compliance.create` (import or create a pack), `compliance.delete` (delete a draft) |
| Integrations | `integrations.view` | `integrations.create` / `update` / `delete` |
| Notifications | `integrations.view` | `integrations.update` |
| Access Management → Users | `users.view` | `users.create` / `update` / `delete` |
| Access Management → Roles | `roles.view` | `roles.create` / `update` / `delete` |
| Settings → Protocol & Scoring, Algorithm | `scoring.view` | `scoring.create` / `update` / `delete` |
| Settings → Compliance Profiles | `compliance.view` | `compliance.create` / `update` / `delete` |
| Settings → API Keys | `api_keys.view` | `api_keys.create` / `update` / `delete` |
| Settings → Branding | `branding.update` | `branding.update` |
| My Profile | any signed-in user | — |
