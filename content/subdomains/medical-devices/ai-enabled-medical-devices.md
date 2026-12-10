---
id: d11-s1
summary: AI-enabled medical devices are regulated products whose intended medical function depends on a machine-learning model, raising distinctive questions about training data, validation, generalization, transparency and how models may change after authorization.
technologyIds: [tech-deep-learning, tech-machine-learning, tech-computer-vision, tech-edge-ai, tech-uncertainty-quantification, tech-federated-learning]
relatedSubdomainIds: [d11-s2, d06-s1, d06-s3, d07-s4, d09-s5, d13-s3, d30-s2, d30-s3, d20-s5, d29-s1]
keyTerms:
  - term: Predetermined change control plan
    definition: A plan, reviewed as part of a marketing submission, that describes specific future modifications to an AI-enabled device and the methods for implementing and validating them without a new submission for each change.
  - term: Locked algorithm
    definition: A model whose parameters are fixed after development so that it gives the same output for the same input until the manufacturer deliberately releases an updated version.
  - term: Dataset shift
    definition: A difference between the data a model was trained and tested on and the data it meets in use, for example new scanners or patient populations, which can silently degrade performance.
  - term: Standalone performance
    definition: The accuracy of an algorithm measured on its own against a reference standard, as distinct from the performance of clinicians using the algorithm in practice.
  - term: Good machine learning practice
    definition: A set of guiding principles published by regulators for developing medical AI, covering data management, representative datasets, independence of test sets, human factors and monitoring.
referenceIds:
  - ref-d10-d12-fda-ai-enabled-devices
  - ref-d10-d12-fda-pccp-guidance
  - ref-d10-d12-imdrf-samd-risk-framework
  - ref-d10-d12-sjoding-2020-pulse-oximetry
  - ref-d10-d12-brown-2019-closed-loop
reviewStatus: ai-drafted-unreviewed
---
## Overview

An AI-enabled medical device uses a model learned from data — rather than rules written entirely by engineers — to perform part of its medical purpose. The model may be stand-alone [Software as a Medical Device](/regulations/samd), such as software that flags suspected findings on a scan, or embedded in hardware, such as an ultrasound system that guides image acquisition or a wearable that classifies heart rhythm. The US Food and Drug Administration (FDA) maintains a public list of marketed AI-enabled devices, a large share of which are in radiology, followed by cardiology and other specialties [[ref-d10-d12-fda-ai-enabled-devices]].

## Plain-language explanation

Traditional device software follows instructions a programmer wrote: "if pressure exceeds this limit, sound the alarm." AI-enabled devices instead learn patterns from thousands of examples — images labelled by specialists, or heart tracings with known rhythms — and then apply those patterns to new patients. Because the behaviour comes from data, the questions a regulator and a hospital ask are different: what data was it trained on, how was it tested, and does it work for patients like ours?

## How it works

Development follows a pipeline:

1. **Define intended use** — the clinical task, user, patient population and input devices. This fixes the regulatory risk level.
2. **Assemble and label data**, with a reference standard (expert consensus, biopsy, outcome).
3. **Train and tune** the model on development data.
4. **Lock and verify** the model within a software life cycle ([IEC 62304](/regulations/iec-62304)).
5. **Validate** on independent data from sites and equipment not used in training; where the device assists a human, reader studies may compare clinicians with and without it.
6. **Deploy, monitor and update** under change control.

Functions are often described by role: *triage* (prioritize a worklist), *detection* (mark suspicious regions), *diagnosis* (output a classification), *quantification* (measure), *acquisition guidance*, and *closed-loop control*.

## Workflow and stakeholders

[Medical device manufacturers](/stakeholders/medical-device-manufacturers) and [healthcare AI startups](/stakeholders/healthcare-ai-startups) develop devices; the [FDA](/stakeholders/fda) and other authorities review them; [hospitals](/stakeholders/hospitals) and [imaging centers](/stakeholders/imaging-centers) evaluate, integrate and govern them (see [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance)). Clinicians remain responsible for decisions made with assistive devices.

## Data, algorithms and AI

Most authorized devices use [deep learning](/technologies/deep-learning) on images or signals ([radiology AI](/domains/medical-diagnostics/radiology-ai), [ECG interpretation](/domains/medical-diagnostics/ecg-interpretation)). Key technical risks are dataset shift, hidden stratification (poor performance in a subgroup masked by good average performance), label noise and automation bias. Sensor-level bias propagates into models: pulse oximeters have been reported to miss hypoxaemia more often in Black patients than in White patients, so a model consuming those readings inherits the error [[ref-d10-d12-sjoding-2020-pulse-oximetry]]. Closed-loop therapy is the highest-stakes use; a randomized trial of an automated insulin delivery system showed more time in target glucose range than a sensor-augmented pump (published 2019), an example of algorithmic control validated by clinical trial [[ref-d10-d12-brown-2019-closed-loop]].

## Standards and infrastructure

Imaging devices consume and produce [DICOM](/standards/dicom) objects and integrate through worklists and results messages; outputs may be written to the record via [HL7 FHIR](/standards/hl7-fhir). Inference runs in the cloud, on hospital servers or on-device ([edge computing](/domains/healthcare-cloud-and-computing/edge-computing)). [Federated learning](/domains/healthcare-cloud-and-computing/federated-learning) is explored for multi-site training without pooling data.

## Regulation, privacy and risk

AI devices use the same US pathways as other devices — 510(k), De Novo or premarket approval — and "FDA-cleared" describes the pathway, not proof of improved patient outcomes. Risk is commonly framed using the International Medical Device Regulators Forum categorization by significance of information and seriousness of condition [[ref-d10-d12-imdrf-samd-risk-framework]]. Because retraining changes a device, FDA guidance describes [predetermined change control plans](/regulations/fda-pccp) that pre-specify permitted modifications and their validation [[ref-d10-d12-fda-pccp-guidance]]. To date, marketed devices have used locked models rather than models that learn continuously in the field. In the EU, the [AI Act](/regulations/eu-ai-act) applies alongside the [Medical Device Regulation](/regulations/eu-mdr). Training-data use must satisfy privacy law, and models are part of the attack surface addressed in [medical device security](/domains/healthcare-cybersecurity/medical-device-security).

## Limitations and challenges

Premarket evidence is often retrospective; prospective outcome evidence is less common. Performance can drift as scanners, protocols and populations change. Public summaries may give limited detail on training data demographics. Local validation and monitoring demand skills many organizations lack.

## Economics and adoption

Payment is the main adoption constraint: most AI device use is not separately reimbursed, so purchasers rely on efficiency or quality arguments. Vendors sell subscriptions, per-study fees or bundle AI into equipment.

## Research directions

Post-market performance monitoring, robust and equitable models, calibrated uncertainty, evaluation of generative and foundation models as device components, and human–AI interaction design.

## Practical example

Hypothetical example: a synthetic hospital evaluates a cleared chest X-ray triage tool. Before go-live, the governance committee tests it on several hundred of the hospital's own historical studies, checks subgroup performance, defines who sees the alerts, and sets a quarterly review of flagged-case accuracy.
