---
id: d07-s3
summary: Medication safety decision support checks orders, dispensing and administration for allergies, interactions, dosing errors and wrong-patient events, and must balance protection against alert fatigue.
technologyIds: [tech-knowledge-graphs, tech-machine-learning, tech-anomaly-detection, tech-natural-language-processing]
relatedSubdomainIds: [d16-s3, d25-s1, d25-s4, d11-s4, d02-s2, d07-s2, d30-s5]
keyTerms:
  - term: Adverse drug event
    definition: Harm to a patient resulting from the use of a medication, whether or not an error occurred; a preventable adverse drug event is one caused by an error.
  - term: Drug-drug interaction
    definition: A change in the effect or blood level of one medication caused by another, which may reduce benefit or increase toxicity.
  - term: Alert fatigue
    definition: Desensitization to safety warnings caused by frequent, low-value alerts, leading users to dismiss important and unimportant warnings alike.
  - term: Bar-code medication administration
    definition: A bedside process in which the nurse scans the patient's wristband and the medication so that software can verify the right patient, drug, dose, route and time.
  - term: Medication reconciliation
    definition: The process of comparing a patient's current medication list against new orders at each transition of care to resolve omissions, duplications and discrepancies.
referenceIds:
  - ref-d07-d09-bates-1998-cpoe
  - ref-d07-d09-poon-2010-barcode
  - ref-d07-d09-van-der-sijs-2006-overrides
  - ref-d07-d09-nlm-rxnorm
  - ref-d07-d09-nlm-dailymed
  - ref-d07-d09-bates-2003-ten-commandments
reviewStatus: ai-drafted-unreviewed
---
## Overview

Medication use is a multi-step process (prescribing, transcribing, dispensing, administering and monitoring) and errors can enter at each step. Medication safety support is the oldest and most widely deployed form of clinical decision support. An early controlled study found that computerized physician order entry with basic checks reduced non-intercepted serious medication errors by roughly half [[ref-d07-d09-bates-1998-cpoe]], and a later study found that bar-code verification at the bedside substantially reduced administration errors [[ref-d07-d09-poon-2010-barcode]].

## Plain-language explanation

Before a medicine reaches a patient, software quietly asks a series of questions. Is this person allergic to it? Does it clash with something else they take? Is the dose sensible for their age, weight and kidney function? Is this the right patient? When the answer is worrying, it warns the prescriber, the pharmacist or the nurse. The difficulty is that if it warns too often, people stop reading the warnings.

## How it works

Checks are layered across the [electronic prescription lifecycle](/workflows/electronic-prescription-lifecycle):

1. **At ordering**, the [CPOE](/domains/electronic-health-records/computerized-physician-order-entry) module compares the order with the allergy list, active medications, laboratory values and patient characteristics using a commercial or locally curated drug-knowledge base. Typical checks cover allergy and cross-sensitivity, drug-drug interactions, duplicate therapy, dose range, renal and hepatic adjustment, pregnancy and age cautions.
2. **At pharmacist verification**, the same logic reruns with pharmacy-specific rules, and the [pharmacist](/stakeholders/pharmacists) resolves flags with the prescriber.
3. **At dispensing**, automated cabinets and robots restrict access and verify product bar codes.
4. **At administration**, bar-code scanning against the electronic medication administration record checks patient, drug, dose, route and time; [smart infusion pumps](/domains/medical-devices/smart-infusion-systems) enforce dose-rate limits from a drug library.

{{diagram:infusion-pump}}

Each alert has a severity tier. Hard stops block the order; soft stops require an override reason; passive notices merely display.

## Workflow and stakeholders

Pharmacy and therapeutics committees decide which interactions deserve interruptive alerts. [Nurses](/stakeholders/nurses) are the last checkpoint. Outside hospitals, [electronic prescribing](/domains/pharmaceutical-and-pharmacy-technology/electronic-prescribing) networks and [retail pharmacies](/stakeholders/retail-and-specialty-pharmacies) run their own checks against dispensing history, which may include drugs prescribed elsewhere.

## Data, algorithms and AI

Most checks are deterministic rules over a knowledge base keyed to normalized drug concepts. [RxNorm](/standards/rxnorm) provides normalized names and identifiers that link the vocabularies of different drug-knowledge vendors [[ref-d07-d09-nlm-rxnorm]]; structured product labeling is published through DailyMed [[ref-d07-d09-nlm-dailymed]]. [Machine learning](/technologies/machine-learning) is being studied for two purposes: outlier detection that flags orders unusual for a given patient context (catching errors that no rule anticipates), and alert filtering that predicts which alerts will be overridden as irrelevant. [Pharmacogenomics](/domains/genomics-and-precision-medicine/pharmacogenomics) adds gene-drug checks when genotype results are stored as structured data.

## Standards and infrastructure

Prescriptions travel to pharmacies using [NCPDP SCRIPT](/standards/ncpdp-script) in the United States; within the hospital, [HL7 v2](/standards/hl7-v2) pharmacy messages and [FHIR](/standards/hl7-fhir) MedicationRequest and AllergyIntolerance resources carry the data. Allergy documentation quality is a persistent weakness: free-text allergies cannot trigger coded checks.

## Regulation, privacy and risk

Infusion pumps and their dose-error-reduction software are regulated medical devices under [FDA oversight](/regulations/fda-medical-device-oversight). Drug-interaction checking that lets a clinician review its basis has generally been treated in the US as non-device decision support. Post-market signals feed [pharmacovigilance](/domains/pharmaceutical-and-pharmacy-technology/pharmacovigilance), and internal events feed [patient safety monitoring](/domains/healthcare-regulatory-intelligence/patient-safety-monitoring).

## Limitations and challenges

Alert overload is the central problem. A 2006 review reported that drug safety alerts were overridden in 49% to 96% of cases [[ref-d07-d09-van-der-sijs-2006-overrides]]. Knowledge bases err toward inclusiveness for liability reasons, so institutions must tier and suppress alerts locally. Design principles such as preferring a change of direction over a hard stop, and asking for extra data only when essential, remain relevant [[ref-d07-d09-bates-2003-ten-commandments]]. Workarounds (scanning a bar code taped to a workstation, for instance) defeat the safeguards, and new technology can introduce new error types such as wrong selections from drop-down lists.

## Practical example

Hypothetical example: A prescriber at a fictional hospital orders an anticoagulant for a synthetic patient already taking an interacting antifungal. The system shows a soft-stop alert that names the interaction, its mechanism and a monitoring suggestion. The prescriber reduces the dose and orders more frequent blood tests; the pharmacist sees the documented response during verification, and at the bedside the nurse's scan confirms the adjusted dose matches the order.
