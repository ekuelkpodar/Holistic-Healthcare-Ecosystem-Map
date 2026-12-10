---
id: d13-s4
summary: Sleep analytics estimates sleep timing, stages and breathing disturbances from wearable and bedside sensors, ranging from clinically validated home sleep apnea tests to consumer trackers whose stage estimates only approximate laboratory polysomnography.
technologyIds: [tech-medical-signal-processing, tech-machine-learning, tech-deep-learning, tech-time-series-forecasting]
relatedSubdomainIds: [d13-s1, d13-s3, d09-s3, d27-s2, d27-s3, d10-s5, d14-s5]
keyTerms:
  - term: Polysomnography (PSG)
    definition: The reference sleep study that simultaneously records brain activity, eye movements, muscle tone, heart rhythm, airflow, breathing effort and oxygen saturation, usually overnight in a laboratory.
  - term: Actigraphy
    definition: Estimation of sleep and wake periods from wrist movement recorded by an accelerometer over days to weeks.
  - term: Apnea-hypopnea index (AHI)
    definition: The average number of complete (apnea) and partial (hypopnea) breathing interruptions per hour of sleep, used to grade the severity of sleep apnea.
  - term: Hypnogram
    definition: A graph of sleep stage against time across a night, showing the cycling between wake, light, deep and rapid-eye-movement sleep.
  - term: Epoch-by-epoch agreement
    definition: A validation approach that compares a device's sleep classification with the reference classification for each successive fixed-length time window, typically 30 seconds.
referenceIds:
  - ref-chk-fda-den230041-sleep-apnea
  - ref-chk-fda-k240929-sleep-apnea
  - ref-d13-d15-de-zambotti-2019-sleep-wearables
  - ref-d13-d15-aasm-scoring-manual
  - ref-d13-d15-physionet
reviewStatus: ai-drafted-unreviewed
---
## Overview

Sleep analytics applies sensing and time-series methods to characterise sleep: when a person sleeps, how sleep is structured, and whether breathing or movement disorders disturb it. The field has two distinct branches. Clinical sleep testing diagnoses disorders such as obstructive sleep apnea against defined scoring rules. Consumer sleep tracking gives everyday estimates of duration and stages for wellness purposes. They share sensors and algorithms but differ in validation, regulation and appropriate use.

## Plain-language explanation

Sleep is not one uniform state. Through the night the brain cycles through lighter sleep, deep sleep and dreaming (REM) sleep. The most accurate way to see this is an overnight lab test with wires on the scalp, face and chest. Watches and rings cannot read brain waves, so they make an educated guess from how still you are, your heart rate and your breathing. They are fairly good at knowing whether you were asleep, less good at telling which stage you were in. For conditions such as sleep apnea, where breathing repeatedly stops, doctors can use simpler home tests that measure breathing and oxygen directly.

## How it works

**Reference method.** Polysomnography records electroencephalogram (EEG), electro-oculogram, chin electromyogram, ECG, airflow, respiratory effort and oxygen saturation. Technologists score successive 30-second epochs as wake, N1, N2, N3 or REM, and mark respiratory events and arousals, following the American Academy of Sleep Medicine (AASM) scoring manual [[ref-d13-d15-aasm-scoring-manual]].

**Home sleep apnea testing.** Reduced-channel devices record airflow, effort and oximetry, or infer respiratory events from peripheral arterial tone, to estimate an apnea-hypopnea index (AHI). By common convention an AHI of 5–15 events per hour is graded mild, 15–30 moderate and 30 or more severe in adults.

**Wearable estimation.** Wrist or finger devices combine accelerometry (stillness suggests sleep) with [photoplethysmography](/domains/wearables-and-remote-monitoring/biosensors)-derived heart rate, heart-rate variability and respiratory rate. Autonomic patterns differ by stage: for example, heart rate is slower and more regular in deep sleep and more variable in REM. A classifier maps features in each epoch to a stage. Bed sensors, radar and smartphone audio offer contact-free alternatives.

**Therapy monitoring.** Positive airway pressure machines log usage hours, mask leak and residual events and upload them for adherence follow-up.

## Workflow and stakeholders

A [primary care clinician](/stakeholders/primary-care-clinics) or sleep specialist screens for symptoms, orders a home test or laboratory study, and a board-certified sleep physician interprets it. Durable medical equipment suppliers set up therapy, and adherence data are reviewed remotely, often with [health coaching](/domains/consumer-and-preventive-health/health-coaching) or [digital therapeutics](/domains/virtual-healthcare/digital-therapeutics) such as digital cognitive behavioural therapy for insomnia. Consumers use trackers independently and may bring reports to appointments, where clinicians must judge how much weight to give them.

## Data, algorithms and AI

Classical actigraphy algorithms apply weighted sums of activity counts around each epoch. Modern trackers use [machine learning](/technologies/machine-learning) on multi-sensor features, and automated PSG scoring uses [deep learning](/technologies/deep-learning) on EEG. Validation should report epoch-by-epoch sensitivity (detecting sleep) and specificity (detecting wake) against PSG, plus bias in total sleep time. A state-of-the-art review found that consumer wearables generally detect sleep well but are less able to detect wake, tending to overestimate sleep time, that stage classification is less accurate than sleep/wake detection, and that performance varies between devices and firmware versions [[ref-d13-d15-de-zambotti-2019-sleep-wearables]]. Public PSG collections on PhysioNet support algorithm development [[ref-d13-d15-physionet]].

## Standards and infrastructure

Sleep recordings are commonly stored in the European Data Format (EDF). Summary results can be exchanged as [HL7 FHIR](/standards/hl7-fhir) Observations and diagnostic reports. Consumer data usually remain in vendor clouds and phone health platforms, reachable through consumer APIs rather than clinical interfaces.

## Regulation, privacy and risk

Diagnostic home sleep tests and therapy devices are regulated medical devices ([FDA medical device oversight](/regulations/fda-medical-device-oversight)). General sleep tracking is typically marketed as a wellness function. As of 2024 the FDA had authorised over-the-counter sleep apnea risk-notification features on some consumer smartwatches [[ref-chk-fda-den230041-sleep-apnea]] [[ref-chk-fda-k240929-sleep-apnea]]; these flag possible moderate-to-severe apnea for follow-up and do not diagnose it. Sleep data reveal routines, shift patterns and bedroom occupancy, so the privacy considerations in [patient data protection](/domains/healthcare-cybersecurity/patient-data-protection) apply.

## Limitations and challenges

Without EEG, stage estimates are inferential. Accuracy falls in people with insomnia (long periods of quiet wakefulness), arrhythmias, or disordered sleep, the very groups most likely to seek help. Proprietary algorithms change with updates, making studies hard to reproduce. Preoccupation with tracker scores can itself worsen sleep in some users, a phenomenon described as orthosomnia.

## Economics and adoption

Home testing lowered the cost of diagnosing sleep apnea compared with laboratory studies, and connected therapy devices support payer adherence requirements in some systems. Representative companies include [ResMed](/companies/resmed) and [Philips](/companies/philips) in therapy, and [Oura](/companies/oura), [WHOOP](/companies/whoop), [Withings](/companies/withings) and [Apple](/companies/apple) in consumer tracking.

## Research directions

Topics include wearable EEG headbands, long-term sleep regularity as a predictor of cardiometabolic and [mental health](/domains/consumer-and-preventive-health/mental-health-technology) outcomes (currently associational), and standardised validation protocols for consumer devices.

## Practical example

Hypothetical example: "Ms. D", a synthetic 49-year-old, notices her watch reports frequent overnight breathing disturbances. A fictional clinic orders a home sleep apnea test, which returns an AHI in the moderate range; a sleep physician reviews the raw data and discusses options. The watch prompted the evaluation, but the diagnosis rested on the validated test.
