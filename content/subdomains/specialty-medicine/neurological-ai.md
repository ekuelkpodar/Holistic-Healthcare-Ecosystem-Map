---
id: d09-s3
summary: Neurological AI supports time-critical stroke imaging triage, seizure detection from EEG, quantification of brain MRI in dementia and multiple sclerosis, and monitoring of movement and cognition.
technologyIds: [tech-computer-vision, tech-deep-learning, tech-medical-signal-processing, tech-time-series-forecasting, tech-anomaly-detection, tech-multimodal-ai]
relatedSubdomainIds: [d06-s1, d14-s2, d14-s3, d11-s3, d13-s5, d12-s2, d28-s1, d07-s4]
keyTerms:
  - term: Large vessel occlusion
    definition: Blockage of a major artery supplying the brain, a severe form of ischemic stroke that may be treatable by mechanical removal of the clot.
  - term: Thrombectomy
    definition: A catheter-based procedure that physically removes a clot from a blocked brain artery, effective only within a limited time and tissue window.
  - term: Computer-aided triage
    definition: Software that analyzes studies as they are acquired and notifies clinicians or reprioritizes the worklist when a suspected urgent finding is present, without providing a diagnosis.
  - term: Electroencephalogram
    definition: A recording of the brain's electrical activity from scalp or implanted electrodes, abbreviated EEG, used to diagnose and monitor seizures and other conditions.
  - term: Digital biomarker
    definition: An objective, quantifiable measure of physiology or behavior collected by digital devices, such as gait speed from a wearable, used to indicate health status.
referenceIds:
  - ref-d07-d09-fda-ai-device-list
  - ref-d07-d09-adni
  - ref-d07-d09-physionet
  - ref-d07-d09-van-calster-2019-calibration
reviewStatus: ai-drafted-unreviewed
---
## Overview

Neurology spans emergencies measured in minutes (stroke, status epilepticus) and degenerative diseases that unfold over decades (Alzheimer's disease, Parkinson's disease, multiple sclerosis). The technology differs accordingly. In acute care the main contribution of AI is speed: detecting a likely emergency on imaging and alerting the right team. In chronic care it is measurement: turning subtle changes in brain structure, electrical activity, movement or cognition into numbers that can be tracked.

## Plain-language explanation

When a stroke blocks blood flow to part of the brain, brain tissue is lost with every minute of delay. A scan shows where the blockage is, but someone must look at it, recognize the problem and call the specialists. Software can examine the scan the moment it is taken and send an alert to the stroke team's phones. For slower brain diseases, computers measure things too small or gradual for the eye to judge, such as slight shrinkage of brain regions over years.

## How it works

- **Stroke triage**: non-contrast CT is analyzed for hemorrhage; CT angiography for a suspected large vessel occlusion; perfusion imaging is post-processed to estimate irreversibly injured core versus salvageable tissue. Triage software runs automatically when images arrive, and a positive result triggers a mobile notification with the images so that the specialist can review them directly. The software's role is notification; the diagnosis is made by the physician viewing the full study. [Viz.ai](/companies/viz-ai) and [Aidoc](/companies/aidoc) are representative vendors of such tools.
- **EEG analysis**: signal-processing features and neural networks detect seizures and abnormal patterns in long recordings, reducing the hours of trace a neurophysiologist must review. Implanted responsive neurostimulators detect patterns and deliver stimulation in a closed loop.
- **Quantitative MRI**: segmentation measures regional brain volumes, lesion counts and lesion change between scans in dementia and multiple sclerosis follow-up.
- **Movement and cognition**: wearable sensors quantify tremor, gait and falls (see [fall detection](/domains/wearables-and-remote-monitoring/fall-detection)); digital cognitive tests and speech analysis are being studied as early markers.

## Workflow and stakeholders

Stroke care is a relay: paramedics ([ambulance systems](/domains/emergency-and-critical-care-technology/ambulance-systems)), emergency clinicians ([emergency triage](/domains/emergency-and-critical-care-technology/emergency-triage)), radiographers, radiologists, neurologists and neurointerventionalists, often across a hub-and-spoke network in which a community [hospital](/stakeholders/hospitals) transfers eligible patients to a thrombectomy-capable center. Triage notification shortens the hand-offs between them. In chronic neurology, [specialty clinics](/stakeholders/specialty-clinics) follow patients for years, with rehabilitation (see [rehabilitation robotics](/domains/medical-robotics/rehabilitation-robotics)) and long-term support (see [senior care technology](/domains/aging-disability-and-long-term-care/senior-care-technology)).

## Data, algorithms and AI

Imaging models are 3D convolutional or transformer networks trained on labelled CT and MRI (see [radiology AI](/domains/medical-diagnostics/radiology-ai)). Public resources include the Alzheimer's Disease Neuroimaging Initiative, a longitudinal study sharing imaging, biomarker and cognitive data with approved researchers [[ref-d07-d09-adni]], and EEG collections hosted on PhysioNet [[ref-d07-d09-physionet]]. Prognostic models that predict conversion to dementia or disability progression need the same scrutiny of calibration and external validity as any risk model [[ref-d07-d09-van-calster-2019-calibration]].

## Standards and infrastructure

Images move by [DICOM](/standards/dicom) from scanner to archive and to the AI service; latency matters, so stroke tools are often configured to receive studies directly from the scanner. Mobile viewing requires secure, authenticated applications. EEG lacks a single dominant exchange format in routine practice, which hinders data pooling.

## Regulation, privacy and risk

In the US, stroke notification tools have been authorized by FDA as computer-aided triage and notification devices, a category distinct from computer-aided diagnosis; many neurological imaging tools appear on FDA's AI-enabled device list [[ref-d07-d09-fda-ai-device-list]]. See [FDA medical device oversight](/regulations/fda-medical-device-oversight). The triage framing has consequences: a negative result must not delay normal reading, because sensitivity is below 100% and distal or posterior occlusions are more often missed. Neuroimaging raises specific privacy concerns because head scans can reveal facial features, and cognitive data are sensitive.

## Limitations and challenges

Evidence for stroke triage tools consists largely of diagnostic accuracy studies and before-after comparisons of treatment times; effects on patient outcomes are harder to establish. Seizure detectors generate false alarms from movement and muscle artifact. Volumetric measures vary with scanner and software version, complicating longitudinal comparison. For neurodegenerative disease, earlier detection is of limited value without effective interventions, though that context is changing as disease-modifying therapies emerge.

## Economics and adoption

Stroke triage software spread quickly among stroke networks, helped in the US by a temporary Medicare add-on payment for one such technology beginning in 2020. Quantitative MRI tools are typically licensed per study or by subscription.

## Research directions

Work is under way on pre-hospital stroke detection, AI estimation of tissue viability without perfusion imaging, seizure forecasting, and multimodal digital biomarkers for trials.

## Practical example

Hypothetical example: A synthetic patient arrives at a fictional community hospital with sudden weakness. CT angiography completes and triage software sends a suspected-occlusion alert to the on-call neurologist and the regional center's interventionalist within minutes. Both open the images on their phones, the neurologist confirms the finding and examines the patient by video, and transfer is arranged while the radiologist's formal report is still being dictated.
