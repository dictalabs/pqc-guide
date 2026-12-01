# Hosts

Hosts finds the cryptography *inside* your servers, including certificates, SSH keys, crypto libraries and TLS/SSH settings. A network scan sees only what a server offers on the network. A host collection can also find certificates and keys stored on the server, and libraries that are out of support.

You do not need to install an agent. The platform signs in over SSH (Linux) or WinRM (Windows), runs a fixed set of read-only checks, disconnects and analyzes the data. This is called a **host collection**. Some screens use the name **Host discovery**.

| Topic | Summary |
|---|---|
| **Changes to the server** | A collection does not change files or settings. It creates normal sign-in and activity logs. **Install key** and **Rotate key** update `~/.ssh/authorized_keys`, but only when you choose to use them. |
| **Administrator access** | Linux collections do not use `sudo` or need root access. On Windows, start with an account that is not an administrator and [test its access](#prepare-the-target-host). |
| **Private keys** | They are not needed. See [how key files are handled](#private-keys-and-sensitive-files). |
| **Server identity** | SSH uses a fingerprint or a saved host key. WinRM over HTTPS uses a certificate. See [How connections are trusted](#how-connections-are-trusted). |
| **Partial results** | A collection can finish even if some files cannot be read. See [Partial and failed collections](#partial-and-failed-collections). |

## Accessing Hosts

From the sidebar, under **Scans**, select **Hosts**.

| Permission | Allows |
|---|---|
| `hosts.view` | View hosts and their results. |
| `hosts.manage` | Add, edit and delete hosts and their credentials, and install or rotate scanner keys. |
| `hosts.collect` | Run collections. |

To use the page, you need `hosts.view` as well as the permission for the action.

![Hosts](assets/img/user-guide/hosts.png)

The **Hosts (n)** list shows every host:

| Column | Description |
|---|---|
| **Host** | The name you gave the host, with `user@address:port` below it. Select the name to open the host's details. |
| **System** | **Linux (SSH)** or **Windows (WinRM)**. |
| **Last collection** | Status of the latest collection (**Queued**, **Collecting**, **Completed** or **Failed**) and its time, or *Never*. |
| **Grade** | Letter grade based on the latest collection's PQC Readiness Score. |
| **Weaknesses** | Number of weaknesses found by the latest collection. |
| Actions | **Collect**, **Edit** and **Delete**, depending on your permissions. |

When no hosts exist you see *No hosts yet*.

## System requirements

Collections depend on the features below, not only on the operating system version. These tables show **technical requirements and expected results**. They are not a list of certified versions. Before you roll this out, confirm your versions with your provider and run a test collection on each type of server.

=== "Linux"

    | Requirement | Details |
    |---|---|
    | **SSH** | An SSH server that lets the account run commands. An SFTP-only account, a forced command or a shell that blocks commands will not work. Very old servers may not have an SSH algorithm that the platform can use. |
    | **Basic commands** | `sh`, `find`, `stat`, `grep`, `sed`, `cat`, `head`, `echo` and `uname`. `stat` must support the `-c` option, as in GNU coreutils and BusyBox. |
    | **Package inventory** | `dpkg-query`, `rpm` or `apk`. Without one of these, files can still be checked, but there is no package inventory. |
    | **Version details** | Optional: `openssl` and `ssh`. Without them, some version details are missing. |

    Package names are recognized for these Linux families:

    | Linux family | Package tool |
    |---|---|
    | **Debian and Ubuntu** | `dpkg-query` |
    | **Red Hat Enterprise Linux (RHEL) and SUSE** | `rpm` |
    | **Alpine Linux** | `apk` |

    Other distributions that use the same tools and package names may also work, so test them first. Some crypto packages may not be recognized on any distribution.

    !!! note "Other Unix systems"
        Before you add an AIX, Solaris, BSD or macOS system, confirm with your provider that it is supported.

=== "Windows"

    | Requirement | Details |
    |---|---|
    | **WinRM** | Remote command access (WinRS) must be allowed. HTTPS on port `5986` is recommended. |
    | **Sign-in** | A local or domain account that can use a password with **NTLM**. Kerberos, Basic and certificate sign-in are not used. If your organization blocks NTLM, this collection method will not work. |
    | **PowerShell** | Windows PowerShell **3.0 or later** (`powershell.exe`). PowerShell 7 does not replace it. |
    | **Security controls** | The script must be allowed to run. Constrained Language Mode, application control and endpoint security can block all or part of it. |

    | Windows Server version | What to expect |
    |---|---|
    | **2016, 2019, 2022 and 2025** | Windows PowerShell is included. Cipher suites are read with `Get-TlsCipherSuite`. |
    | **2012 and 2012 R2** | Windows PowerShell is included. If `Get-TlsCipherSuite` is not available, the cipher suite list comes from Group Policy, if it is set. |
    | **2008 R2** | Needs an upgrade to Windows PowerShell 3.0 or later. Confirm it with your provider first. |
    | **Nano Server** | Does not include Windows PowerShell, so it cannot be collected. |

    Use a [network scan](scanner/standard_scan.md) to check which TLS versions each service offers.

## Prepare the target host

Use a **separate account for collections**. Do not use a person's account, or give it root or administrator access only to get more results.

=== "Linux"

    **Network:** allow the platform to connect to the server's SSH port (`22` by default).

    | Access needed | Why |
    |---|---|
    | **SSH sign-in that can run commands** | To run the [collection commands](#commands-and-scripts). |
    | **Run the basic commands** listed above | To find, check and read files. |
    | **Read the package database** | To find crypto packages. |
    | **Open folders:** read and execute (`r-x`) on folders being checked, and execute (`x`) on their parent folders | To find files. |
    | **Read files** | To check certificates, settings and SSH public keys. |
    | **Read text private keys** (optional) | To find their header on the server. |
    | **Write to its own `~/.ssh`** | Only for **Install key** and **Rotate key**. |

    By default, `.jks`, `.keystore`, `.jceks` and `.bks` files are listed but not opened. The account needs access to their folders, but does not need to read the files. It needs to read them only if you turn on **Read keystore certificates**.

    !!! tip "Limit access to private keys"
        Give the account access to a private key only if you need to identify it and the owner approves. Do not give it access to files that must not leave the server.

    **Example: create an account on Debian, Ubuntu or Red Hat-based Linux**

    Check this with your Linux administrator first. Some servers block SSH for accounts with a locked password, even when they use a key.

    ```bash
    sudo useradd --create-home --shell /bin/sh pqc-scan
    ```

    Allow access only to the folders and files you need. Then run this command to find folders the account cannot open:

    ```bash
    sudo -u pqc-scan find /etc/ssl /etc/pki /etc/ssh /etc/nginx /etc/apache2 \
      /etc/httpd /opt /srv /home -xdev -maxdepth 6 -type f >/dev/null
    ```

    *Permission denied* shows a folder that cannot be checked. *No such file or directory* means the folder is not on that server. Some access may be blocked on purpose. Add any other [folders you need](#linux-data) to the command. It checks folders, not whether the account can read each file. Security rules can also be different over SSH, so run a test collection as well.

=== "Windows"

    **Network:** allow the platform to connect to the WinRM HTTPS port (`5986` by default). Use a certificate that the platform trusts and that matches the host's address in the platform.

    | Access needed | Why |
    |---|---|
    | **WinRM sign-in and remote commands** | To connect and start `powershell.exe`. |
    | **Read certificate stores** under `Cert:\LocalMachine` | To read public certificates. |
    | **Read the [registry settings](#windows-data)** | To check TLS and .NET settings, and cipher suite policy when needed. |
    | **Read `Win32_OperatingSystem`** in `root\cimv2` through CIM/WMI | To find the Windows name, version and build. |
    | **Use `Get-TlsCipherSuite`**, if available | To read cipher suites. |

    The account does not need permission to use or export private keys. Start with the local **Remote Management Users** group, then test its access. Your Windows policies may also require WinRS permission or **Enable Account** and **Remote Enable** on the `root\cimv2` WMI namespace. Give access only where needed. The right setup depends on your policies, so do not add the account to **Administrators** only to get more results.

    **Example: add a local account to the group** (run on the server as an administrator, after you create the account)

    ```powershell
    Add-LocalGroupMember -Group "Remote Management Users" -Member "pqc-scan"
    ```

    This command is not available on every Windows version. If it does not work, use your normal tool for managing groups. Then run this test from an approved Windows computer. It asks for the password:

    ```powershell
    winrs -r:https://web01.example.com:5986 -u:pqc-scan powershell -NoProfile -Command "(Get-CimInstance Win32_OperatingSystem).BuildNumber"
    ```

    A build number shows that the account can use WinRM and read Windows details. It does not check NTLM from the platform, the certificate stores or the registry. Run a test collection and compare its results with the server.

    Let your security team know before the first collection. The script runs as an **encoded PowerShell command**, which can trigger a security alert. Do not turn off your security controls. Ask the team to review the activity and approve only what is needed.

## What is collected

### Linux data

| Data | Details |
|---|---|
| **System** | Operating system, kernel, CPU type, OpenSSL and SSH client versions, and the system crypto policy, when available. |
| **Packages** | The **full list of package names and versions** is sent to the platform. Only recognized crypto packages are kept in the results. Some are also checked for support dates and whether the version can support post-quantum cryptography. |
| **Files** | Path, owner, permissions and size of matching files. Selected files are copied and checked for certificates, SSH public keys and supported crypto settings. |
| **Private keys** | Path, owner, permissions and whether the key is encrypted, if known, for private keys found by the checks below. The key type and size are not recorded. |

**Folders checked:**

| Area | Folders |
|---|---|
| **Certificates and system settings** | `/etc/ssl`, `/etc/pki`, `/etc/letsencrypt/archive`, `/etc/crypto-policies`, `/etc/openldap` |
| **SSH** | `/etc/ssh`, `/root/.ssh`, `/home` |
| **Web and load balancers** | `/etc/nginx`, `/etc/apache2`, `/etc/httpd`, `/etc/haproxy`, `/etc/lighttpd` |
| **Mail** | `/etc/postfix`, `/etc/dovecot` |
| **VPN** | `/etc/strongswan`, `/etc/strongswan.d`, `/etc/ipsec.d`, `/etc/swanctl`, `/etc/openvpn` |
| **MQTT** | `/etc/mosquitto` |
| **Applications** | `/usr/local/etc`, `/opt`, `/srv` |

You cannot add or remove folders in the platform. To keep data out of a collection, do not give the account access to it.

**File names checked:**

| Type | Names |
|---|---|
| **Certificates and keys** | `*.pem`, `*.crt`, `*.cer`, `*.der`, `*.p7b`, `*.key`, `*.p12`, `*.pfx`, `*_key` |
| **Keystores** | `*.jks`, `*.keystore`, `*.jceks`, `*.bks`, `*.truststore` |
| **SSH** | `*.pub`, `authorized_keys`, `authorized_keys2`, `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519`, `sshd_config`, `ssh_config` |
| **Settings** | `*.conf` and `*.cnf`, only in the areas below |

`.conf` and `.cnf` files are included from:

- the SSH, web, mail, VPN and MQTT folders under `/etc`;
- `/etc/ssl`, `/etc/pki/tls`, `/etc/crypto-policies`, `/etc/openldap` and `/usr/local/etc`.

They are not included from `/opt`, `/srv`, `/home` or `/root/.ssh`. Not every file that is read has settings the platform can understand.

By default, `/etc/ssl/certs`, `/etc/pki/ca-trust` and the system CA bundle files in `/etc/pki/tls/certs` are left out. To include matching files, including your own certificates in these folders, turn on **Include the operating system's public CA trust store**.

**Limits:**

| Limit | What happens when it is reached |
|---|---|
| **6** folder levels below each starting folder, on the same file system | Deeper files and files on other mounted drives are not included. |
| Regular files **smaller than 2 MB** | Larger files and symbolic links are not included. A linked file is included if its real location is checked and it meets the other limits. |
| First **2,000** matching files, before some are left out | Other files are not included. |
| Up to **400** selected files copied, **64 MB** in total | Files over these limits are listed as skipped. Each collection shows up to **200** unread or skipped files. |
| **120 seconds** for the file search and **60 seconds** for each other command | The whole collection usually fails if a time limit is reached. |

Up to 6 files are read at the same time. Run the first collection outside busy hours and check its effect on the server.

### Windows data

| Data | Source |
|---|---|
| **System** | Windows name, version and build from `Win32_OperatingSystem`. |
| **Certificates** | Public certificates from the **My**, **WebHosting**, **Remote Desktop**, **CA** and **TrustedPublisher** stores in `Cert:\LocalMachine`. For each certificate, the platform records its store, thumbprint and whether it has a private key. |
| **Public CA certificates** (optional) | The **Root** and **AuthRoot** stores, if you turn on **Include the operating system's public CA trust store**. |
| **TLS versions** | Server settings for SSL 2.0 to TLS 1.3 under `HKLM:\SYSTEM\CurrentControlSet\Control\SecurityProviders\SCHANNEL\Protocols`. |
| **Cipher suites** | `Get-TlsCipherSuite`. If it is not available, `HKLM:\SOFTWARE\Policies\Microsoft\Cryptography\Configuration\SSL\00010002`. |
| **.NET** | `SchUseStrongCrypto` in `HKLM:\SOFTWARE\Microsoft\.NETFramework\v4.0.30319`. |

Up to **500** certificates are read from each store.

Windows collections do not check personal certificate stores, files on disk, Java keystores, SSH keys or installed packages. They also do not check every application's own TLS settings. Use [Artifacts](artifacts.md) for approved files and a [network scan](scanner/standard_scan.md) for running services.

If a TLS version has no `Enabled` value in the registry, the result uses the platform's built-in default for the Windows build. `DisabledByDefault` is not used, and some applications have their own TLS settings. Use a [network scan](scanner/standard_scan.md) to check which TLS versions a service offers.

## Commands and scripts

Collections use the fixed checks below. You cannot add your own commands. File paths found on a Linux server are quoted safely before they are used in a command.

=== "Linux"

    Commands run as the SSH account through `sh -c`. `sudo` is not used.

    | Purpose | Commands |
    |---|---|
    | **Check that commands can run** | `echo pqc-probe-ok` |
    | **Read system details** | `cat /etc/os-release`, `uname -srm` |
    | **List packages** (uses the first tool found) | `dpkg-query -W`, `rpm -qa` or `apk info -v`. `command -v` checks which tools are available. |
    | **Read versions and crypto policy** | `openssl version`, `ssh -V`, `cat /etc/crypto-policies/state/current` |
    | **Find files and read their details** | `find` with the folders, file names and limits above, then `stat -c '%a %U %s %n'` |
    | **Check for private keys on the server** | `grep -lE` looks for a text private key header. If it finds one, it looks for the word `ENCRYPTED`. It returns only file names. |
    | **Copy selected files** | `cat -- <file>` |
    | **Remove private keys from some `.pem` and `.crt` files** | `sed -e` removes detected private key blocks **before** the file is sent. It does not change the original file. |

    Some commands also use `echo` or `head` to organize or limit their output.

    **Install key** and **Rotate key** are separate actions:

    | Action | What it does on the server |
    |---|---|
    | **Install key** | Runs `echo pqc-probe-ok`, then uses `id -un`, `chage -l` and `grep` to check when the password expires. It creates `~/.ssh` and `authorized_keys` if needed, then sets their permissions to `700` and `600`. It uses `grep` and `printf` to add the key if it is not already there. If `restorecon` is available, it restores the SELinux labels on `~/.ssh`. It then signs in with the new key to test it. |
    | **Rotate key** when it shows **Installed** | Does the same steps with the new key, using the old key to sign in. It then uses `mktemp`, `grep`, `cat` and `rm` to remove the old key from `authorized_keys`. |

=== "Windows"

    The platform sends **one fixed script** through WinRM. `powershell.exe` runs it as an encoded command. The collector does not save the script as a file on the server. Your security tools and PowerShell logs may record it.

    | Purpose | PowerShell commands |
    |---|---|
    | **Read public certificates** | `Get-ChildItem` with `Select-Object` and `ForEach-Object`. The public certificate data is converted to Base64 text. |
    | **Read registry settings** | `Get-ItemProperty` |
    | **Read cipher suites** | `Get-Command` checks whether `Get-TlsCipherSuite` is available. The script uses it, or reads the policy setting with `Get-ItemProperty`. |
    | **Read system details** | `Get-CimInstance Win32_OperatingSystem` |
    | **Return the results** | `ConvertTo-Json` |

    The script has no commands to change settings, write files or export private keys.

## Private keys and sensitive files

Private keys are not needed. This table shows how the main types of key files are handled:

| File or source | What is checked on the server | What is sent to the platform |
|---|---|---|
| **`.key` files** | Readable files are checked for a text private key header. | File details only. The file is not copied. |
| **`.p12` and `.pfx` files** | The files are found but not opened. | File details only. The files are not copied. |
| **`.pem` and `.crt` files with a detected private key** | The detected key blocks are removed from the output. | The rest of the file. |
| **Other files with a detected text private key**, such as `id_rsa` | The private key header is found. | File details only. The file is not copied. |
| **`.jks`, `.keystore`, `.jceks` and `.bks`** (default) | The files are found but not opened. | File details only. The files are not copied. |
| **The same Java keystores** with **Read keystore certificates** on | The file is read. | **The whole file, including any private keys.** Certificates can be read from JKS and JCEKS files. BKS is not supported, and password-protected PKCS#12 files are not opened. |
| **Windows certificate stores** | The script checks whether a private key exists. It does not export or use the key. | The public certificate, its store and thumbprint, and whether it has a private key. |

The checks for text private keys use recognized key headers. Other selected certificate and settings files can be copied in full for analysis, but only recognized crypto settings are kept from settings files. **If a file must not leave the server, do not let the service account read it.** Review the [folders and file names](#linux-data) with the server owner first.

Copied files are processed in memory. The original files are not kept in the results. Results can still show paths, owners, certificate details, package versions and crypto settings, so protect them as sensitive data.

## How connections are trusted

### SSH host keys

An SSH host key identifies a server. The platform checks it **before** sending a password or using a private key to sign in:

| Situation | What the platform does |
|---|---|
| **A key is already pinned** | The server must use the pinned key. If it does not, the connection stops before sign-in. |
| **No pinned key, but you entered an Expected host key fingerprint** | The server's key must match the fingerprint. If it does not, the connection stops before sign-in. |
| **No pinned key or expected fingerprint** | The platform trusts the key it receives. This is called trust on first use. For a stronger check, enter the expected fingerprint before the first connection. |

The key is **pinned** (saved for later checks) after the first successful collection or **Install key**. SSH host certificates from a certificate authority are not used.

For production servers, enter the expected fingerprint before the first collection or **Install key**. SSH encrypts the connection. If you use a password, it is sent to the server over this connection. A private key is used to sign in but is not sent.

**Set up trust before the first connection:**

1. Ask the server administrator to run this command on the server console or through another connection you already trust:

    ```bash
    ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
    ```

    Use the Ed25519 key if the server offers it. If it does not, ask for the fingerprint of the key type that the server uses for this connection. A fingerprint for a different key will not match. If you need to choose a key type, do not guess. Ask the administrator to confirm it.

2. Get the `SHA256:...` fingerprint in a secure way. Do not copy it from an unchecked SSH connection or use `ssh-keyscan` alone to confirm it.
3. Enter it in **Expected host key fingerprint (optional)** **before** the first collection or **Install key**.
4. After the connection succeeds, compare **Pinned host key** with the fingerprint from the administrator.

**If the host key changes:** you see *The host key changed since the last collection.* Ask the server owner to confirm the change, for example after a planned rebuild. Do not reset the key until it is confirmed. Then:

1. Get the new fingerprint from a trusted source.
2. Select **Edit**, update **Expected host key fingerprint (optional)** and save.
3. Select **Reset host key**.
4. Run a collection, then check **Pinned host key** again.

Update the fingerprint **before** you reset the key, so the next connection uses the new one. While a key is pinned, changing the expected fingerprint does not replace the pinned key.

**If you change a host's address:** the pinned key is cleared. Check the new address, sign-in details and expected fingerprint before the next collection. If the host has a schedule, pause it in [Monitoring](monitoring.md) until you finish. Changing only the port does not clear the pinned key.

### WinRM certificates

| Connection | Protection |
|---|---|
| **HTTPS with certificate checking on** (recommended) | The connection is encrypted. The platform checks that the certificate is trusted and matches the host's address. |
| **HTTPS with certificate checking off** | The connection is encrypted, but **the server's identity is not checked**. |
| **HTTP on port `5985`** | No HTTPS certificate is checked, **even if certificate checking is on**. Do not use this for production systems. |

The platform uses HTTP only on port `5985`. It uses HTTPS on every other port. It does not pin WinRM certificates, so HTTPS depends on certificate checking.

If the certificate check fails, use a certificate that is trusted and matches the address. Do not turn off the check as a permanent fix.

## How credentials are protected

| Protection | Details |
|---|---|
| **Saved credentials** | Passwords, private keys and key passphrases are encrypted in the database with Fernet (AES-128 encryption and HMAC-SHA256 integrity protection). The encryption key is kept outside the database. |
| **When they are used** | The platform decrypts saved credentials in memory when needed, such as for a connection or to check which type is saved. They are not shown in the interface or sent back by the API. |
| **One-time password for Install key** | Used to install the key and not saved. Make sure your browser connects to the platform over HTTPS before you enter it. |
| **Private keys for sign-in** | SSH private keys are used to sign in but are not sent to the server. SSH agent forwarding is not used. |
| **Updates** | When you edit a host, leave a secret field empty to keep its saved value. Saved passwords and your own SSH keys do not change automatically. Replace them when your security policy requires it. |
| **Password vaults** | Hosts cannot get credentials from an external password vault. They use credentials saved in the platform. |
| **Scanner-managed key** | Each host gets its own key pair. The key turns off SSH port, X11 and agent forwarding, and terminal access. You can also limit the addresses that can use it. |

Encryption protects saved credentials. It cannot protect them if someone controls the running platform and its encryption key. Scanner-managed keys **do not limit which commands the key can run**. The key can do anything the account can do through SSH commands, so keep the account's access as limited as possible.

**Who should have access:** give `hosts.manage` only to trusted administrators who manage host connections and credentials. Saved passwords are not shown to them. Give `hosts.collect` only to people who are allowed to start collections.

**When access is no longer needed:** revoke it on the server first. Deleting a host in the platform removes its saved credentials from the current database, but it does not disable the account, change its password or remove the key from `authorized_keys`. Database backups may still contain the encrypted credentials. If you think credentials have been exposed, revoke or change them on the server immediately.

## Add a host

1. Select **Add host**. The **Add host** dialog opens.

    ![Add host dialog](assets/img/user-guide/hosts--add.png)

2. Fill in the form:

    | Field | Required | Example / notes |
    |---|---|---|
    | **Name** | Yes | *web-01 (production)*. |
    | **Operating system** | Yes | **Linux / Unix (SSH)** or **Windows (WinRM)**. Cannot be changed later. Check the [system requirements](#system-requirements). |
    | **Address** | Yes | Host name or IP address, for example `192.0.2.10` or `web01.example.com`. For WinRM over HTTPS, it must match the certificate. |
    | **Port** | No | Leave empty for `22` (SSH) or `5986` (WinRM). |
    | **User name** | Yes | The collection account, for example `pqc-scan`. For a Windows domain account, use `DOMAIN\user`. |
    | **Sign in with** | Yes (Linux) | See [Credential options](#credential-options). Windows hosts always use a password. |
    | **Expected host key fingerprint (optional)** | Recommended (Linux) | The `SHA256:...` fingerprint from a trusted source. Enter it before the first connection. See [SSH host keys](#ssh-host-keys). |
    | **Verify the WinRM HTTPS certificate** | Windows | On by default. Keep it on. See [WinRM certificates](#winrm-certificates). |
    | **Read keystore certificates (Java .jks, .jceks, .bks)** | No (Linux) | Off by default. Also applies to `.keystore` files. When on, readable keystore files within the collection limits are copied to the platform, **including any private keys in them**. Not every format can be read. Turn it on only with approval. |
    | **Include the operating system's public CA trust store** | No | Adds public CA certificates. There can be hundreds, and they are usually not needed. On Linux, also turn it on if your own certificates are in a folder that is [left out by default](#linux-data). |
    | **Notes** | No | *Owner: payments team*. Do not enter passwords or other secrets. |

3. Select **Add host**. The host is added and its details open. This does not start a collection.

If a field is wrong, the dialog lists the problem, for example *Address must be a host name or an IP address.*, *Port must be between 1 and 65535.* or *The fingerprint must look like SHA256:... (ssh-keygen -lf).*

### Credential options

| Option | How it works | Use when |
|---|---|---|
| **Scanner-managed key (recommended)** | The platform creates a key pair for this host and encrypts the private key. You add the public key to the server. Choose **Ed25519 (recommended)**, or **RSA 4096** if the server does not support Ed25519. | Most Linux hosts. Each host gets its own key. |
| **Your own private key** | Paste a **Private key** in PEM or OpenSSH format and its **Key passphrase (if any)**. Add the matching public key to the account's `authorized_keys` file. | You already manage keys for service accounts. Use a separate key for each host. |
| **Stored password** | The account's **Password** is encrypted and saved. | Windows, or Linux servers that do not allow SSH keys. On Linux, enter the expected fingerprint first. |

For a scanner-managed key, **Allowed scanner address (optional)** limits where the key can be used from. For example, enter `198.51.100.20, 198.51.100.0/24`. Use the address the **server sees**, which can be different if there is a proxy or NAT.

If you change this setting after adding the key, the line on the server **does not change automatically**. Save the new address, then use **Rotate key** if the panel shows **Installed**. If it does not, update the line on the server.

## Install the scanner key

For a scanner-managed key, the **Scanner key** panel shows *Not installed on the host yet* or **Installed** with a date.

Before you start, [check the SSH host key](#ssh-host-keys). Then choose one method:

- **With a one-time password:** enter the account's password under **Install with a one-time password** and select **Install key**. The platform adds the key and tests it. The password is not saved. When this works, you see *Key installed and verified; the password was not stored*.
- **Manually:** next to **Line for the account's ~/.ssh/authorized_keys**, select **Copy**, then add the line on the server. You can also select **Copy a command that adds it (run as the account on the host)**. Check the command before you run it as the collection account. Run it only once, because it adds the line again each time. The panel shows **Installed** after the first successful collection.

Some servers do not allow commands after an account's password expires, **even with an SSH key**. If the platform can read the expiry date, it can show a warning after **Install key**. Ask the Linux administrator for an approved way to keep the service account working. Do not ignore the warning or change the password policy without approval.

### Rotate the key

**Rotate key** replaces the scanner key:

| Panel shows | What happens |
|---|---|
| **Installed** | The platform uses the current key to add a new one, tests the new key, then removes the old key. You do not need a password. |
| *Not installed on the host yet* | The platform creates a new key but **does not change the server**. Add the new line. If you added the old line before, remove it yourself. |

If installation or rotation fails, ask the server administrator to check `authorized_keys` before you try again. Keep the line that matches the key shown in the platform.

Changing the sign-in method or deleting the host **does not** remove the old line from the server. Remove it yourself when it is no longer needed.

## Run a collection

1. In the hosts list, select **Collect**. You see *Collection started on &lt;name&gt;*.
2. The status changes from **Queued** to **Collecting**, and the page updates automatically. Only one collection can run on each host at a time.
3. Select the host name to see its **Collections**, then select one to view its results.
4. [Review the collection status and any skipped files](#partial-and-failed-collections).

A running collection is normally stopped after about **15 minutes**. If it is still **Queued** or **Collecting** after about **20 minutes**, it is marked **Failed** the next time its status is checked. Failed collections are not retried automatically.

To collect regularly, create a **Host collection** schedule in [Monitoring](monitoring.md). Check at least one collection yourself before you schedule it.

## Partial and failed collections

A collection can finish even if some files cannot be read:

| What happened | Status | Result |
|---|---|---|
| The platform could not connect, confirm the SSH host key or WinRM certificate, or sign in. | **Failed** | The reason appears under **Collection failed:**. Earlier completed results stay in the history. |
| A Linux command or file read timed out, or the SSH connection was lost during collection. | **Failed** | Data from this attempt is not saved. Earlier completed results stay in the history. |
| The platform tried to copy a Linux file but could not read it, or the copied-file limit was reached. | **Completed** | Up to 200 skipped files and the reasons appear under *file(s) could not be read*. Other collected data is still analyzed. |
| Some data was outside the account's access or the [collection limits](#linux-data). | **Can be Completed** | The results include only the data that was collected. The skipped-file list does not cover every item outside this scope. |
| Some collected data could not be analyzed. | **Completed** | Any analysis notes appear under **Not analyzed**. Other results remain available. |

**Review each collection:**

1. In **Host inventory**, check the operating system details and the items collected. On Linux, also check the number of files found and read. Some files are not read on purpose, so these numbers can be different.
2. Check *file(s) could not be read* and **Not analyzed**, if shown.
3. Compare the first collection with the server owner's records. Compare later collections with earlier results, and confirm that they cover what you expect before you use them as audit evidence.
4. If you expected more data, check the account's access, the system requirements and the collection limits. Make only approved changes, then run the collection again.
5. If some data is left out on purpose, record this with your assessment.

### Common errors

| Message or problem | What to check |
|---|---|
| *Authentication failed...* | Check the user name and password. On Linux, also check the key, its passphrase and `authorized_keys`. |
| *The host key does not match the expected fingerprint...* or *The host key changed...* | Confirm the key with the server owner. Follow the steps in [SSH host keys](#ssh-host-keys). |
| *The server accepted the login but does not run commands...* | Check the account's shell, forced commands, password expiry and SSH rules. |
| *No answer from ...* or *Could not connect...* | Check the address, port, network and SSH or WinRM service. For WinRM, also check the certificate. |
| *The host did not answer in time...* | Check how busy the server is, its storage speed and any slow network drives. Then try again outside busy hours. |
| *WinRM error...* or *The collection script failed on the host* | Check NTLM, WinRM permissions, PowerShell and your security tools' logs. |
| *No password is stored...* or *No password or private key is stored...* | Ask someone with `hosts.manage` to enter the sign-in details again. If this affects many hosts, contact your administrator. |
| Some expected details are not shown | Check the account's access, the system requirements and the collection limits. |

## Review results

The host details include:

- **Host inventory:** shows the operating system. On Linux, it also shows **Crypto files found**, **Private key files** and **Versions**. On Windows, it shows **SCHANNEL protocols**, **Certificate stores** and **Cipher suites**.
- **Crypto packages** (Linux): shows each recognized package's **Version** and **Support**, and whether it is **Post-quantum ready**, if known. A version that can support post-quantum cryptography may not be using it. Support dates are for the original software, so also check whether your Linux provider still supplies security updates.
- **Analysis:** shows the score, certificates, keys, settings and findings. You can download the CBOM and view its history. See [Artifacts](artifacts.md#review-the-analysis).

Examples of problems include out-of-support crypto libraries, private keys or Java keystores that other users can read, weak SSH keys and old TLS versions. They also appear in [Findings](findings.md) and [Assets](assets.md).

## Edit or delete a host

- **Edit:** change the connection, credentials or options. You cannot change the operating system. If you change the address, [check the connection details](#ssh-host-keys) before the next collection.
- **Delete:** deletes the host, its saved credentials, collections, CBOMs and findings after you confirm. This cannot be undone. Before you delete it, revoke its access on the server and export any reports or CBOMs you need. See [How credentials are protected](#how-credentials-are-protected).

## Checklist for production

- [ ] Confirm the operating system and version with your provider, then test each type of server.
- [ ] Use a separate account with only the access it needs. Do not use a shared, personal or administrator account.
- [ ] Review the folders, commands and key file handling with your security team. Block access to files that must not leave the server.
- [ ] For SSH, get the fingerprint from a trusted source and enter it **before** the first collection or **Install key**. Use a scanner-managed key and limit its allowed addresses when possible.
- [ ] For WinRM, use HTTPS with a trusted certificate, keep certificate checking on, and confirm that NTLM is allowed.
- [ ] Limit who has `hosts.manage` and `hosts.collect`. Agree who will change credentials and remove access.
- [ ] Run a test outside busy hours. Compare the results with the server and record anything left out on purpose.
- [ ] Agree who reviews the results before they are used in a report.
- [ ] Add a schedule only after this review. Check the results again after changes to permissions, security settings or the operating system.

## Next step

After you have checked the first collection, set up regular collections in [Monitoring](monitoring.md).
