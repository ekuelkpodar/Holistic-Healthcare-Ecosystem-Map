---
id: d06-s5
summary: Multimodal diagnostics combines different kinds of diagnostic data—imaging, pathology, laboratory results, physiological signals, genomics and clinical text—in integrated human workflows and machine-learning models to reach more accurate or more informative conclusions than any single source provides.
technologyIds: [tech-multimodal-ai, tech-biomedical-foundation-models, tech-deep-learning, tech-large-language-models, tech-uncertainty-quantification, tech-knowledge-graphs]
relatedSubdomainIds: [d06-s1, d06-s2, d06-s3, d06-s4, d07-s1, d02-s4, d09-s1, d03-s5, d16-s5, d15-s1]
keyTerms:
  - term: Data fusion
    definition: The combination of information from several sources or modalities into one model or decision, performed at the level of raw inputs, learned features or final predictions.
  - term: Late fusion
    definition: A fusion strategy in which separate models are trained for each modality and only their outputs are combined, which tolerates missing modalities but cannot learn fine-grained interactions.
  - term: Integrated diagnostics
    definition: The coordinated interpretation of radiology, pathology, laboratory and molecular results into a single coherent diagnostic conclusion for a patient.
  - term: Vision–language model
    definition: A model trained jointly on images and associated text so that it can relate visual content to language, for example linking scans to report sentences.
  - term: Modality missingness
    definition: The situation in which some data types are unavailable for some patients, often for clinical reasons, which complicates both training and use of multimodal models.
referenceIds: [ref-d04-d06-tcia, ref-d04-d06-physionet]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Clinicians have always diagnosed multimodally: a cancer diagnosis combines the scan, the biopsy, tumour markers, molecular tests and the patient's history, often in a multidisciplinary meeting. What is new is the attempt to do this computationally — to build models that take several data types as input — and organisationally, through "integrated diagnostics" services that issue a combined interpretation. The motivation is that modalities are complementary: imaging shows where and how large, pathology shows what kind, laboratory and molecular tests show function and biology. This article draws together the other subdomains of [medical diagnostics](/domains/medical-diagnostics).

## Plain-language explanation

Imagine trying to understand a film from the pictures alone, or the sound alone; together they make sense. Diagnosis is similar. A shadow on a lung scan could be many things, but combined with blood results, a tissue sample and the person's history, the picture becomes much clearer. Doctors already put these pieces together in their heads and in team meetings. Multimodal diagnostics tries to help by having computers assemble and weigh the pieces too — while remembering that a combined answer is only as trustworthy as its weakest ingredient.

## How it works

**Human integration.** Tumour boards and diagnostic management teams review all results together; integrated reports reconcile discrepancies (for example imaging–pathology discordance after a biopsy).

**Model integration.** Each modality is first encoded — images by vision networks ([radiology AI](/domains/medical-diagnostics/radiology-ai), [digital pathology](/domains/medical-diagnostics/digital-pathology)), waveforms by signal models ([ECG interpretation](/domains/medical-diagnostics/ecg-interpretation)), tabular results ([laboratory diagnostics](/domains/medical-diagnostics/laboratory-diagnostics)) and text by language models. Fusion then occurs:

| Strategy | Mechanism | Trade-off |
|---|---|---|
| Early fusion | Concatenate raw or low-level inputs | Can learn interactions; needs aligned, complete data |
| Intermediate fusion | Combine learned embeddings, often with attention | Flexible; most common in current research |
| Late fusion | Combine per-modality predictions | Robust to missing modalities; limited interaction |

**Probabilistic view.** Sequential test results update disease probability as described in the parent domain; combining tests is only straightforward when their errors are independent given disease status. Correlated tests add less information than their individual accuracies suggest.

## Workflow and stakeholders

Radiologists, pathologists, laboratory specialists, geneticists and treating [physicians](/stakeholders/physicians) at [academic medical centers](/stakeholders/academic-medical-centers) and [hospitals](/stakeholders/hospitals) are the human integrators. Developers include [healthcare AI startups](/stakeholders/healthcare-ai-startups) and diagnostics companies; a registry example working across molecular and clinical data is [Tempus](/companies/tempus) (not an endorsement). Outputs feed [differential diagnosis](/domains/clinical-decision-support/differential-diagnosis) and [personalized treatment selection](/domains/genomics-and-precision-medicine/personalized-treatment-selection).

## Data, algorithms and AI

Multimodal training needs datasets in which the same patients have several data types linked. Public examples include cancer cohorts with genomic data and slide images in the NCI Genomic Data Commons and related radiology in The Cancer Imaging Archive [[ref-d04-d06-tcia]], and critical-care records with associated signals and images on PhysioNet under credentialed access [[ref-d04-d06-physionet]]. Methods come from [multimodal AI](/technologies/multimodal-ai): contrastive pretraining of vision–language models on image–report pairs, cross-attention transformers, and generalist [biomedical foundation models](/technologies/biomedical-foundation-models). As of 2025, most multimodal diagnostic models are research prototypes evaluated retrospectively; evidence from prospective clinical use is limited.

## Standards and infrastructure

Bringing modalities together relies on interoperability: [DICOM](/standards/dicom) for radiology and pathology images, [HL7 FHIR](/standards/hl7-fhir) resources and [LOINC](/standards/loinc) codes for results, and reliable patient and time alignment across systems ([longitudinal patient records](/domains/electronic-health-records/longitudinal-patient-records)). Shared identifiers and timestamps are prerequisites that are often harder than the modelling.

## Regulation, privacy and risk

A multimodal diagnostic algorithm is generally [Software as a Medical Device](/regulations/samd); regulators assess it for a defined intended use, and each input source becomes part of that specification. Under the [EU AI Act](/regulations/eu-ai-act), AI that is a medical device requiring third-party conformity assessment is treated as high-risk. Linking modalities increases re-identification risk, since combinations of imaging, genomic and clinical data are more distinctive than any one alone.

## Limitations and challenges

- **Missing modalities are informative**: a test was ordered because of clinical suspicion, so presence of data can leak the answer during training.
- **Shortcut learning**: models may exploit site, scanner or workflow artefacts correlated with outcome.
- **Small linked datasets** relative to model capacity, raising overfitting risk.
- **Attribution**: it is hard to know which input drove a prediction, complicating error analysis.
- **Validation burden** grows with each input, as does the chance that one upstream change degrades the system.
- **Incremental value** over the best single modality must be demonstrated, not assumed.

## Research directions

Models robust to arbitrary missing inputs, calibrated uncertainty that widens when modalities conflict ([uncertainty quantification](/technologies/uncertainty-quantification)), prospective trials of integrated diagnostic pathways, and links to [patient digital twins](/domains/healthcare-digital-twins/patient-digital-twins).

## Practical example

Hypothetical example: A fictional patient, "Case M-01", has a lung nodule on CT. An invented research model combines nodule image features, two blood biomarkers and smoking history from the record. Imaging alone gives a 30% malignancy estimate; the combined model gives 62%, with a wide uncertainty interval because one biomarker is missing. The multidisciplinary team treats the output as one input among several and proceeds to biopsy, which remains the reference standard.
