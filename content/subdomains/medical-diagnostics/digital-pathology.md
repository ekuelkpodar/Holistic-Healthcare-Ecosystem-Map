---
id: d06-s2
summary: Digital pathology converts glass microscope slides into high-resolution whole-slide images that pathologists view on screens and that computational methods analyse to detect, grade and quantify disease in tissue.
technologyIds: [tech-computer-vision, tech-deep-learning, tech-biomedical-foundation-models, tech-multimodal-ai, tech-distributed-systems]
relatedSubdomainIds: [d06-s1, d06-s5, d09-s1, d03-s5, d17-s4, d02-s4, d12-s4]
keyTerms:
  - term: Whole-slide image
    definition: A digital image of an entire glass microscope slide captured at high magnification and stored as a multi-resolution pyramid that can be panned and zoomed like a map.
  - term: Haematoxylin and eosin stain
    definition: The standard histology stain in which haematoxylin colours cell nuclei blue-purple and eosin colours cytoplasm and extracellular material pink.
  - term: Multiple instance learning
    definition: A weakly supervised approach in which a model learns from a label attached to a whole slide rather than to individual image tiles, inferring which tiles drive the label.
  - term: Stain normalisation
    definition: Image processing that reduces colour differences between slides caused by variation in staining protocols and scanners so that algorithms behave consistently.
  - term: Immunohistochemistry
    definition: A staining technique that uses antibodies to make a specific protein visible in tissue, used to classify tumours and score biomarkers that guide therapy.
referenceIds: [ref-d04-d06-campanella-2019-wsi, ref-d04-d06-dicom, ref-d04-d06-cms-clia]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Microscopic examination of tissue remains the reference standard for diagnosing most cancers and many inflammatory conditions. Digital pathology replaces the optical microscope with a scanner, an image-management system and a display. It enables remote reading, easier second opinions, archiving without physical retrieval, and computational pathology — algorithmic analysis of the images. Adoption for routine primary diagnosis has been slower than in radiology because the glass slide must still be made, files are enormous, and scanning adds a step rather than replacing one. See the parent domain [medical diagnostics](/domains/medical-diagnostics).

## Plain-language explanation

When a surgeon removes a small piece of tissue, a laboratory preserves it, cuts it into slices thinner than a hair, stains them and places them on glass slides. A pathologist studies the slides under a microscope to decide whether cells are cancerous and how aggressive they look. Digital pathology photographs the whole slide in very fine detail, so the pathologist can examine it on a monitor, share it instantly with a colleague elsewhere, and use software that counts cells or highlights suspicious areas.

## How it works

1. **Tissue preparation**: fixation (usually formalin), paraffin embedding, sectioning, staining with haematoxylin and eosin or special stains, cover-slipping. This is unchanged by digitisation, and its quality limits everything downstream.
2. **Scanning**: a whole-slide scanner captures the slide at the equivalent of 20× or 40× objective magnification, producing a gigapixel image stored as a tiled pyramid.
3. **Management and viewing**: an image-management system links images to the case in the laboratory information system and serves tiles to a viewer.
4. **Computational analysis**: because a slide is too large for a neural network to ingest whole, it is divided into tiles. Tile-level features are aggregated to a slide-level prediction. With multiple instance learning, models can be trained from the diagnosis in the pathology report alone, without pixel-level annotation; one study trained on tens of thousands of slides using this approach and proposed using it to let pathologists skip clearly benign slides [[ref-d04-d06-campanella-2019-wsi]].
5. **Sign-out**: the pathologist integrates image findings, ancillary tests and clinical context in the report.

## Workflow and stakeholders

Histotechnologists prepare and scan slides; pathologists at [hospitals](/stakeholders/hospitals), [academic medical centers](/stakeholders/academic-medical-centers) and [diagnostic laboratories](/stakeholders/diagnostic-laboratories) interpret them; oncologists use the result to choose therapy ([oncology AI](/domains/specialty-medicine/oncology-ai), [personalized treatment selection](/domains/genomics-and-precision-medicine/personalized-treatment-selection)). Registry examples of developers and suppliers include [Paige](/companies/paige), [PathAI](/companies/pathai), [Philips](/companies/philips) and [Roche](/companies/roche) (not endorsements). Pharmaceutical sponsors use computational pathology to score biomarkers in trials.

## Data, algorithms and AI

Tasks include tumour detection, grading, mitosis counting, quantifying immunohistochemistry, and — at research stage — predicting molecular alterations or outcome directly from routine stains. Pathology foundation models pretrained with self-supervision on large slide collections are increasingly the starting point ([biomedical foundation models](/technologies/biomedical-foundation-models)). Public slide images accompany genomic data in the NCI Genomic Data Commons (see [data sources](/data-sources)). Links to [single-cell and spatial biology](/domains/multi-omics-and-computational-biology/single-cell-and-spatial-biology) connect morphology with molecular maps.

## Standards and infrastructure

[DICOM](/standards/dicom) includes whole-slide microscopy objects, though many scanners also write proprietary formats, which complicates interoperability [[ref-d04-d06-dicom]]. A single slide can occupy from hundreds of megabytes to several gigabytes, so storage, network bandwidth and tiered archiving are major design factors ([healthcare cloud platforms](/domains/healthcare-cloud-and-computing/healthcare-cloud-platforms)). Display quality and colour calibration affect interpretation.

## Regulation, privacy and risk

In the US, whole-slide imaging systems for primary diagnosis and pathology AI are medical devices under [FDA oversight](/regulations/fda-medical-device-oversight); the FDA first permitted marketing of a whole-slide imaging system for primary diagnosis in 2017 and of an AI tool to assist in detecting prostate cancer on slides in 2021, each for a specified intended use. Laboratories operate under CLIA [[ref-d04-d06-cms-clia]]. In the EU the [IVDR](/regulations/eu-ivdr) applies. Slide images rarely show identity directly, but labels and metadata do and must be removed for research use.

## Limitations and challenges

- **Pre-analytical variation**: fixation, section thickness, staining and scanner differences shift colour and texture and can degrade models.
- **Artefacts**: folds, blur, pen marks and bubbles.
- **Reference standard**: pathologist agreement is imperfect for some grading tasks, so labels are noisy.
- **Rare entities**: few examples of uncommon tumours.
- **Cost**: scanners, storage and workflow redesign without a consistent reimbursement offset.
- **Prediction of molecular status from morphology** is an association learned from data; it does not replace molecular testing unless validated for that use.

## Research directions

Slide-level foundation models, integration with genomics and radiology ([multimodal diagnostics](/domains/medical-diagnostics/multimodal-diagnostics)), stain-free and three-dimensional imaging, and prospective studies of AI-assisted sign-out.

## Practical example

Hypothetical example: A synthetic laboratory scans all prostate biopsy slides. An invented assistance tool highlights three small regions on one of twelve cores for fictional case "S-0001". The pathologist, who had found the other cores benign, reviews the highlighted regions at high magnification, orders an immunohistochemical stain to confirm, and reports a small focus of carcinoma. The laboratory logs whether each highlighted region was confirmed, to audit the tool's false-positive rate.
