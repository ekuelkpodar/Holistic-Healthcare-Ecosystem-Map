---
id: d13-s3
summary: Ambulatory cardiac monitoring records heart rhythm and haemodynamics outside the hospital using patches, smartwatches, implantable recorders and implanted pressure sensors, with algorithms that screen long recordings for clinically relevant events.
technologyIds: [tech-medical-signal-processing, tech-deep-learning, tech-anomaly-detection, tech-time-series-forecasting, tech-edge-ai]
relatedSubdomainIds: [d13-s1, d06-s3, d09-s2, d11-s3, d11-s1, d14-s5, d10-s1, d05-s5]
keyTerms:
  - term: Holter monitor
    definition: A portable recorder that captures a continuous multi-lead electrocardiogram, traditionally for 24 to 48 hours, for later analysis.
  - term: Mobile cardiac telemetry (MCT)
    definition: An ambulatory ECG service in which a wearable device automatically detects arrhythmias and transmits them in near real time to a monitoring centre staffed by technicians.
  - term: Implantable loop recorder
    definition: A small subcutaneous device that continuously monitors a single-lead ECG for years and stores episodes triggered automatically or by the patient.
  - term: Atrial fibrillation burden
    definition: The proportion of monitored time a person spends in atrial fibrillation, a measure made possible by long-term continuous monitoring.
  - term: Tachogram
    definition: A sequence of time intervals between successive heartbeats, derived from ECG or pulse signals, whose irregularity is used to screen for arrhythmias.
referenceIds:
  - ref-d13-d15-perez-2019-apple-heart
  - ref-d13-d15-abraham-2011-champion
  - ref-d13-d15-physionet
reviewStatus: ai-drafted-unreviewed
---
## Overview

Cardiac monitoring is the oldest and most clinically established use of ambulatory sensing. It covers rhythm monitoring (detecting arrhythmias such as atrial fibrillation, pauses and ventricular tachycardia), remote follow-up of implanted pacemakers and defibrillators, and haemodynamic monitoring for heart failure. The choice of tool is governed by how often symptoms occur: the rarer the event, the longer the monitoring needed to catch it.

## Plain-language explanation

Some heart rhythm problems come and go. A standard heart tracing in the clinic lasts about ten seconds, so it often misses them. Cardiac monitors solve this by recording for much longer: a sticky patch on the chest for up to two weeks, a tiny recorder placed under the skin for years, or a smartwatch that checks the pulse in the background. If the device sees something unusual, it saves that stretch of the recording for a specialist to read. A separate group of devices tracks pressures or weight in people with heart failure to spot fluid build-up early.

## How it works

**Electrical monitoring.** Electrodes sense the cardiac potential; the device detects each QRS complex, measures beat-to-beat intervals and morphology, and classifies rhythm. Options, in order of increasing duration, are Holter monitors, adhesive patch monitors worn for up to about two weeks, event recorders, mobile cardiac telemetry and implantable loop recorders.

**Optical screening.** Smartwatches use photoplethysmography to build a tachogram during rest and flag irregular intervals, then prompt the user to record a single-lead ECG by touching the watch crown or a handheld electrode. The pulse-based screen and the ECG confirmation are distinct functions with distinct regulatory authorisations.

**Implanted device telemetry.** Pacemakers and defibrillators ([implantable devices](/domains/medical-devices/implantable-devices)) transmit stored episodes, lead measurements and battery status through a bedside or phone-based communicator.

**Haemodynamic monitoring.** An implanted pulmonary artery pressure sensor, powered and read by an external antenna, provides daily pressures that guide heart-failure therapy.

## Workflow and stakeholders

A [physician](/stakeholders/physicians) orders monitoring; the device is applied in clinic or mailed to the patient. After the wear period (or continuously, for telemetry) recordings are analysed by algorithms and reviewed by certified technicians at the manufacturer or an independent diagnostic testing facility, who prepare a report. A cardiologist or electrophysiologist interprets and signs it, and results enter the [EHR](/domains/electronic-health-records). Urgent findings trigger same-day notification under predefined criteria. Device clinics manage scheduled and alert-driven transmissions from implants.

## Data, algorithms and AI

A two-week patch produces over a million beats, so automated triage is essential. Classical algorithms use interval irregularity and morphology templates; [deep learning](/technologies/deep-learning) models trained on large annotated ECG libraries now classify multiple rhythm types, as discussed under [ECG interpretation](/domains/medical-diagnostics/ecg-interpretation) and [cardiovascular AI](/domains/specialty-medicine/cardiovascular-ai). Human over-read remains standard for diagnostic reports.

Evidence differs by setting. In the Apple Heart Study, 2,161 of 419,297 participants (0.52%) received an irregular-pulse notification; among the 450 who returned an ECG patch, atrial fibrillation was present in 34%, and 84% of notifications that occurred during patch wear were concordant with atrial fibrillation [[ref-d13-d15-perez-2019-apple-heart]]. The study demonstrated that large-scale screening is feasible but did not test whether it improves outcomes such as stroke. For haemodynamic monitoring, the CHAMPION randomised trial reported fewer heart-failure hospitalisations at six months with pulmonary-artery-pressure-guided management (hazard ratio 0.70) [[ref-d13-d15-abraham-2011-champion]]; the trial was single-blind and manufacturer-funded. Open ECG databases on PhysioNet underpin much algorithm research [[ref-d13-d15-physionet]].

## Standards and infrastructure

Reports typically reach the record as PDF documents with structured summaries via [HL7 v2](/standards/hl7-v2) or [HL7 FHIR](/standards/hl7-fhir). Implant data use vendor portals and the IEEE 11073-based implantable device cardiac nomenclature for export. ECG waveforms may be stored in [DICOM](/standards/dicom) or vendor formats.

## Regulation, privacy and risk

Diagnostic ECG monitors and arrhythmia-detection software are regulated medical devices ([FDA medical device oversight](/regulations/fda-medical-device-oversight); [software as a medical device](/regulations/samd)). Smartwatch arrhythmia features have been authorised with specific labelling, for example excluding people already diagnosed with atrial fibrillation or below a stated age, and they are not substitutes for diagnostic monitoring. Wireless implants require strong [device cybersecurity](/regulations/fda-device-cybersecurity) because they deliver therapy.

## Limitations and challenges

Single-lead recordings cannot localise ischaemia or characterise all arrhythmias. Motion and poor contact cause false detections. Screening low-risk people produces findings of uncertain significance, including brief device-detected atrial fibrillation for which the benefit of anticoagulation is not settled. Device clinics face a high volume of transmissions, many non-actionable.

## Economics and adoption

Service-based billing (device plus technical analysis plus professional interpretation) dominates in the United States. Representative companies include [iRhythm Technologies](/companies/irhythm-technologies), [AliveCor](/companies/alivecor), [Medtronic](/companies/medtronic), [Abbott](/companies/abbott), [Boston Scientific](/companies/boston-scientific) and [Apple](/companies/apple).

## Research directions

Active topics include ECG-based prediction of conditions not visible to human readers (still requiring prospective validation), atrial fibrillation burden as a treatment target, wearable multi-lead ECG, and cuffless blood pressure.

## Practical example

Hypothetical example: "Mr. C", a synthetic 58-year-old with palpitations about once a week, has a normal clinic ECG. A fictional cardiology practice mails a 14-day patch. The analysis flags three episodes of an irregular narrow-complex rhythm; a technician confirms them and the cardiologist's report documents paroxysmal atrial fibrillation with the total burden. All details are invented.
