---
id: d09-s5
summary: Ophthalmology AI interprets retinal photographs and optical coherence tomography to screen for diabetic retinopathy and other eye diseases, and includes the first autonomous diagnostic AI authorized in the United States.
technologyIds: [tech-computer-vision, tech-deep-learning, tech-edge-ai, tech-multimodal-ai, tech-uncertainty-quantification]
relatedSubdomainIds: [d27-s4, d11-s1, d06-s5, d10-s3, d06-s1, d30-s2, d07-s1]
keyTerms:
  - term: Diabetic retinopathy
    definition: Damage to the blood vessels of the retina caused by diabetes, a leading cause of preventable vision loss that is often symptomless in early stages.
  - term: Fundus photography
    definition: Color photography of the back of the eye, including the retina, optic disc and blood vessels, taken through the pupil with a specialized camera.
  - term: Optical coherence tomography
    definition: An imaging technique, abbreviated OCT, that uses reflected light to produce micrometer-resolution cross-sectional images of the retina's layers.
  - term: Autonomous AI
    definition: A system that produces a clinical output, such as a screening result, without a clinician interpreting the underlying image or data, and is regulated as a medical device.
  - term: Gradeability
    definition: Whether an image is of sufficient quality for a human or algorithm to make a reliable assessment; ungradable images require repeat imaging or referral.
referenceIds:
  - ref-d07-d09-gulshan-2016-retinopathy
  - ref-d07-d09-abramoff-2018-pivotal
  - ref-d07-d09-de-fauw-2018-retinal
  - ref-d07-d09-fda-cds-guidance
  - ref-d07-d09-fda-ai-device-list
reviewStatus: ai-drafted-unreviewed
---
## Overview

The eye is the one place where blood vessels and nerve tissue can be photographed directly and non-invasively, and ophthalmic imaging is standardized, digital and abundant. These properties made ophthalmology an early proving ground for medical deep learning. The best-established use is screening people with diabetes for retinopathy, a condition where treatment prevents blindness but where many patients miss recommended eye examinations because specialist access is limited.

## Plain-language explanation

Diabetes can slowly damage the light-sensitive layer at the back of the eye, usually with no symptoms until vision is threatened. People with diabetes are advised to have regular eye checks, but many do not get them. With a special camera in a family doctor's office, a photograph of the back of the eye can be analyzed by software in about a minute. The software says either "no significant disease, re-screen later" or "see an eye specialist". It does not treat anything; it sorts who needs to be seen.

## How it works

A fundus camera captures one or more images per eye. The software first assesses gradeability; poor images prompt a retake. A convolutional neural network, or a set of detectors for individual lesion types such as microaneurysms and hemorrhages, then produces a disease-level output that is mapped to a referral decision.

Three landmark studies trace the path from algorithm to deployed product. A 2016 study trained a deep network on over a hundred thousand graded retinal photographs and showed high sensitivity and specificity for referable diabetic retinopathy on two validation sets [[ref-d07-d09-gulshan-2016-retinopathy]]. A 2018 study on OCT volumes used a two-stage design (segmentation of tissue types, then classification) to recommend referral urgency across many retinal conditions at a level comparable to experts in a retrospective evaluation [[ref-d07-d09-de-fauw-2018-retinal]]. Also in 2018, a prospective pivotal trial in primary care offices tested an autonomous system against a reading-center reference standard with pre-specified endpoints; it supported the first US FDA authorization, through the De Novo pathway, of an AI system that gives a screening result without clinician interpretation of the image [[ref-d07-d09-abramoff-2018-pivotal]].

## Workflow and stakeholders

In the autonomous model, staff at a [primary care clinic](/stakeholders/primary-care-clinics) with brief training take the photographs during a routine diabetes visit; a positive or ungradable result generates a referral to an eye-care professional. In the assistive model, images are sent to a remote reader whose worklist is prioritized by software (a form of [remote consultation](/domains/virtual-healthcare/remote-consultations)). Ophthalmologists and optometrists in [specialty clinics](/stakeholders/specialty-clinics) use OCT quantification to guide injection therapy for macular disease. Screening programs connect to [preventive screening](/domains/consumer-and-preventive-health/preventive-screening).

## Data, algorithms and AI

Training requires images graded against a consistent standard, typically by multiple ophthalmologists with adjudication because individual graders disagree. Class imbalance is marked: most screened eyes are normal. Operating thresholds are set for high sensitivity, accepting some false referrals. Research on "oculomics" suggests retinal images also carry signals related to cardiovascular and other systemic conditions; these associations are scientifically interesting but not established screening tools. [Uncertainty quantification](/technologies/uncertainty-quantification) helps route doubtful cases to humans.

{{diagram:diagnostic-test-matrix}}

## Standards and infrastructure

Ophthalmic images can be stored in [DICOM](/standards/dicom), though many devices still export proprietary formats, complicating multi-vendor deployments. Inference may run in the cloud or on the device (see [Edge AI](/technologies/edge-ai)); results return to the EHR as a report or [FHIR](/standards/hl7-fhir) DiagnosticReport.

## Regulation, privacy and risk

Autonomous screening is the clearest contrast with non-device clinical decision support: the software analyzes a medical image and no clinician reviews the basis of each result, so it fails the exclusion criteria in the FDA [CDS guidance](/regulations/fda-cds-guidance) and is regulated as a device with prospective clinical evidence [[ref-d07-d09-fda-cds-guidance]] (see [FDA regulatory intelligence](/domains/healthcare-regulatory-intelligence/fda-regulatory-intelligence) and [AI-enabled medical devices](/domains/medical-devices/ai-enabled-medical-devices)). Several ophthalmic AI devices appear on the FDA's public list [[ref-d07-d09-fda-ai-device-list]]. Indications are narrow: authorized systems screen for specified conditions in specified populations with specified cameras and do not exclude other eye disease. Retinal images are biometric identifiers and need corresponding protection.

## Limitations and challenges

Real-world image quality is lower than in trials; small pupils, cataract and operator inexperience raise the ungradable rate. A "negative" screen may be misunderstood as a full eye examination, although glaucoma and other conditions are not assessed. The benefit of screening depends on referred patients actually attending follow-up, which is frequently the weakest link. Performance across cameras and populations needs local confirmation.

## Economics and adoption

Autonomous retinopathy screening is one of the few AI services with its own US procedure code, which gives it a defined payment route; adoption still depends on camera cost, staff time and referral capacity. In many countries, national screening programs with human graders already exist, and AI is evaluated as a way to reduce grading workload.

## Research directions

Topics include handheld and smartphone-based imaging, multi-disease screening from one image, prediction of disease progression to personalize screening intervals, and foundation models pretrained on large unlabelled retinal image collections.

## Practical example

Hypothetical example: A synthetic patient with type 2 diabetes who has not had an eye examination in four years attends a fictional primary care clinic. A medical assistant photographs both eyes; the first images of the left eye are rejected for quality and retaken. The system returns a positive result for more-than-mild retinopathy, and the clinic books an ophthalmology appointment before the patient leaves and explains that the result is a screening finding to be confirmed by the specialist.
