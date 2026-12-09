---
id: d06-s1
summary: Radiology AI applies machine learning, chiefly deep learning on images, to detect, triage, measure and characterise findings on X-ray, CT, MRI, ultrasound and mammography, and to improve image acquisition and reporting workflow.
technologyIds: [tech-computer-vision, tech-deep-learning, tech-biomedical-foundation-models, tech-federated-learning, tech-uncertainty-quantification, tech-large-language-models]
relatedSubdomainIds: [d06-s2, d06-s5, d17-s4, d11-s1, d09-s1, d09-s3, d27-s4, d30-s3, d08-s4]
keyTerms:
  - term: Computer-aided detection
    definition: Software that marks regions of a medical image that may contain an abnormality so that a human reader can review them; often abbreviated CADe.
  - term: Computer-aided triage
    definition: Software that analyses incoming studies and flags or reorders those with suspected urgent findings in the reading worklist, without removing any study from human review.
  - term: Segmentation
    definition: The assignment of each pixel or voxel in an image to a structure or lesion, enabling measurement of volumes, shapes and change over time.
  - term: Dataset shift
    definition: A difference between the data a model was trained on and the data it meets in use, for example new scanner models or patient populations, which can degrade performance.
  - term: Automation bias
    definition: The tendency of people to over-rely on automated suggestions, accepting incorrect outputs or failing to notice findings the software did not flag.
referenceIds: [ref-d04-d06-fda-ai-devices, ref-d04-d06-bossuyt-2015-stard, ref-d04-d06-mckinney-2020-mammography, ref-d04-d06-tcia]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Radiology was the first clinical specialty to be fully digital, with images stored and exchanged in a common standard ([DICOM](/standards/dicom)), which made it the natural starting point for image-based machine learning. Radiology products make up the largest group on the FDA's public list of authorised AI-enabled medical devices [[ref-d04-d06-fda-ai-devices]]. Applications fall into a few families: detection and characterisation of findings, triage of urgent studies, quantification, image reconstruction and enhancement, and workflow or reporting assistance. This article sits within [medical diagnostics](/domains/medical-diagnostics), whose concepts of sensitivity, specificity and base rates govern how these tools should be judged.

## Plain-language explanation

A radiologist looks through hundreds or thousands of images a day searching for small abnormalities. Radiology AI is software that has been shown very many labelled scans and has learned visual patterns that go with particular findings — a bleed, a nodule, a fracture. It can put a likely-urgent scan at the top of the pile, outline a tumour so it can be measured, or point to a spot worth a second look. In nearly all current uses a radiologist still reads the study and signs the report; the software is a second pair of eyes, and like any reader it makes both kinds of mistake.

## How it works

1. **Data and labels.** Images are paired with labels from reports, expert annotation or a stronger reference standard such as biopsy or follow-up.
2. **Model.** Convolutional neural networks and vision transformers ([computer vision](/technologies/computer-vision), [deep learning](/technologies/deep-learning)) learn features directly from pixels. Encoder–decoder networks produce segmentations; classifiers output a probability per finding.
3. **Threshold.** A continuous score is turned into a flag at an operating point that fixes the sensitivity–specificity trade-off for the intended use.
4. **Integration.** The archive routes eligible studies to the algorithm, which returns results as DICOM objects (structured reports, overlays, secondary captures) or as a worklist priority, following the [medical imaging lifecycle](/workflows/medical-imaging-lifecycle).
5. **Human review.** The radiologist accepts, edits or rejects the output.

Upstream, deep-learning reconstruction produces images from lower-dose CT or faster MRI acquisitions; downstream, [large language models](/technologies/large-language-models) are being used to draft report impressions ([clinical summarization](/domains/clinical-documentation/clinical-summarization)).

## Workflow and stakeholders

Radiologists and radiographers at [hospitals](/stakeholders/hospitals) and [imaging centers](/stakeholders/imaging-centers) are the users; referring [physicians](/stakeholders/physicians) receive faster or more quantitative reports. Vendors include scanner manufacturers and independent developers; registry examples are [Aidoc](/companies/aidoc), [Viz.ai](/companies/viz-ai), [Lunit](/companies/lunit), [Qure.ai](/companies/qure-ai), [Harrison.ai](/companies/harrison-ai), [Rad AI](/companies/rad-ai) and [HeartFlow](/companies/heartflow) (not endorsements). Local governance committees decide deployment and monitoring ([clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance)).

## Data, algorithms and AI

Evaluation should report sensitivity, specificity and predictive values at the deployed threshold, on data from sites and scanners not used in training, following diagnostic-accuracy reporting guidance [[ref-d04-d06-bossuyt-2015-stard]]. A large retrospective evaluation of a mammography screening system reported performance comparable to or exceeding human readers on UK and US datasets [[ref-d04-d06-mckinney-2020-mammography]]; this was a retrospective comparison, and the effect of any system on cancer outcomes depends on prospective use within a screening pathway ([preventive screening](/domains/consumer-and-preventive-health/preventive-screening)). Public collections such as The Cancer Imaging Archive support research [[ref-d04-d06-tcia]]. [Federated learning](/technologies/federated-learning) trains across institutions without pooling images.

## Regulation, privacy and risk

In the US most diagnostic radiology AI is [Software as a Medical Device](/regulations/samd) under [FDA oversight](/regulations/fda-medical-device-oversight), commonly cleared through the 510(k) pathway for a specific intended use, modality and population. [Predetermined change control plans](/regulations/fda-pccp) allow pre-agreed model updates. The EU applies the [MDR](/regulations/eu-mdr) and the [AI Act](/regulations/eu-ai-act). Clearance is not evidence of improved outcomes. Images used for development must be de-identified, including pixel-level burned-in text.

## Limitations and challenges

- **Generalisation**: performance can fall with different scanners, protocols or populations.
- **Base rates**: a triage tool for a rare finding will generate mostly false alerts even at high specificity.
- **Narrow scope**: most tools detect one finding; a radiologist is responsible for all of them.
- **Human factors**: automation bias and alert fatigue.
- **Evidence**: prospective and outcome studies are less common than retrospective accuracy studies.
- **Monitoring**: performance drift after deployment needs local surveillance.

## Economics and adoption

Costs include licences, integration and compute; returns are argued in terms of turnaround time and reader efficiency. Dedicated reimbursement is limited and varies by payer and country.

## Research directions

Foundation models pretrained on large image–report corpora, opportunistic screening from scans acquired for other reasons, calibrated uncertainty, and randomized comparisons of AI-supported versus standard reading.

## Practical example

Hypothetical example: A synthetic hospital deploys an invented triage tool for intracranial bleeding on head CT with 92% sensitivity and 94% specificity. Bleeds are present in about 8% of its head CTs, so roughly 57% of flags are true. A flagged overnight scan for fictional patient "J. Doe" jumps the queue and is read in minutes. The department tracks weekly flag counts and a sample of unflagged bleeds to monitor missed cases.
