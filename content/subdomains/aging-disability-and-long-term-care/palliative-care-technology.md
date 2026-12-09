---
id: d28-s4
summary: Palliative care technology supports symptom relief, prognosis-aware decision making, advance care planning and hospice operations for people living with serious or life-limiting illness.
technologyIds: [tech-survival-analysis, tech-machine-learning, tech-natural-language-processing, tech-large-language-models, tech-uncertainty-quantification]
relatedSubdomainIds: [d28-s2, d28-s5, d28-s3, d09-s1, d07-s4, d10-s1, d08-s4, d16-s5, d30-s3]
keyTerms:
  - term: Palliative care
    definition: Specialized care focused on relief of symptoms and stress and on quality of life for people with serious illness, which can be given alongside curative treatment.
  - term: Hospice
    definition: A programme of comfort-focused, interdisciplinary care for people judged to be near the end of life who choose to forgo curative treatment of their terminal illness.
  - term: Advance care planning
    definition: A process in which a person reflects on and communicates their values and preferences for future medical care in case they later cannot speak for themselves.
  - term: Portable medical order
    definition: A clinician-signed order set, known in many US states as POLST, that records a seriously ill person's treatment wishes in a form emergency responders can follow.
  - term: Goals-of-care conversation
    definition: A structured discussion between clinicians, a patient and family about prognosis, priorities and which treatments fit those priorities.
referenceIds:
  - ref-d28-d30-temel-2010-early-palliative
  - ref-d28-d30-iom-2015-dying-in-america
  - ref-d28-d30-cms-hospice
  - ref-d28-d30-pacio-project
  - ref-d28-d30-obermeyer-2019-bias
reviewStatus: ai-drafted-unreviewed
---
## Overview

Palliative care addresses pain, breathlessness, nausea, anxiety and the practical and spiritual burdens of serious illness, for patients and families, at any stage of disease. Hospice is the form it takes near the end of life. A widely cited randomized trial in people with newly diagnosed metastatic non-small-cell lung cancer found that adding early palliative care to standard oncology care improved quality of life and mood; the group also had longer median survival, although the trial was conducted at a single centre [[ref-d28-d30-temel-2010-early-palliative]]. A US Institute of Medicine report subsequently called for better advance care planning, clinician communication and coordinated services near the end of life [[ref-d28-d30-iom-2015-dying-in-america]]. Technology plays a supporting role: identifying who might benefit, recording and transmitting preferences, tracking symptoms, and running hospice operations.

## Plain-language explanation

When an illness cannot be cured, good care means controlling symptoms, being honest about what lies ahead and making sure treatment matches what the person wants. That depends on conversations, not machines. But tools help: a reminder that prompts a doctor to have the conversation, a place in the record where everyone can find the person's wishes at 3 a.m., a phone app where a patient reports pain so a nurse can adjust medicines, and video visits so a frail person does not have to travel.

## How it works

- **Identification.** Trigger criteria or predictive models flag patients with high symptom burden or limited prognosis for a palliative consultation.
- **Assessment.** Standardized symptom scales and functional scores are recorded repeatedly, increasingly as electronic patient-reported outcomes.
- **Advance care planning documentation.** Preferences, surrogate decision makers and portable medical orders are stored where they can be retrieved across settings.
- **Hospice enrolment and operations.** In US Medicare, a physician certifies a prognosis of six months or less if the illness runs its normal course and the patient elects the benefit; an interdisciplinary team then delivers care at one of four defined levels (routine home care, continuous home care, inpatient respite and general inpatient care) [[ref-d28-d30-cms-hospice]].
- **Tele-palliative care.** Video and telephone visits extend scarce specialists to homes and rural areas (see [telemedicine](/domains/virtual-healthcare/telemedicine)).
- **Bereavement support** for families after death.

## Workflow and stakeholders

Palliative teams include physicians, nurses, social workers, chaplains and pharmacists, working with oncologists, cardiologists and primary care. [Hospice organizations](/stakeholders/hospice-organizations) coordinate nurses, aides, volunteers, durable medical equipment and medications delivered to the home. Family [caregivers](/stakeholders/patients-and-caregivers) administer most doses and observe most symptoms, so tools for them are clinical tools in practice (see [caregiver coordination](/domains/aging-disability-and-long-term-care/caregiver-coordination)).

## Data, algorithms and AI

Mortality prediction models built from electronic record data with [survival analysis](/technologies/survival-analysis) or [machine learning](/technologies/machine-learning) are used in some health systems to prompt clinicians toward goals-of-care conversations; the prediction is a nudge to talk, not a decision. Key cautions apply. Prognostic models are uncertain for individuals and should communicate that [uncertainty](/technologies/uncertainty-quantification). Models that use proxies such as cost or utilization can encode inequities in access, as shown for a population-health algorithm in a prominent study [[ref-d28-d30-obermeyer-2019-bias]]. [Natural language processing](/technologies/natural-language-processing) is used to find documented care preferences in free-text notes and to measure whether conversations occurred. These uses fall under the considerations in [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance).

## Standards and infrastructure

Advance directive documents and portable orders are often scanned images, which makes them hard to find. The PACIO community has published an [HL7 FHIR](/standards/hl7-fhir) implementation guide for advance directive interoperability so that structured preferences can travel with the patient [[ref-d28-d30-pacio-project]]. Some US states operate registries for portable medical orders. [Clinical summarization](/domains/clinical-documentation/clinical-summarization) and [longitudinal records](/domains/electronic-health-records/longitudinal-patient-records) help new clinicians grasp a long history quickly.

## Regulation, privacy and risk

Rules on advance directives, surrogate decision making and portable orders are set by states or countries and vary. Hospices certified by Medicare must meet conditions of participation and report quality data. Opioids used for symptom control are controlled substances with special prescribing and disposal rules (see [electronic prescribing](/domains/pharmaceutical-and-pharmacy-technology/electronic-prescribing)). Prognostic predictions are highly sensitive; who sees them, and how they are explained, needs deliberate policy. Nothing here is medical or legal advice.

## Limitations and challenges

- Preferences change over time and documents go stale.
- Prediction does not ensure a good conversation; clinicians need time and training.
- Symptom apps depend on patients well enough to use them or on caregivers.
- Late referral remains common, limiting benefit.

## Economics and adoption

US hospice is paid mainly per day at rates set by level of care, which rewards efficient home-based operations and places financial risk for medications and equipment on the hospice. Palliative care outside hospice is paid through ordinary professional billing and is often subsidized by health systems on the basis of avoided unwanted hospital use.

## Research directions

Trials of model-triggered conversations with patient-centred outcomes, fair and calibrated prognostic models, conversational tools that prepare patients for discussions, and reliable cross-setting retrieval of preferences in emergencies.

## Practical example

Hypothetical example: an invented patient with advanced heart failure is flagged by a fictional health system's model after a third admission. The flag prompts her cardiologist to request a palliative consultation. The team documents that she prioritizes being at home, records a portable medical order, and sets up weekly video visits and a symptom diary. When breathlessness worsens months later, she enrols in hospice at home rather than returning to hospital. All details are synthetic.
