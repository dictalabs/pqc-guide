# How Scores Are Calculated

QuantumShield uses two main scores and one check. Each answers a different question, so do not compare them with each other.

| Measure | Question it answers | Scale | Better when |
|---|---|---|---|
| **PQC Readiness Score** | How does the cryptography we found rate against our scoring profile? | 0–10 (PCAP: 0–8) | Higher |
| **Asset risk score** | Which asset should we fix first? | 0–100 | Lower |
| **HNDL check** | Could traffic recorded today be decrypted while the data is still sensitive? | At risk, not at risk or not applicable | Not at risk |

!!! warning "A score is not a migration percentage"
    A score of 8 out of 10 does not mean that 80% of your migration is complete. Strong classical cryptography also earns points, so a high score does not prove that a system uses post-quantum cryptography. The score is a guide, not a certification.

## PQC Readiness Score

### Step 1: Match each item to a rule

The platform compares the algorithms, protocol versions and key sizes it finds with the rules in the **default** [scoring profile](settings/scoring_profiles.md). Each rule gives a score from 0 to 10.

Each rule counts **once** in each calculation, even if several items match it. Items without a matching rule are not counted.

### Step 2: Calculate the average

The score is the simple average of the matching rule scores:

> **Score = total of the matching rule scores ÷ number of matching rules**

### Step 3: Combine the results

How results are combined depends on the source:

| Source | How the score is calculated |
|---|---|
| **Standard scan** | The average of the available scores for the main TLS service, SSH and StartTLS. Additional TLS services and IPsec are not part of this score, so review their results separately. |
| **OT-safe scan** | The average of the services that could be scored. |
| **Source code** | The average of the matching rules. If several rules match one finding, the lowest score is used. If hard-coded keys or non-random IVs are found, the score cannot be higher than **6**. If nothing else could be scored, it is **6**. |
| **PCAP** | Each 0–10 result is converted to a 0–8 scale (multiplied by 0.8). The score is the average of the sessions that could be scored. |
| **Artifacts and hosts** | The average of the matching rules for the cryptography found. |

If nothing matches a rule, there is no score (for example, `N/A`). **No score does not mean the system is safe.** The source code limit of 6 above is the exception: it can give a score when no algorithm matches.

### Example: standard scan

The rule scores below are examples. Your profile may use different values.

| Service | Matching rule scores | Service score |
|---|---|---|
| Main TLS service | 10, 10, 9, 4 | (10 + 10 + 9 + 4) ÷ 4 = **8.25** |
| SSH | 8, 8, 4 | (8 + 8 + 4) ÷ 3 = **6.67** |
| StartTLS | Not found | Not included |

**Overall score:** (8.25 + 6.67) ÷ 2 = **7.46**, which is grade **B**.

The average can hide a serious weakness. Here, the TLS score is above 8 even though one item scored 4. Always review the [findings](findings.md) as well as the score.

### Grades

Standard scan reports use these grades:

| Grade | Score |
|---|---|
| **A+** | 9 or higher |
| **A** | 8 to below 9 |
| **B** | 7 to below 8 |
| **C** | 6 to below 7 |
| **D** | 4 to below 6 |
| **F** | Below 4 |

### Dashboard score

The [Dashboard](dashboard.md) score is the average of all completed network and OT scans that have a score in the selected period.

- **Repeat scans count each time.** If you scan one target five times, all five scans are included.
- **Other sources are not included:** source code, PCAP, artifact and host scores. Imported CBOMs do not have a PQC Readiness Score.
- **The readiness bands are score ranges:** **Quantum-Ready** is 8 or higher, **Transition-Ready** is 5 to below 8, and **Critical Risk** is below 5. They do not prove which algorithms a system uses. **Critical Risk** is a score band, not an asset risk score.
- **The bands may not add up to 100%.** Scans without a score are part of the total, but not part of any band.
- **No completed scans:** the Dashboard shows a notice and a score of zero. This means there is nothing to score, not that your systems scored zero.

To compare results over time, use the same targets, scan settings, time range and scoring profile.

## Asset risk score

The asset risk score shows what to fix first. Only findings with the status **Open** or **In progress** count.

### Step 1: Score the findings

Start with the points for the **most severe** finding:

| Most severe finding | Points |
|---|---|
| Critical | 40 |
| High | 25 |
| Medium | 10 |
| Low | 3 |

Then add up to 30 points for the **number** of findings. Each critical finding counts as 10, high as 6, medium as 3 and low as 1:

> **Extra points = 30 × (1 − e<sup>−total ÷ 100</sup>)**

This limit stops a large number of low findings from outranking a critical one **before business context is applied**.

### Step 2: Add the business context

Multiply the result by each value that applies:

| Context | Multiply by |
|---|---|
| Criticality: low / medium / high / critical | 0.6 / 1.0 / 1.3 / 1.6 |
| Internet facing | 1.25 |
| HNDL at risk | 1.2 |

The result is rounded to a whole number, up to a maximum of **100**. An asset with no open or in-progress findings scores **0**, even if it is **HNDL at risk**. Check both.

### Example: customer portal

The portal has 1 critical, 2 high, 1 medium and 2 low findings. It has **high** criticality, is **internet facing** and is **HNDL at risk**.

1. **Most severe finding:** critical = **40**.
2. **Total for the number of findings:** 10 + 12 + 3 + 2 = **27**.
3. **Extra points:** 30 × (1 − e<sup>−0.27</sup>) ≈ **7.1**.
4. **Findings score:** 40 + 7.1 = **47.1**.
5. **Business context:** 1.3 × 1.25 × 1.2 = **1.95**.
6. **Asset risk score:** 47.1 × 1.95 ≈ **92 out of 100**.

You can update the business context in [Assets](assets.md#edit-asset-context).

## HNDL check

**Harvest now, decrypt later (HNDL)** means that someone records encrypted traffic today to decrypt it when a capable quantum computer is available.

An asset is **at risk** when **both** of these are true:

1. Its latest network or OT scan found at least one connection type that uses only classical key exchange.
2. The data must stay confidential for long enough:

> **Data lifetime + years to migrate > years left until the quantum threat year**

If the data lifetime is unknown, the second condition is treated as true. If the latest scan found no TLS, SSH or IPsec key exchange to check, the result is **not applicable**, not proof that the asset is safe.

### Example

In 2026, with a quantum threat year of **2030** and **2** years to migrate, there are 4 years left. Both systems below use only classical key exchange:

| System | Data lifetime | Calculation | Result |
|---|---|---|---|
| Customer portal | 7 years | 7 + 2 = 9, which is more than 4 | **At risk** |
| Public website | 1 year | 1 + 2 = 3, which is not more than 4 | **Not at risk** |

2030 and 2 years are the default planning assumptions, not a prediction. Agree the values with your risk team, then set them in [Assets](assets.md#change-the-assumptions).

## Explain a score to an auditor

Keep these together:

- the scan report, its date and the systems covered;
- the scoring profile and any changes made to it;
- the findings, including the reasons for accepted risks and false positives;
- the asset context and HNDL assumptions used;
- anything not scanned or not scored.

## Next step

Review the rules in [Protocol & Scoring](settings/scoring_profiles.md), then start with the highest-risk systems in [Assets](assets.md).
