# Hosts

Hosts finds the cryptography *inside* your servers: certificate stores, Java keystores, SSH keys, crypto libraries and TLS/SSH configuration. A network scan only sees what a server offers on the wire; a host collection also finds certificates and keys that are on disk but not exposed, and libraries that are out of support. Collection is agentless. The platform signs in over read-only SSH (Linux/Unix) or WinRM (Windows), installs nothing, changes nothing, and never copies private keys off the host.

## Accessing Hosts

From the sidebar, under **Scans**, select **Hosts**.

- **Required permissions:** `hosts.view` to see hosts and their results, `hosts.manage` to add, edit and delete hosts and their credentials (including installing and rotating the scanner key), `hosts.collect` to run collections.
- A **read-only account** on each target host, and network access from the platform to the host's SSH port (default `22`) or WinRM HTTPS port (default `5986`).

![Hosts](assets/img/user-guide/hosts.png)

The **Hosts (n)** list shows every host:

| Column | Description |
|---|---|
| **Host** | The name you gave the host, with `user@address:port` below it. Select the name to open the host's details. |
| **System** | **Linux (SSH)** or **Windows (WinRM)**. |
| **Last collection** | Status of the latest collection (**Queued**, **Collecting**, **Completed** or **Failed**) and its time, or *Never*. |
| **Grade** | Quantum-readiness grade of the latest collection. |
| **Weaknesses** | Number of weaknesses found by the latest completed collection. |
| Actions | **Collect**, **Edit** and **Delete**, depending on your permissions. |

When no hosts exist you see *No hosts yet*.

## Prepare the target host

=== "Linux / Unix (SSH)"

    - Create a dedicated service account, for example `pqc-scan`, **without** sudo or write rights to system files. The platform only runs fixed, read-only commands.
    - The account must be allowed to run commands over SSH. If the login is accepted but commands are refused, the collection fails with a clear reason rather than returning an empty result.
    - The collection only sees what the account can read. Files it cannot read are listed in the results under *file(s) could not be read* with the reason (for example *permission denied*).
    - For the scanner-managed key (recommended), public key authentication must be allowed for the account.

=== "Windows (WinRM)"

    - Enable WinRM over HTTPS on the host (default port `5986`).
    - Use an account that can sign in over WinRM with a password and read the local machine certificate stores and the SCHANNEL registry settings.
    - If the WinRM certificate is self-signed, either trust it or turn off certificate verification for that host (see below).

### What is collected

| Linux / Unix | Windows |
|---|---|
| Operating system name and kernel version. | Operating system name, version and build. |
| Installed packages, to identify crypto libraries, their versions and end-of-life status. | Public certificates in the local machine **My**, **WebHosting**, **Remote Desktop**, **CA** and **TrustedPublisher** stores (and whether each has a private key). |
| OpenSSL and OpenSSH versions and the system crypto policy. | SCHANNEL protocol settings (SSL 2.0 to TLS 1.3). |
| Certificates, keystores, SSH public keys and crypto configuration files in standard locations such as `/etc/ssl`, `/etc/pki`, `/etc/ssh`, web, mail and VPN server folders, `/opt`, `/srv` and `/home`. | TLS cipher suite order and .NET strong-crypto setting. |
| Private key **files**: path, owner, permissions and whether they are encrypted. The key itself is not read. | |

!!! note "Private keys never leave the host"
    Files that contain only private keys are never downloaded. When a PEM file mixes certificates and a key, the key block is removed on the host before the file is sent. On Windows, only whether a certificate has a private key is reported.

## Add a host

1. Select **Add host**. The **Add host** dialog opens.

    ![Add host dialog](assets/img/user-guide/hosts--add.png)

2. Fill in the form:

    | Field | Required | Example / notes |
    |---|---|---|
    | **Name** | Yes | *web-01 (production)*. |
    | **Operating system** | Yes | **Linux / Unix (SSH)** or **Windows (WinRM)**. Cannot be changed later. |
    | **Address** | Yes | Host name or IP address, for example `192.0.2.10` or `web01.example.com`. |
    | **Port** | No | Leave empty for `22` (SSH) or `5986` (WinRM). |
    | **User name** | Yes | The read-only account, for example `pqc-scan`. |
    | **Sign in with** | Yes (Linux) | See [Credential options](#credential-options). Windows hosts always use a password. |
    | **Expected host key fingerprint (optional)** | No (Linux) | `SHA256:...`, from `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` on the server. |
    | **Verify the WinRM HTTPS certificate** | Windows | On by default. Turn off only for hosts with a self-signed WinRM certificate on a trusted network. |
    | **Include the operating system's public CA trust store** | No | Adds hundreds of public root certificates; usually not needed. |
    | **Notes** | No | *Owner: payments team*. |

3. Select **Add host**. The host is added and its details open.

If a field is wrong, the dialog lists the problem, for example *Address must be a host name or an IP address.*, *Port must be between 1 and 65535.* or *The fingerprint must look like SHA256:... (ssh-keygen -lf).*

!!! warning "WinRM port 5985"
    If you enter port `5985`, the platform connects over plain HTTP instead of HTTPS. Use `5986` with HTTPS wherever possible.

### Credential options

| Option | How it works | Use when |
|---|---|---|
| **Scanner-managed key (recommended)** | The platform creates a key pair for this host and keeps the private key encrypted. You install the public key on the host once (see below). Choose **Key type**: **Ed25519 (recommended)** or **RSA 4096** for servers without Ed25519 (OpenSSH older than 6.5). | Most Linux hosts. Works with temporary and expiring passwords. |
| **Your own private key** | Paste a **Private key** in PEM or OpenSSH format and its **Key passphrase (if any)**. Add the matching public key to the account's `authorized_keys`. | You already manage keys for service accounts. |
| **Stored password** | The account's **Password** is stored encrypted. | Windows hosts, or Linux hosts where keys are not allowed. |

For a scanner-managed key you can also enter **Allowed scanner address (optional)**, for example `198.51.100.20, 198.51.100.0/24`. It adds `from="..."` to the key line so the key only works from those addresses.

!!! note "How credentials are stored"
    Passwords and private keys are stored encrypted and are never shown again. When you edit a host, leave a secret field empty to keep the stored value. The scanner key line also disables port, X11 and agent forwarding and terminal allocation, so the key can only run commands.

## Install the scanner key

For a host with a scanner-managed key, the **Scanner key** panel appears on the host's details. It shows *Not installed on the host yet* until the key is installed, and **Installed** with the date afterwards.

Install the key in one of two ways:

- **With a one-time password** — enter the account's password under **Install with a one-time password** and select **Install key**. The platform signs in once, adds the key line to the account's `~/.ssh/authorized_keys`, checks that key login works, and forgets the password. A temporary password that later expires is fine. You see *Key installed and verified; the password was not stored*.
- **Manually** — select **Copy** next to **Line for the account's ~/.ssh/authorized_keys** and add the line yourself, or use **Copy a command that adds it (run as the account on the host)**.

If the account's password is going to expire, the panel shows a warning: after that date the server refuses commands even with the key. Ask the host administrator to remove the password expiry for the service account.

!!! note
    Installing the key is the only change the platform ever makes on a host, and only when you ask for it.

**Rotate key** creates a new key pair. If the current key is installed, the platform adds the new key, verifies it, then removes the old line — no password needed.

## Run a collection

1. In the hosts list, select **Collect** for the host. You see *Collection started on &lt;name&gt;*.
2. The status changes from **Queued** to **Collecting** and the page refreshes on its own. A collection that has not finished after 20 minutes is marked **Failed**.
3. Select the host name to see the **Collections** list on the right; select any entry to view that collection.

To collect regularly, create a **Host collection** schedule in [Monitoring](monitoring.md).

### Host key pinning

On Linux hosts, the server's SSH host key is checked before any credential is sent. If you entered an **Expected host key fingerprint**, the key must match it. Otherwise the key seen on the first successful collection is pinned and shown as **Pinned host key**.

If the server is rebuilt, collections fail with *The host key changed since the last collection.* After confirming the change with the server owner, select **Reset host key**; the next collection pins the new key. Changing a host's address also clears the pinned key.

## Review results

When a collection completes, the host details show:

- **Host inventory** — operating system; on Linux, **Crypto files found**, **Private key files** (*never copied*) and **Versions**; on Windows, **SCHANNEL protocols**, **Certificate stores** and **Cipher suites**. The **Crypto packages** table lists each library's **Version**, whether it is **Post-quantum ready**, and **Support** (end of life, or *Supported upstream*).
- The analysis panels — **Score**, certificates, keys, configurations and **Findings** — with **CBOM JSON** / **CBOM XML** downloads and **CBOM history**, the same as for an uploaded artifact. See [Artifacts](artifacts.md#review-the-analysis).

Typical weaknesses include out-of-support crypto libraries, private key files readable by other users, weak SSH keys and legacy SCHANNEL protocols. Weaknesses also appear in [Findings](findings.md) and [Assets](assets.md).

If a collection fails, the reason is shown under **Collection failed:**, for example *Authentication failed (wrong user name, password or key, or the key is not in authorized_keys)* or *No answer from 192.0.2.10:22 (timed out)*.

## Edit or delete a host

- **Edit** opens **Edit host**. The operating system cannot be changed.
- **Delete** asks *Delete &lt;name&gt;?* — the host, its stored credentials, all collections, CBOMs and its findings are deleted. This cannot be undone.

## Good practice

- Use a dedicated, read-only service account per host, never a personal or administrator account.
- Prefer the scanner-managed key with **Allowed scanner address** set to the platform's address.
- Enter the **Expected host key fingerprint** for critical servers instead of relying on first use.
- Rotate the scanner key periodically and delete hosts that are decommissioned.

## Next step

Schedule regular host collections and get alerted on changes in [Monitoring](monitoring.md).
