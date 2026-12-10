---
id: d03-s4
summary: Measurement of the regulatory layer above DNA sequence — methylation, chromatin accessibility, histone modifications and three-dimensional genome organisation — and its use in cell-type identification, tumour classification and biological age estimation.
technologyIds:
  - tech-bioinformatics
  - tech-machine-learning
  - tech-deep-learning
  - tech-biomedical-foundation-models
  - tech-bayesian-modeling
relatedSubdomainIds:
  - d03-s2
  - d03-s5
  - d02-s1
  - d02-s5
  - d04-s3
keyTerms:
  - term: CpG site
    definition: A cytosine immediately followed by a guanine in the DNA sequence, the predominant context for methylation in mammalian genomes and the unit most epigenetic assays quantify.
  - term: Chromatin accessibility
    definition: The degree to which a genomic region is physically open to protein binding, serving as a proxy for whether regulatory elements in that region are active in a given cell type.
  - term: Enhancer
    definition: A regulatory DNA element that increases transcription of a target gene, often located far from it in linear sequence but brought close by three-dimensional folding.
  - term: Epigenetic clock
    definition: A predictive model that estimates chronological or biological age from methylation levels at a selected set of sites, whose deviation from actual age is studied as an ageing marker.
  - term: Bisulfite conversion
    definition: A chemical treatment that converts unmethylated cytosines to uracil while leaving methylated cytosines intact, allowing methylation to be read as a sequence difference.
referenceIds:
  - ref-d01-d03-encode-2012
  - ref-d01-d03-buenrostro-2013-atac
  - ref-d01-d03-horvath-2013-clock
  - ref-d01-d03-encode-portal
  - ref-d01-d03-leek-2010-batch-effects
reviewStatus: ai-drafted-unreviewed
---
## Overview

Epigenomics measures the regulatory annotations layered on top of DNA sequence: methylation of cytosines, chemical modifications of histone proteins, physical accessibility of chromatin, and the three-dimensional folding that brings distant elements together. These marks are largely what distinguishes a liver cell from a neuron despite identical genomes, and large consortium efforts catalogued them systematically across cell types [[ref-d01-d03-encode-2012]] [[ref-d01-d03-encode-portal]].

## Plain-language explanation

Every cell carries the same instruction manual, yet cells behave entirely differently. The difference lies in which pages are bookmarked, which are glued shut, and how the book is folded so that distant pages touch.

Epigenomics reads those annotations. Chemical tags on the DNA and on the proteins that package it mark regions as active or silenced. How tightly the DNA is wound determines whether the cell's machinery can reach a region at all. And because the genome is folded in three dimensions, a control element can act on a gene far away in linear sequence but adjacent in space.

These annotations are informative in two distinct ways. They reveal what type of cell a sample came from, which makes them powerful classifiers — tumour type from methylation pattern, for instance. And because they change with age and exposure, they serve as records of biological history in a way the fixed genome cannot.

## How it works

**Methylation.** Bisulfite or enzymatic conversion turns unmethylated cytosines into a different base, so methylation becomes readable as sequence. Readouts range from genome-wide sequencing to targeted arrays covering selected CpG sites. Long-read sequencing can detect methylation directly from raw signal without chemical conversion.

**Chromatin accessibility.** Transposase-based assays insert sequencing adapters preferentially into open chromatin, requiring far fewer cells than earlier nuclease-based approaches and making the assay practical for clinical-scale and single-cell work [[ref-d01-d03-buenrostro-2013-atac]].

**Histone modifications and protein occupancy.** Antibody-based enrichment followed by sequencing maps where specific modifications or transcription factors are located, with characteristic signatures distinguishing active promoters, active enhancers, repressed domains and heterochromatin.

**Three-dimensional organisation.** Proximity ligation methods capture which genomic regions are physically close, revealing loops, topologically associating domains and compartments.

Computationally, the common tasks are peak calling, differential methylation or accessibility testing, chromatin state segmentation combining multiple marks into interpretable state labels, motif enrichment to infer which transcription factors drive a set of regions, and linking regulatory elements to target genes — the last being substantially harder than it appears, since physical proximity does not establish regulatory effect.

Predictive applications are notable: methylation at a defined set of sites predicts chronological age closely enough to constitute a clock, with deviation from actual age studied as a biological ageing measure [[ref-d01-d03-horvath-2013-clock]].

## Workflow and stakeholders

Research epigenomics is conducted by [academic research institutions](/stakeholders/academic-research-institutions) and core facilities within [academic medical centers](/stakeholders/academic-medical-centers). Clinical applications are growing in neuropathology and oncology, where methylation-based tumour classification supports diagnosis, and in cell-free DNA methylation for tissue-of-origin inference, performed by [diagnostic laboratories](/stakeholders/diagnostic-laboratories) in the [laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle) and feeding [digital pathology](/domains/medical-diagnostics/digital-pathology) and [oncology AI](/domains/specialty-medicine/oncology-ai).

## Data, algorithms and AI

Methylation data are proportions bounded between zero and one, requiring beta or logistic-normal models rather than Gaussian assumptions, and are strongly influenced by cell-type composition — so a tissue-level methylation difference frequently reflects a shift in which cells are present rather than a change within cells. Deconvolution using reference methylomes is therefore routine. Accessibility and occupancy data are count-based with pronounced background structure. Sequence-to-function deep models predict accessibility, modification and expression from DNA sequence alone, which supports in silico mutagenesis to prioritise non-coding variants; these models are powerful at capturing sequence grammar but their predictions of variant effect require experimental validation. Pretrained genomic sequence models are an active area under [biomedical foundation models](/technologies/biomedical-foundation-models). Batch structure is as consequential here as elsewhere [[ref-d01-d03-leek-2010-batch-effects]], and array-based methylation studies are particularly sensitive to chip position effects.

## Standards and infrastructure

Consortium data portals publish uniformly processed data with defined quality metrics, which has made epigenomics unusually reusable [[ref-d01-d03-encode-portal]]. Formats are standard sequencing formats plus interval and signal track conventions. Semantic annotation of cell types and tissues uses ontologies, connecting to [medical ontologies](/domains/biomedical-knowledge-engineering/medical-ontologies) and supported by [RDF](/standards/rdf) and [OWL](/standards/owl) representations. Infrastructure needs careful tracking of antibody lots for occupancy assays, since reagent variability is a major reproducibility factor.

## Regulation, privacy and risk

Human-sample research engages the [Common Rule](/regulations/common-rule), [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) and [GDPR](/regulations/gdpr). Clinical methylation classifiers fall under laboratory regulation and may raise [Software as a Medical Device](/regulations/samd) questions where the classification algorithm is the test, with device oversight under [FDA medical device oversight](/regulations/fda-medical-device-oversight) or [IVDR](/regulations/eu-ivdr). A distinctive privacy point: methylation data permit inference of age, smoking status, some exposures and, through underlying sequence, genotype — so epigenomic data are identifiable and sensitive in multiple independent ways.

## Limitations and challenges

Cell-type composition confounds nearly every tissue-level epigenomic comparison. Antibody specificity limits occupancy assays. Linking enhancers to target genes remains unreliable, which blunts the interpretation of non-coding variants. Causality is especially fraught: a methylation difference may cause, result from, or merely accompany a transcriptional change, and cross-sectional data cannot distinguish these. Epigenetic clock deviations are robust statistical phenomena whose mechanistic meaning and modifiability remain debated, and they should not be presented to patients as actionable measures of health.

## Economics and adoption

Methylation arrays are inexpensive and highly reproducible, which has driven large population studies; sequencing-based assays cost more but give complete coverage. Clinical adoption is most advanced where a classification problem is hard by conventional means — central nervous system tumour typing is the clearest example — because that is where the marginal diagnostic value justifies the assay.

## Research directions

Active areas include single-cell multi-modal assays measuring accessibility and expression in the same cell, direct long-read detection of modifications, reliable enhancer-to-gene mapping, causal perturbation of specific marks using epigenome editing, cell-free methylation for early cancer detection with attention to overdiagnosis, and mechanistic interpretation of ageing clocks.

## Practical example

Hypothetical example: in an invented study, methylation arrays are run on 120 synthetic liver biopsies with cases and controls balanced across chips and positions. A fabricated 850,000 CpG sites are measured; 1,240 show invented differential methylation, but reference-based deconvolution attributes most of the signal to an increased immune cell fraction. After adjusting for estimated composition, an invented 90 sites remain, concentrated in enhancers of a fabricated inflammatory gene. The team reports both the unadjusted and adjusted results so readers can see the effect of composition. All figures are invented.
