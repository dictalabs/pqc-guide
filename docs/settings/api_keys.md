# API Keys

API keys let other systems — CI pipelines, SIEM or GRC tools, scripts — use the platform without a user password. Each key can be restricted to specific IP addresses, rate-limited and set to expire, so a leaked key has limited value.

## Accessing API Keys

From the sidebar, select **Settings**, then the **API Keys** tab.

- **Required permissions:** `api_keys.view`, plus `api_keys.create`, `api_keys.update` or `api_keys.delete` for each action.

![API Keys](../assets/img/admin-guide/settings--api-keys.png)

!!! note "Keys are personal"
    Each user sees and manages only the API keys they created.

## API keys list

| Column | Description |
|---|---|
| **Name** | The name you gave the key. |
| **API Key** | The key, masked. |
| **Status** | **Active**, **Inactive**, **Expired** or **Revoked**. |
| **Rate Limit** | Requests allowed per minute, hour or day. |
| **Last Used** | When the key was last used, or *Never*. |
| **Actions** | Copy, regenerate, edit and delete. |

Use **Search keys** and the **Status** filter (**All statuses**) to find keys; **Clear All** resets the filters. When no keys exist you see *No API keys*.

## Generate a key

1. Select **Generate API Key**. The dialog *Create a scoped API key with limits* opens.

    ![Generate API Key dialog](../assets/img/admin-guide/settings--api-keys-generate.png)

2. Fill in the form:

    | Field | Required | Example / notes |
    |---|---|---|
    | **Name** | Yes | *Backend service key* — name the consuming system so you know where it is used. |
    | **Description** | No | *Nightly export to GRC tool*. |
    | **IP Whitelist (Optional)** | No | `203.0.113.10, 203.0.113.0/24` — addresses or CIDR ranges allowed to use the key. Requests from other addresses are rejected. |
    | **Rate Limit** / **Per** | Yes | For example `100` per **Hours**. Choose **Minutes**, **Hours** or **Days**. |
    | **Expires In** | Yes | **30 Days**, **90 Days**, **Custom** (pick a date) or **Never**. |

3. Select **Generate**.
4. Copy the key and store it in your secrets manager.

!!! danger "Treat API keys like passwords"
    Never commit keys to source code or paste them in chat or tickets. Prefer an expiry date and an IP whitelist for every key.

## Manage keys

| Action | Effect |
|---|---|
| **Copy API key** | Copies the key to the clipboard. |
| **Edit key** | Changes the name, description, IP whitelist, rate limit or expiry. |
| **Regenerate key** | Issues a new secret for the same key. The old secret stops working immediately — update the consuming system. |
| **Delete key** | Revokes the key permanently. You can record a reason, for example *Key exposed or no longer needed*. |

!!! tip "Rotate regularly"
    Regenerate keys on a fixed schedule (for example every 90 days) and immediately if a key may have been exposed.

## Good practice

- One key per consuming system — never share a key between systems.
- Always set an **IP Whitelist** for server-to-server integrations.
- Choose the shortest practical expiry.
- Delete keys for systems that are retired.
