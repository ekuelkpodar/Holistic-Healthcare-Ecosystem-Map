---
id: d09-s1
summary: Oncology AI applies machine learning to cancer screening, pathology, imaging, genomic interpretation, radiotherapy planning and treatment selection, mostly as assistive tools within multidisciplinary cancer care.
technologyIds: [tech-computer-vision, tech-deep-learning, tech-bioinformatics, tech-survival-analysis, tech-multimodal-ai, tech-biomedical-foundation-models]
relatedSubdomainIds: [d06-s2, d06-s1, d02-s4, d02-s3, d05-s1, d27-s4, d07-s2, d03-s5]
keyTerms:
  - term: Tumor board
    definition: A regular multidisciplinary meeting in which surgeons, oncologists, radiologists, pathologists and others review individual cancer cases and agree on a treatment plan.
  - term: Whole-slide image
    definition: A high-resolution digital scan of an entire glass pathology slide, often billions of pixels, viewable and analyzable on a computer.
  - term: Auto-contouring
    definition: Automated outlining of tumors and normal organs on planning scans for radiotherapy, which a clinician reviews and edits before dose planning.
  - term: Companion diagnostic
    definition: A test that identifies patients likely to benefit from, or be harmed by, a specific therapy and is referenced in that therapy's labeling.
  - term: Multiple instance learning
    definition: A weakly supervised learning approach in which a label applies to a bag of items, such as a slide-level diagnosis applied to thousands of image tiles.
referenceIds:
  - ref-d07-d09-mckinney-2020-breast
  - ref-d07-d09-campanella-2019-pathology
  - ref-d07-d09-bejnordi-2017-camelyon
  - ref-d07-d09-nci-gdc
  - ref-d07-d09-tcia
  - ref-d07-d09-nci-seer
reviewStatus: ai-drafted-unreviewed
---
## Overview

Cancer care generates more varied data per patient than almost any other field: screening images, biopsy slides, molecular profiles, staging scans, radiotherapy plans, and years of treatment and response records. Decisions are made by teams and depend on integrating these sources. AI in oncology is therefore a family of applications along the pathway, from detecting a suspicious lesion to predicting which therapy a tumor will respond to.

## Plain-language explanation

Finding and treating cancer involves many experts looking closely at different kinds of evidence: X-ray images, thin slices of tissue under a microscope, and the tumor's genetic code. Computer programs can act as a second pair of eyes on images and slides, help outline the area to be treated with radiation, and help match a tumor's genetic changes with medicines designed for them. The cancer team still makes the plan with the patient.

## How it works

- **Screening and detection**: algorithms mark suspicious regions on mammograms, CT scans or colonoscopy video. A retrospective evaluation on screening mammograms from the UK and US reported performance comparable to radiologists and modeled a reduced second-reader workload [[ref-d07-d09-mckinney-2020-breast]].
- **Computational pathology**: a whole-slide image is cut into tiles; a network scores each tile and an aggregation step yields a slide-level result. In a research challenge, the best algorithms detected lymph-node metastases with accuracy comparable to pathologists working under time constraints [[ref-d07-d09-bejnordi-2017-camelyon]]. Multiple instance learning allowed training on large slide archives using only the diagnostic report as the label [[ref-d07-d09-campanella-2019-pathology]].
- **Genomic interpretation**: [bioinformatics](/technologies/bioinformatics) pipelines call variants from tumor sequencing; knowledge bases annotate which are actionable (see [genetic variant interpretation](/domains/genomics-and-precision-medicine/genetic-variant-interpretation)).
- **Radiotherapy**: auto-contouring segments organs at risk and targets on planning CT, and optimization algorithms compute beam arrangements that deliver the prescribed dose while sparing normal tissue.
- **Prognosis and response**: [survival analysis](/technologies/survival-analysis) models estimate recurrence risk; imaging tools measure tumor burden over time.

## Workflow and stakeholders

Outputs feed the tumor board, where pathologists, radiologists, surgeons, medical and radiation oncologists agree a plan. [Diagnostic laboratories](/stakeholders/diagnostic-laboratories) perform molecular testing, [academic medical centers](/stakeholders/academic-medical-centers) run trials, and [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) develop targeted therapies with companion diagnostics. Matching patients to trials by molecular and clinical criteria links oncology to [patient recruitment and matching](/domains/clinical-trials-and-research-intelligence/patient-recruitment-and-matching), and therapy choice to [personalized treatment selection](/domains/genomics-and-precision-medicine/personalized-treatment-selection). Representative companies include [Tempus](/companies/tempus), [Foundation Medicine](/companies/foundation-medicine), [Guardant Health](/companies/guardant-health), [Paige](/companies/paige), [PathAI](/companies/pathai), [Lunit](/companies/lunit) and [Flatiron Health](/companies/flatiron-health).

## Data, algorithms and AI

Public resources underpin much research: the Genomic Data Commons hosts The Cancer Genome Atlas with molecular and clinical data across many tumor types [[ref-d07-d09-nci-gdc]]; The Cancer Imaging Archive hosts de-identified imaging collections [[ref-d07-d09-tcia]]; and SEER provides population-based incidence and survival statistics for the United States [[ref-d07-d09-nci-seer]]. Research models increasingly combine modalities, for example predicting molecular features from routine histology, an approach that is promising but requires confirmation against the molecular test before clinical reliance. Foundation models pretrained on very large slide collections are a current research focus (see [digital pathology](/domains/medical-diagnostics/digital-pathology) and [single-cell and spatial biology](/domains/multi-omics-and-computational-biology/single-cell-and-spatial-biology)).

## Standards and infrastructure

Radiology and radiotherapy objects use [DICOM](/standards/dicom), including dedicated radiotherapy structure and plan objects; pathology is adopting DICOM whole-slide imaging alongside proprietary scanner formats. Whole-slide images demand substantial storage and GPU capacity. Structured cancer staging and regimen data are exchanged with [FHIR](/standards/hl7-fhir) profiles, though adoption is uneven.

## Regulation, privacy and risk

Detection and diagnostic software is regulated as a medical device ([FDA oversight](/regulations/fda-medical-device-oversight) in the US; [MDR](/regulations/eu-mdr) and [IVDR](/regulations/eu-ivdr) in the EU). Tumor sequencing tests used to select therapy may be regulated as in vitro diagnostics. Germline findings discovered during tumor testing carry implications for relatives, raising consent and privacy issues. The principal clinical risks are false reassurance from a missed cancer and over-diagnosis of indolent lesions.

## Limitations and challenges

Slide appearance varies with staining and scanner, and imaging with vendor and protocol, so models need local validation. Rare cancers have little training data. Retrospective reader studies do not show whether screening AI changes mortality. Treatment-selection models trained on observational data face confounding by indication. Digital pathology itself is a prerequisite that many laboratories have not completed.

## Economics and adoption

Radiotherapy auto-contouring is widely adopted because it saves clinician time without changing the decision-maker. Pathology AI adoption depends on the capital cost of slide digitization. Reimbursement for AI interpretation is limited and jurisdiction-specific.

## Practical example

Hypothetical example: A fictional cancer center reviews a synthetic patient with newly diagnosed lung cancer. An algorithm has pre-measured the tumor on CT, a pathology tool has flagged regions for the pathologist's review, and the sequencing report lists a targetable alteration with a matching open trial. At the tumor board, the pathologist confirms the diagnosis, the team notes a comorbidity the tools knew nothing about, and the plan is agreed with the patient the following day.
