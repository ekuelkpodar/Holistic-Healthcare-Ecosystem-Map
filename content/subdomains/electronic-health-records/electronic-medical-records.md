---
id: d16-s2
summary: The electronic medical record is the digital chart kept by a single practice or hospital, comprising notes, problem and medication lists, allergies, results and the audit trail that makes it a legal record of care.
technologyIds: [tech-natural-language-processing, tech-large-language-models, tech-information-retrieval]
relatedSubdomainIds: [d16-s1, d16-s5, d08-s3, d08-s5, d23-s2, d17-s1, d30-s1, d19-s5]
keyTerms:
  - term: Electronic medical record (EMR)
    definition: The digital version of the clinical chart maintained within one healthcare organization, often contrasted with an EHR, which is intended to follow the patient across organizations.
  - term: Problem list
    definition: A maintained list of a patient's active and resolved diagnoses and health concerns, ideally coded in a clinical terminology, that summarizes the patient's status for any clinician opening the chart.
  - term: SOAP note
    definition: A common progress-note structure with Subjective, Objective, Assessment and Plan sections, derived from the problem-oriented medical record tradition.
  - term: Legal medical record
    definition: The defined subset of an organization's records that it would release in response to a formal request, governed by retention, amendment and authentication policies.
  - term: Break-the-glass access
    definition: An access-control mechanism that lets a clinician open a restricted record in an emergency after stating a reason, while flagging the event for later privacy review.
referenceIds:
  - ref-d16-d18-weed-1968-pomr
  - ref-d16-d18-iom-1997-computer-based-patient-record
  - ref-d16-d18-hhs-security-rule
  - ref-d16-d18-onc-uscdi
reviewStatus: ai-drafted-unreviewed
---
## Overview

The terms EMR and EHR are often used interchangeably. Where a distinction is drawn, the electronic medical record (EMR) is the chart kept by one provider organization, while the electronic health record adds the ability to share and aggregate across organizations (see [longitudinal patient records](/domains/electronic-health-records/longitudinal-patient-records)). This article focuses on the contents and integrity of the chart itself.

## Plain-language explanation

Your medical record is the running account of your care at a particular clinic or hospital: what you told the clinician, what they found, what they concluded, what was ordered, and what happened next. It also includes lists that are kept up to date between visits, such as your allergies and current medicines, so that the next person who treats you does not start from nothing.

## How it works

A chart has two kinds of content. **Event data** are created once and then fixed: progress notes, operative reports, laboratory results, vital signs and medication administrations. **Curated lists** are maintained over time: problems and diagnoses, allergies and intolerances, medications and immunizations. Lawrence Weed's problem-oriented record, in which each note is tied to an explicit problem list, is the origin of this structure and of the SOAP note [[ref-d16-d18-weed-1968-pomr]].

Entries are authenticated by an electronic signature and time-stamped. Corrections are made by addendum or by marking an entry as erroneous, with the original retained, so that the record shows what was known at the time. Structured entries carry codes: diagnoses in [SNOMED CT](/standards/snomed-ct) or [ICD-10-CM](/standards/icd-10-cm), tests in [LOINC](/standards/loinc), drugs in [RxNorm](/standards/rxnorm). The role of these systems is explained in [medical terminology systems](/domains/biomedical-knowledge-engineering/medical-terminology-systems).

## Workflow and stakeholders

Clinicians create most content; nurses contribute assessments and flowsheets; registration staff maintain demographics; health information management professionals oversee record completeness, release of information and amendment requests. Coders read the record to assign billing codes (see [automated medical coding](/domains/revenue-cycle-management/automated-medical-coding)), which is one reason documentation is shaped by reimbursement rules as well as clinical need.

## Data, algorithms and AI

A large share of clinically important information sits in narrative text. [Natural language processing](/technologies/natural-language-processing) is used to extract problems, medications and findings from notes, and [large language models](/technologies/large-language-models) are used to draft notes and summarize charts, as described in [automated clinical notes](/domains/clinical-documentation/automated-clinical-notes). Generated text must be reviewed and signed by a responsible clinician, since errors in a signed note become part of the legal record.

## Standards and infrastructure

When chart content leaves the organization it is serialized as [C-CDA](/standards/c-cda) documents or [HL7 FHIR](/domains/healthcare-interoperability/hl7-fhir) resources such as Condition, AllergyIntolerance and MedicationRequest. In the US, the [USCDI](/standards/uscdi) lists the data classes, including clinical notes, problems, medications and allergies, that certified systems are expected to be able to exchange [[ref-d16-d18-onc-uscdi]].

## Regulation, privacy and risk

In the United States the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) governs uses and disclosures of the record, and the HIPAA Security Rule requires audit controls and access management for electronic protected health information [[ref-d16-d18-hhs-security-rule]]. Record retention periods are set largely by state law and organizational policy. Audit logs record each view and change and are reviewed for inappropriate access; see [HIPAA compliance](/domains/healthcare-regulatory-intelligence/hipaa-compliance). Other jurisdictions apply different regimes, such as the [GDPR](/regulations/gdpr) in the European Union.

## Limitations and challenges

Problem lists are frequently incomplete or cluttered with resolved items because no single clinician owns them. Copy-forward functions spread outdated statements. Templates can produce long notes in which new information is hard to find. Allergy entries often lack the reaction, which makes alerts less specific. An early and influential Institute of Medicine report anticipated that the value of computer-based records would depend on data quality and standards as much as on software [[ref-d16-d18-iom-1997-computer-based-patient-record]]. These weaknesses carry into every downstream use, which is the subject of [documentation quality](/domains/clinical-documentation/documentation-quality).

## Practical example

Hypothetical example: A synthetic patient's chart lists "penicillin allergy" with no reaction recorded. At a pre-operative visit the nurse asks about it, learns the reaction was mild nausea decades ago, and updates the entry to an intolerance with the reaction and source documented. The system keeps the earlier version in its history, and the audit log shows who changed the entry and when.
