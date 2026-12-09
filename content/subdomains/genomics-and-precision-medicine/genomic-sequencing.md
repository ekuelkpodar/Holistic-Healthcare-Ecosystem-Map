---
id: d02-s1
summary: The technologies that read DNA and RNA sequences — short-read, long-read and targeted approaches — and the computational pipeline that turns instrument signal into a quality-controlled list of genetic variants.
technologyIds:
  - tech-bioinformatics
  - tech-deep-learning
  - tech-distributed-systems
  - tech-machine-learning
  - tech-bayesian-modeling
relatedSubdomainIds:
  - d02-s3
  - d02-s4
  - d03-s2
  - d03-s5
  - d18-s3
keyTerms:
  - term: Read depth
    definition: The average number of independent sequencing reads covering a given genomic position, which determines confidence in calling a variant at that position.
  - term: Library preparation
    definition: The laboratory process of converting extracted nucleic acid into a sequencer-ready collection of fragments with adapters and sample-identifying barcodes attached.
  - term: Base calling
    definition: Conversion of raw instrument signal, such as fluorescence intensity or ionic current, into nucleotide identities with associated per-base quality scores.
  - term: Cell-free DNA
    definition: Short DNA fragments circulating in plasma, released by dying cells, which enable non-invasive testing for tumour or fetal genetic material.
  - term: Reference assembly
    definition: The standardised consensus genome sequence that provides the coordinate system against which an individual's reads are aligned and variants are described.
referenceIds:
  - ref-d01-d03-sanger-1977-chain-termination
  - ref-d01-d03-nurk-2022-t2t
  - ref-d01-d03-hts-specs
  - ref-d01-d03-nhgri-sequencing-costs
reviewStatus: ai-drafted-unreviewed
---
## Overview

Genomic sequencing is the measurement layer of [genomics and precision medicine](/domains/genomics-and-precision-medicine): the instruments, chemistry and computation that convert a biological specimen into a list of differences from a reference genome. Choice of approach is a deliberate trade-off between breadth, depth, read length, turnaround, cost and the clinical question being asked.

## Plain-language explanation

A genome is too long to read in one pass, so sequencers break it into pieces, read the pieces, and let software reassemble the picture by matching each piece against a standard reference. Think of shredding many identical copies of a book and reading the fragments: with enough overlapping fragments you can reconstruct the text and spot where this copy differs from the standard edition. Reading each position many times is what makes the result trustworthy, because any single read can be wrong.

## How it works

**Short-read sequencing** fragments DNA to a few hundred bases, attaches adapters and barcodes, amplifies clusters on a surface, and reads bases cycle by cycle through fluorescent signal. It offers very low per-base error and high throughput, and dominates clinical practice.

**Long-read sequencing** reads single molecules of tens of kilobases or more — by measuring ionic current as DNA passes through a protein nanopore, or by observing polymerase incorporation in real time. Longer reads span repeats and structural rearrangements that short reads cannot resolve, and nanopore signal additionally carries base-modification information. The gapless assembly of a human genome relied on long reads to traverse centromeric and other repetitive regions [[ref-d01-d03-nurk-2022-t2t]].

**Targeted approaches** enrich a defined region set by hybridisation capture or amplicon PCR, concentrating depth where it is needed — essential for tumour testing, where low-frequency subclonal variants require very high coverage.

Chain-termination sequencing remains in use for single-locus confirmation and for regions where parallel methods perform poorly [[ref-d01-d03-sanger-1977-chain-termination]].

The computational pipeline runs: base calling → quality control and adapter trimming → alignment to a reference assembly → duplicate marking → variant calling for single nucleotide variants, small insertions and deletions, copy-number and structural variants → quality filtering → joint genotyping where a cohort is available. Outputs use community formats: FASTQ for reads, SAM/BAM/CRAM for alignments, VCF for variants [[ref-d01-d03-hts-specs]].

## Workflow and stakeholders

Specimen collection, accessioning, extraction, library preparation, sequencing and analysis sit inside the [laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle), operated by [diagnostic laboratories](/stakeholders/diagnostic-laboratories) and hospital molecular laboratories within [academic medical centers](/stakeholders/academic-medical-centers). Clinical validation, proficiency testing and ongoing quality control are regulatory obligations, not optional engineering practice; results pass to [genetic variant interpretation](/domains/genomics-and-precision-medicine/genetic-variant-interpretation) before reaching a clinician.

## Data, algorithms and AI

Base callers are now neural sequence models, particularly for nanopore current traces. Aligners use compressed suffix-array indexes for fast approximate matching. Variant callers combine local haplotype assembly with probabilistic models of sequencing error, and deep-learning callers treat pileup images or tensors as a classification problem. Quality control metrics — coverage uniformity, duplicate rate, insert size distribution, contamination estimates, sex and identity concordance checks — are themselves clinical safety controls. Pipelines are run as containerised workflows across clusters or cloud, where cost per sample is dominated by storage and egress as much as compute; see [ETL pipelines](/domains/healthcare-data-engineering/etl-pipelines) and [high-performance computing](/domains/healthcare-cloud-and-computing/high-performance-computing).

## Standards and infrastructure

Beyond file formats [[ref-d01-d03-hts-specs]], reproducibility depends on pinning the reference assembly build and transcript annotation release, because coordinates and consequences differ between builds. Clinical delivery uses [HL7 FHIR](/standards/hl7-fhir) genomics profiles with [LOINC](/standards/loinc)-coded observations. Sample tracking and chain of custody run through laboratory information systems integrated with [EHR platforms](/domains/electronic-health-records/ehr-platforms).

## Regulation, privacy and risk

US clinical laboratories require CLIA certification; test kits and companion diagnostics fall under [FDA medical device oversight](/regulations/fda-medical-device-oversight), and European in vitro diagnostics under [IVDR](/regulations/eu-ivdr). Patient data handling engages the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) or [GDPR](/regulations/gdpr). Specific technical risks with clinical consequence include sample swaps, index hopping between barcoded samples on a shared flow cell, cross-contamination, and coverage gaps that produce false reassurance — which is why a negative result must be qualified by what the assay could not see.

## Limitations and challenges

Short reads struggle with repeat expansions, segmental duplications, pseudogenes and large structural variants. Long reads historically carried higher per-base error, though this has improved substantially. GC-extreme and homopolymer regions remain difficult. Reference bias means variants in regions absent from the reference, or divergent from it, are systematically under-detected — a problem that pangenome references aim to address. Storage and reanalysis of raw data over a patient's lifetime is an unsolved cost question.

## Economics and adoption

Cost per genome has fallen by orders of magnitude since the first human genome projects [[ref-d01-d03-nhgri-sequencing-costs]], which moved the economic centre of gravity to interpretation, curation and data storage. Panels remain cheaper and faster for defined questions; exomes and genomes dominate undiagnosed rare disease. Reimbursement varies by indication and payer, which shapes test menus more than technical capability does.

## Research directions

Active areas include pangenome reference graphs, native detection of base modifications, single-molecule and single-cell sequencing at clinical quality, ultra-rapid genomes for critically ill newborns, improved structural variant calling, and benchmark truth sets covering difficult genomic regions.

## Practical example

Hypothetical example: a fictional laboratory sequences a trio for an undiagnosed child at a synthetic mean depth of "38x". Quality control shows one sample with an invented contamination estimate of 4%, triggering re-extraction rather than reporting. After realignment, the pipeline calls a fabricated 4.1 million variants in the proband, which annotation and filtering reduce to 11 phenotype-relevant candidates passed to curation. All figures are invented for illustration.
