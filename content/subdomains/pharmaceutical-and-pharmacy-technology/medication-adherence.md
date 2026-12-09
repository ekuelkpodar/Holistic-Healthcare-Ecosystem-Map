---
id: d25-s3
summary: Medication adherence is the extent to which patients take medicines as agreed with their prescriber; the field measures it from refill, device and self-report data and tests interventions to improve it.
technologyIds: [tech-machine-learning, tech-survival-analysis, tech-causal-inference, tech-reinforcement-learning]
relatedSubdomainIds: [d25-s1, d25-s2, d27-s5, d10-s5, d13-s1, d16-s4, d05-s4, d24-s5]
keyTerms:
  - term: Proportion of days covered (PDC)
    definition: A refill-based adherence measure equal to the number of days in a period on which the patient had medicine available divided by the days in the period; 0.8 is a commonly used threshold.
  - term: Primary non-adherence
    definition: Failure to fill a newly prescribed medicine at all, as distinct from stopping or skipping doses after therapy has started.
  - term: Persistence
    definition: The length of time from starting a medicine to discontinuing it, usually identified by a refill gap longer than a predefined permissible interval.
  - term: Medication possession ratio (MPR)
    definition: Total days' supply dispensed in a period divided by the days in the period; unlike PDC it can exceed 1 because overlapping early refills are counted twice.
referenceIds: [ref-d25-d27-osterberg-2005-adherence, ref-d25-d27-who-2003-adherence]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Adherence describes whether a patient's actual medicine-taking matches the agreed regimen in timing, dose and frequency. It has three phases: initiation (the first dose is taken), implementation (doses are taken as scheduled) and persistence (therapy continues). A 2003 World Health Organization report estimated that adherence to long-term therapy for chronic illness in developed countries averages about 50% [[ref-d25-d27-who-2003-adherence]]. Poor adherence weakens the real-world effectiveness of treatments proven in trials and confounds clinical decisions, because a clinician may escalate therapy that was never actually taken [[ref-d25-d27-osterberg-2005-adherence]].

## Plain-language explanation

Medicines only work if people take them. Many do not, for understandable reasons: cost, side effects, complicated schedules, forgetting, not feeling ill, or doubts about whether the medicine is needed. Pharmacies and health plans can see when refills are late, and apps or special pill bottles can record when doses are taken. The harder part is helping, which usually means fixing the specific barrier rather than sending more reminders.

## How it works

**Measurement.** No method is a gold standard [[ref-d25-d27-osterberg-2005-adherence]]. Refill-based metrics (PDC, MPR) are computed from pharmacy claims: build a day-by-day supply calendar from fill dates and days' supply, shift overlapping fills forward, and divide covered days by observed days. Electronic monitors timestamp package openings. Self-report scales are cheap but overestimate. Drug levels or biomarkers are direct but capture only recent behaviour. Smart inhalers and injector pens record actuation.

**Intervention.** Approaches include regimen simplification (once-daily dosing, fixed-dose combinations), cost reduction, synchronized refills, multi-dose packaging, pharmacist counselling, reminders, and [health coaching](/domains/consumer-and-preventive-health/health-coaching). The WHO framework groups causes into five dimensions: social and economic, health-system, condition-related, therapy-related and patient-related [[ref-d25-d27-who-2003-adherence]]. Interventions matched to the dominant barrier are more plausible than generic ones.

## Workflow and stakeholders

[Pharmacists](/stakeholders/pharmacists) see refill gaps first and run outreach and synchronization programmes. [Pharmacy benefit managers](/stakeholders/pharmacy-benefit-managers) and [managed care organizations](/stakeholders/managed-care-organizations) compute adherence measures across populations; in US Medicare, PDC-based measures for certain drug classes feed plan quality ratings, which gives plans a financial reason to act. [Pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) fund patient-support programmes. [Physicians](/stakeholders/physicians) need adherence information at the visit, ideally inside the [EHR](/domains/electronic-health-records).

## Data, algorithms and AI

Predictive models use prior adherence (the strongest predictor), copay, regimen complexity, comorbidity and demographics to rank patients for outreach. [Survival analysis](/technologies/survival-analysis) models time to discontinuation. [Causal inference](/technologies/causal-inference) methods are needed to evaluate programmes because adherent patients differ systematically from non-adherent ones (the "healthy adherer" effect), so naive comparisons overstate benefit. [Reinforcement learning](/technologies/reinforcement-learning) has been studied for personalizing reminder timing; evidence for durable effects is limited.

## Standards and infrastructure

Fill data come from NCPDP claims and from [NCPDP SCRIPT](/standards/ncpdp-script) RxFill messages, which can notify the prescriber that a prescription was or was not dispensed. [HL7 FHIR](/standards/hl7-fhir) MedicationDispense and MedicationStatement resources carry fill and patient-reported data to apps and [patient portals](/domains/electronic-health-records/patient-portals). Connected packaging and [biosensors](/domains/wearables-and-remote-monitoring/biosensors) feed device data.

## Regulation, privacy and risk

Adherence outreach uses protected health information and, in the US, must fit [HIPAA](/regulations/hipaa-privacy-rule) rules on treatment communications versus marketing, particularly when manufacturers fund it. Apps that only remind are generally low risk, whereas software that adjusts dosing may be regulated as a [medical device](/regulations/samd). Monitoring can feel like surveillance and damage trust if introduced without consent.

## Limitations and challenges

A fill is not ingestion; cash purchases and samples are invisible to claims; a PDC of 0.8 is a convention, not a clinically validated threshold for every drug. Intentional non-adherence (a reasoned decision to stop) needs conversation, not reminders. Many trials of adherence interventions show small or short-lived effects.

## Economics and adoption

Payers invest where quality measures or downstream costs reward it. Manufacturers benefit directly from more fills, which creates a conflict of interest that programme design should disclose.

## Research directions

Low-burden objective measurement, pragmatic trials linking adherence gains to clinical outcomes, and [digital therapeutics](/domains/virtual-healthcare/digital-therapeutics) that pair medication with behavioural support.

## Practical example

Hypothetical example: a synthetic health plan computes statin PDC for its members and finds one member at 0.55 with two late refills. A pharmacist calls and learns the cause is muscle aches, not forgetfulness. The prescriber changes the statin and dose; six months later the member's PDC is 0.92.
