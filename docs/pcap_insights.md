# PCAP Insights

PCAP Insights analyses network traffic you have already captured and shows which protocols and algorithms are actually in use — with zero contact with live systems. Because nothing is sent to any device, it is the safest way to assess OT networks and other sensitive environments, and it reveals what clients and servers *really* negotiate, not just what they offer.

## Accessing PCAP Insights

From the sidebar, select **PCAP Insights**. The page title is **PCAP Analyzer**.

- **Required permissions:** `pcap.upload` to upload, `pcap.view` to view results.
- A capture file in `.pcap` or `.pcapng` format, up to **25 MB**, recorded with a tool such as Wireshark or `tcpdump`.

![PCAP Insights](assets/img/user-guide/pcap.png)

## Prepare a good capture

!!! tip "Capture the handshakes"
    Cryptographic parameters are negotiated at the start of each session. Start the capture **before** clients connect, so TLS, SSH, IPsec and OPC UA handshakes are included. A capture that starts in the middle of long-lived sessions shows those sessions as *Not decoded*.

- **Where to capture:** on a SPAN / mirror port of the switch, on a network TAP, or on a host involved in the traffic.
- **How long:** long enough to include connection set-ups — for OT networks, include a controller restart or a reconnect cycle if possible.
- **Size:** keep files under 25 MB. Use a capture filter (for example only ports 443, 22, 4840, 502, 1883, 8883) or split large captures into several files.
- **Example (Linux):** `tcpdump -i eth0 -w plant.pcap port 4840 or port 502 or port 1883 or port 8883`

## Upload a capture

1. Drag and drop one or more `.pcap` / `.pcapng` files onto **Upload PCAP Files**, or select **Choose Files**.
2. Each file appears under **Uploaded Files** and is processed in the background. The list refreshes automatically.
3. Wait until the file status is **Completed**.

## Uploaded Files

Each uploaded file shows:

| Item | Meaning |
|---|---|
| **File name** | For example `water-plant-20261118.pcap`. |
| **Status** | `Processing`, `Completed` or `Failed`. |
| **Score** | PQC Readiness Score for the capture, out of **8**. |
| **Packets** | Number of packets analysed. |
| **Uploaded** | Upload date and time (UTC). |
| **Protocols** | Protocols detected, for example TLS, SSH, OPC UA, Modbus, MQTT, SMTP, FTP. |

Select a file to show its analysis below the list. From the file you can also export its **CBOM** (JSON or XML), open its **CBOM history**, or delete the file (**Delete File**, after confirmation).

## Read the analysis

| Panel | What it shows | How to use it |
|---|---|---|
| **Protocol Summary** | Share of traffic per protocol, for example *OPC UA 62.5 %*. | See which protocols dominate the capture. |
| **Connection Timeline (UTC)** | Number of connections per protocol over time. | Spot bursts, reconnect storms or unexpected protocols at certain times. |
| **Cryptographic Strength Heatmap** | Strength of the crypto used per protocol (rows) and host IP (columns). | Find the hosts responsible for weak sessions. |
| **Quantum Resistance Scores** | A score for each protocol and an overall score labeled **PQC Readiness**. These scores do not measure your organization's overall PQC readiness. | Compare protocols — for example TLS 6.77 vs. Modbus TCP 0.80. |

## Industrial (OT) Protocols

When OT traffic is found, an additional panel summarises it.

![Industrial (OT) protocols](assets/img/user-guide/pcap--ot.png)

| Item | Meaning |
|---|---|
| **OT devices** | Number of devices and sessions observed, for example *3 — 14 sessions*. |
| **Plaintext traffic** | Share of OT sessions without encryption, and how many devices accept plaintext. |
| **Need PQC migration** | Devices using RSA/ECC keys or security policies. |
| **Encrypted sessions** | Encrypted sessions out of the total, for example *5 of 14*. |
| **Protection level of OT sessions** | Sessions split into **Plaintext**, **Encrypted** and **Not decoded**. |
| **Protocols** | Count per OT protocol, for example *OPC UA ×10, Modbus TCP ×2, MQTT ×2*. |
| **OPC UA security policies** | Policies **Used** in real sessions vs. **Offered** by servers. |

The **device table** lists each device with:

| Column | Example |
|---|---|
| **Device** | `urn:dictalabs:lab:plc` or a Modbus device name |
| **Protocol** | OPC UA, Modbus TCP, MQTT |
| **Address** | `172.31.250.10:4840` |
| **Security** | Plaintext / Encrypted |
| **Certificate** | `RSA 2048-bit` or *None observed* |
| **Quantum risk** | *Migrate (RSA/ECC)*, *No crypto* |
| **Findings** | Number of findings for that device |

!!! warning "OPC UA policy `None` and `Basic128Rsa15`"
    `None` provides no protection and `Basic128Rsa15` relies on deprecated algorithms. If either appears under **Used**, real sessions are unprotected — disable these policies on the server.

## Network Flow Analysis

![Network flow analysis](assets/img/user-guide/pcap--flows.png)

A paginated table of every connection (flow) in the capture:

| Column | Meaning |
|---|---|
| **Timestamp** | When the flow started (UTC). |
| **Source IP** / **Source Port** | The client side. |
| **Destination IP** / **Destination Port** | The server side, for example `172.31.250.10:4840`. |
| **Protocol** | Detected protocol. |
| **Action** | Opens the packet details for that flow. |

Use the search box and the protocol filter to narrow the list. The filter supports: **ALL**, **TLS**, **SSH**, **IPSec**, **SMTP**, **IMAP**, **FTP**, **OT (all industrial)**, **OPC UA**, **Modbus TCP**, **DNP3**, **IEC 60870-5-104**, **IEC 61850 MMS**, **IEC 61850 GOOSE**, **EtherNet/IP**, **S7comm**, **BACnet/IP** and **MQTT**.

### Packet details

The packet details dialog shows the cryptographic parameters extracted from the handshake. The fields depend on the protocol:

| Protocol | Key fields |
|---|---|
| **TLS** | TLS Version, Cipher Suite, SNI, Key Exchange Group, JA3 / JA3S fingerprints, certificate Subject, Issuer, Public Key Type and Size, Signature Algorithm. |
| **SSH** | SSH Version, Kex Algorithms, Host Key Algorithms, Encryption and MAC (client → server and server → client), Compression, HASSH fingerprints. |
| **IPsec** | IKE Version, Exchange Type, Encryption, Integrity and PRF Algorithms, DH Group, Authentication Method. |
| **OT** | OT protocol, message security mode, security policy and certificate, when present. |

Every view also shows the packet number, packet length, source / destination and timestamp.

## Export

Download the CBOM for a capture as **JSON** or **XML** from the uploaded file. See [Reports & Exports](reports.md).
