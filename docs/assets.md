# Assets

Assets lists what was found by scans, host collections, analyses and CBOM imports. It can also include assets you add from a CSV file. Examples include network targets, OT devices, hosts, repositories, capture endpoints, files and imported systems. Each assessed asset gets an **asset risk score** that weighs its open weaknesses by business context (how critical it is, whether it faces the internet, and whether its traffic is exposed to *harvest now, decrypt later*), so the list is ranked by what to fix first. Use this page to add that context, by hand or imported from your CMDB, and to see which assets face a quantum threat to the data they carry today.

## Accessing Assets

From the sidebar, under **Results**, select **Assets**.

- **Required permissions:** `assets.view` to see assets, their asset risk score and HNDL exposure, and to export them; `assets.manage` to edit asset context, import a CSV and change the HNDL assumptions. See [Roles & Permissions](access_management/roles.md#permissions-reference).

![Assets](assets/img/user-guide/assets.png)

Assets are created automatically by every scan, host collection or upload, and by CSV import. A target scanned with no findings is still an asset, with an asset risk score of 0. If the list is empty, you see *No assets*.

## Totals

| Tile | Meaning |
|---|---|
| **Assets** | Number of assets. |
| **High risk (70+)** | Assets with an asset risk score of 70 or more. |
| **HNDL at risk** | Assets whose traffic could be recorded now and decrypted later by a quantum computer. |
| **Internet facing** | Assets marked as internet facing. |

## Asset list

The list is sorted by asset risk score, highest first, and shows 50 assets per page (**Previous** / **Next**).

| Column | Description |
|---|---|
| **Asset** | Name and type: **Network**, **OT**, **Host**, **Repository**, **Pull request**, **Capture endpoint**, **File** or **Imported CBOM**. *imported* marks an asset added by CSV that has no scan, collection, analysis or CBOM import results yet. |
| **Risk** | Asset risk score from 0 to 100, plus a purple **HNDL** badge when the asset is at risk of harvest now, decrypt later. `--` means not scored yet. |
| **Criticality** | Business criticality: **low**, **medium**, **high** or **critical**. New assets start at **medium**. |
| **Exposure** | **Internet**, **Internal** or **Unknown**. |
| **Data lifetime** | How long the data must stay confidential, for example *7 years*, or **Unknown**. |
| **Open findings** | Open and in-progress findings by severity, for example *1 critical, 2 high*. |
| **Owner** | The responsible team or person. |

Filter the list with:

- **Search name, owner, zone** — matches the asset key, name, owner or OT zone.
- **All criticalities** — show one criticality only.
- **HNDL at risk only** — show only assets flagged **HNDL**.

### Asset details

Select an asset's name to open its details below the list: criticality, exposure, data lifetime, owner, type, OT zone, **Priority weight** (the context multiplier explained below, for example `×1.95`), **Last seen**, the HNDL verdict with its reason, your notes and up to ten **Open findings**, most severe first. Select **All *n* open findings** to open them in [Findings](findings.md).

![Asset details](assets/img/user-guide/assets--details.png)

## How the asset risk score is calculated { #how-the-risk-score-is-calculated }

The **asset risk score** helps you decide what to fix first. The **PQC Readiness Score** rates the cryptography that was found. They use different scales, so do not compare them directly. See [Key terms](getting_started.md#pqc-readiness-and-asset-risk).

The score is updated after new results are processed and whenever you change an asset's context. Only findings with status **Open** or **In progress** count; fixed, accepted-risk and false-positive findings do not.

**Step 1 — Findings part.** Two values are added together:

| Part | Rule |
|---|---|
| **Worst weakness** | The most severe open finding sets the base: **critical 40**, **high 25**, **medium 10**, **low 3**. |
| **Volume** | Up to **30** more points for the number of findings. Each finding earns points (critical 10, high 6, medium 3, low 1); the volume is 30 × (1 − e<sup>−points / 100</sup>), so it grows quickly at first and then levels off. |

Because volume is capped at 30, many low findings can never outrank a single critical one.

**Step 2 — Context weight.** The findings part is multiplied by:

| Context | Multiplier |
|---|---|
| Business criticality | **low ×0.6**, **medium ×1.0**, **high ×1.3**, **critical ×1.6** |
| Internet facing | **×1.25** (internal or unknown: ×1.0) |
| HNDL at risk | **×1.2** |

**Step 3 — Result.** The result is rounded and capped at **100**. An asset with no open findings scores **0**.

**Bands**

| Score | Colour | Read it as |
|---|---|---|
| **70 – 100** | Red | High risk — fix first. Counted in **High risk (70+)**. |
| **40 – 69** | Orange | Elevated. |
| **15 – 39** | Yellow | Moderate. |
| **0 – 14** | Green | Low. |

!!! example "Worked example"
    `www.example.com` has **1 critical**, **2 high** and **5 low** open findings.

    - Worst weakness: critical = **40**.
    - Volume points: 1 × 10 + 2 × 6 + 5 × 1 = 27, so volume = 30 × (1 − e<sup>−0.27</sup>) ≈ **7.1**.
    - Findings part: 40 + 7.1 = **47.1**.
    - Context: criticality **high** (×1.3), **internet facing** (×1.25), **HNDL at risk** (×1.2) = **×1.95**.
    - Asset risk score: 47.1 × 1.95 ≈ **92** — red.

    The same findings on an internal test server with criticality **low**, exposure **Internal only** and no HNDL exposure give 47.1 × 0.6 ≈ **28** — yellow.

The same **Priority weight** also orders actions in the remediation plan, so business context changes what your teams are asked to fix first.

## Harvest now, decrypt later (HNDL)

An attacker can record encrypted traffic today and decrypt it once a quantum computer can break RSA and elliptic-curve key exchange. Data that must stay secret beyond that point is already at risk. The platform applies Mosca's rule:

> An asset is **at risk** when its traffic uses classical key exchange **and** *data lifetime + years to migrate* is longer than the years left until the *quantum threat year*.

- The check uses the asset's latest network or OT scan. Traffic counts as classical when a TLS endpoint offers no hybrid or post-quantum group, SSH offers no post-quantum key exchange, or IPsec/IKE uses classical Diffie-Hellman only.
- It applies to **Network** and **OT** assets only. Other types show *Not applicable: no network traffic of this asset is scanned*.
- If the **Data lifetime** is unknown, the data is assumed to outlast the threat year, so the asset is at risk.
- The details panel always gives the reason, naming each endpoint that uses *classical key exchange only* and the calculation, for example *Data must stay confidential 7 year(s) + 2 year(s) to migrate > 4 year(s) until 2030*.

**Example** (threat year 2030, 2 years to migrate, current year 2026 — 4 years left): a customer portal with a data lifetime of 7 years is at risk (7 + 2 > 4); a website serving data that only needs to stay confidential for 1 year is not (1 + 2 ≤ 4).

### Change the assumptions

1. Select **HNDL assumptions**. The dialog **Harvest-now-decrypt-later assumptions** opens.
2. Set **Quantum threat year** (default **2030**; the hint notes that NIST IR 8547 deprecates RSA/ECC after 2030) and **Years to migrate** (default **2**).
3. Select **Save and recalculate**. Every asset is rescored.

The assumptions apply to the whole installation. Users without `assets.manage` can view them but not change them.

## Edit asset context

1. Open the asset's details and select **Edit context**. The dialog **Edit *asset*** opens.
2. Fill in the fields:

    | Field | Example / notes |
    |---|---|
    | **Name** | *Customer portal*. Required. |
    | **Business criticality** | **low**, **medium**, **high** or **critical**. |
    | **Exposure** | **Unknown**, **Internet facing** or **Internal only**. |
    | **Data lifetime (years)** | `7` — a whole number from 0 to 100. Leave empty for unknown (treated as long-lived). |
    | **OT zone** | *Level 1 cell A* — for example a Purdue level or cell name. |
    | **Owner** | *Web team*. |
    | **Notes** | Free text. |

3. Select **Save**. You see *Asset context saved; risk recalculated*.

!!! tip "Fill in data lifetime"
    An unknown data lifetime always counts as HNDL at risk. Asking the data owner for a realistic value is the fastest way to separate real quantum exposure from noise.

## Import context from CSV

Use a CSV export from your CMDB or a spreadsheet to set context for many assets at once.

1. Select **Import CSV**. The dialog **Import asset context** opens.
2. Optional — select **Download a template** for a ready-made file.
3. Choose the **CSV file**.
4. Select **Preview**. You see how many assets would be **new**, **updated** and **unchanged**, the changed fields per asset, and any invalid rows with their line numbers.
5. Fix any errors and preview again, then select **Import**. You see *Imported: n new, n updated*.

![Import asset context](assets/img/user-guide/assets--import.png)

**Rules**

- Rows match existing assets by **key** (host name, IP address or name), ignoring case. Unknown keys create new assets that the next scan of that target links to.
- An empty cell keeps the current value.
- **All or nothing:** if any row is invalid, nothing is imported.
- The file must be UTF-8, at most 2 MB and 5,000 rows. Commas, semicolons and tabs are accepted as separators; header names are not case-sensitive.

**Columns** — only **key** is required.

| Column | Values |
|---|---|
| `key` | Host name, IP address or asset name. Also accepted as `asset`, `host` or `hostname`. |
| `name` | Display name. |
| `type` | `network`, `ot`, `host`, `repository`, `pull_request`, `capture` or `file`. Used only for new assets (default `network`); the type of an existing asset is not changed. |
| `criticality` | `low`, `medium`, `high` or `critical`. |
| `internet_facing` | `yes`, `no` or `unknown` (also `true`/`false`, `1`/`0`, `internet`/`internal`, `public`/`private`). |
| `ot_zone` | Text, up to 100 characters. Also accepted as `zone`. |
| `data_lifetime_years` | Whole number 0 – 100. Also accepted as `lifetime`. |
| `owner` | Text, up to 255 characters. |
| `notes` | Text, up to 4,000 characters. |

Example file:

```csv
key,name,type,criticality,internet_facing,ot_zone,data_lifetime_years,owner,notes
www.example.com,Customer portal,network,high,yes,,7,Web team,Customer data
192.0.2.10,PLC line 1,ot,critical,no,Level 1 cell A,15,OT operations,
vpn.example.com,,network,critical,yes,,10,Network team,
```

Select **Export CSV** to download all assets with their context plus `risk_score`, `hndl`, `hndl_reason`, `open_findings` and `last_seen`. To re-import an edited export, delete those five extra columns first — the import rejects columns it does not know.

!!! note "Automating CMDB sync"
    The same import is available through the API for CMDB and OT asset tools, with the same columns and all-or-nothing rules. It needs an [API key](settings/api_keys.md) of a user with `assets.manage`.

## Good practice

- Set criticality and exposure for your internet-facing and business-critical systems first — they carry the biggest multipliers.
- Keep context in your CMDB and re-import it regularly rather than editing many assets by hand.
- Review **HNDL at risk only** with data owners: these are the systems where post-quantum key exchange should come first.
- Revisit the HNDL assumptions when guidance on the quantum threat year changes.

## Next step

Open the highest-risk asset's findings in [Findings](findings.md), and send risk changes to your SOC tools from [Integrations](integrations/security_tools.md).
