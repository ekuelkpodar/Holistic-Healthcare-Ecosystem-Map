---
id: d27-s2
summary: Fitness intelligence turns wearable and phone sensor data into estimates of activity, cardiorespiratory fitness, training load and recovery, and uses them to guide exercise; measurement accuracy and outcome evidence vary widely by metric.
technologyIds: [tech-medical-signal-processing, tech-machine-learning, tech-edge-ai, tech-time-series-forecasting, tech-reinforcement-learning]
relatedSubdomainIds: [d27-s1, d27-s5, d13-s1, d13-s3, d13-s4, d12-s2, d10-s5]
keyTerms:
  - term: Photoplethysmography (PPG)
    definition: An optical technique that measures blood-volume changes in tissue by shining light into the skin, used by wearables to estimate heart rate and rhythm.
  - term: VO2 max
    definition: The maximum rate at which the body can take up and use oxygen during exhaustive exercise, the standard laboratory measure of cardiorespiratory fitness.
  - term: Heart rate variability (HRV)
    definition: Beat-to-beat variation in the interval between heartbeats, reflecting autonomic nervous system activity and used by consumer devices as an input to recovery scores.
  - term: Metabolic equivalent of task (MET)
    definition: A unit of energy expenditure equal to the resting metabolic rate; moderate-intensity activity is conventionally defined as 3 to 5.9 METs.
  - term: Readiness score
    definition: A proprietary composite index, typically combining sleep, resting heart rate and HRV, that a wearable presents as a guide to how hard to train; such scores are not standardized across vendors.
referenceIds: [ref-d25-d27-hhs-physical-activity-guidelines, ref-d25-d27-perez-2019-apple-heart, ref-d25-d27-fda-general-wellness]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Physical activity is among the best-supported preventive behaviours. US guidelines advise adults to accumulate at least 150 to 300 minutes of moderate-intensity or 75 to 150 minutes of vigorous-intensity aerobic activity per week, plus muscle-strengthening activity on two or more days [[ref-d25-d27-hhs-physical-activity-guidelines]]. Fitness intelligence is the layer of sensing and analytics that tries to help people reach and tailor such targets. It builds directly on [biosensors](/domains/wearables-and-remote-monitoring/biosensors) and overlaps with [sleep analytics](/domains/wearables-and-remote-monitoring/sleep-analytics) and [cardiac monitoring](/domains/wearables-and-remote-monitoring/cardiac-monitoring).

## Plain-language explanation

A fitness tracker has a motion sensor and a small light that reads your pulse at the wrist. From these it estimates steps, heart rate, calories, sleep and how fit you are, and it may tell you whether to push hard today or rest. Step and heart-rate numbers at rest are fairly trustworthy. Calories burned, sleep stages and "readiness" scores are rougher estimates. The strong science is about being active at all; the science behind fine-tuned daily scores is much weaker.

## How it works

- **Sensing.** Accelerometers and gyroscopes capture movement; PPG captures pulse; satellite positioning captures speed and distance; some devices add skin temperature, barometric altitude and single-lead electrocardiography.
- **Signal processing.** Filters remove motion artefact; step detection and activity classification run on-device ([edge AI](/technologies/edge-ai)); heart rate is derived from PPG peaks, with accuracy that falls during vigorous movement and can vary with skin tone, fit and perfusion.
- **Derived metrics.** Energy expenditure is modelled from heart rate, motion and body size. VO2 max is estimated from the relationship between pace and heart rate during sub-maximal exercise. Training load integrates intensity over time; recovery or readiness scores compare overnight HRV and resting heart rate with a personal baseline.
- **Guidance.** Adaptive plans adjust targets; prompts encourage movement; summaries feed [health coaching](/domains/consumer-and-preventive-health/health-coaching).

## Workflow and stakeholders

Consumers are the main users; coaches, physiotherapists and cardiac-rehabilitation teams use the data in supervised programmes, connecting to [rehabilitation robotics](/domains/medical-robotics/rehabilitation-robotics) and digital musculoskeletal care. [Employers](/stakeholders/employers) and [insurers](/stakeholders/commercial-insurers) sponsor activity incentives. Device makers such as [Apple](/companies/apple), [Oura](/companies/oura), [WHOOP](/companies/whoop) and [Withings](/companies/withings) are representative examples. [Physicians](/stakeholders/physicians) encounter the data when patients bring it to visits.

## Data, algorithms and AI

[Medical signal processing](/technologies/medical-signal-processing) and [machine learning](/technologies/machine-learning) classifiers, often convolutional or recurrent networks over raw sensor windows, underpin activity recognition and sleep staging. Personal baselines are modelled as time series. [Reinforcement learning](/technologies/reinforcement-learning) and bandit methods are studied for choosing when and how to prompt. Validation should compare against reference methods (indirect calorimetry, chest-strap or ECG heart rate, polysomnography) in diverse users; many proprietary algorithms publish limited validation, and firmware updates can change outputs without notice.

## Standards and infrastructure

Data are stored in phone-platform health repositories and vendor clouds; exchange with clinical systems, where it occurs, uses [HL7 FHIR](/standards/hl7-fhir) Observations. Bluetooth Low Energy profiles standardize some sensor streams. Composite scores have no shared definition.

## Regulation, privacy and risk

Under the US FDA's general wellness policy, low-risk products that only promote fitness are not examined as medical devices [[ref-d25-d27-fda-general-wellness]]. Specific features that detect or diagnose a condition, such as irregular-rhythm notifications or ECG apps, are regulated device functions with their own clearances. The Apple Heart Study characterized such a notification feature at scale: about one in three notified participants who returned a patch had atrial fibrillation on later monitoring [[ref-d25-d27-perez-2019-apple-heart]]. Location and activity data can reveal home addresses and routines; most of this data sits outside [HIPAA](/regulations/hipaa-privacy-rule).

## Limitations and challenges

Self-selection (active people buy trackers), declining use over months, inaccurate energy-expenditure estimates, unvalidated composite scores, and the possibility of anxiety or over-training driven by numbers. Whether trackers by themselves produce sustained increases in activity or better health outcomes is inconsistent across trials; effects are generally larger when combined with coaching or incentives.

## Economics and adoption

Hardware sales increasingly pair with subscriptions for analytics. Insurer and employer programmes reward recorded activity, raising fairness questions for people who cannot or prefer not to share data.

## Research directions

Open validation protocols, equitable sensor performance, digital biomarkers of fitness that predict clinical outcomes, and integration with [fall detection](/domains/wearables-and-remote-monitoring/fall-detection) and mobility assessment in older adults.

## Practical example

Hypothetical example: a synthetic user's watch shows a lower "readiness" score after a short night's sleep and proposes an easy walk instead of interval training. The suggestion is reasonable and low-risk; it is a wellness prompt based on a proprietary index, not a clinically validated prescription.
