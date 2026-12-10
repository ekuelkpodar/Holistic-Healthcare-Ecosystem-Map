---
id: d09-s2
summary: Cardiovascular AI analyzes electrocardiograms, echocardiograms, cardiac CT and MRI, wearable rhythm recordings and implanted-device data to detect arrhythmias, quantify heart function and estimate cardiovascular risk.
technologyIds: [tech-medical-signal-processing, tech-deep-learning, tech-computer-vision, tech-time-series-forecasting, tech-digital-twins, tech-survival-analysis]
relatedSubdomainIds: [d06-s3, d13-s3, d11-s3, d06-s1, d15-s2, d07-s4, d14-s5]
keyTerms:
  - term: Electrocardiogram
    definition: A recording of the heart's electrical activity from skin electrodes, abbreviated ECG, used to assess rhythm, conduction and signs of injury.
  - term: Ejection fraction
    definition: The percentage of blood in the left ventricle that is pumped out with each beat, a standard measure of heart pumping function.
  - term: Atrial fibrillation
    definition: A common irregular heart rhythm originating in the upper chambers that increases the risk of stroke and may occur intermittently without symptoms.
  - term: Fractional flow reserve
    definition: A measure of how much a coronary artery narrowing limits blood flow, measured invasively with a pressure wire or estimated from CT using computational modeling.
  - term: Remote device monitoring
    definition: Scheduled and alert-based transmission of data from pacemakers, defibrillators and implantable monitors to the clinic without an in-person visit.
referenceIds:
  - ref-d07-d09-hannun-2019-arrhythmia
  - ref-d07-d09-attia-2019-ecg-af
  - ref-d07-d09-perez-2019-apple-heart
  - ref-d07-d09-physionet
  - ref-d07-d09-fda-ai-device-list
reviewStatus: ai-drafted-unreviewed
---
## Overview

Cardiology has been a quantitative, signal-rich specialty for more than a century, and computer interpretation of ECGs predates modern machine learning by decades. Current AI extends this tradition in three directions: more accurate reading of standard tests, extraction of information that human readers cannot see, and continuous monitoring outside the hospital. Cardiovascular applications form one of the largest groups on the US FDA's list of AI-enabled devices after radiology [[ref-d07-d09-fda-ai-device-list]].

## Plain-language explanation

The heart is both an electrical system and a pump. A tracing of its electrical activity shows whether the rhythm is regular; an ultrasound movie shows how well it squeezes. Software can now read these tracings and movies, measure things automatically, and watch for irregular beats through a skin patch or a smartwatch worn for days or weeks. A cardiologist confirms important findings and decides on treatment.

## How it works

- **ECG analysis**: the signal is filtered, beats are detected, and a classifier labels the rhythm. A deep neural network trained on single-lead ambulatory recordings classified a dozen rhythm types at a level comparable to cardiologists in a retrospective evaluation [[ref-d07-d09-hannun-2019-arrhythmia]]. Beyond rhythm labelling, networks trained on large ECG archives linked to outcomes can infer conditions not visibly present; one model identified patients with a history of atrial fibrillation from ECGs recorded in normal rhythm [[ref-d07-d09-attia-2019-ecg-af]]. See [ECG interpretation](/domains/medical-diagnostics/ecg-interpretation).
- **Echocardiography**: [computer vision](/technologies/computer-vision) identifies the view, traces chamber borders frame by frame and computes volumes and ejection fraction; guidance software helps less experienced operators acquire usable images.
- **Cardiac CT and MRI**: segmentation quantifies coronary calcium, plaque and chamber size. CT-derived fractional flow reserve combines an anatomical model of the coronary arteries with computational fluid dynamics to estimate the flow limitation of a narrowing without a catheter, an approach commercialized by [HeartFlow](/companies/heartflow).
- **Wearables and implants**: patch monitors, watches and implanted devices stream rhythm data for automated screening (see [cardiac monitoring](/domains/wearables-and-remote-monitoring/cardiac-monitoring) and [implantable devices](/domains/medical-devices/implantable-devices)).

{{diagram:patient-monitor}}

## Workflow and stakeholders

In hospital, an ECG acquired at the bedside is sent to an ECG management system with a preliminary computer interpretation that a physician over-reads. Ambulatory recordings are processed by the monitoring company's algorithms and technicians before a report reaches the ordering clinician; [iRhythm Technologies](/companies/irhythm-technologies) and [AliveCor](/companies/alivecor) are representative. Device clinics review transmissions from implants made by [Medtronic](/companies/medtronic), [Abbott](/companies/abbott) and [Boston Scientific](/companies/boston-scientific). Consumer devices add patients themselves as initiators of testing.

## Data, algorithms and AI

Open ECG datasets on PhysioNet have been central to algorithm development and benchmarking [[ref-d07-d09-physionet]]. Risk prediction uses [survival analysis](/technologies/survival-analysis) on cohort data (see [clinical risk prediction](/domains/clinical-decision-support/clinical-risk-prediction)). Patient-specific electromechanical heart models are a research direction within [organ simulation](/domains/healthcare-digital-twins/organ-simulation).

Screening at population scale brings base-rate effects into play. In a large siteless study, a small fraction of smartwatch wearers received an irregular-pulse notification, and atrial fibrillation was confirmed in only a portion of those who returned a follow-up ECG patch, illustrating that a notification is a prompt for testing, not a diagnosis [[ref-d07-d09-perez-2019-apple-heart]].

## Standards and infrastructure

Resting ECGs are stored in vendor formats and in [DICOM](/standards/dicom) waveform objects; echocardiography and cardiac CT use DICOM imaging. Implant telemetry typically passes through manufacturer cloud portals before summaries reach the EHR by [HL7 v2](/standards/hl7-v2) or [FHIR](/standards/hl7-fhir), which fragments the clinic's view across vendors.

## Regulation, privacy and risk

ECG and imaging analysis software is a medical device because it processes physiological signals and images ([FDA oversight](/regulations/fda-medical-device-oversight); see also the exclusion criteria in the [CDS guidance](/regulations/fda-cds-guidance)). Consumer rhythm features have specific, limited indications. Implanted devices with wireless links require attention to [medical device security](/domains/healthcare-cybersecurity/medical-device-security). Clinical risks include false-positive alerts leading to anxiety and unnecessary testing, and missed events that falsely reassure.

## Limitations and challenges

Noise and motion artifact degrade ambulatory signals. Models that infer hidden conditions from ECGs are hard to explain, and the right clinical response to a positive "AI-ECG" result in an asymptomatic person is still being studied. Performance may vary across age, sex and ancestry groups depending on training data. Alert volume from remote monitoring can overwhelm device clinics.

## Economics and adoption

Automated measurement tools are adopted for efficiency. Ambulatory monitoring is a service business in which algorithms reduce technician review time. Payment for AI-specific analyses varies and, in the US, exists only for certain services.

## Research directions

Active areas include prospective trials of AI-ECG screening pathways, multimodal models combining ECG, imaging and records, foundation models for physiological signals, and personalized simulation to plan ablation.

## Practical example

Hypothetical example: A synthetic patient with occasional palpitations wears a patch monitor for two weeks through a fictional cardiology clinic. The analysis software flags three short episodes of an irregular rhythm among several hundred thousand beats; a technician verifies the strips, and the cardiologist reviews them, confirms the rhythm, calculates the patient's stroke risk with a standard score and discusses whether preventive medication is appropriate.
