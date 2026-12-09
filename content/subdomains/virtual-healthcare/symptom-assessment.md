---
id: d10-s4
summary: Symptom assessment tools collect patient-reported symptoms through adaptive questioning and return possible causes or, more usefully, a triage recommendation about how urgently and where to seek care.
technologyIds: [tech-bayesian-modeling, tech-large-language-models, tech-natural-language-processing, tech-knowledge-graphs, tech-uncertainty-quantification]
relatedSubdomainIds: [d10-s1, d07-s1, d07-s4, d14-s2, d19-s1, d27-s4, d30-s3, d16-s4]
keyTerms:
  - term: Triage disposition
    definition: The recommended level and urgency of care resulting from a triage assessment, such as self-care, a routine appointment, same-day care or emergency services.
  - term: Under-triage
    definition: Assigning a lower urgency than the patient's condition warrants, which risks delayed treatment; the opposite error, over-triage, sends people to more intensive care than needed.
  - term: Clinical vignette
    definition: A short standardized description of a patient case with a known correct diagnosis and urgency, used to test symptom checkers and clinicians under comparable conditions.
  - term: Red-flag symptom
    definition: A symptom or combination of findings that signals possible serious illness and should trigger urgent escalation regardless of the most likely benign explanation.
referenceIds:
  - ref-d10-d12-semigran-2015-symptom-checkers
  - ref-d10-d12-fda-device-software-functions
  - ref-d10-d12-imdrf-samd-risk-framework
  - ref-d10-d12-fda-general-wellness
reviewStatus: ai-drafted-unreviewed
---
## Overview

Symptom assessment software — often called a symptom checker — is the front door of many virtual care services. It serves two related but different functions: suggesting what might be wrong (a differential) and advising what to do next (triage). Health systems and insurers deploy it mainly for the second purpose, to route demand between self-care, [telemedicine](/domains/virtual-healthcare/telemedicine), clinics and emergency departments. Telephone nurse triage using written protocols is the long-standing human-delivered counterpart.

## Plain-language explanation

You type or tap in what is bothering you, and the tool asks follow-up questions much as a nurse on an advice line would: how long, how severe, anything else going on. At the end it gives a suggestion such as "this can usually be managed at home", "book an appointment in the next few days", or "seek emergency care now". It is not a diagnosis; it is a structured way to decide on the next step.

## How it works

Three design families exist, often combined:

- **Rule-based protocols.** Decision trees written by clinicians. Each chief complaint has an ordered list of questions; red-flag answers stop the interview and escalate. Behaviour is transparent and auditable but coverage is limited to authored pathways.
- **Probabilistic models.** A knowledge base links conditions to symptoms with prior and conditional probabilities. The engine updates the probability of each condition as answers arrive and chooses the next question that is expected to discriminate best — an application of [Bayesian modeling](/technologies/bayesian-modeling). Triage is derived from the likelihood and seriousness of candidate conditions.
- **Language-model interviews.** [Large language models](/technologies/large-language-models) conduct free-text conversations and summarize findings. They handle varied wording well but can produce plausible errors, so deployments typically constrain them with protocols and safety rules.

A safety layer screens for red flags (for example, chest pain with breathlessness) before any other logic, and thresholds are deliberately set to favour over-triage.

## Workflow and stakeholders

Patients reach the tool through a [patient portal](/domains/electronic-health-records/patient-portals), insurer app or health-system website. The output can pre-populate intake for the clinician, book an appointment, or connect to a nurse line. [Commercial insurers](/stakeholders/commercial-insurers), [hospitals](/stakeholders/hospitals) and [digital health companies](/stakeholders/digital-health-companies) are the main deployers; [nurses](/stakeholders/nurses) often review escalated cases.

## Data, algorithms and AI

Inputs are age, sex, symptoms, duration, risk factors and sometimes record data. Evaluation usually relies on clinical vignettes. A widely cited audit tested 23 publicly available symptom checkers on 45 standardized vignettes and found the correct diagnosis listed first in 34% of evaluations and appropriate triage advice in 57%, with triage tending to be risk-averse (published 2015) [[ref-d10-d12-semigran-2015-symptom-checkers]]. Performance of individual products varied widely, and vignette results do not directly measure real-world outcomes. Calibration and [uncertainty quantification](/technologies/uncertainty-quantification) matter because a confident wrong answer is the most dangerous failure. The same reasoning methods appear, with clinician users, in [differential diagnosis](/domains/clinical-decision-support/differential-diagnosis) support.

## Standards and infrastructure

Knowledge bases map symptoms and conditions to [SNOMED CT](/standards/snomed-ct) and [ICD-10-CM](/standards/icd-10-cm) and draw on [medical ontologies](/domains/biomedical-knowledge-engineering/medical-ontologies). Results can be written to the record as [HL7 FHIR](/standards/hl7-fhir) QuestionnaireResponse and Observation resources.

## Regulation, privacy and risk

Regulatory status depends on intended use. A tool that only offers general health information sits near the wellness end of the spectrum [[ref-d10-d12-fda-general-wellness]]; one that claims to diagnose or to triage specific patients toward or away from urgent care may be device software. Under the International Medical Device Regulators Forum framework, software that drives clinical management in serious situations falls in a higher risk category than software that merely informs [[ref-d10-d12-imdrf-samd-risk-framework]]. FDA's policy describes which software functions it treats as devices and where it exercises enforcement discretion [[ref-d10-d12-fda-device-software-functions]]; in the EU many such tools are classified under the [Medical Device Regulation](/regulations/eu-mdr). Symptom data entered into consumer apps may fall outside HIPAA (US), making privacy terms important.

## Limitations and challenges

Patients describe symptoms inconsistently; the tool cannot observe the patient; rare but serious conditions are easy to miss; and over-triage can increase rather than reduce demand. Accuracy may differ across age groups, languages and populations underrepresented in the knowledge base.

## Economics and adoption

Deployers seek lower call-centre volume and better routing. Benefits depend on whether users follow the advice and whether advice is appropriately calibrated; robust evidence of system-level savings is limited.

## Research directions

Prospective real-world evaluation, safe integration of generative models, fairness auditing, and [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance) for patient-facing tools.

## Practical example

Hypothetical example: a synthetic user reports a sore throat for two days. The tool asks about fever, difficulty swallowing saliva and breathing. Because she reports no red flags, it suggests self-care with a video visit if symptoms persist — and states clearly when to seek urgent help.
