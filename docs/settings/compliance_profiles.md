# Compliance Profiles

Compliance profiles turn regulatory or internal requirements into measurable targets. The Dashboard tracks progress against every profile, and each scan report shows which profiles the scan passes or fails, and why. Use them to answer the question *“How much of our estate meets regulation X?”*.

## Accessing Compliance Profiles

From the sidebar, select **Settings**, then the **Compliance Profiles** tab.

- **Required permissions:** `compliance.view`, plus `compliance.create`, `compliance.update` or `compliance.delete` for each action.

![Compliance profiles](../assets/img/admin-guide/settings--compliance.png)

**All Compliance Profile** lists every profile with its name, status (**Active** or **Inactive**), description, **Target** and, when set, **Min PQC Score**. Built-in packs carry a **Built-in** badge with their version (for example **Built-in · v2025.1**), and imported packs an **Imported pack** badge.

## Profiles and compliance packs

The list holds two kinds of entries:

| | Compliance packs | Your own profiles |
|---|---|---|
| **Examples** | UAE Category 1 and 2, KSA NCS Moderate and Advanced, packs you import | *Internal Crypto Policy 2027* |
| **How they are defined** | Regulatory clauses, each with its own rule (for example *RSA keys at least 3072 bits*). | A list of required algorithms and an optional minimum PQC score. |
| **What they check** | The latest network or OT scan of every target. | Each completed scan — network, repository, pull request and PCAP; artifact and host reports also show the result. |
| **Where to see results** | The [Compliance](../compliance.md) page, clause by clause; the Dashboard; scan reports. | The Dashboard; scan reports. |
| **How to change them** | Built-in packs are read-only. Imported packs are changed by importing a newer version on the Compliance page. | **Edit** in this tab. |

Open a pack and select **See clauses and results on the Compliance page** to go straight to its results.

## Built-in packs

| Pack | Requirement summary | Target | Min PQC score |
|---|---|---|---|
| **UAE Category 1** (Government & Critical Infrastructure) | 256-bit symmetric keys, RSA ≥ 3072, ECC ≥ 256, post-quantum key exchange required | 85 % | 8.5 |
| **UAE Category 2** (General / Commercial Entities) | 128-bit security, RSA ≥ 2048 | 75 % | — |
| **KSA NCS Moderate (128-bit)** | NCA NCS-2:2025, MODERATE level | 100 % | — |
| **KSA NCS Advanced (256-bit)** | NCA NCS-2:2025, ADVANCED level; RSA, finite-field DH and CBC are not accepted | 100 % | — |

## How compliance is evaluated

**Compliance packs** are evaluated clause by clause. An asset is compliant when it fails no clause; assets without data the pack can check are left out of the percentage. See [Compliance → Read the pack results](../compliance.md#read-the-pack-results).

**Your own profiles** check each completed scan:

1. **Minimum PQC score** — if the profile has one, the scan's PQC Readiness Score must be at least that value.
2. **Required standards** — if the profile lists algorithms, at least one of them must be found in the scan.

A scan that passes both checks is *compliant* with the profile. The profile's **current** value is:

> compliant scans ÷ evaluated scans × 100

The Dashboard shows each profile with *compliant / evaluated · current % (target)*, for example `5/6 · 83.33% (target 75%)`, a sentence explaining how the value was computed and, for packs, a **Clause details** link to the Compliance page. Values are re-evaluated when new results arrive, which is why compliance on the Dashboard is independent of the time filter.

In a scan report, the **Compliance** section explains the result of every profile, for example *Fails: none of the configured items is in this scan (TLS 1.3, AES-256-GCM-SHA384).* or *Passes: found TLS 1.3; score 8.6 ≥ 8.5.*

## View a profile

Select a profile to expand it. For your own profiles you see the list of required standards (**Category**, **Sub Category**, **Item** with catalogue ID) and, depending on your permissions, **Edit** and **Delete**.

![Compliance profile](../assets/img/admin-guide/settings--compliance-view.png)

For example, a profile could require items such as *Protocol Versions → TLS Versions → TLS 1.2*, *Key Sizes → RSA/DH Key Sizes → 3072* and *Cipher Suites → AEAD Ciphers → AES-256-GCM-SHA384*.

Built-in packs show *Built-in compliance pack (read-only).* and have no actions. Imported packs show *Imported compliance pack: import a newer version to change its rules.* and can only be deleted.

## Create a compliance profile

1. Select **Add Compliance Profile**.

    ![Add Compliance Profile](../assets/img/admin-guide/settings--compliance-add.png)

2. Fill in the form:

    | Field | Notes |
    |---|---|
    | **Name** | For example *Internal Crypto Policy 2027*. Must not match the name of an existing profile or pack. |
    | **Target** | The percentage of compliant scans you aim for (0–100). |
    | **Description** | What the profile represents, for example the policy and its key requirements. |
    | **PQC Required** | Turn on to require a minimum PQC Readiness Score. A **Minimum PQC Score** field (0–10) appears. |
    | **Active** | Marks the profile as active in the list. |

3. Select **Add Standard** to add required algorithms: choose a **Category**, then one or more **Sub Categories**, then the **Items**. Repeat for each requirement.
4. Select **Save Compliance Profile**.

## Edit or delete a profile

Open the profile and select **Edit** to change it, or **Delete** (**Delete Profile**) to remove it. Deleting an imported pack removes it from the Compliance page as well.

!!! tip "Start with a realistic target"
    A target of 100 % is rarely achievable at first. Set an achievable target, track progress on the Dashboard, and raise it as remediation advances.

## Next step

See clause-by-clause results and download compliance reports on the [Compliance](../compliance.md) page.
