---
id: d14-s2
summary: Emergency triage sorts arriving patients by clinical urgency using structured acuity scales, with tracking systems and increasingly machine-learning tools supporting nurses in deciding who must be seen first when demand exceeds capacity.
technologyIds: [tech-machine-learning, tech-natural-language-processing, tech-operations-research, tech-time-series-forecasting, tech-large-language-models]
relatedSubdomainIds: [d14-s3, d14-s4, d14-s1, d10-s4, d07-s1, d07-s4, d21-s2, d21-s4, d15-s3, d06-s1]
keyTerms:
  - term: Emergency Severity Index (ESI)
    definition: A five-level emergency department triage algorithm, widely used in the United States, that ranks patients from level 1 (needs immediate life-saving intervention) to level 5 using acuity and expected resource needs.
  - term: Under-triage
    definition: Assignment of a patient to a lower urgency category than their condition warrants, risking dangerous delay in care.
  - term: Over-triage
    definition: Assignment of a patient to a higher urgency category than needed, which consumes scarce high-acuity capacity and can delay care for others.
  - term: Left without being seen
    definition: A patient who registers at an emergency department but leaves before evaluation by a clinician, commonly used as an indicator of crowding and access problems.
  - term: Mass-casualty triage
    definition: Rapid sorting of many casualties after a disaster, using simplified criteria to direct limited resources to those most likely to benefit.
referenceIds:
  - ref-d13-d15-ahrq-esi
  - ref-d13-d15-smith-2013-news
  - ref-d13-d15-johnson-2023-mimic-iv
reviewStatus: ai-drafted-unreviewed
---
## Overview

Triage is the process of deciding the order in which emergency patients are treated. It exists because emergency department (ED) demand is unscheduled and frequently exceeds immediate capacity, so "first come, first served" would be unsafe. Triage happens at several points: by telephone or app before arrival ([symptom assessment](/domains/virtual-healthcare/symptom-assessment)), by emergency medical dispatch, at the ED front door, and in disasters. This article focuses on ED triage and the technology around it.

## Plain-language explanation

When you arrive at an emergency department, a nurse asks why you came, checks your pulse, blood pressure, breathing and oxygen level, and assigns a priority. Someone with crushing chest pain or trouble breathing goes straight in; someone with a sprained ankle may wait. The nurse is not diagnosing you; they are judging how dangerous it would be for you to wait. Computer tools can help by reminding the nurse of warning signs or estimating risk from the information entered, but the decision remains a human one.

## How it works

Most systems use a five-level scale. In the Emergency Severity Index (ESI), the nurse asks in sequence: Does this patient need an immediate life-saving intervention (level 1)? Is this a high-risk situation, or is the patient confused, lethargic or in severe pain or distress (level 2)? If not, how many different resources (laboratory tests, imaging, intravenous fluids, procedures) is the patient likely to need, and are vital signs in a danger zone (levels 3 to 5) [[ref-d13-d15-ahrq-esi]]? The Manchester Triage System uses presentation-specific flowcharts with discriminators, and the Canadian and Australasian scales attach target times-to-physician to each level.

Triage data enter the ED information system, which drives a tracking board showing each patient's location, acuity, waiting time and pending results. Protocols allow nurses to start investigations (for example an ECG for chest pain within minutes of arrival) before a physician sees the patient. Patients in the waiting room are reassessed because conditions evolve.

## Workflow and stakeholders

Triage [nurses](/stakeholders/nurses) perform the assessment; emergency [physicians](/stakeholders/physicians) and advanced practitioners see patients by priority; registration staff capture demographics and insurance; charge nurses balance rooms and staff. Front-end redesigns such as a physician in triage, split-flow for low-acuity patients and direct-to-room models change where decisions are made. Downstream, [patient flow optimization](/domains/hospital-operations-intelligence/patient-flow-optimization) and inpatient [bed management](/domains/hospital-operations-intelligence/bed-management) determine whether admitted patients leave the ED or board there.

## Data, algorithms and AI

Inputs at triage are sparse: age, chief complaint (often free text), arrival mode, vital signs, brief history. Structured early warning scores built on vital signs, such as NEWS, give a physiological risk signal [[ref-d13-d15-smith-2013-news]]. [Machine learning](/technologies/machine-learning) models trained on historical visits predict outcomes such as critical care need or hospital admission, and [natural language processing](/technologies/natural-language-processing) extracts information from complaint text. Retrospective studies often report better discrimination than nurse-assigned acuity, particularly in separating the large, heterogeneous middle category, but retrospective accuracy is not proof of improved patient outcomes, and prospective evaluations are far fewer. Research datasets include the emergency department module of [MIMIC-IV](/data-sources#ds-mimic-iv) [[ref-d13-d15-johnson-2023-mimic-iv]]. Arrival forecasting ([capacity forecasting](/domains/hospital-operations-intelligence/capacity-forecasting)) supports staffing.

A specific risk is that models trained on historical triage decisions or on outcomes shaped by unequal care can reproduce those inequities; evaluation should include performance by age, sex, language and race or ethnicity.

## Standards and infrastructure

ED systems are usually modules of the hospital [EHR platform](/domains/electronic-health-records/ehr-platforms). Chief complaints and findings may be coded with [SNOMED CT](/standards/snomed-ct), vital signs with [LOINC](/standards/loinc), and data exchanged with EMS and other hospitals using [HL7 v2](/standards/hl7-v2) or [HL7 FHIR](/standards/hl7-fhir). De-identified ED visit feeds also support [infectious disease surveillance](/domains/public-health-intelligence/infectious-disease-surveillance).

## Regulation, privacy and risk

In the United States, the Emergency Medical Treatment and Labor Act (EMTALA) requires Medicare-participating hospitals with EDs to provide a medical screening examination and stabilising treatment regardless of ability to pay; triage does not by itself satisfy the screening requirement. Triage decision-support software may be regulated as a medical device depending on its function and transparency ([FDA CDS guidance](/regulations/fda-cds-guidance)). Triage areas pose practical privacy challenges because conversations occur in semi-public spaces.

## Limitations and challenges

Triage scales show variable inter-rater reliability, and a large share of patients fall into the middle level, limiting discrimination. Atypical presentations, older adults and patients with communication barriers are at risk of under-triage. Crowding degrades triage itself: long queues delay the first assessment. Algorithmic tools can add clicks at the moment when speed matters most.

## Economics and adoption

Triage tools are typically bundled with ED information systems, so adoption follows EHR choice. The cost of triage error is asymmetric: under-triage risks harm and liability, while over-triage consumes capacity. Representative vendors of ED modules include [Epic Systems](/companies/epic-systems), [Oracle Health](/companies/oracle-health) and [MEDITECH](/companies/meditech); imaging triage tools from companies such as [Aidoc](/companies/aidoc) and [Viz.ai](/companies/viz-ai) prioritise suspected time-critical findings for radiologists and specialist teams.

## Research directions

Open questions include prospective and randomised evaluation of AI-assisted triage, fairness auditing, [large language models](/technologies/large-language-models) for summarising prior records at arrival (with attention to fabricated content), and linking triage to simulation of ED flow, as in the [hospital patient flow simulation](/simulations/hospital-patient-flow).

## Practical example

Hypothetical example: At a fictional ED on a busy evening, a synthetic 64-year-old, "Mr. H", walks in reporting indigestion and sweating. The triage nurse recognises a high-risk presentation, assigns ESI level 2, and a protocol ECG is recorded within minutes and shown to a physician. A synthetic 23-year-old with an ankle injury and normal vital signs is assigned level 4 and directed to a fast-track area.
