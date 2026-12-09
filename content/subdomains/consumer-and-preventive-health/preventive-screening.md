---
id: d27-s4
summary: Preventive screening tests apparently healthy people to find disease or risk early, when treatment is more effective; its value depends on test accuracy, disease prevalence, effective follow-up and a favourable balance of benefits and harms.
technologyIds: [tech-machine-learning, tech-computer-vision, tech-survival-analysis, tech-causal-inference, tech-uncertainty-quantification]
relatedSubdomainIds: [d26-s5, d06-s1, d06-s4, d09-s1, d02-s1, d07-s5, d16-s4, d24-s1]
keyTerms:
  - term: Positive predictive value (PPV)
    definition: The probability that a person with a positive test truly has the condition; it falls as prevalence falls, even when sensitivity and specificity are unchanged.
  - term: Overdiagnosis
    definition: Detection through screening of a real condition that would never have caused symptoms or death in the person's lifetime, leading to treatment without benefit.
  - term: Lead-time bias
    definition: The apparent lengthening of survival that occurs when screening moves the date of diagnosis earlier without changing the date of death.
  - term: Length-time bias
    definition: The tendency of periodic screening to detect slowly progressing disease preferentially, making screen-detected cases appear to have better outcomes.
  - term: USPSTF grade
    definition: A letter (A, B, C, D or I) assigned by the US Preventive Services Task Force summarizing the certainty and magnitude of net benefit of a preventive service for a defined population.
referenceIds: [ref-d25-d27-uspstf-grades, ref-d25-d27-uspstf-recommendations, ref-d25-d27-wilson-jungner-1968, ref-d25-d27-perez-2019-apple-heart]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Screening differs from diagnosis because it is offered to people without symptoms, most of whom do not have the disease. That changes the ethics and the arithmetic: harms fall on healthy people, and even accurate tests generate many false positives when the condition is uncommon. Established screening programmes address conditions such as cervical, colorectal, breast and (in defined high-risk groups) lung cancer, high blood pressure, and newborn metabolic disorders. Which services are recommended, for whom and how often differs between countries and changes with evidence.

## Plain-language explanation

Screening means testing people who feel well in order to catch a problem early. It sounds like something that can only help, but it has costs. Tests can raise false alarms that lead to worry and further procedures, and can find slow-growing conditions that would never have caused trouble. Expert panels therefore weigh benefits against harms before recommending a screening test. "Earlier is always better" and "more testing is always better" are both wrong.

## How it works

**Deciding what to screen for.** Wilson and Jungner's classic principles ask, among other things, whether the condition is an important health problem with a recognizable early stage, whether there is a suitable and acceptable test, whether accepted treatment exists, and whether the programme's cost is balanced against medical care as a whole [[ref-d25-d27-wilson-jungner-1968]].

**Test arithmetic.**

{{diagram:diagnostic-test-matrix}}

```
PPV = (sens × prev) / (sens × prev + (1 − spec) × (1 − prev))

Example: sensitivity 90%, specificity 95%, prevalence 1%
PPV = 0.009 / (0.009 + 0.0495) ≈ 15%
```

So about 85 of every 100 positives in this example are false, which is why positives go on to confirmatory diagnosis.

**Grading evidence (US-specific).** The US Preventive Services Task Force (USPSTF) commissions systematic reviews and assigns grades: A and B mean the service is recommended; C means offer selectively based on individual circumstances; D means recommend against; I means the evidence is insufficient to judge [[ref-d25-d27-uspstf-grades]]. An I statement is not a recommendation against, and a D grade can apply to a test that is accurate but whose downstream harms outweigh benefits. Grades are tied to specific ages and risk groups and are periodically updated [[ref-d25-d27-uspstf-recommendations]]. Other US organizations and other countries' bodies issue their own, sometimes different, recommendations.

**Running a programme.** Identify eligible people, invite, test, track results, ensure diagnostic follow-up, treat and audit quality (coverage, recall rate, detection rate, interval cancers).

## Workflow and stakeholders

[Primary care clinics](/stakeholders/primary-care-clinics) order most screening; [imaging centers](/stakeholders/imaging-centers) and [diagnostic laboratories](/stakeholders/diagnostic-laboratories) perform it; [insurers](/stakeholders/commercial-insurers) and [government programs](/stakeholders/government-insurance-programs) pay; public health agencies run organized programmes in many countries. EHR reminders and [patient portal](/domains/electronic-health-records/patient-portals) outreach close gaps, guided by [clinical guideline intelligence](/domains/clinical-decision-support/clinical-guideline-intelligence).

## Data, algorithms and AI

Registries and EHR data identify who is due. Risk models built with [survival analysis](/technologies/survival-analysis) support risk-tailored screening, in which starting age and interval depend on predicted risk. [Computer vision](/technologies/computer-vision) assists image-based screening; see [radiology AI](/domains/medical-diagnostics/radiology-ai) and [oncology AI](/domains/specialty-medicine/oncology-ai). Blood-based multi-cancer detection tests using sequencing and [machine learning](/technologies/machine-learning) are under evaluation; as of 2025 their effect on cancer mortality had not been established in completed randomized trials. Consumer wearables can perform opportunistic rhythm screening at scale [[ref-d25-d27-perez-2019-apple-heart]], yet detection performance is not the same as demonstrated outcome benefit.

## Standards and infrastructure

Orders and results flow through [HL7 v2](/standards/hl7-v2) and [FHIR](/standards/hl7-fhir) with [LOINC](/standards/loinc) codes; imaging uses [DICOM](/standards/dicom); quality measures are computed from coded data.

## Regulation, privacy and risk

In the US, tests are regulated by the FDA as devices or offered as laboratory-developed tests, and the Affordable Care Act links coverage without cost sharing for most private plans to USPSTF A and B grades. Direct-to-consumer whole-body imaging and broad test panels can be sold without any recommendation supporting them. Harms include false positives, complications of follow-up procedures, overdiagnosis and overtreatment.

## Limitations and challenges

Survival statistics are distorted by lead-time and length-time bias, so mortality in randomized trials is the reliable measure. Uptake is unequal, and follow-up of abnormal results is often incomplete. Guideline differences confuse clinicians and patients.

## Economics and adoption

Screening is usually cost-effective rather than cost-saving. Fee-for-service payment rewards testing volume, including low-value screening outside recommended groups.

## Research directions

Risk-stratified programmes, self-sampling to widen access, trials of multi-cancer tests, and AI as a second reader with prospective evaluation.

## Practical example

Hypothetical example: a fictional clinic's registry shows that 300 synthetic patients are overdue for cervical screening. Outreach through the portal offers appointments and, where locally approved, self-collection. Of 200 screened, 12 have abnormal results; a tracking list ensures all 12 complete follow-up.
