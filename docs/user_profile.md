# User Profile

Your profile shows who you are signed in as, lets you update your personal details and password, and lists exactly which permissions your role gives you — the quickest way to understand why a page or button is (or is not) available.

## Accessing User Profile

Select your name at the bottom of the sidebar to open **My Profile** (*Logged-in user details and assigned access information*).

![My Profile](assets/img/user-guide/my-profile.png)

The page has three parts:

| Part | Content |
|---|---|
| **Profile header** | Your full name, role (for example *default*) and account status (**Active**), with the **Update Password** button. |
| **Profile** | Your personal details. |
| **Permissions** | Every permission assigned to your role. |

## Update your details

1. In **Profile** (*Update personal details. Username and email are read-only.*), edit:

    | Field | Notes |
    |---|---|
    | **Full Name** | Required. Shown in the sidebar and in user lists. |
    | **Phone** | Choose the country code (for example **US +1**), then enter the number. |
    | **Location** | For example office or city. |

2. Select **Save Changes**. A confirmation message appears.

**Email** and **Username** are read-only — ask an administrator to change them in [Users](access_management/users.md).

## Update password

1. Select **Update Password**. The dialog *Use your current password and set a stronger new password* opens.

    ![Update Password dialog](assets/img/user-guide/my-profile--password.png)

2. Enter your **Current Password**.
3. Enter the **New Password**, then the same value in **Confirm Password**.
4. Select **Update Password**.

!!! note "Password rules"
    8–100 characters, including at least one uppercase letter, one lowercase letter, one number and one special character. Example pattern: `Quantum#Shield2026` (do not use this example).

If you have forgotten your current password, ask an administrator to set a new temporary password for you.

## Check your permissions

The **Permissions** card lists every permission assigned to your role, such as `scan.scan` or `pcap.upload`. Each permission unlocks a page or an action:

| If you have… | You can… |
|---|---|
| `scan.view` | See the Scanner page and scan reports. |
| `scan.scan` | Start standard and OT-safe scans. |
| `devops.add_repo` | Connect and remove repositories. |
| `pcap.upload` | Upload PCAP files. |
| `artefact.upload` | Upload artifacts (executables, packages, certificates, configs, firmware). |
| `cbom.view` / `cbom.import` | View imported CBOMs / import and delete them. |
| `hosts.collect` | Run read-only host collections. |
| `monitoring.manage` | Create and run scan schedules. |
| `assets.manage` | Edit asset context and import it from CSV. |
| `findings.update` | Change the status of findings (for example accepted risk). |
| `remediation.manage` | Create remediation plans and update tasks. |
| `users.view` / `roles.view` | See Access Management. |
| `compliance.view` | See the Compliance page and compliance results in reports. |
| `integrations.view` | See Integrations and Notifications. |
| `scoring.view` / `compliance.view` / `api_keys.view` / `branding.update` | See the matching Settings tabs. |

If you can't see a page or button described in this guide, compare this list with the [Permissions reference](access_management/roles.md#permissions-reference) and ask your administrator for the missing permission.
