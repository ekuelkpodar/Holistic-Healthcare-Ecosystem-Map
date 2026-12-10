---
id: d25-s2
summary: Pharmacy management covers the software, automation and benefit transactions that pharmacies use to receive, verify, fill, bill and track prescriptions and inventory, in both community and hospital settings.
technologyIds: [tech-operations-research, tech-computer-vision, tech-time-series-forecasting, tech-robotics, tech-anomaly-detection]
relatedSubdomainIds: [d25-s1, d25-s3, d22-s1, d22-s3, d11-s4, d12-s4, d24-s1, d23-s3, d07-s3]
keyTerms:
  - term: Pharmacy management system
    definition: The core software of a pharmacy, handling prescription intake, patient profiles, clinical verification queues, labelling, inventory, claim submission and regulatory records.
  - term: Drug utilization review (DUR)
    definition: Screening of a prescription against the patient's profile and claims history for interactions, duplications, dose problems and early refills, performed by the pharmacy system and again by the benefit manager.
  - term: Automated dispensing cabinet
    definition: A locked, computer-controlled medication store on a hospital unit that releases doses against verified orders and records each access by user, patient and item.
  - term: Barcode medication administration (BCMA)
    definition: Bedside scanning of the patient's wristband and the medication package so software can confirm the right patient, drug, dose, route and time before a dose is given.
  - term: Medication reconciliation
    definition: The process of compiling the most accurate possible list of a patient's current medicines and comparing it with new orders at each care transition to resolve discrepancies.
referenceIds: [ref-d25-d27-ncpdp-standards, ref-d25-d27-ahrq-match-med-rec, ref-d25-d27-fda-dscsa, ref-d25-d27-ftc-2024-pbm-report]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Pharmacy management is the operational core of medication use: everything between receipt of an order and the moment a correct, labelled, paid-for medicine reaches a patient or nurse. It spans community (retail), mail-order, specialty and hospital pharmacy, and includes dispensing workflow, pharmacy benefit adjudication, inventory control, compounding, and the pharmacist-led task of medication reconciliation.

## Plain-language explanation

A pharmacy is part clinic, part warehouse and part billing office. Software keeps a profile of each patient's medicines, lines up prescriptions for the pharmacist to check, prints labels, orders stock before it runs out and asks the drug plan to pay. Machines can count tablets or store medicines in locked cabinets on hospital wards. The pharmacist's job is to catch problems the prescriber could not see and to make sure the patient understands the medicine.

## How it works

**Community pharmacy.** A prescription arrives by [e-prescribing](/domains/pharmaceutical-and-pharmacy-technology/electronic-prescribing). Data entry maps it to a stocked product; the system runs DUR; a claim is sent through a switch to the [pharmacy benefit manager](/stakeholders/pharmacy-benefit-managers), routed by identifiers on the patient's card. The response sets the patient's cost share or returns a reject code (prior authorization required, refill too soon, non-formulary). After filling, a barcode scan of the stock container and an image of the contents support final pharmacist verification.

**Hospital pharmacy.** Orders from [CPOE](/domains/electronic-health-records/computerized-physician-order-entry) enter a verification queue. Verified orders release doses from automated dispensing cabinets or trigger preparation in the central pharmacy, including sterile compounding in cleanrooms. Nurses scan at the bedside (BCMA), and administration is recorded in the electronic medication administration record. [Smart infusion pumps](/domains/medical-devices/smart-infusion-systems) apply drug-library limits to intravenous doses.

**Reconciliation.** At admission, transfer and discharge, pharmacy staff or clinicians gather a medication history from the patient, fill records and prior charts, then document a decision on every item [[ref-d25-d27-ahrq-match-med-rec]].

## Workflow and stakeholders

[Pharmacists](/stakeholders/pharmacists) and technicians run the workflow; [nurses](/stakeholders/nurses) administer inpatient doses; [wholesalers](/stakeholders/pharmaceutical-wholesalers-and-distributors) replenish stock, usually daily; PBMs and [insurers](/stakeholders/commercial-insurers) pay claims; [hospitals](/stakeholders/hospitals) govern formularies through pharmacy and therapeutics committees.

## Data, algorithms and AI

Dispensing history, claims, perpetual inventory and cabinet transaction logs are the main data. [Time-series forecasting](/technologies/time-series-forecasting) sets reorder points (see [inventory forecasting](/domains/healthcare-supply-chain/inventory-forecasting)); [operations research](/technologies/operations-research) balances queues and staffing; [anomaly detection](/technologies/anomaly-detection) over cabinet logs flags possible controlled-substance diversion for human review; [computer vision](/technologies/computer-vision) verifies pill appearance. Diversion analytics generate leads, not proof, and need careful governance to avoid unfair accusations.

## Standards and infrastructure

NCPDP Telecommunication carries claims and reversals; SCRIPT carries prescriptions [[ref-d25-d27-ncpdp-standards]]. Hospitals use [HL7 v2](/standards/hl7-v2) pharmacy and ADT messages between the EHR, cabinets and robots. Product barcodes carry the NDC and, under the US Drug Supply Chain Security Act, a serial number, lot and expiry that pharmacies can verify [[ref-d25-d27-fda-dscsa]].

## Regulation, privacy and risk

US pharmacies are licensed by state boards; controlled-substance records follow DEA rules; sterile compounding follows United States Pharmacopeia chapters enforced by states and accreditors. Dispensing records are protected health information under [HIPAA](/regulations/hipaa-privacy-rule). Because a claim switch outage can stop a pharmacy from billing, downtime procedures are part of [infrastructure resilience](/domains/healthcare-cybersecurity/infrastructure-resilience).

## Limitations and challenges

Workload and interruptions limit the time pharmacists spend on clinical review. Barcode workarounds defeat BCMA. Medication histories remain incomplete. Reimbursement terms set by PBMs, including post-sale adjustments, are a persistent point of dispute for independent pharmacies [[ref-d25-d27-ftc-2024-pbm-report]].

## Economics and adoption

Community pharmacy revenue depends on the spread between acquisition cost and reimbursement plus dispensing fees; automation is justified by labour savings and error reduction. Hospitals treat pharmacy as a cost centre with large drug-spend exposure, so inventory optimization and formulary management carry direct financial weight.

## Research directions

Closed-loop medication management with end-to-end item tracking, robotics for sterile compounding, pharmacist-facing summarization of long medication histories, and outcome studies of pharmacist-provided clinical services.

## Practical example

Hypothetical example: at a fictional 300-bed hospital, a pharmacist reviewing a newly admitted synthetic patient finds the fill history shows an anticoagulant not on the admission orders. The pharmacist confirms with the patient's family, contacts the admitting clinician, and the order is added with a renal dose adjustment before the first dose is due.
