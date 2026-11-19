# Algorithm

The algorithm standards catalogue is the master list of every cryptographic item the platform can recognise — cipher suites, signatures, key exchanges, key sizes, protocol versions, hashes, curves and OT security settings. [Scoring profiles](scoring_profiles.md) rate these items and [compliance profiles](compliance_profiles.md) require them, so the catalogue is the foundation of both.

## Accessing Algorithm

From the sidebar, select **Settings**, then the **Algorithm** tab.

- **Required permissions:** `scoring.view` to view; `scoring.create` / `scoring.update` / `scoring.delete` to change items.

![Algorithm standards](../assets/img/admin-guide/settings--algorithm-full.png)

## Catalogue structure

The catalogue has three levels: **Category → Sub Category → Item**. The header card shows the totals — out of the box **Categories: 10**, **Sub Categories: 62**, **Items: 304** — and one card per category:

| Category | Sub-categories | Items | Contains, for example |
|---|---:|---:|---|
| Cipher Suites (TLS/SSL) | 8 | 61 | AEAD, CBC-mode and deprecated suites |
| Signature Algorithms | 8 | 31 | RSA, ECDSA, Ed25519, ML-DSA (Dilithium), SLH-DSA |
| Key Exchange Algorithms | 10 | 31 | RSA, DH, ECDHE, ML-KEM (Kyber) |
| Key Sizes | 5 | 24 | RSA/DH and ECC key sizes |
| Protocol Versions | 4 | 11 | SSL 2.0 – TLS 1.3, SSH versions |
| Hash Algorithms | 9 | 30 | MD5, SHA-1, SHA-2, SHA-3 |
| Additional Cryptographic Primitives | 7 | 46 | MACs, KDFs, modes |
| Elliptic Curves | 5 | 28 | P-256, P-384, X25519, X448 |
| Quantum Risk Indicators | 3 | 16 | Indicators of quantum-vulnerable use |
| OT Security | 3 | 26 | OPC UA policies, industrial protocol security |

## View a category

Select a category card to list its items with **Category**, **Sub Category**, **Item** and **Actions** (**Edit**, **Delete**).

![Cipher suites category](../assets/img/admin-guide/settings--algorithm-category.png)

## Add an item

Add an item when scans report something the catalogue does not know yet — it then shows as **UNSPECIFIED** in reports.

1. Select **Add Algorithm Standards**.

    ![Add Algorithm Standards](../assets/img/admin-guide/settings--algorithm-add.png)

2. Select **Add Standard**.
3. Select the **Category** and **Sub Category**.
4. Enter the **Item** name exactly as the scanners report it — for example a cipher suite's OpenSSL name such as `ECDHE-RSA-AES128-SHA` — and, if asked, its **Item Value**.
5. Select **Save Algorithm Standards**.

Then open your [scoring profile](scoring_profiles.md) and give the new item a severity and weight, so it affects scores.

## Edit or delete an item

Open the category, find the item, then select **Edit** to rename it or **Delete** (**Delete Item**) to remove it.

!!! warning
    Deleting an item removes it from scoring and compliance. Findings that match it will no longer be rated, and compliance profiles that required it lose that requirement.
