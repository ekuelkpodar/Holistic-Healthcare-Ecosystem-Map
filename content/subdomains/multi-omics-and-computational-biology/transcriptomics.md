---
id: d03-s2
summary: Measurement of RNA abundance and structure across the transcriptome using sequencing, and the statistical methods needed for normalisation, differential expression and functional interpretation of count data.
technologyIds:
  - tech-bioinformatics
  - tech-machine-learning
  - tech-deep-learning
  - tech-bayesian-modeling
  - tech-biomedical-foundation-models
relatedSubdomainIds:
  - d03-s1
  - d03-s5
  - d03-s4
  - d02-s1
  - d01-s4
  - d04-s3
keyTerms:
  - term: Differential expression
    definition: Statistically supported difference in a transcript's abundance between conditions, estimated with count models that account for sequencing depth and biological variability.
  - term: Library size normalisation
    definition: Adjustment for the differing total number of reads per sample, necessary because raw counts reflect sequencing effort as well as biological abundance.
  - term: Alternative splicing
    definition: Production of multiple distinct transcripts from one gene by including or excluding exons, which changes protein products without changing the DNA sequence.
  - term: Pseudoalignment
    definition: A fast quantification strategy that assigns reads to compatible transcripts without computing full base-level alignments, trading positional detail for speed.
  - term: Gene set enrichment
    definition: Testing whether predefined groups of functionally related genes are over-represented among the changes observed, rather than interpreting individual genes in isolation.
referenceIds:
  - ref-d01-d03-wang-2009-rnaseq
  - ref-d01-d03-leek-2010-batch-effects
  - ref-d01-d03-geo-home
  - ref-d01-d03-gene-ontology
reviewStatus: ai-drafted-unreviewed
---
## Overview

Transcriptomics measures which RNA molecules are present and in what quantity, providing a readout of the regulatory state of cells and tissues. Sequencing-based measurement replaced hybridisation arrays because it offers wider dynamic range, detects novel transcripts and resolves splice structure rather than relying on predesigned probes [[ref-d01-d03-wang-2009-rnaseq]]. It is the most widely used omics layer, partly because it is comparatively cheap and robust, and partly because almost every biological question produces an expression hypothesis.

## Plain-language explanation

DNA is the permanent instruction manual, identical in nearly every cell. RNA is the working copy made when a particular instruction is actually being used. Measuring RNA therefore tells you which instructions a cell is reading right now — which is why a liver cell and a neuron, with identical DNA, behave completely differently.

The measurement works by converting RNA to DNA, sequencing fragments, and counting how many fragments came from each gene. The counting is the easy part. The hard part is comparison: samples sequenced more deeply yield more counts for everything, biological variation between individuals is substantial, and tens of thousands of genes are tested at once, so chance alone will produce many apparent differences. Careful statistics, not more data, is what separates a finding from an artefact.

## How it works

RNA is extracted and assessed for integrity; ribosomal RNA is depleted or messenger RNA selected by polyadenylated-tail capture; RNA is reverse-transcribed and converted to a sequencing library, optionally retaining strand information. Sequencing yields reads that are either aligned to the genome with splice-aware aligners or quantified against a transcriptome index by pseudoalignment.

Quantification produces a gene- or transcript-level count matrix. Analysis then proceeds: quality control and outlier exclusion → normalisation for library size and composition → assessment of unwanted variation, since processing batch can dominate the principal components [[ref-d01-d03-leek-2010-batch-effects]] → differential expression with negative binomial models and empirical Bayes shrinkage of dispersion estimates → multiple testing correction → functional interpretation by gene set and pathway enrichment against curated annotation [[ref-d01-d03-gene-ontology]].

Variants of the assay answer different questions: long-read sequencing resolves full-length isoforms rather than inferring them; nascent transcript methods separate synthesis from degradation; ribosome profiling measures which transcripts are actively translated; targeted panels trade breadth for depth and cost.

## Workflow and stakeholders

Most transcriptomics is research, run by [academic research institutions](/stakeholders/academic-research-institutions) and core facilities at [academic medical centers](/stakeholders/academic-medical-centers), and used by [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) and [biotechnology companies](/stakeholders/biotechnology-companies) for mechanism and biomarker work in the [drug discovery lifecycle](/workflows/drug-discovery-lifecycle). Clinically validated expression signatures — prognostic panels in oncology, for instance — are performed by [diagnostic laboratories](/stakeholders/diagnostic-laboratories) within the [laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle), and clinical RNA sequencing can also detect fusion transcripts relevant to [personalized treatment selection](/domains/genomics-and-precision-medicine/personalized-treatment-selection).

## Data, algorithms and AI

Core algorithms are splice-aware alignment, expectation-maximisation-based transcript quantification, negative binomial generalised linear models for differential testing, surrogate variable and factor analysis for unwanted variation, and rank-based gene set enrichment. Machine learning contributes expression-based classifiers, deconvolution of bulk samples into cell type proportions using single-cell references, and pretrained expression models under [biomedical foundation models](/technologies/biomedical-foundation-models) — whose claimed advantages should be checked against simple linear baselines, which remain surprisingly strong on many expression tasks. Signature-based drug repositioning uses expression responses to compounds, connecting to [drug repurposing](/domains/ai-drug-discovery-and-development/drug-repurposing).

## Standards and infrastructure

Reads, alignments and annotation use standard bioinformatics formats, and reproducibility requires pinning both the genome build and the transcript annotation release, because gene models change between releases and alter counts. Public deposition in GEO and equivalent archives is expected at publication [[ref-d01-d03-geo-home]]. Compute is modest per sample but storage-heavy in aggregate; workflows are containerised and run on clusters or cloud, overlapping with [ETL pipelines](/domains/healthcare-data-engineering/etl-pipelines).

## Regulation, privacy and risk

Research use engages the [Common Rule](/regulations/common-rule), the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) where specimens derive from covered entities, and [GDPR](/regulations/gdpr) in Europe. A frequently overlooked privacy point is that RNA sequencing reads carry coding genetic variants, so expression data permit genotype inference and are not de-identified merely by removing names. Clinical expression tests fall under laboratory regulation and potentially [FDA medical device oversight](/regulations/fda-medical-device-oversight) or [IVDR](/regulations/eu-ivdr).

## Limitations and challenges

Bulk measurement averages over cell types, so a change in composition is indistinguishable from a change in per-cell expression without deconvolution or single-cell data. Transcript abundance predicts protein abundance only moderately. RNA is labile, so tissue handling time and preservation method introduce artefacts that resemble stress responses. Batch effects confounded with the biological comparison cannot be rescued by correction. Enrichment analysis is biased toward well-annotated pathways, and significance in a large cohort may reflect effect sizes with no biological consequence.

## Economics and adoption

Transcriptomics is the cheapest high-information omics layer per sample, which explains its ubiquity in research. Clinical adoption is narrower and indication-specific because validation and reimbursement requirements, rather than assay cost, set the bar. Fusion detection in oncology is an area of growing clinical use because it provides actionable findings that DNA panels can miss.

## Research directions

Priorities include routine full-length isoform quantification, transcript-level clinical reporting, improved deconvolution, joint modelling with chromatin and protein layers, methods robust to composition shifts, and benchmarks that evaluate pipelines on designs with known confounding rather than only on clean datasets.

## Practical example

Hypothetical example: in an invented study of liver inflammation, 120 synthetic biopsy samples are sequenced with cases and controls deliberately interleaved across six batches and two reference samples repeated per batch. A fabricated 18,400 genes are quantified; the first principal component correlates with batch, so batch is modelled explicitly. In this invented scenario 412 genes meet the chosen adjusted significance threshold, enrichment points to an invented inflammatory pathway, and deconvolution suggests much of the signal reflects a shift in macrophage proportion rather than per-cell expression change — a distinction the team reports prominently. All figures are invented.
