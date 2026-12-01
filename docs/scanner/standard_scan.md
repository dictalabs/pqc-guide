# Standard Scan

A standard scan connects to websites, servers and VPN gateways to identify the protocols, cipher suites, key exchanges and certificates they use. The results include a PQC Readiness Score when there is something to score. Use it for any IT system: public websites, internal web applications, APIs, mail servers, SSH servers and VPN gateways.

## Accessing Standard Scan

From the sidebar, select **Scanner**. The **IP/Domain Scan Configuration** tab opens with **Standard** scan mode selected.

- **Required permissions:** `scan.scan` to start scans, `scan.view` to see results.
- Written authorisation to scan the target.
- The platform must be able to reach the target over the network.

![Standard scan configuration](../assets/img/user-guide/scanner.png)

The page has four areas:

| Area | Purpose |
|---|---|
| **Scan mode** | Choose **Standard** (IT systems) or **OT-safe** (industrial devices). |
| **Target and ports** | Where and what to scan. |
| **Scan Options** | Read-only list of what the selected mode checks. |
| **Active Scans** / **Recent Scan History** | Progress of running scans and the latest results. |

## What a standard scan checks

| Check | What the platform does | What you learn |
|---|---|---|
| **TLS/SSL protocols** | Tests every SSL/TLS version (SSL 2.0 to TLS 1.3) and enumerates the cipher suites offered for each. | Whether legacy versions or weak ciphers are still enabled. |
| **Certificate strength** | Reads the server certificate and chain; checks revocation through OCSP / CRL. | Key type and size, signature algorithm, validity and revocation status. |
| **StartTLS** | Tries services that upgrade to TLS on a separate port (SMTP on 25, 587, 465, 2525). | Whether mail services encrypt and how. |
| **Additional TLS services** | Looks for other TLS services on the host (for example SMTPS on 465, database ports). | Hidden services that also need attention. |
| **SSH** | Identifies the SSH version and server software and lists key-exchange, host-key, encryption, MAC and compression algorithms. | Whether SSH relies on quantum-vulnerable or weak algorithms. |
| **IPsec / VPN** | Probes IKE on UDP 500 and 4500. | Encryption, hash, DH groups and authentication used by the VPN. |
| **ECH** | Checks Encrypted Client Hello support. | Whether the server hides which site a client visits. |
| **JARM fingerprint** | Computes the server's TLS fingerprint. | Helps identify the server stack and spot identical configurations. |
| **PQC Readiness Score** | Rates items that match a rule in the default [scoring profile](../settings/scoring_profiles.md). | How the cryptography rates, with a score and grade. |

## Start a scan

1. From the sidebar, select **Scanner**.
2. Under **Scan mode**, select **Standard** (*Websites, servers, TLS/SSH/VPN*).
3. In **Target URL or IP Address**, enter one of:

    | Target type | Example | Notes |
    |---|---|---|
    | Domain | `app.example.com` | Resolved to all its IPv4 / IPv6 addresses. |
    | IP address | `203.0.113.10` | Scans that single host. |
    | Subnet | `192.168.1.0/24` | CIDR notation; every live host in the range is scanned. |

4. Optional — change the ports:

    | Field | Default | Use when |
    |---|---|---|
    | **TLS Port** | 443 | The service listens for TLS on a non-standard port, for example `8443`. |
    | **SSH Port** | 22 | SSH runs on a different port, for example `2222`. |
    | **Start TLS Port** | — | You want to test a specific StartTLS service, for example SMTP on `587`. |

5. Select **Start Scan**.

A notification confirms that the scan has started.

## Monitor progress

The scan appears under **Active Scans (n)** with a live progress bar. When no scan is running, the panel shows *No Active Scans*.

You can leave the page — scans run in the background. When a scan finishes it moves to **Recent Scan History** with the status **Completed** (or **Failed**).

| Status | Meaning |
|---|---|
| **Queued** | Waiting for a free scanner worker. |
| **Running** | The scan is in progress. |
| **Completed** | Results are ready — select **View**. |
| **Failed** | The target could not be scanned (unreachable, DNS error). See [FAQ → Scanner](../faq.md#scanner). |

!!! tip "How long does a scan take?"
    Most domain scans finish in under a minute. A target that offers many legacy cipher suites takes longer because each one is tested (several minutes is normal). Subnet scans take longer again — each live host is scanned individually, so start with a small range (for example a `/28`) to estimate timing.

## Good practice

- **Scan what you own.** Only scan systems you are authorised to test.
- **Scan both names and IPs.** A domain behind a CDN may resolve to the CDN's servers; scan the origin IP as well to assess your own server.
- **Re-scan after changes.** Each scan of a target is saved, so you can compare results over time in the [CBOM history](../reports.md#cbom-history).
- **Use OT-safe mode for industrial devices.** Never run a standard scan against PLCs or other OT equipment — use [OT-safe Scan](ot_safe_scan.md) instead.

## Next step

[Open the scan report](scan_history.md) to review the findings, or [export it](../reports.md).
