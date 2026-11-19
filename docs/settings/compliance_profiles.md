# Compliance Profiles

Compliance profiles turn regulatory requirements into measurable targets. The Dashboard tracks progress against every active profile, and each scan report lists the profiles the target passed. Use them to answer the question *“How much of our estate meets regulation X?”*.

## Accessing Compliance Profiles

From the sidebar, select **Settings**, then the **Compliance Profiles** tab.

- **Required permissions:** `compliance.view`, plus `compliance.create`, `compliance.update` or `compliance.delete` for each action.

![Compliance profiles](../assets/img/admin-guide/settings--compliance.png)

**All Compliance Profile** lists every profile with its name, status (**Active**), description, **Target** and, when set, **Min PQC Score**.

## Built-in profiles

| Profile | Requirement summary | Target | Min PQC score |
|---|---|---|---|
| **UAE Category 1** (Government & Critical Infrastructure) | UAE Cryptographic Regulation — 256-bit symmetric, RSA ≥ 3072, PQC required | 85 % | 8.5 |
| **UAE Category 2** (General / Commercial Entities) | UAE Cryptographic Regulation — 128-bit symmetric, RSA ≥ 2048 | 75 % | — |

## How compliance is evaluated

For every assessed asset (scanned target, repository, capture or artifact), the platform checks each active profile:

1. **Minimum PQC score** — if the profile has one, the asset's PQC Readiness Score must be at least that value.
2. **Required standards** — if the profile lists algorithms, at least one of them must be found on the asset.

An asset that passes both checks is *compliant* with the profile. The profile's **current** value is:

> compliant assets ÷ total assets × 100

The Dashboard shows *current / target*, for example `83.33/75`, and colours the bar green when the target is met.

Profiles are re-evaluated when new results arrive, which is why compliance on the Dashboard is independent of the time filter.

## View a profile

Select a profile to see its details and the list of required standards (**Category**, **Sub Category**, **Item** with catalogue ID). Use **Edit** or **Delete** at the top.

![UAE Category 1 profile](../assets/img/admin-guide/settings--compliance-view.png)

For example, UAE Category 1 requires items such as *Protocol Versions → TLS Versions → TLS 1.2*, *Key Sizes → RSA/DH Key Sizes → 3072*, *Key Sizes → ECC Key Sizes → 256* and *Cipher Suites → AEAD Ciphers → AES-256-GCM-SHA384*.

## Create a compliance profile

1. Select **Add Compliance Profile**.

    ![Add Compliance Profile](../assets/img/admin-guide/settings--compliance-add.png)

2. Fill in the form:

    | Field | Notes |
    |---|---|
    | **Name** | For example *Internal Crypto Policy 2027*. |
    | **Target** | The percentage of compliant assets you aim for (0–100). |
    | **Description** | What the profile represents, for example the regulation and its key requirements. |
    | **PQC Required** | Turn on to require a minimum PQC Readiness Score. A **Minimum PQC Score** field (0–10) appears. |
    | **Active** | Only active profiles are evaluated and shown on the Dashboard. |

3. Select **Add Standard** to add required algorithms: choose a **Category**, then one or more **Sub Categories**, then the **Items**. Repeat for each requirement.
4. Select **Save Compliance Profile**.

## Edit or delete a profile

Open the profile and select **Edit** to change it, or **Delete** (**Delete Profile**) to remove it. To stop tracking a profile temporarily without losing it, edit it and turn **Active** off.

!!! tip "Start with a realistic target"
    A target of 100 % is rarely achievable at first. Set an achievable target, track progress on the Dashboard, and raise it as remediation advances.
