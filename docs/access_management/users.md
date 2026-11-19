# Users

Users are the people who sign in to the platform. Every user has exactly one [role](roles.md), and the role decides what they can see and do. From this page you create accounts, review who has access, change roles and disable accounts that are no longer needed.

## Accessing Users

From the sidebar, select **Access Management**, then the **Users** tab (*Account directory*).

- **Required permissions:** `users.view`, plus `users.create`, `users.update` or `users.delete` for each action.
- At least one [role](roles.md) must exist to assign to a new user.

![Users](../assets/img/admin-guide/access-management.png)

## Users overview

Summary cards at the top show:

| Card | Meaning |
|---|---|
| **Total users** | All user accounts, across all pages. |
| **Active** | Active users on the current page. |
| **Inactive** | Disabled users on the current page. |
| **Visible now** | Users matching the current search and filters. |

## Search and filter

Use **Search & Filter Users** to find accounts:

- **Search** — by name, username or email.
- **All statuses** — show only **Active** or **Inactive** users.
- **All roles** — show only users with a particular role.
- **Clear** — resets all filters.

## Users list

| Column | Description |
|---|---|
| **User** | Initials, full name and email address. |
| **Role** | The role assigned to the user. |
| **Status** | **Active** (can sign in) or **Inactive** (disabled). |
| **Actions** | **View**, edit (pencil icon, **Edit User**) and **Disable** / **Enable**. |

Use **Items per page** and the page buttons below the table to move through long lists.

## Create a user

1. Select **Add User**. The **Create User** dialog opens.

    ![Create User dialog](../assets/img/admin-guide/access-management--add-user.png)

2. Under **Profile** (*Personal identity and contact details*), enter:

    | Field | Required | Notes |
    |---|---|---|
    | **Full Name** | Yes | Shown in the sidebar and user lists. |
    | **Email** | Yes | Can be used to sign in. Must be unique. |
    | **Username** | Yes | Can be used to sign in. Must be unique. |
    | **Phone** | No | Choose the country code, then enter the number. |
    | **Location** | No | For example office or city. |

3. Under **Access** (*Role, status, and authentication settings*), set:

    | Field | Required | Notes |
    |---|---|---|
    | **Status** | Yes | **Active** lets the user sign in immediately; **Inactive** creates the account disabled. |
    | **Role** | Yes | Select the role that matches the user's job. |
    | **Password** / **Confirm Password** | Yes | A temporary password: 8–100 characters with uppercase, lowercase, a number and a special character. |

4. Select **Create User**. The new user appears in the list.

Share the username and temporary password with the user through a secure channel (never in the same email), and ask them to [change it](../user_profile.md#update-password) at first sign-in.

## View a user

Select **View** on a row to open **User Details**: full name, username, status, email, role, phone, location and the created / updated dates.

![User Details](../assets/img/admin-guide/access-management--view-user.png)

## Edit a user

1. Select the pencil icon (**Edit User**) on the row.
2. Change the details, role or status.
3. Save the changes.

After a role change, the user sees the new set of pages and buttons once they refresh the page or sign in again.

## Disable or enable a user

Select **Disable** on a row and confirm. Disabled users can no longer sign in — they see *User account disabled.* — but their history and results are kept. Select **Enable** to restore access.

!!! tip "Disable instead of delete"
    When someone leaves, disable the account first. This keeps an audit trail of the scans they ran and the changes they made.

## Good practice

- Give each person their own account — never share accounts.
- Assign the role with the fewest permissions that still lets the person do their job.
- Review the user list regularly (for example every quarter) and disable accounts that are no longer needed.
- Keep at least two active administrator accounts so you are never locked out.
