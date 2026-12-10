---
id: d23-s5
summary: Matching payer remittances and bank deposits to claims, posting payments and adjustments to patient accounts, detecting underpayments against contracts, and resolving credits and refunds in US provider finance.
technologyIds: [tech-anomaly-detection, tech-machine-learning, tech-distributed-systems, tech-time-series-forecasting]
relatedSubdomainIds: [d23-s1, d23-s3, d23-s4, d24-s1, d18-s3, d30-s4, d21-s5]
keyTerms:
  - term: Payment posting
    definition: Recording a payer's or patient's payment, together with contractual adjustments and transferred patient responsibility, against the specific charges on a patient account.
  - term: Contractual adjustment
    definition: The portion of a billed charge that a provider writes off because its contract with the payer sets a lower allowed amount; it may not be billed to the patient.
  - term: Reassociation
    definition: Matching an electronic funds transfer received at the bank with the corresponding electronic remittance advice, using the shared payment trace number.
  - term: Underpayment
    definition: A payment lower than the amount the payer's contract or fee schedule requires for the service as billed, identified by comparing actual payment with expected reimbursement.
  - term: Credit balance
    definition: An account on which payments and adjustments exceed charges, indicating an overpayment that must be investigated and refunded to the payer or patient.
referenceIds: [ref-d22-d24-x12-org, ref-d22-d24-caqh-core-operating-rules, ref-d22-d24-cms-administrative-simplification, ref-d22-d24-healthcare-gov-glossary]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Payment reconciliation closes the loop of [revenue cycle management](/domains/revenue-cycle-management). After a payer adjudicates claims (see [claims processing](/domains/revenue-cycle-management/claims-processing)), the provider must confirm that the money arrived, apply it to the right accounts, verify that the amount was correct under the contract, pass the right balance to the patient, and account for everything in the general ledger. The transaction standards described are **US-specific**.

## Plain-language explanation

An insurer rarely pays one claim at a time. It sends a single bank deposit covering hundreds of claims for many patients, plus a long explanation listing what it paid, reduced or refused on each. The provider has to match the deposit to the explanation, then split it across all those patient accounts. Along the way it checks whether the insurer paid what the contract promised, works out what each patient now owes, and returns any money received in error.

## How it works

**Two streams.** Payment information arrives as an [X12 835](/standards/x12-835) electronic remittance advice (ERA); the money arrives separately as an electronic funds transfer (EFT) through the banking network, or as a paper check or virtual card. Each 835 carries a trace number that also travels with the EFT, allowing reassociation [[ref-d22-d24-x12-org]]. Operating rules adopted under HIPAA govern EFT and ERA enrollment and the data that link them [[ref-d22-d24-caqh-core-operating-rules]].

**Posting.** For each claim on the 835, the system posts the payment, the contractual adjustment, and patient-responsibility amounts (deductible, coinsurance, copayment) [[ref-d22-d24-healthcare-gov-glossary]]. The basic identity for an in-network claim line is:

```
billed charge = payer payment + patient responsibility + contractual adjustment + other adjustments
```

Auto-posting handles lines that match cleanly; exceptions (unmatched claims, denials, unexpected adjustments) go to work queues. Denials flow to [denial management](/domains/revenue-cycle-management/denial-management).

**Provider-level adjustments.** Not everything on a remittance relates to a claim in that batch. Payers may recoup earlier overpayments by reducing the current payment, or add interest and incentive payments. These balance the remittance total to the deposit and must be traced to the original accounts.

**Variance analysis.** Contract-management software models each payer agreement (fee schedules, per-diem and case rates, carve-outs, stop-loss provisions) and computes expected reimbursement per claim. Actual payment minus expected gives a variance; material underpayments are disputed with the payer.

**Secondary and patient balances.** Remaining balances are billed to a secondary insurer or the patient (see [medical billing](/domains/revenue-cycle-management/medical-billing)).

**Credits and refunds.** Overpayments create credit balances that must be resolved; overpayments from US federal programs carry statutory reporting and return obligations.

**Close.** Daily cash is reconciled between the bank, the patient-accounting system and the general ledger.

## Workflow and stakeholders

Cash-posting teams, contract analysts, treasury and accounting staff share the work. Banks and lockbox services convert paper checks and explanations of benefits into images and data. Payers ([commercial insurers](/stakeholders/commercial-insurers), [government insurance programs](/stakeholders/government-insurance-programs), [third-party administrators](/stakeholders/third-party-administrators)) originate remittances; [claims clearinghouses](/stakeholders/claims-clearinghouses) deliver them. Vendors such as [Waystar](/companies/waystar) and [FinThrive](/companies/finthrive) are representative suppliers of remittance and contract-management tools.

## Data, algorithms and AI

Matching is primarily deterministic: claim control numbers, patient identifiers, service dates and amounts. Where identifiers are missing, as with scanned paper remittances, optical character recognition and fuzzy matching are used. [Anomaly detection](/technologies/anomaly-detection) and [machine learning](/technologies/machine-learning) flag systematic underpayment patterns by payer, code or contract term, and prioritize variances by recoverable amount. [Time-series forecasting](/technologies/time-series-forecasting) of collections supports cash planning; the [claims cash-flow simulation](/simulations/claims-cash-flow) illustrates the dynamics. The gain from learned models over well-maintained rules is context-dependent and not well documented in independent studies.

## Standards and infrastructure

HIPAA designates the X12 835 for remittance and an automated clearing house format for healthcare EFT [[ref-d22-d24-cms-administrative-simplification]]. Adjustment explanations use standardized group, reason and remark codes. Infrastructure comprises the patient-accounting system, clearinghouse connections, bank files, and an analytics store populated through [ETL pipelines](/domains/healthcare-data-engineering/etl-pipelines).

## Regulation, privacy and risk

Remittances contain protected health information and banking details, so the [HIPAA Security Rule](/regulations/hipaa-security-rule) and financial controls both apply. Segregation of duties (those who post cash should not also approve adjustments or refunds) is a standard safeguard against internal fraud. Payment by virtual card can carry processing fees; US rules give providers a right to request EFT instead. Retaining identified federal overpayments can create legal liability; this is not legal advice. See [healthcare auditing](/domains/healthcare-regulatory-intelligence/healthcare-auditing).

## Limitations and challenges

Contracts are complex and sometimes ambiguous, so "expected" payment is itself an estimate. Payers bundle, split or reprocess claims in ways that break one-to-one matching. Timing gaps between ERA and EFT leave unapplied cash. Paper remittances persist for some payers and for patient payments.

## Economics and adoption

Electronic remittance and funds transfer are widely adopted in the US because they cut manual posting labor. Underpayment recovery can be material but requires accurate contract modeling, which smaller practices often lack. Unresolved credit balances distort receivables and create compliance exposure.

## Research directions

Fully linked claim-to-cash data standards, automated interpretation of contract language into executable pricing rules, and real-time payment at the point of adjudication.

## Practical example

Hypothetical example: The fictional "Harborview Clinic" receives an EFT of $18,450 and an 835 with the same trace number covering 96 claims. Auto-posting applies 90 claims. Of the six exceptions, four are denials routed to the denial queue, one is a $600 recoupment of a prior overpayment that the poster traces to an account from three months earlier, and one is a claim paid at $72 where the contract model expected $95. The $23 variance matches a pattern on the same code across 40 claims, so the contract analyst files a bulk underpayment dispute. All figures are synthetic.
