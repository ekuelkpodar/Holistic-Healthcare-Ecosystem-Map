---
id: d03
referenceIds:
  - ref-d01-d03-aebersold-2016-proteomics
  - ref-d01-d03-wang-2009-rnaseq
  - ref-d01-d03-wishart-2022-hmdb
  - ref-d01-d03-encode-2012
  - ref-d01-d03-buenrostro-2013-atac
  - ref-d01-d03-horvath-2013-clock
  - ref-d01-d03-leek-2010-batch-effects
  - ref-d01-d03-macosko-2015-dropseq
  - ref-d01-d03-luecken-2019-scrna-best-practices
  - ref-d01-d03-stahl-2016-spatial
  - ref-d01-d03-geo-home
  - ref-d01-d03-proteomexchange
  - ref-d01-d03-metabolomics-workbench
  - ref-d01-d03-human-cell-atlas
  - ref-d01-d03-nurk-2022-t2t
---
## Executive summary

Multi-omics and computational biology concerns the measurement and integration of the distinct layers of biological information inside cells and tissues: the genome (what is encoded), the epigenome (what is accessible and marked), the transcriptome (what is being transcribed), the proteome (what machinery is present and modified), and the metabolome (what chemistry is actually running). Each layer requires its own experimental platform and its own computational pipeline, and the layers correlate with one another more weakly than intuition suggests — which is precisely why measuring several is informative.

The domain's intellectual centre is not the instruments but the inference. Omics measurements are high-dimensional, sparse and shaped by technical variation that can easily exceed the biological signal of interest. Systematic technical variation introduced by processing time, instrument or operator — batch effects — is a first-order confounder capable of generating entirely spurious findings when it is entangled with the comparison being made [[ref-d01-d03-leek-2010-batch-effects]]. Most analytical steps are therefore modelling decisions: how to normalise, whether to impute, which dimensionality reduction to use, how to cluster, how to correct for multiple testing [[ref-d01-d03-luecken-2019-scrna-best-practices]].

Two methodological shifts reshaped the field. Droplet-based single-cell assays moved the unit of observation from tissue averages to individual cells [[ref-d01-d03-macosko-2015-dropseq]], revealing cell-type composition changes that bulk measurement had been averaging away. Spatially resolved methods then restored the tissue coordinates that dissociation destroys [[ref-d01-d03-stahl-2016-spatial]]. In parallel, self-supervised pretraining on large biological corpora produced models that transfer across tasks, bringing the foundation-model paradigm into biology.

The domain supplies evidence to [AI drug discovery and development](/domains/ai-drug-discovery-and-development) and [genomics and precision medicine](/domains/genomics-and-precision-medicine), provides the measurements that [systems biology and network medicine](/domains/systems-biology-and-network-medicine) models, and depends on the pipeline engineering of [healthcare data engineering](/domains/healthcare-data-engineering).

## Plain-language explanation

Imagine trying to understand a factory. A blueprint tells you what the factory was designed to build — that is the genome, essentially identical in every cell of your body. Which departments are switched on in a particular building is a different question — that is the epigenome and the transcriptome. What machines are actually installed and running on the floor is another — that is the proteome. And the raw materials and waste products flowing through the pipes are yet another — the metabolome.

Reading only the blueprint tells you little about today's production. Reading only the waste products tells you something is happening but not why. So biologists increasingly measure several layers from the same sample and try to assemble a coherent story.

The difficulty is that these measurements are noisy and indirect. You are not looking at the factory; you are inferring it from fragments. And if you measured the diseased buildings in winter and the healthy ones in summer, you may discover nothing about disease and a great deal about the weather. That trap — technical differences masquerading as biological ones — is the single most common way omics studies go wrong.

## Historical development

Molecular biology spent decades studying one gene or protein at a time. Microarrays in the mid-1990s made genome-scale expression measurement possible, establishing both the promise and the reproducibility problems of high-dimensional biology. Sequencing-based transcriptome measurement replaced arrays in the late 2000s, offering wider dynamic range, novel transcript discovery and splice-level resolution [[ref-d01-d03-wang-2009-rnaseq]].

Proteomics developed along a different axis, driven by mass spectrometry instrumentation and the shift to bottom-up workflows in which proteins are digested to peptides before analysis [[ref-d01-d03-aebersold-2016-proteomics]]. Metabolomics followed, constrained throughout by the difficulty of identifying small molecules from spectra, which motivated reference spectral libraries and curated metabolite databases [[ref-d01-d03-wishart-2022-hmdb]].

Epigenomics scaled through large consortium efforts cataloguing regulatory elements, chromatin states and transcription factor occupancy across cell types [[ref-d01-d03-encode-2012]], and became far more accessible with transposase-based chromatin accessibility assays requiring small cell numbers [[ref-d01-d03-buenrostro-2013-atac]]. Methylation arrays supported the discovery that methylation patterns at defined sites track chronological age closely enough to build predictive clocks [[ref-d01-d03-horvath-2013-clock]].

Single-cell methods arrived through microfluidic barcoding [[ref-d01-d03-macosko-2015-dropseq]], spatial methods shortly after [[ref-d01-d03-stahl-2016-spatial]], and large reference atlas projects followed [[ref-d01-d03-human-cell-atlas]]. Reference genome completion removed long-standing blind spots in repetitive regions [[ref-d01-d03-nurk-2022-t2t]].

## Scientific and technical foundations

{{diagram:central-dogma}}

The layers are connected by regulated processes with their own kinetics, which is why their correlation is moderate. Transcription depends on chromatin accessibility and transcription factor binding; messenger RNA abundance reflects both synthesis and degradation; protein abundance adds translation efficiency, folding, modification, transport and proteolysis; metabolite concentration reflects enzyme activity, flux and compartmentalisation. A protein's *activity* may be controlled entirely post-translationally, invisible to transcript measurement.

Statistically, omics data are characterised by many more features than samples, strong feature correlation, overdispersed count distributions for sequencing-based assays, compositional constraints (a library has fixed total reads, so relative abundances are not independent), heavy missingness in mass spectrometry, and multiple testing on a vast scale. Appropriate models are therefore distributional rather than Gaussian: negative binomial models for counts, hurdle and zero-inflated models where appropriate, mixed models for hierarchical designs. See [biostatistics](/disciplines#disc-biostatistics), [computational biology](/disciplines#disc-computational-biology) and [bioinformatics](/disciplines#disc-bioinformatics).

## Problems addressed

- **Mechanistic hypothesis generation.** Identifying which pathways, cell types or regulatory programmes differ in disease.
- **Molecular subtyping.** Partitioning clinically similar patients into molecularly distinct groups with different prognosis or treatment response.
- **Biomarker discovery.** Finding measurable correlates of disease state, progression or treatment response, which then require independent validation.
- **Target evidence.** Supplying expression, localisation and dependency evidence for [drug-target identification](/domains/ai-drug-discovery-and-development/drug-target-identification).
- **Reference atlases.** Establishing what normal tissue looks like at cellular resolution so that deviation is interpretable [[ref-d01-d03-human-cell-atlas]].

## How it works

{{diagram:data-pipeline}}

A generic omics study runs: experimental design (including randomisation of samples across batches) → sample collection and preservation → platform-specific preparation → measurement → raw signal processing → quality control and sample exclusion → normalisation → batch-effect assessment and correction → feature-level statistical testing or representation learning → multiple testing correction → functional interpretation against pathway and ontology resources → integration across layers → validation in an independent cohort or by targeted experiment.

Integration takes three broad forms. *Early integration* concatenates features from all layers and models jointly, which is simple but dominated by whichever layer has more features. *Intermediate integration* learns a shared latent representation across layers — matrix factorisation, canonical correlation, multi-modal autoencoders — which handles differing scales better. *Late integration* analyses each layer separately and combines conclusions, which is the most robust and the least able to find cross-layer interactions. The choice should follow the question, not convenience.

## Healthcare workflow

Most multi-omics work sits in research rather than routine care, feeding the [drug discovery lifecycle](/workflows/drug-discovery-lifecycle) and translational studies. Where it enters clinical practice it does so through validated assays within the [laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle) — expression-based prognostic signatures in oncology, methylation-based tumour classification, proteomic and metabolomic panels in metabolic and newborn screening contexts. The translation step from a research signature to a clinically validated test is long and involves analytical validation, clinical validation in prospective cohorts and demonstration of utility; connections run through [digital pathology](/domains/medical-diagnostics/digital-pathology) and [laboratory diagnostics](/domains/medical-diagnostics/laboratory-diagnostics).

## Stakeholders

[Academic research institutions](/stakeholders/academic-research-institutions) generate most primary data and methods; core facilities within [academic medical centers](/stakeholders/academic-medical-centers) run instruments; [biotechnology companies](/stakeholders/biotechnology-companies) and [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) use omics for target and biomarker work; [diagnostic laboratories](/stakeholders/diagnostic-laboratories) operate validated clinical assays; the [NIH](/stakeholders/nih) funds consortium data generation and public repositories; [healthcare cloud providers](/stakeholders/healthcare-cloud-providers) supply the storage and compute.

## Data inputs and outputs

Inputs are instrument-level raw data: sequencing reads, mass spectra, array intensities, microscopy images for spatial and imaging-based assays. Critically, inputs also include experimental metadata — sample source, processing date, batch, operator, instrument, protocol version — without which batch effects cannot even be assessed. Outputs are count or intensity matrices, normalised and corrected matrices, feature-level statistics with effect sizes and adjusted p-values, learned low-dimensional embeddings, cell type annotations, and pathway enrichment results. Public deposition is the norm: expression data in GEO [[ref-d01-d03-geo-home]], proteomics through ProteomeXchange resources [[ref-d01-d03-proteomexchange]], metabolomics in dedicated repositories [[ref-d01-d03-metabolomics-workbench]].

## Algorithms and AI applications

- **Count models and empirical Bayes shrinkage** for differential abundance with few replicates.
- **Dimensionality reduction**: principal component analysis for linear structure and variance attribution; neighbour-embedding methods for visualisation, with the caveat that they distort global geometry.
- **Clustering and annotation**: graph-based community detection on nearest-neighbour graphs, followed by marker-based or reference-based cell type assignment.
- **Batch correction and data integration**: mutual nearest neighbours, linear mixed models, and latent-variable models that separate technical from biological factors.
- **Trajectory inference** reconstructing continuous processes as pseudotime orderings, and RNA velocity using the ratio of unspliced to spliced transcripts to infer direction of change.
- **Deconvolution** estimating cell type proportions in bulk measurements using single-cell references.
- **Foundation models** pretrained on sequences, single-cell profiles or spectra, adapted to downstream tasks; see [biomedical foundation models](/technologies/biomedical-foundation-models).
- **Graph methods** over interaction and pathway networks via [graph neural networks](/technologies/graph-neural-networks) and [network science](/technologies/network-science).
- **Causal methods** including Mendelian randomisation and perturbation-based inference under [causal inference](/technologies/causal-inference).

## Software architecture

Analysis is pipeline-centric: containerised workflow managers executing versioned steps, with data provenance tracked from raw file to figure. Reproducibility requires pinning tool versions, annotation releases and reference indices together, since results shift between annotation releases. Single-cell work typically centres on an in-memory annotated-matrix abstraction with layers for raw, normalised and corrected data, plus embeddings and per-cell metadata. Scaling beyond memory uses chunked array formats and out-of-core processing. Data management needs a sample-metadata system of record — the most common cause of unusable datasets is lost or inconsistent metadata, not lost raw data. See [ETL pipelines](/domains/healthcare-data-engineering/etl-pipelines) and [clinical data warehouses](/domains/healthcare-data-engineering/clinical-data-warehouses).

## Hardware and physical infrastructure

Sequencers, mass spectrometers with liquid or gas chromatography front ends, nuclear magnetic resonance spectrometers, microfluidic partitioning instruments, imaging systems for spatial assays, automated liquid handlers, and cryogenic sample storage. Compute requirements are bursty and memory-intensive for assembly and integration, GPU-dependent for model training, and dominated by object storage cost at steady state. See [high-performance computing](/domains/healthcare-cloud-and-computing/high-performance-computing) and [healthcare cloud platforms](/domains/healthcare-cloud-and-computing/healthcare-cloud-platforms).

## Interoperability standards

Omics interoperability runs on community formats and minimum-information reporting conventions rather than clinical standards: FASTQ, BAM/CRAM and VCF for sequence data; mzML and mzIdentML for mass spectrometry; standardised matrix and annotated-data formats for single-cell data; OME-based formats for imaging. Semantic annotation uses the Gene Ontology and related resources with [RDF](/standards/rdf), [OWL](/standards/owl) and [SPARQL](/standards/sparql) for integration, connecting to [biomedical knowledge engineering](/domains/biomedical-knowledge-engineering). Where omics results reach the clinic, delivery uses [HL7 FHIR](/standards/hl7-fhir) with [LOINC](/standards/loinc)-coded observations, and cohort analyses may normalise clinical context to the [OMOP CDM](/standards/omop-cdm).

## Representative companies and institutions

Representative examples, not endorsements: [10x Genomics](/companies/10x-genomics) in single-cell and spatial sample preparation; [Illumina](/companies/illumina), [Oxford Nanopore Technologies](/companies/oxford-nanopore-technologies) and [PacBio](/companies/pacbio) in sequencing platforms; [Thermo Fisher Scientific](/companies/thermo-fisher-scientific) and [Danaher](/companies/danaher) in mass spectrometry and life-science instrumentation; [Roche](/companies/roche) in diagnostics and sequencing; [Tempus](/companies/tempus) in molecular-clinical data; [Benchling](/companies/benchling) in research data management; [DNAnexus](/companies/dnanexus) in genomic data platforms; [Databricks](/companies/databricks) and [NVIDIA](/companies/nvidia) in large-scale analytics and accelerated computing; [Ginkgo Bioworks](/companies/ginkgo-bioworks) in high-throughput biological engineering. Offerings change; verify specifics.

## Public datasets

[Gene Expression Omnibus](/data-sources#ds-geo) for expression and epigenomic series, [Human Protein Atlas](/data-sources#ds-human-protein-atlas) for protein expression and localisation, [Human Cell Atlas](/data-sources#ds-human-cell-atlas) for single-cell references, [UniProt](/data-sources#ds-uniprot) for protein annotation, [Reactome](/data-sources#ds-reactome) for pathways, [STRING](/data-sources#ds-string) for interaction evidence, [Gene Ontology](/data-sources#ds-gene-ontology) for functional annotation, [Ensembl](/data-sources#ds-ensembl) for genome annotation, [NCI Genomic Data Commons](/data-sources#ds-gdc-tcga) for cancer multi-omics, and [Protein Data Bank](/data-sources#ds-pdb) and [AlphaFold Protein Structure Database](/data-sources#ds-alphafold-db) for structures. Community repositories for proteomics and metabolomics are the deposition norm for those layers [[ref-d01-d03-proteomexchange]] [[ref-d01-d03-metabolomics-workbench]]. Licences and access tiers differ.

## Regulatory considerations

Most multi-omics work is research, governed by human-subjects rules — in the United States the [Common Rule](/regulations/common-rule), with data protection under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) when data originate from covered entities, and in Europe [GDPR](/regulations/gdpr) plus emerging secondary-use frameworks such as the [European Health Data Space](/regulations/ehds). When an omics signature becomes a clinical test, it enters device territory: US laboratory-developed tests operate under CLIA certification with an oversight framework that has changed over time, assay kits fall under [FDA medical device oversight](/regulations/fda-medical-device-oversight), interpretive software may raise [Software as a Medical Device](/regulations/samd) questions, and European equivalents are governed by [IVDR](/regulations/eu-ivdr). Jurisdictions and requirements differ; confirm current status rather than relying on this summary.

## Privacy and cybersecurity risks

Germline genotype can be inferred from many omics data types, including bulk and single-cell expression data, so datasets intended as "only expression" may carry identifying genetic information. Aggregate summary statistics have been shown academically to permit membership inference under some conditions, which is why controlled-access tiers and query-granularity limits exist. Defensive practice is conceptual and standard: separate identifiers from measurement data, apply data use agreements and access tiers, log bulk export, and prefer federated analysis where data cannot move (see [federated learning](/domains/healthcare-cloud-and-computing/federated-learning) and [patient data protection](/domains/healthcare-cybersecurity/patient-data-protection)).

## Limitations

Technical variation can dominate biological signal, and correction methods can remove real biology along with artefacts when the two are confounded [[ref-d01-d03-leek-2010-batch-effects]]. Single-cell measurement is sparse, so absence of detection is not absence of expression, and dissociation itself perturbs cell state and biases which cell types survive. Mass spectrometry identifies molecules probabilistically and under-samples low-abundance proteins and unknown metabolites; a large fraction of metabolomic features remain unidentified. Pathway enrichment is biased toward well-studied pathways. Cross-layer correlation is moderate, so a transcriptomic finding may not hold at the protein level. Most fundamentally, multi-omic association is not causal evidence: shared downstream consequences of disease produce exactly the coherent cross-layer patterns that look most convincing.

## Implementation challenges

Metadata discipline is the practical make-or-break: a dataset without reliable batch, protocol and sample provenance cannot be analysed defensibly or reused. Analysis pipelines drift as annotation releases change. Cross-institution integration is hampered by protocol heterogeneity. Statistical expertise is scarce relative to data generation capacity, and the incentive structure rewards publishable signatures over validated ones. Storage lifecycle policy — what to keep, in what form, for how long — is frequently deferred until it becomes expensive.

## Economic and business considerations

Instrument and consumable costs dominate the experimental budget, while analysis and data stewardship costs are chronically underestimated. Business models include instrument-plus-consumables (a razor-and-blade structure), service-based sequencing and proteomics, software and platform subscriptions, and molecular-clinical data assets licensed for research. Clinical translation requires reimbursement, which depends on demonstrated utility rather than analytical sophistication; see [economics](/economics) and [opportunities](/opportunities).

## Research opportunities and future developments

Priorities include genuinely multi-modal measurement from the same single cells; spatial methods at subcellular resolution with whole-transcriptome coverage; improved metabolite identification; proteoform-level and modification-aware proteomics; perturbation atlases enabling causal rather than correlative inference; foundation models for cells and proteins with honest benchmarking against simple baselines; uncertainty-aware integration under [uncertainty quantification](/technologies/uncertainty-quantification); and standardisation of metadata so that cross-study reuse becomes routine. Evaluation methodology — benchmarks that penalise batch-confounded designs and reward reproducibility — is as valuable as new methods.

## Practical example

Hypothetical example: a fictional consortium studies an invented inflammatory liver condition in 60 synthetic patients and 60 controls. Samples are deliberately randomised across six processing batches, with two reference samples repeated in every batch to quantify technical drift. Single-cell RNA sequencing of invented biopsy material yields a fabricated 240,000 cells; principal component analysis shows the first component correlates with batch rather than disease, so the team models batch explicitly rather than regressing it out blindly. An invented macrophage subset is expanded in cases. Bulk proteomics on the same samples supports two of five candidate markers, and targeted metabolomics finds a fabricated bile acid shift. The consortium reports the macrophage finding as an association requiring perturbation validation, and explicitly notes that three transcript-level markers did not replicate at the protein level. All numbers, cell types and findings are invented for illustration.

## Sections not applicable

- None. All canonical sections apply, though "Healthcare workflow" is limited because most activity in this domain is research rather than routine clinical care.
