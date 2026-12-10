---
id: d03-s5
summary: Measurement of molecular profiles in individual cells, and of molecular state while preserving tissue position, together with the analytical pipeline — normalisation, embedding, clustering, annotation and integration — that these sparse data require.
technologyIds:
  - tech-machine-learning
  - tech-deep-learning
  - tech-bioinformatics
  - tech-multimodal-ai
  - tech-biomedical-foundation-models
  - tech-graph-neural-networks
relatedSubdomainIds:
  - d03-s2
  - d03-s4
  - d03-s1
  - d02-s1
  - d04-s1
  - d06-s2
keyTerms:
  - term: Cell barcode
    definition: A short DNA sequence unique to one reaction partition, attached to all molecules from a single cell so that reads can be traced back to their cell of origin.
  - term: Doublet
    definition: An artefactual profile created when two cells are captured in the same partition, producing a mixed expression pattern that can masquerade as a novel intermediate cell type.
  - term: Ambient RNA
    definition: Free-floating transcripts released by lysed cells that contaminate all partitions, adding a background signal that must be estimated and removed.
  - term: Cell type annotation
    definition: Assignment of biological identity to a cluster of cells, by marker gene inspection or by transfer from an annotated reference atlas, which determines how results are interpreted.
  - term: Deconvolution
    definition: Estimation of the cellular composition of a bulk or low-resolution spatial measurement using single-cell reference profiles as a basis.
referenceIds:
  - ref-d01-d03-macosko-2015-dropseq
  - ref-d01-d03-stahl-2016-spatial
  - ref-d01-d03-luecken-2019-scrna-best-practices
  - ref-d01-d03-human-cell-atlas
  - ref-d01-d03-leek-2010-batch-effects
reviewStatus: ai-drafted-unreviewed
---
## Overview

Single-cell and spatial biology changed the unit of biological observation. Bulk assays measure a tissue average, which conceals both rare populations and compositional shifts; single-cell methods resolve individual cells [[ref-d01-d03-macosko-2015-dropseq]], and spatial methods retain the tissue coordinates that dissociation destroys [[ref-d01-d03-stahl-2016-spatial]]. Reference atlas efforts aim to establish what healthy tissue looks like cell by cell so that disease deviation becomes interpretable [[ref-d01-d03-human-cell-atlas]].

## Plain-language explanation

If you blend a fruit salad and analyse the purée, you learn the average composition but lose the fruit. Bulk molecular measurement does this to tissue: a result can shift either because individual cells changed or because the mixture of cell types changed, and the purée cannot tell you which.

Single-cell methods keep the fruit separate. Each cell is isolated into its own tiny droplet, its molecules are tagged with a code unique to that droplet, and everything is sequenced together so the code reveals which cell each molecule came from.

The trade-off is that one cell contains very little material, so the measurement is sparse: failing to detect a gene does not mean the gene is off. And isolating cells destroys the map — you no longer know which cell sat next to which. Spatial methods restore that map, at some cost in sensitivity or in how many genes can be measured.

## How it works

**Droplet-based single-cell assays** partition cells with barcoded beads in an emulsion, lyse them, and tag transcripts with a cell barcode and a unique molecular identifier that allows amplification duplicates to be collapsed. Plate-based methods trade throughput for sensitivity and full-length transcript coverage. Single-nucleus protocols work on frozen or difficult tissue where intact cells cannot be recovered.

**Multi-modal single-cell assays** measure more than one layer in the same cell: transcriptome plus surface protein via antibody-derived tags, transcriptome plus chromatin accessibility, or transcriptome plus immune receptor sequence.

**Spatial methods** divide into sequencing-based approaches, which capture transcripts on a barcoded array or slide and so cover the whole transcriptome at a spot resolution that may contain several cells, and imaging-based approaches, which detect individual transcript molecules by sequential hybridisation at subcellular resolution but for a predefined gene panel. The resolution-versus-breadth trade-off is the defining design choice.

The analysis pipeline is long and consequential: quality filtering on detected genes, counts and mitochondrial fraction → ambient RNA and doublet estimation → normalisation → feature selection → dimensionality reduction → batch integration across samples → nearest-neighbour graph construction and community detection → cell type annotation → differential expression within cell types → compositional analysis → trajectory or neighbourhood analysis. Each step is a modelling choice, and reasonable alternatives change the conclusions [[ref-d01-d03-luecken-2019-scrna-best-practices]].

## Workflow and stakeholders

Work is concentrated in [academic research institutions](/stakeholders/academic-research-institutions) and [academic medical centers](/stakeholders/academic-medical-centers), with substantial use by [biotechnology companies](/stakeholders/biotechnology-companies) and [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) for mechanism, target and immune-profiling work in the [drug discovery lifecycle](/workflows/drug-discovery-lifecycle). Clinical use is emerging rather than routine, closest in haematology and tumour immune profiling, and links to [digital pathology](/domains/medical-diagnostics/digital-pathology) where spatial data and histology are read together.

## Data, algorithms and AI

Count matrices are sparse and overdispersed, so appropriate models are count-based rather than Gaussian. Variational autoencoders learn latent representations while modelling technical covariates; graph-based clustering replaced centroid methods because cell state is continuous; neighbour-embedding methods are used for visualisation only, since they distort global distances and inter-cluster gaps. Label transfer from reference atlases is increasingly preferred over de novo annotation because it is reproducible. Compositional analysis needs methods that respect the constraint that proportions sum to one. Pseudotime and RNA velocity infer dynamics from static snapshots and should be treated as hypotheses about direction, not measurements of time. For spatial data, additional methods address deconvolution of multi-cell spots, detection of spatially variable genes, cell-cell communication inference, and registration of sections into three-dimensional reconstructions. Pretrained single-cell models are an active area under [biomedical foundation models](/technologies/biomedical-foundation-models); their value over well-tuned conventional pipelines is still being established.

## Standards and infrastructure

Annotated-matrix formats with layers and embeddings are the de facto community standard, with chunked on-disk variants for datasets exceeding memory. Atlas projects define metadata schemas and ontology-backed cell type vocabularies, which is what makes cross-study integration feasible [[ref-d01-d03-human-cell-atlas]]. Compute is memory-intensive for integration and GPU-dependent for model training; imaging-based spatial assays additionally generate large image volumes requiring pipeline-grade image processing. See [high-performance computing](/domains/healthcare-cloud-and-computing/high-performance-computing) and [healthcare data lakes](/domains/healthcare-data-engineering/healthcare-data-lakes).

## Regulation, privacy and risk

Human-sample research engages the [Common Rule](/regulations/common-rule), [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) and [GDPR](/regulations/gdpr). Expression reads carry coding variants, so single-cell data permit genotype inference — indeed demultiplexing pooled donors deliberately exploits this — which means such data cannot be treated as non-genetic. Any clinical deployment of a single-cell or spatial classifier would raise [Software as a Medical Device](/regulations/samd) and device considerations under [FDA medical device oversight](/regulations/fda-medical-device-oversight) or [IVDR](/regulations/eu-ivdr).

## Limitations and challenges

Dissociation biases which cell types survive, so composition estimates are distorted in a tissue-dependent way, and the stress response induced by dissociation appears as real-looking transcriptional signal. Sparsity means non-detection is ambiguous. Doublets and ambient contamination create spurious intermediate populations. Clustering resolution is a user-chosen parameter that determines how many "cell types" are found, and annotation is subjective without a reference. Batch effects are severe across donors and protocols [[ref-d01-d03-leek-2010-batch-effects]], and aggressive integration can erase genuine biological differences between samples. Spatial assays force a choice between resolution and transcriptome breadth. Statistical inference across donors requires treating the donor, not the cell, as the replicate — a frequent error that produces dramatically overstated significance.

## Economics and adoption

Per-sample cost remains substantially above bulk sequencing, which limits cohort sizes and consequently statistical power for population-level questions. The field's economics favour atlas reuse: downloading and integrating existing annotated data is far cheaper than generating it. Clinical adoption awaits assays whose incremental diagnostic value justifies cost and turnaround, and whose analysis is standardised enough to be validated.

## Research directions

Priorities include subcellular-resolution whole-transcriptome spatial measurement, joint multi-modal profiling at scale, perturbation screens read out at single-cell resolution to support causal inference, lineage tracing for true temporal dynamics, robust cross-study integration with preserved biological signal, donor-level statistical frameworks, and honest benchmarking of pretrained models against strong simple baselines.

## Practical example

Hypothetical example: an invented liver inflammation study profiles 60 synthetic cases and 60 controls, randomised across six batches, yielding a fabricated 240,000 cells. Quality filtering removes an invented 9% of cells, doublet estimation a further 5%. After integration, 24 clusters are annotated by transfer from a reference atlas. An invented macrophage subset is proportionally expanded in cases; the team tests this with donor-level compositional analysis rather than per-cell testing, and separately reports that within-cell-type expression differences were modest. Spatial transcriptomics on a subset of invented sections places the subset adjacent to fibrotic regions, generating a hypothesis the team flags as requiring perturbation validation. All figures and findings are invented.
