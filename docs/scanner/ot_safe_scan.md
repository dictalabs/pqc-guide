# OT-safe Scan

An OT-safe scan assesses industrial devices — PLCs, HMIs, OPC UA servers and gateways — with a deliberately minimal, read-only scan designed for operational technology networks. It tells you which devices accept unencrypted industrial protocols, which OPC UA security policies they allow, and which certificates rely on quantum-vulnerable RSA or ECC keys.

## Accessing OT-safe Scan

From the sidebar, select **Scanner**, then under **Scan mode** select **OT-safe**. The form changes to the OT-safe fields.

- **Required permission:** `scan.scan`.
- Written approval from the asset owner and a scheduled maintenance window.

!!! danger "Coordinate with the plant operator first"
    Even read-only traffic can affect fragile industrial equipment. Agree a time window with the plant operator before scanning. For **zero-touch** analysis, upload a traffic capture to [PCAP Insights](../pcap_insights.md) or device files to [OT Artifacts](../ot_artifacts.md) instead.

![OT-safe scan configuration](../assets/img/user-guide/scanner--ot-safe.png)

## Choosing the right OT method

| Method | Touches devices? | Best for |
|---|---|---|
| [OT Artifacts](../ot_artifacts.md) | No — offline files | Certificate stores, PKI folders, configs and firmware you can export. |
| [PCAP Insights](../pcap_insights.md) | No — captured traffic | Seeing what devices actually negotiate in production. |
| **OT-safe Scan** | Yes — minimal, read-only | Checking a device's offered policies and certificate directly, in an agreed window. |

## How OT-safe mode protects devices

- **Only the ports you list are touched**, one connection at a time.
- **No port sweep and no service probing.** The scanner does not search for open ports.
- **Handshake only** — for TLS on OT ports, the scanner stops after the handshake; no application data is sent.
- Optional **device identity** uses exactly one read-only request per device (Modbus function 43/14, EtherNet/IP ListIdentity, BACnet Who-Is).

## What it checks

| Check | What you learn |
|---|---|
| **OPC UA security policies and modes** | Which policies the server offers — for example `None`, `Basic128Rsa15`, `Basic256Sha256`, `Aes256_Sha256_RsaPss` — and which message security modes (None, Sign, SignAndEncrypt). |
| **OPC UA server certificate** | Key type and size, signature algorithm and validity. |
| **TLS on OT ports (handshake only)** | TLS version and cipher suite on ports such as MQTT over TLS (8883). |
| **Plaintext industrial protocol exposure** | Whether the device accepts unencrypted Modbus, MQTT, OPC UA `None` and similar. |
| **Optional read-only device identity** | Vendor, product and firmware version, when the device reports them. |

## Start an OT-safe scan

1. From the sidebar, select **Scanner**.
2. Under **Scan mode**, select **OT-safe** (*Industrial devices (OPC UA, Modbus, …)*).
3. In **Target URL or IP Address**, enter the device address, for example `172.31.250.10`.
4. Optional — in **OT ports**, list only the TCP ports to test, separated by commas. Common ports:

    | Protocol | Port |
    |---|---|
    | OPC UA | 4840 |
    | Modbus TCP | 502 |
    | MQTT / MQTT over TLS | 1883 / 8883 |
    | EtherNet/IP | 44818 |
    | BACnet/IP | 47808 |

5. Optional — turn on **Read device identity** to collect vendor and model information.
6. Select the check box **I confirm these OT devices may be probed**. The scan cannot start without this confirmation.
7. Select **Start OT-safe Scan**.

## Results

OT-safe scans appear in [Scan History](scan_history.md) with the type **ipOT**. Open them with **View** to see the OPC UA policies, certificate details, plaintext exposure and weaknesses. A score of `N/A` means the device exposed no cryptography at all — every protocol was plaintext — which is itself a high-risk finding.

The results also feed the **Industrial (OT) Devices** panel on the [Dashboard](../dashboard.md).

## Interpreting common findings

| Finding | Risk | Recommended action |
|---|---|---|
| OPC UA policy `None` offered | Anyone on the network can read and change process values. | Disable `None`; require Sign or SignAndEncrypt. |
| OPC UA policy `Basic128Rsa15` / `Basic256` | Deprecated algorithms (SHA-1, RSA-PKCS#1 v1.5). | Use `Basic256Sha256` or `Aes256_Sha256_RsaPss`. |
| Modbus TCP / MQTT plaintext | No confidentiality or integrity. | Segment the network; use MQTT over TLS; add a secure gateway. |
| RSA 2048 / ECC server certificate | Quantum-vulnerable. | Plan certificate migration to ML-DSA when the device vendor supports it. |
