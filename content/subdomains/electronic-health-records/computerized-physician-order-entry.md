---
id: d16-s3
summary: Computerized physician order entry (CPOE) is the direct electronic entry of medication, laboratory, imaging and other orders by clinicians, with automated checking and routing to the departments that fulfil them.
technologyIds: [tech-machine-learning, tech-semantic-reasoning, tech-distributed-systems]
relatedSubdomainIds: [d16-s1, d16-s2, d07-s3, d07-s2, d25-s1, d25-s2, d06-s4, d11-s4, d17-s2]
keyTerms:
  - term: Order set
    definition: A predefined group of related orders for a condition or procedure, such as admission for pneumonia, that a clinician can review and sign together to promote consistent, evidence-based care.
  - term: Order sentence
    definition: A pre-built combination of dose, route, frequency and duration for a medication that the prescriber selects rather than composing each field separately.
  - term: Barcode medication administration (BCMA)
    definition: A bedside process in which the nurse scans the patient's wristband and the medication so that the system can confirm the right patient, drug, dose, route and time before documenting administration.
  - term: Closed-loop order management
    definition: An approach in which every order is tracked from entry through verification, fulfilment, result or administration and acknowledgement, so that no step can be silently skipped.
  - term: Interruptive alert
    definition: A decision-support warning that halts the ordering workflow and requires the clinician to cancel, change or explicitly override the order before continuing.
referenceIds:
  - ref-d16-d18-bates-1998-cpoe
  - ref-d16-d18-koppel-2005-cpoe-errors
  - ref-d16-d18-onc-safer-guides
  - ref-d16-d18-hl7-cds-hooks
  - ref-d16-d18-hl7-v2-standard
reviewStatus: ai-drafted-unreviewed
---
## Overview

Computerized physician order entry (CPOE), also called computerized provider order entry because nurse practitioners, physician assistants and others also place orders, replaces handwritten and verbal orders with structured electronic ones. Its value comes from three properties: orders are legible and complete, they can be checked by software before they take effect, and they are transmitted instantly to the pharmacy, laboratory or imaging department.

## Plain-language explanation

Instead of scribbling "amoxicillin 500 three times a day" on a paper chart for someone else to decipher, the clinician picks the medicine from a list on screen. The computer fills in standard doses, warns if the patient is allergic or is already taking something that clashes, and sends the order straight to the pharmacy. The same happens for blood tests and scans.

## How it works

An order passes through a defined lifecycle:

1. **Entry.** The clinician searches a catalogue or opens an order set and selects order sentences.
2. **Checking.** Rules compare the order with the allergy list, active medications, weight, age, renal function and duplicate orders. See [medication safety](/domains/clinical-decision-support/medication-safety).
3. **Signature.** The order is signed, or co-signed if entered by a student or as a verbal order.
4. **Routing.** The order is transmitted to the fulfilling system, traditionally as an [HL7 v2](/domains/healthcare-interoperability/hl7-v2) order message [[ref-d16-d18-hl7-v2-standard]]; outpatient prescriptions go to pharmacies using [NCPDP SCRIPT](/standards/ncpdp-script).
5. **Fulfilment.** A pharmacist verifies and dispenses; the laboratory collects and analyzes a specimen; radiology schedules and performs the study.
6. **Completion.** Medication administration is documented, often with barcode scanning, or a result returns and is routed to the ordering clinician for acknowledgement.

Each status change is recorded, which is what makes the loop "closed".

## Workflow and stakeholders

[Physicians](/stakeholders/physicians) and other prescribers enter orders. [Pharmacists](/stakeholders/pharmacists) verify medication orders and maintain the drug catalogue and dose rules. [Nurses](/stakeholders/nurses) act on orders and document administration. Laboratory and imaging staff fulfil diagnostic orders, as described in the [laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle) and [medical imaging lifecycle](/workflows/medical-imaging-lifecycle). Order-set content is governed by clinical committees.

## Data, algorithms and AI

Most order checking is rule-based, drawing on commercial or locally maintained drug knowledge bases. Research and some deployed systems use [machine learning](/technologies/machine-learning) to suppress low-value alerts or flag orders that are unusual for a patient's context; the evidence for these approaches is less mature than for basic checks. External decision-support services can be invoked at order time using the CDS Hooks specification, which defines hooks such as order selection and order signing at which an EHR calls a remote service [[ref-d16-d18-hl7-cds-hooks]].

## Standards and infrastructure

Medications are coded in [RxNorm](/standards/rxnorm) and laboratory tests in [LOINC](/standards/loinc) so that orders and results can be matched across systems. In [HL7 FHIR](/domains/healthcare-interoperability/hl7-fhir), orders are represented by MedicationRequest and ServiceRequest resources. Integration with [smart infusion systems](/domains/medical-devices/smart-infusion-systems) can carry infusion parameters from the order to the pump.

## Regulation, privacy and risk

Whether a decision-support function within order entry falls under medical device oversight in the US depends on criteria discussed in the [FDA clinical decision support guidance](/regulations/fda-cds-guidance). The SAFER Guides include a self-assessment guide specifically for CPOE with decision support [[ref-d16-d18-onc-safer-guides]].

## Limitations and challenges

The evidence is two-sided. In a before-after study at a large tertiary hospital, non-intercepted serious medication errors fell by 55% after CPOE was introduced [[ref-d16-d18-bates-1998-cpoe]]. A later mixed-methods study at a teaching hospital found that a widely used CPOE system facilitated 22 types of medication error risk, including fragmented medication displays and inflexible ordering formats [[ref-d16-d18-koppel-2005-cpoe-errors]]. Both studies were single-site, and results depend on the specific system and configuration. Recurrent problems include alert fatigue, selecting the wrong patient or an adjacent item in a list, default values accepted without review, and free-text instructions that contradict structured fields.

## Practical example

Hypothetical example: A prescriber orders an anticoagulant for a synthetic patient whose most recent creatinine clearance is low. The dose-range rule fires an interruptive alert suggesting a renal dose adjustment. The prescriber accepts the adjusted order sentence, the pharmacist verifies it, and at the bedside the nurse's scan confirms the patient and product before administration is recorded.
