---
id: d05-s1
summary: Patient recruitment and matching identifies people who satisfy a trial's inclusion and exclusion criteria, approaches them appropriately and enrols them with informed consent, increasingly by computing eligibility against electronic health record data.
technologyIds: [tech-natural-language-processing, tech-large-language-models, tech-information-retrieval, tech-machine-learning, tech-knowledge-graphs]
relatedSubdomainIds: [d05-s2, d05-s5, d16-s5, d18-s4, d19-s3, d02-s4, d09-s1]
keyTerms:
  - term: Inclusion and exclusion criteria
    definition: The protocol-defined characteristics a person must have (inclusion) and must not have (exclusion) to take part in a trial, chosen for scientific validity and participant safety.
  - term: Computable phenotype
    definition: A machine-executable definition of a clinical condition or characteristic expressed as queries over coded diagnoses, medications, laboratory results and other record data.
  - term: Screen failure
    definition: A person who consents to screening for a trial but is found not to meet eligibility criteria and is therefore not randomized or treated.
  - term: Site feasibility
    definition: The assessment of whether a research site has enough potentially eligible patients, staff and facilities to enrol and conduct a given trial.
  - term: Informed consent
    definition: The process by which a prospective participant is given understandable information about a study's purpose, procedures, risks and alternatives and voluntarily agrees to take part.
referenceIds: [ref-d04-d06-clinicaltrials-gov, ref-d04-d06-ohrp-common-rule]
reviewStatus: ai-drafted-unreviewed
---
## Overview

A trial cannot answer its question unless enough eligible people enrol, and slow enrolment is a common reason trials run late or stop early. Recruitment covers estimating how many eligible patients exist (feasibility), finding them, approaching them, obtaining informed consent and confirming eligibility at screening. "Matching" refers to the computational step of comparing a protocol's eligibility criteria with patient data — in either direction: finding patients for a trial, or finding trials for a patient. It is the entry point to the [clinical trial lifecycle](/workflows/clinical-trial-lifecycle).

## Plain-language explanation

Every study has a list of who can join: perhaps adults with a certain diagnosis who have not yet tried a particular medicine and whose kidneys work well enough. Finding those people used to mean staff reading charts one by one. Software can now scan records for likely candidates and hand a shortlist to the research team, who check the details and talk to the patient. The computer suggests; people decide, and the patient always chooses whether to take part.

## How it works

1. **Formalise criteria.** Free-text criteria ("no clinically significant cardiac disease") are decomposed into atomic conditions with concepts, values, time windows and negation. Public protocols on ClinicalTrials.gov list criteria as text [[ref-d04-d06-clinicaltrials-gov]].
2. **Map to data.** Concepts are bound to terminologies — [SNOMED CT](/standards/snomed-ct) or [ICD-10-CM](/standards/icd-10-cm) for conditions, [RxNorm](/standards/rxnorm) for drugs, [LOINC](/standards/loinc) for laboratory tests — producing a computable phenotype.
3. **Query structured data** in the record or research warehouse, often through [HL7 FHIR](/standards/hl7-fhir) interfaces or an [OMOP CDM](/standards/omop-cdm) database.
4. **Read unstructured notes.** Performance status, histology and prior-therapy details are frequently only in narrative text or reports, so [natural language processing](/technologies/natural-language-processing) or [large language models](/technologies/large-language-models) extract them, often with retrieval over the chart.
5. **Rank and review.** Candidates are scored per criterion (met / not met / unknown) and presented to coordinators with the supporting evidence.
6. **Approach, consent, screen.** A member of the care team or approved research staff contacts the patient; protocol-specified screening tests confirm eligibility.

For genomically targeted trials, matching also requires structured variant data ([personalized treatment selection](/domains/genomics-and-precision-medicine/personalized-treatment-selection)).

## Workflow and stakeholders

Sponsors and [contract research organizations](/stakeholders/contract-research-organizations) run feasibility and choose sites. Coordinators and investigators at [clinical research sites](/stakeholders/clinical-research-sites) prescreen and consent. [Institutional review boards](/stakeholders/institutional-review-boards) approve recruitment materials and methods. [Patients and caregivers](/stakeholders/patients-and-caregivers) and advocacy groups are both the audience and, increasingly, partners in outreach. Registry companies offering record-based feasibility and matching include [TriNetX](/companies/trinetx) and [Tempus](/companies/tempus) (examples, not endorsements).

## Regulation, privacy and risk

Screening records for research is a use of health information. In the US, the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) provides pathways such as reviews preparatory to research and IRB-approved waivers of authorization; the [Common Rule](/regulations/common-rule) and [FDA requirements](/regulations/fda-clinical-trial-requirements) govern consent [[ref-d04-d06-ohrp-common-rule]]. Institutional policy usually determines who may make first contact. [GDPR](/regulations/gdpr) imposes its own lawful-basis requirements in the EU. US legislation in 2022 introduced diversity action plan requirements for certain trials; implementation has been evolving and current FDA status should be checked.

## Limitations and challenges

- **Data gaps.** Records are incomplete across institutions ([longitudinal patient records](/domains/electronic-health-records/longitudinal-patient-records)), and "not documented" is not "absent".
- **Ambiguous criteria.** Many criteria require clinical judgement and cannot be fully computed.
- **Algorithm evaluation.** Published matching systems are usually assessed retrospectively against coordinator decisions; prospective evidence that they increase enrolment is more limited.
- **Equity.** Matching on record data can reproduce existing access gaps: people who are seen less often generate less data and are found less often.
- **Human factors.** Alerts to busy clinicians are easily ignored; trust, travel, time and language remain major barriers that software does not remove.

## Economics and adoption

Sponsors pay for recruitment because delays postpone results and extend fixed trial costs; sites benefit when prescreening effort falls. Adoption depends on integration with the [EHR platform](/domains/electronic-health-records/ehr-platforms) and on site research capacity.

## Research directions

Protocol-writing tools that show how each criterion shrinks the eligible pool, criterion-level explainable matching with language models, [federated](/domains/healthcare-cloud-and-computing/federated-learning) feasibility queries that leave data in place, and patient-facing trial search are being investigated.

## Practical example

Hypothetical example: A synthetic oncology trial requires a specific tumour type, one prior line of therapy, adequate kidney function and no brain metastases. A hospital's matching tool queries coded diagnoses and laboratory values, then reads pathology and imaging reports. Of 4,000 invented patients with the diagnosis, it shortlists 60, marking "brain metastases: unknown" for 12 whose imaging is older than the protocol window. A coordinator reviews the list, the treating oncologist introduces the study to 30 patients, 14 consent, and 9 pass screening.
