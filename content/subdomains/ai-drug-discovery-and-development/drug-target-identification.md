---
id: d01-s2
summary: How candidate biological targets are nominated and validated by integrating human genetics, omics measurements, network biology and literature evidence, and why target choice is the single most consequential decision in a drug programme.
technologyIds:
  - tech-bioinformatics
  - tech-knowledge-graphs
  - tech-network-science
  - tech-causal-inference
  - tech-graph-neural-networks
  - tech-retrieval-augmented-generation
relatedSubdomainIds:
  - d01-s4
  - d01-s3
  - d02-s3
  - d03-s2
  - d04-s1
  - d04-s2
keyTerms:
  - term: Druggability
    definition: The degree to which a biological molecule can be modulated by a therapeutic agent, determined by features such as an accessible binding pocket, tissue exposure and tractable modality.
  - term: Mendelian randomisation
    definition: An epidemiological method that uses naturally inherited genetic variants as instruments to estimate whether a biological exposure causally affects disease risk, reducing confounding.
  - term: Loss-of-function variant
    definition: A genetic change that reduces or abolishes a gene product's activity, acting as a natural human model of pharmacological inhibition of that gene's protein.
  - term: Target deconvolution
    definition: Determining which molecular target or targets account for an observed phenotypic effect of a compound, when the compound's activity was discovered without a known mechanism.
  - term: Synthetic lethality
    definition: A relationship in which the simultaneous loss of two gene functions kills a cell while loss of either alone does not, exploited to target cancers carrying a specific defect.
referenceIds:
  - ref-d01-d03-nelson-2015-genetic-support
  - ref-d01-d03-karczewski-2020-gnomad
  - ref-d01-d03-open-targets-platform
  - ref-d01-d03-wong-2019-trial-success
reviewStatus: ai-drafted-unreviewed
---
## Overview

Drug-target identification asks which molecule in human biology should be perturbed, and assembles the evidence that perturbing it will change a disease rather than merely change a measurement. Because efficacy failure is a leading reason clinical programmes end [[ref-d01-d03-wong-2019-trial-success]], target choice dominates expected value: an excellent molecule against the wrong target fails expensively and late. The work draws on [genomics and precision medicine](/domains/genomics-and-precision-medicine), [multi-omics and computational biology](/domains/multi-omics-and-computational-biology) and [systems biology and network medicine](/domains/systems-biology-and-network-medicine).

## Plain-language explanation

A disease involves many molecules behaving abnormally, but most of them are bystanders — consequences rather than causes. Interfering with a bystander changes nothing useful. Target identification is the detective work of separating drivers from bystanders, and the strongest clue is nature's own experiment: people who inherit a weakened version of a gene and, as a result, get the disease less often. If reducing a protein's activity for a lifetime protects people, a drug that reduces it may help too.

## How it works

Evidence streams are combined rather than ranked by any single method.

**Human genetics.** Genome-wide association studies locate risk loci; rare-variant burden tests and population constraint metrics indicate which genes tolerate loss of function [[ref-d01-d03-karczewski-2020-gnomad]]; Mendelian randomisation estimates causal direction. Analyses of approved indications have found genetically supported mechanisms over-represented among approvals relative to earlier pipeline stages [[ref-d01-d03-nelson-2015-genetic-support]].

**Expression and perturbation.** Differential expression in diseased tissue, single-cell data localising the signal to a cell type, and CRISPR or RNA interference screens showing a functional dependency.

**Network context.** Protein interaction and pathway topology indicate whether a node is peripheral, central or redundant — relevant because redundant pathways compensate for inhibition and highly central nodes often carry toxicity risk.

**Tractability.** Whether a pocket exists, whether the protein is extracellular and antibody-accessible, whether degradation or nucleic-acid modalities apply, and whether the tissue of interest can be reached.

Platforms such as the Open Targets Platform aggregate several of these streams into comparable association scores [[ref-d01-d03-open-targets-platform]], which support triage but do not substitute for programme-specific validation.

## Workflow and stakeholders

Target nomination typically begins in [academic research institutions](/stakeholders/academic-research-institutions) or discovery groups at [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) and [biotechnology companies](/stakeholders/biotechnology-companies), passes an internal portfolio review, then enters validation work often outsourced to [contract research organizations](/stakeholders/contract-research-organizations). Validated targets feed [virtual drug screening](/domains/ai-drug-discovery-and-development/virtual-drug-screening) and the broader [drug discovery lifecycle](/workflows/drug-discovery-lifecycle).

## Data, algorithms and AI

Inputs include variant-disease associations, expression atlases, perturbation screens, interaction networks, ontology annotations and the literature. Methods include colocalisation analysis, gene-set and pathway enrichment, network propagation for implicating neighbours of known disease genes (see [biological network propagation](/simulations/network-propagation)), graph representation learning over heterogeneous biomedical graphs via [knowledge graphs](/technologies/knowledge-graphs) and [GraphRAG](/technologies/graphrag), and [causal inference](/technologies/causal-inference) to resist confounded associations. Literature-scale synthesis with language models can assemble rationale documents, but outputs require source checking because fabricated mechanistic claims are a known failure mode.

## Standards and infrastructure

Identity resolution is the practical core: mapping gene, transcript, protein and variant identifiers across Ensembl, NCBI Gene, UniProt and HGNC without silent loss. Disease terms are harmonised with ontologies such as Mondo and the Human Phenotype Ontology; [RDF](/standards/rdf), [OWL](/standards/owl) and [SPARQL](/standards/sparql) support semantic integration, and clinical linkage uses [SNOMED CT](/standards/snomed-ct). See [biomedical knowledge engineering](/domains/biomedical-knowledge-engineering).

## Regulation, privacy and risk

Target work on human samples engages consent and governance: in the United States the [Common Rule](/regulations/common-rule) may apply to human-subjects research, and genomic data handling engages the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) when data derive from covered entities, or [GDPR](/regulations/gdpr) in Europe. Genomic data resist deidentification because the sequence is itself identifying, so controlled-access distribution is standard for individual-level data.

## Limitations and challenges

Genetic evidence is unevenly available across ancestries, which biases target discovery toward populations best represented in cohorts. Association is not causation, and a locus often implicates several genes. Loss-of-function protection does not guarantee that pharmacological inhibition in adults reproduces the lifelong effect, nor that the achievable degree of inhibition suffices. Highly cited targets attract crowded competition while genuinely novel ones lack reagents and models.

## Economics and adoption

Target selection governs the allocation of multi-year programme budgets, so evidence frameworks and portfolio scoring are now standard practice in large developers. Data partnerships that link biobank genotypes to clinical outcomes are a central competitive asset; see [economics](/economics) and [real-world evidence analytics](/domains/clinical-trials-and-research-intelligence/real-world-evidence-analytics).

## Research directions

Priorities include ancestry-diverse genetic discovery, variant-to-function mapping at scale, perturbation atlases across cell types, causal network inference, tractability prediction for emerging modalities, and transparent provenance for machine-assembled target rationales.

## Practical example

Hypothetical example: a fictional team studying a synthetic cohort observes that carriers of an invented loss-of-function variant in "KNX7" have lower rates of a fibrotic condition. Single-cell data localise expression to an invented fibroblast subset; a CRISPR screen in a cell model shows dependency; network analysis finds no obvious redundant paralogue; and a predicted structure reveals a pocket. The team proceeds to screening while commissioning an animal model, acknowledging in its own review that the human evidence is associative. All data in this example are invented.
