---
id: d06-s3
summary: ECG interpretation analyses the heart's electrical activity recorded from the body surface to identify rhythm disturbances, conduction abnormalities, ischaemia and structural disease, using rule-based algorithms and, increasingly, deep learning.
technologyIds: [tech-medical-signal-processing, tech-deep-learning, tech-time-series-forecasting, tech-edge-ai, tech-anomaly-detection]
relatedSubdomainIds: [d06-s5, d13-s3, d09-s2, d14-s5, d11-s3, d07-s4, d13-s1]
keyTerms:
  - term: Electrocardiogram
    definition: A recording over time of the voltage differences on the body surface produced by the heart's electrical depolarisation and repolarisation.
  - term: Twelve-lead ECG
    definition: The standard diagnostic recording that uses ten electrodes on the limbs and chest to derive twelve views of cardiac electrical activity from different directions.
  - term: QRS complex
    definition: The sharp deflection on an ECG produced by depolarisation of the ventricles; its width and shape indicate how the impulse is conducted through them.
  - term: Atrial fibrillation
    definition: A common arrhythmia in which disorganised atrial electrical activity produces an irregularly irregular heartbeat without distinct P waves and raises the risk of stroke.
  - term: Photoplethysmography
    definition: An optical method that detects blood-volume pulses in tissue, used by wearables to estimate pulse rate and rhythm regularity; it is not an electrical recording of the heart.
referenceIds: [ref-d04-d06-hannun-2019-arrhythmia, ref-d04-d06-attia-2019-ai-ecg, ref-d04-d06-perez-2019-apple-heart, ref-d04-d06-physionet]
reviewStatus: ai-drafted-unreviewed
---
## Overview

The electrocardiogram (ECG) is among the most frequently performed diagnostic tests: quick, inexpensive, non-invasive and informative about rhythm, conduction, ischaemia, chamber enlargement and electrolyte or drug effects. Computerised interpretation has accompanied ECG machines for decades, producing measurements and draft statements that clinicians over-read. Deep learning has since matched expert performance on defined rhythm-classification tasks in research studies and has been used to infer conditions not visible to human readers. ECG interpretation belongs to the physiological-measurement branch of [medical diagnostics](/domains/medical-diagnostics).

## Plain-language explanation

Each heartbeat is triggered by a tiny electrical wave that sweeps through the heart muscle. Sticky sensors on the skin pick up this wave and draw it as a line with a repeating pattern of bumps and spikes. The spacing of the pattern shows whether the rhythm is regular; the shape of each part shows whether the signal travels normally and whether the muscle is under strain. A trained person — or a computer program — reads the tracing much as one reads handwriting, looking for patterns that are known to go with particular heart problems.

## How it works

**Acquisition.** Electrodes sense microvolt-to-millivolt potentials. A standard 12-lead ECG uses ten electrodes; monitors, patches and consumer devices use fewer leads. Signals are amplified, filtered to remove baseline wander, mains interference and muscle noise, and digitised.

**Classical interpretation.** Algorithms detect each QRS complex, delineate the P wave, QRS and T wave, measure rate, intervals (PR, QRS duration, QT) and axis, then apply criteria-based rules to produce statements. [Medical signal processing](/technologies/medical-signal-processing) underlies each step.

**Deep learning.** Networks take the raw waveform as input. One study trained a deep network on single-lead ambulatory recordings to classify 12 rhythm classes and reported performance comparable to cardiologists on its test set [[ref-d04-d06-hannun-2019-arrhythmia]]. Another trained a network to identify, from an ECG recorded in normal sinus rhythm, patients who had atrial fibrillation documented at other times — a signal not recognisable by human readers [[ref-d04-d06-attia-2019-ai-ecg]]. The latter was a retrospective analysis at a single health system, and the model's output is a statistical association with the condition, not a visualised mechanism.

**Consumer screening.** Smartwatches use photoplethysmography to detect pulse irregularity and may offer a single-lead ECG for confirmation. In a large app-based study, a small proportion of participants received irregular-pulse notifications and a subset wore ECG patches for confirmation [[ref-d04-d06-perez-2019-apple-heart]] (see [cardiac monitoring](/domains/wearables-and-remote-monitoring/cardiac-monitoring)).

## Workflow and stakeholders

Technicians or [nurses](/stakeholders/nurses) record ECGs; the device prints a preliminary interpretation; a [physician](/stakeholders/physicians) confirms or corrects it; the tracing and final reading are stored in an ECG management system and the health record. Paramedics transmit pre-hospital ECGs to activate cardiac teams ([ambulance systems](/domains/emergency-and-critical-care-technology/ambulance-systems)). Registry examples of suppliers include [GE HealthCare](/companies/ge-healthcare), [Philips](/companies/philips), [AliveCor](/companies/alivecor), [iRhythm Technologies](/companies/irhythm-technologies) and [Apple](/companies/apple) (not endorsements).

## Standards and infrastructure

ECG waveforms are exchanged in several formats, including DICOM waveform objects ([DICOM](/standards/dicom)), SCP-ECG and HL7 annotated ECG, alongside vendor formats; results reach the record through [HL7 v2](/standards/hl7-v2) or [HL7 FHIR](/standards/hl7-fhir) observations. PhysioNet hosts widely used open ECG databases and benchmark challenges [[ref-d04-d06-physionet]]. Wearable inference often runs on-device ([edge AI](/technologies/edge-ai)).

## Regulation, privacy and risk

Electrocardiographs and interpretive software are medical devices: in the US under [FDA oversight](/regulations/fda-medical-device-oversight), with safety and performance standards in the [IEC 60601 series](/regulations/iec-60601); in the EU under the [MDR](/regulations/eu-mdr). Consumer ECG features have been authorised for specific uses and populations and are not substitutes for diagnostic 12-lead recordings. Raw ECGs can act as biometric identifiers, a consideration for data sharing.

## Limitations and challenges

- **Signal quality**: misplaced electrodes, motion and noise cause misreads.
- **Over-reliance**: uncorrected computer statements (for example, false atrial fibrillation) can propagate into records and treatment.
- **Base rates**: screening low-risk, symptom-free people yields many false positives, and the benefit of treating screen-detected arrhythmia is less certain than for clinically detected disease.
- **Generalisation**: models trained on one device, lead set or population may not transfer.
- **Opacity**: networks that detect "hidden" conditions offer little explanation, complicating clinical trust and error analysis.

## Research directions

Prospective and randomized evaluations of AI-ECG screening, models robust across devices, ECG foundation models, fusion with imaging and laboratory data ([multimodal diagnostics](/domains/medical-diagnostics/multimodal-diagnostics)), and risk prediction from routine ECGs ([cardiovascular AI](/domains/specialty-medicine/cardiovascular-ai)).

## Practical example

Hypothetical example: A fictional 68-year-old, "Ms. Example", has a routine 12-lead ECG. The machine's draft reads "atrial fibrillation". The reviewing physician sees clear P waves before each QRS and irregularity caused by frequent premature beats plus baseline noise, and corrects the reading to sinus rhythm with premature atrial complexes. The corrected interpretation, not the draft, is filed — avoiding an unwarranted anticoagulation discussion.
