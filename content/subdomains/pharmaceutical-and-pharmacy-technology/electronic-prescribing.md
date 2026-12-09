---
id: d25-s1
summary: Electronic prescribing replaces paper and fax prescriptions with structured, authenticated messages exchanged between prescriber systems, pharmacies and benefit managers, adding coverage checks and medication history at the point of ordering.
technologyIds: [tech-distributed-systems, tech-natural-language-processing, tech-machine-learning]
relatedSubdomainIds: [d25-s2, d25-s3, d16-s3, d07-s3, d24-s1, d24-s2, d17-s5]
keyTerms:
  - term: NewRx
    definition: The NCPDP SCRIPT message that carries a new prescription from a prescriber's system to a pharmacy, including drug, quantity, days' supply, directions and prescriber identity.
  - term: Sig
    definition: The patient directions on a prescription (from the Latin signa), such as "take one tablet twice daily"; it may be transmitted as free text or as structured, codified elements.
  - term: Electronic prescribing of controlled substances (EPCS)
    definition: US electronic prescribing of DEA-scheduled drugs, which requires prescriber identity proofing, two-factor authentication at signing and audited, certified software.
  - term: Real-time prescription benefit
    definition: A transaction that returns patient-specific coverage, cost share and alternatives for a chosen drug and pharmacy while the prescriber is still writing the order.
  - term: CancelRx
    definition: The NCPDP SCRIPT message with which a prescriber asks a pharmacy to cancel a previously transmitted prescription, so that discontinued therapy is not dispensed.
referenceIds: [ref-d25-d27-ncpdp-standards, ref-d25-d27-dea-diversion-epcs, ref-d25-d27-bates-1995-ade]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Electronic prescribing (e-prescribing) is the computer-to-computer transmission of a prescription from the prescriber's [electronic health record](/domains/electronic-health-records) to a pharmacy, together with the supporting transactions that surround it: eligibility and formulary lookup, medication history retrieval, renewal requests, change requests and cancellations. It is the outpatient counterpart of [computerized physician order entry](/domains/electronic-health-records/computerized-physician-order-entry) and the first stage of the [electronic prescription lifecycle](/workflows/electronic-prescription-lifecycle).

## Plain-language explanation

Instead of handing you a slip of paper, your clinician picks the medicine on a screen and sends it straight to the pharmacy you choose. The computer can warn about allergies, show whether your drug plan covers the medicine and what it will cost, and show what other medicines pharmacies have recently filled for you. The pharmacy receives a typed, complete order rather than handwriting, and can send questions or refill requests back the same way.

## How it works

1. The prescriber's system checks the patient's pharmacy benefit eligibility and loads the plan's formulary.
2. As the prescriber selects a drug, [medication-safety checks](/domains/clinical-decision-support/medication-safety) run, and a real-time benefit request may return the patient's cost and covered alternatives.
3. The prescriber signs. For controlled substances in the US, signing requires two-factor authentication by an identity-proofed prescriber [[ref-d25-d27-dea-diversion-epcs]].
4. The system builds an [NCPDP SCRIPT](/standards/ncpdp-script) NewRx message and sends it through a routing network, which validates it and delivers it to the pharmacy's management system [[ref-d25-d27-ncpdp-standards]].
5. The pharmacy returns status and may later send RxRenewalRequest or RxChangeRequest messages (for example, to substitute a covered product or clarify a dose); the prescriber replies electronically. A CancelRx stops a prescription that is no longer wanted.

## Workflow and stakeholders

[Physicians](/stakeholders/physicians) and other prescribers originate orders; [pharmacists](/stakeholders/pharmacists) receive and verify them; [pharmacy benefit managers](/stakeholders/pharmacy-benefit-managers) supply eligibility, formulary and benefit data; [EHR vendors](/stakeholders/ehr-vendors) and pharmacy system vendors implement the messages; and network operators such as [Surescripts](/companies/surescripts) route them. Electronic [prior authorization](/domains/health-insurance-technology/prior-authorization) can be triggered from the same workflow when a drug needs plan approval.

## Data, algorithms and AI

The payload is structured: drug described by text plus codes ([RxNorm](/standards/rxnorm) and a representative NDC), quantity with unit of measure, days' supply, refills, substitution permission, diagnosis and sig. Most intelligence is deterministic rule checking. [Natural language processing](/technologies/natural-language-processing) is applied to convert free-text sigs into structured form and to detect mismatches between the sig and the quantity or the selected drug; [machine learning](/technologies/machine-learning) is studied for suppressing low-value interaction alerts. These remain adjuncts whose error rates must be measured locally.

## Standards and infrastructure

SCRIPT defines the message set; companion NCPDP standards cover Formulary and Benefit files and Real-Time Prescription Benefit. EHR-facing applications increasingly use [HL7 FHIR](/standards/hl7-fhir) MedicationRequest resources internally and translate to SCRIPT at the network edge. Inpatient orders use [HL7 v2](/standards/hl7-v2) pharmacy messages instead.

## Regulation, privacy and risk

In the US, CMS names specific SCRIPT versions for Medicare Part D e-prescribing and federal law requires most Part D controlled-substance prescriptions to be sent electronically, while many states have their own e-prescribing mandates; version requirements and compliance dates change, so they should be confirmed against current rules. Outside these programs the standard is voluntary. E-prescribing introduces its own error types: wrong-patient or wrong-drug selection from pick lists, default values that do not fit, and conflicting free-text notes. Medication history retrieval is governed by the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule).

## Limitations and challenges

Early evidence that most preventable adverse drug events begin at ordering motivated e-prescribing [[ref-d25-d27-bates-1995-ade]], but legibility is only one part of safety. Cancellation messages are not universally supported, so discontinued drugs may still be dispensed. Formulary files can be stale. Alert fatigue leads to habitual overrides.

## Economics and adoption

Value accrues unevenly: pharmacies save transcription and call-back effort, plans gain formulary adherence, and prescribers bear much of the workflow cost. Network transaction fees are typically paid by pharmacies and PBMs rather than prescribers.

## Research directions

Fully structured sigs, indication-based prescribing, FHIR-native benefit checks, and evaluation of [large language model](/technologies/large-language-models) assistants for drafting or checking orders under human review.

## Practical example

Hypothetical example: a synthetic clinic patient is prescribed an inhaler. The real-time benefit response shows the chosen brand is non-formulary with a high copay and lists a covered equivalent. The prescriber switches, signs and transmits a NewRx. Two days later the dose is changed; the system sends a CancelRx for the first prescription and a new NewRx, so the pharmacy's profile matches the chart.
