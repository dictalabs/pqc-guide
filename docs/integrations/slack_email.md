# Slack and Email

Use Slack and Email to send short updates about scans, monitoring changes and remediation. Add the channel here, then choose what it receives in [Notifications](../notifications.md).

Slack messages and emails can contain system names and details of weaknesses. Send them only to people who are allowed to see this information.

You need `integrations.view` and `integrations.create` to add a channel. You also need `integrations.update` to edit or test it, connect an email account or change its events.

## Slack

**Use Slack to tell a team about something quickly.** Messages go to a channel where people can discuss the problem and decide who will deal with it.

**How this helps:**

- The whole team sees the same message, so people do not have to forward it.
- You can send different updates to different teams. Add a Slack integration for each channel, then choose its events in [Notifications](../notifications.md). For example, send failed scans to IT operations and new weaknesses to the security team.
- Messages can include a link to Quantosys when its web address is set up. People need to sign in and have permission to see the details.

Slack does not assign work or track a fix. Use Jira or a [remediation plan](../remediation.md) for that.

### Add Slack

1. In **Integrations**, under **Create Integration**, select **Slack**.

    ![Slack integration](../assets/img/user-guide/integrations--slack.png)

2. Fill in the fields below.
3. Leave **Integration Status** set to **Active** and select **Save**.
4. Open [Notifications](../notifications.md), choose the events for this channel and send a test message.

| Field | Required | Example / notes |
|---|---|---|
| **Integration Name** | Yes | *SOC channel*. |
| **Channel (optional)** | No | `#pqc-alerts` — overrides the webhook's default channel. |
| **Incoming Webhook URL** | Yes | `https://hooks.slack.com/services/...` — create it at api.slack.com/apps → Incoming Webhooks. Must use HTTPS. When editing, leave blank to keep the saved URL. |

## Email

**Use Email to update people who do not use Slack or sign in often.** This can include managers, system owners, auditors and outside teams that are allowed to receive the information.

**How this helps:**

- Recipients do not need a Quantosys account to read the email.
- You can send updates to a shared mailbox, so they do not depend on one person being available.
- Your email system can keep a copy, based on your organization's email retention rules.
- You can set up different recipient lists. For example, send certificate warnings to certificate owners and overdue tasks to managers.

Emails contain short updates, not full reports. To share a full report, use [Reports & Exports](../reports.md).

### Choose how to sign in

| Sign-in method | When to use it |
|---|---|
| **Password (SMTP)** | Your mail server accepts a user name with a password or app password. |
| **OAuth 2.0** | Your provider supports OAuth 2.0 for SMTP (XOAUTH2), such as Microsoft 365 or Google. Quantosys does not need the mailbox password. |

### Add Email with a password

1. In **Integrations**, under **Create Integration**, select **Email**.

    ![Email integration with a password](../assets/img/user-guide/integrations--email.png)

2. Under **Sign-in method**, select **Password (SMTP)** and fill in the fields below.
3. Leave **Integration Status** set to **Active** and select **Save**.
4. Open [Notifications](../notifications.md), choose the events for this integration and send a test message.

| Field | Required | Example / notes |
|---|---|---|
| **Integration Name** | Yes | *Security team mail*. |
| **SMTP Host** | Yes | `smtp.example.com`. |
| **Port** | Yes | `587` (default) uses STARTTLS. `465` uses TLS from the start. |
| **SMTP Username (sender email)** | Yes | `alerts@example.com` — must be an email address. |
| **SMTP Password** | Yes | An app password or SMTP password. When editing, leave blank to keep the saved password. |
| **Recipients (comma-separated)** | Yes | `team@example.com, security@example.com`. |

### Add Email with OAuth 2.0

With OAuth 2.0, Quantosys uses access tokens instead of a mailbox password. Ask your email administrator to help with the app registration.

1. In **Integrations**, under **Create Integration**, select **Email**. Under **Sign-in method**, select **OAuth 2.0**.

    ![Email integration with OAuth 2.0](../assets/img/user-guide/integrations--email-oauth.png)

2. Choose the **Provider**, then choose **How the server signs in**:

    | Option | How it works | Available for |
    |---|---|---|
    | **Sign in with the mailbox account** | Someone signs in to the sender mailbox and allows access. Quantosys stores a refresh token, so they do not need to sign in for each message. | Microsoft 365, Google and other providers that support it |
    | **App-only (no user sign-in)** | The app signs in with its own ID and secret. | Microsoft 365 and other providers that support it for SMTP. Not available for Google. |

3. Register an app with your provider. If you chose **Sign in with the mailbox account**, copy the **Redirect URI** from the form and add it to the app exactly as shown.

    === "Microsoft 365 / Outlook"

        Register the app in Microsoft Entra ID. Authenticated SMTP must be allowed for the sender mailbox.

        - **Mailbox account:** add the redirect URI as a **Web** redirect and add the delegated permission `SMTP.Send`.
        - **App-only:** add the application permission `SMTP.SendAsApp` and give admin consent. In Exchange Online, register the app's service principal and give it access to the sender mailbox.

    === "Google (Gmail / Workspace)"

        In Google Cloud, create an OAuth client of type **Web application**. Add the redirect URI and the Gmail scope `https://mail.google.com/`. This scope gives wide access to the mailbox, so use a mailbox that is only for alerts.

    === "Other provider (custom)"

        The provider must support OAuth 2.0 and SMTP XOAUTH2. Get its endpoints, the scope for sending mail and its SMTP server. For sign-in with a mailbox account, it must also give the app a refresh token.

4. Fill in the fields:

    | Field | Required | Example / notes |
    |---|---|---|
    | **Integration Name** | Yes | *Security team mail*. |
    | **Directory (tenant) ID or domain** | Microsoft only | `contoso.onmicrosoft.com`. |
    | **Application (client) ID** | Yes | From the app registration. |
    | **Client secret** | Yes | The secret's value, not its ID. Leave it empty when editing to keep the saved secret. Replace it here before it expires. |
    | **Sender mailbox (From)** | Yes | `alerts@example.com`. |
    | **Authorization URL** | Custom provider with mailbox sign-in | Must use HTTPS. |
    | **Token URL** | Custom provider | Must use HTTPS. |
    | **Scope** | Custom provider | Optional for Microsoft and Google. Leave empty to use the provider's default. |
    | **SMTP Host** | Custom provider | Optional for Microsoft and Google. Leave empty to use the provider's default. Access tokens are sent to this server, so check the address carefully. |
    | **Port** | No | Leave empty to use `587`. |
    | **Recipients (comma-separated)** | Yes | `team@example.com, security@example.com`. |

5. Leave **Integration Status** set to **Active**, then save:
    - **Mailbox account:** select **Save and connect account**. Within **10 minutes**, sign in with the **sender mailbox** and allow access. Stay signed in to Quantosys as the same user. When you see *Email account connected*, select **Back to Integrations**.
    - **App-only:** select **Save**. No mailbox sign-in is needed.
6. Select **Run Test** on the card and check that the email arrives.
7. Open [Notifications](../notifications.md) and choose the events for this integration.

If you select **Save** without connecting the mailbox account, the settings are saved, but **emails cannot be sent yet**.

Changing the provider, sign-in option, tenant, client ID, token URL or sender removes the connection to the mailbox account. Select **Save and connect account** again. To renew a connection without changing these settings, select **Save and reconnect**.

!!! warning "Protect the OAuth app"
    Use a separate sender mailbox and give the app only the access it needs. In Microsoft 365, limit an app-only app to this mailbox. The client secret and refresh token are encrypted when stored and are not shown again. Deleting the integration does not remove the app's access at the provider. If you no longer need it, remove it there too.

### Email problems

| Message or problem | What to do |
|---|---|
| *The mailbox account is not connected yet* | Edit the integration and select **Save and connect account**. |
| *The sign-in took too long* | Start again and finish within 10 minutes. |
| *The sign-in was started by another user* | Sign in to Quantosys as the user who started the connection, or start again. |
| *You signed in as…, but the integration sends as…* | Sign in with the sender mailbox, or change **Sender mailbox (From)**. |
| *The provider did not return a refresh token* | Allow offline access for the app, then connect again. |
| *redirect_uri is not on an allowed web app origin* | Ask your Quantosys administrator to check the allowed web addresses. |
| *OAuth sign-in failed* | Check the tenant, client ID, client secret and app permissions. The rest of the message gives the provider's reason. |
| *…refused the OAuth token* | Check the app's permissions, its access to the mailbox and whether SMTP is allowed. |
| *The SMTP server refused the user name or password* | Check the user name and password. Your provider may require an app password or OAuth 2.0. |

## Check delivery

!!! tip "Do not rely only on Slack or Email for urgent alerts"
    The platform does not automatically retry these messages or show a delivery log for them. For urgent monitoring changes, also use a [security tool](security_tools.md). These integrations have a **Deliveries** log, and temporary sending problems are retried. With syslog over UDP, **Sent** does not prove that the message arrived, so use TCP or TLS for important alerts.

To edit, turn off or delete a channel, see [Manage Jira, Slack and Email](index.md#manage-jira-slack-and-email).

## Next step

Choose what each channel receives in [Notifications](../notifications.md).
