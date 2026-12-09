---
id: d03-s1
summary: Large-scale measurement of proteins, their abundances, modifications and interactions, dominated by mass spectrometry and affinity-based platforms, together with the probabilistic inference required to turn spectra into protein identifications.
technologyIds:
  - tech-bioinformatics
  - tech-deep-learning
  - tech-machine-learning
  - tech-bayesian-modeling
  - tech-biomedical-foundation-models
relatedSubdomainIds:
  - d03-s2
  - d03-s3
  - d04-s2
  - d01-s2
  - d06-s4
keyTerms:
  - term: Bottom-up proteomics
    definition: The dominant workflow in which proteins are enzymatically digested into peptides before mass spectrometry, so protein identity must be reassembled from observed peptide evidence.
  - term: Post-translational modification
    definition: A chemical change to a protein after synthesis, such as phosphorylation, glycosylation or ubiquitination, which often determines the protein's activity or fate.
  - term: Data-independent acquisition
    definition: A mass spectrometry strategy that systematically fragments all ions in sequential mass windows rather than selecting individual precursors, improving reproducibility across samples.
  - term: False discovery rate
    definition: The expected proportion of incorrect identifications among those reported, controlled in proteomics by searching decoy sequences alongside real ones.
  - term: Protein inference problem
    definition: The ambiguity that arises when an observed peptide maps to several proteins sharing that sequence, requiring explicit rules to decide which proteins are reported as present.
referenceIds:
  - ref-d01-d03-aebersold-2016-proteomics
  - ref-d01-d03-proteomexchange
  - ref-d01-d03-human-protein-atlas
  - ref-d01-d03-jumper-2021-alphafold
reviewStatus: ai-drafted-unreviewed
---
## Overview

Proteomics measures the proteins present in a sample: which ones, how much, in what modified state, and in what complexes. Because proteins do the work that genomes merely encode, proteomics is closer to function than transcriptomics — and substantially harder to perform, because proteins cannot be amplified, span an enormous dynamic range of abundance, and must be identified rather than simply read [[ref-d01-d03-aebersold-2016-proteomics]].

## Plain-language explanation

Genes are instructions; proteins are the machines built from them. Counting instructions tells you what a cell might do; counting machines tells you more about what it is doing. Unfortunately there is no copying trick for proteins equivalent to the amplification that makes DNA easy to detect, so rare proteins are easily missed while abundant ones flood the measurement.

The usual method chops proteins into short fragments, weighs them extremely precisely, breaks them further and weighs the pieces. From those weights, software infers which fragments were present, then which proteins those fragments must have come from. Every step is an inference with an error rate, which is why proteomic results come with statistical confidence rather than certainty.

## How it works

In bottom-up workflows, proteins are extracted, denatured, digested with a protease such as trypsin, and separated by liquid chromatography. The mass spectrometer measures precursor masses, selects ions, fragments them, and records fragment spectra. Identification proceeds either by database search — comparing observed spectra against theoretical spectra from a protein sequence database — or by spectral library matching, with confidence controlled by searching reversed or shuffled decoy sequences to estimate a false discovery rate.

Acquisition strategy matters. Data-dependent acquisition selects the most intense precursors in each cycle, which is sensitive but produces inconsistent missing values across samples. Data-independent acquisition fragments all ions within sequential mass windows, producing more complete matrices at the cost of more complex spectra, which deep-learning-based spectrum prediction and deconvolution have made tractable.

Quantification uses label-free intensity, isobaric tagging that multiplexes samples in one run, or metabolic labelling. Targeted methods monitoring selected transitions give the highest precision for a small predefined set.

Complementary platforms avoid mass spectrometry entirely: affinity-based assays using antibodies or aptamers quantify hundreds to thousands of plasma proteins with high sensitivity, at the cost of depending on reagent specificity. Structural and interaction proteomics add cross-linking, thermal stability profiling and co-immunoprecipitation; predicted structures now contribute to interpreting interfaces and variant effects [[ref-d01-d03-jumper-2021-alphafold]].

## Workflow and stakeholders

Core facilities within [academic medical centers](/stakeholders/academic-medical-centers) and [academic research institutions](/stakeholders/academic-research-institutions) run instruments; [biotechnology companies](/stakeholders/biotechnology-companies) and [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) use proteomics for target engagement, mechanism and biomarker work in the [drug discovery lifecycle](/workflows/drug-discovery-lifecycle); [diagnostic laboratories](/stakeholders/diagnostic-laboratories) operate a narrower set of validated clinical protein assays, including mass-spectrometry-based tests in the [laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle).

## Data, algorithms and AI

Raw spectra are stored in open formats; search engines score peptide-spectrum matches; machine-learned rescoring improves sensitivity at fixed false discovery rate; deep models predict fragment intensities and retention times, which sharpens scoring and enables library-free analysis. Statistical challenges include non-random missingness, normalisation across runs, and the protein inference problem when peptides are shared between homologues. Modification site localisation requires explicit probability assignment, since a phosphopeptide's spectrum may not distinguish adjacent candidate residues. Downstream, differential abundance uses count- or intensity-appropriate models with multiple testing control, and interpretation runs against pathway and interaction resources (see [protein interaction networks](/domains/systems-biology-and-network-medicine/protein-interaction-networks)).

## Standards and infrastructure

Community formats mzML for spectra and mzIdentML for identifications support reuse, and public deposition through ProteomeXchange resources is the publication norm [[ref-d01-d03-proteomexchange]]. Protein-level reference annotation comes from UniProt, and tissue-level protein expression and localisation references from the Human Protein Atlas [[ref-d01-d03-human-protein-atlas]]. Infrastructure needs large raw-file storage, GPU capacity for spectral prediction, and sample metadata capture adequate to assess batch structure.

## Regulation, privacy and risk

Research proteomics on human samples engages the [Common Rule](/regulations/common-rule) in the United States and [GDPR](/regulations/gdpr) in Europe, with [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) obligations where specimens and data come from covered entities. Clinical protein assays fall within laboratory regulation — CLIA certification in the United States — and kits or interpretive software may engage [FDA medical device oversight](/regulations/fda-medical-device-oversight), [Software as a Medical Device](/regulations/samd) concepts or European [IVDR](/regulations/eu-ivdr). A less obvious risk is that peptide-level data can reveal coding genetic variation, so proteomic data are not inherently non-genetic.

## Limitations and challenges

Dynamic range in plasma spans many orders of magnitude, so abundant proteins obscure clinically interesting rare ones unless depletion or enrichment is used. Coverage of the proteome is incomplete, and membrane and low-abundance regulatory proteins are systematically under-represented. Missing values complicate statistics. Antibody and aptamer platforms depend on reagent specificity that is difficult to verify at scale. Proteoform complexity — splice variants, modifications, proteolytic products — means "protein abundance" is a simplification of what is actually a population of molecular species. Reproducibility across laboratories remains weaker than for sequencing.

## Economics and adoption

Instruments and expert operators are expensive, which concentrates capability in core facilities and service providers. Affinity-based plasma panels lowered the barrier for large cohort studies, driving adoption in epidemiology and biomarker discovery. Clinical adoption is selective — therapeutic drug monitoring, newborn screening, specific endocrine and oncology assays — because validation and reimbursement, not measurement capability, gate translation.

## Research directions

Active areas include single-cell proteomics, proteoform-resolved measurement, improved coverage of the low-abundance plasma proteome, modification-aware quantification at scale, learned spectrum prediction for library-free workflows, and integration with transcriptomic and metabolomic layers under explicit uncertainty.

## Practical example

Hypothetical example: in an invented study of liver inflammation, plasma from 120 synthetic participants is analysed by data-independent acquisition. A fabricated 4,100 proteins are quantified, of which 38 differ by invented adjusted significance between groups. Five candidates are selected for targeted confirmation; in this invented scenario three replicate and two do not, and the team reports the discrepancy rather than only the successes. All values are fabricated for illustration.
