# Protocol & Scoring

A scoring profile decides how each algorithm, key size and protocol version found by the platform is rated — and therefore how every PQC Readiness Score is calculated. It is your organisation's cryptographic policy expressed as rules: *this cipher suite is recommended, that hash is insecure*.

## Accessing Protocol & Scoring

From the sidebar, select **Settings**, then the **Protocol & Scoring** tab.

- **Required permissions:** `scoring.view`, plus `scoring.create`, `scoring.update` or `scoring.delete` for each action.

![Scoring profiles](../assets/img/admin-guide/settings--scoring.png)

**All Scoring Profile** lists every profile with its name, a **Default** badge for the profile in use, its description, the number of rules and the creation date.

## How a scoring profile works

A profile contains one **rule** for each item in the [algorithm catalogue](algorithm.md). Every rule has:

| Field | Meaning |
|---|---|
| **Category** / **Sub Category** | Where the item sits in the catalogue, for example *Cipher Suites (TLS/SSL) → AEAD Ciphers*. |
| **Item** (value) | The algorithm, key size or protocol, for example `AES-256-GCM-SHA384`. |
| **Severity** | The rating: **Recommended**, **Strong**, **Weak** or **Insecure**. |
| **Score** (weight) | A value from 0 to 10 used in the score calculation. |

When a scan finds an item, the platform looks up its rule and uses the score; the PQC Readiness Score is based on the average of the matching rules. See [How scores are calculated](../scores.md). Items rated **Weak** or **Insecure** also produce findings — **HIGH** and **CRITICAL** severity respectively.

## The default profile

The platform ships with a **Default Scoring Profile** (*Default Scoring Profile for Custom User Scoring Engine*) containing 304 rules — one for every item in the catalogue. It is marked **Default** and is used for all scoring.

Default scores per rating:

| Rating | Default score | Meaning | Examples |
|---|---|---|---|
| **Recommended** | 9 – 10 | Post-quantum or best-practice choice. | AES-256-GCM-SHA384, CHACHA20-POLY1305, TLS 1.3, ML-KEM |
| **Strong** | 8 – 8.5 | Secure today; plan for PQC migration. | Strong classical algorithms and key sizes |
| **Weak** | 4 | Deprecated or weakening; replace soon. | AES-CBC suites, SHA-1, RSA 2048, HMAC-SHA1 |
| **Insecure** | 1 | Broken or no protection. | 3DES, RC4, DES, NULL ciphers, MD5, 1024-bit keys |

## View a profile

Select a profile to see all its rules in a table with **Category**, **Sub Category**, **Item** (with its catalogue ID), **Severity** and **Score**. Use **Edit** or **Delete** at the top of the profile.

![Default scoring profile rules](../assets/img/admin-guide/settings--scoring-view.png)

## Create a scoring profile

1. Select **Add Scoring Profile**.

    ![Add Scoring Profile](../assets/img/admin-guide/settings--scoring-add.png)

2. Enter a **Name** and a description.
3. Under **Select Category**, choose the categories to include (for example *Cipher Suites (TLS/SSL)*, *Signature Algorithms*). The rules of the selected categories appear in the table, pre-filled from the default profile.
4. For each row, adjust:
    - **Weight** — the score out of 10;
    - **Severity** — **Recommended**, **Strong**, **Weak** or **Insecure**.
5. Save the profile.

## Edit or delete a profile

Open the profile and select **Edit** to change its name, description, weights or severities, or **Delete** (**Delete Profile**) to remove it.

!!! warning "Changing ratings changes scores"
    Scores are calculated against the profile. After you change a rating, re-scan important assets so the Dashboard reflects the new policy, and record the change for auditors.

## Examples of policy decisions

| Decision | Change |
|---|---|
| Treat RSA 2048 certificates as acceptable until 2030 | Set **Key Sizes → RSA/DH Key Sizes → 2048** to **Strong**. |
| Penalise CBC-mode suites more strongly | Lower the **Weight** of the *CBC Mode Ciphers* rules, or set them to **Insecure**. |
| Reward post-quantum key exchange | Ensure ML-KEM items (ML-KEM-512, ML-KEM-768, ML-KEM-1024) are **Recommended** with weight 10. |
