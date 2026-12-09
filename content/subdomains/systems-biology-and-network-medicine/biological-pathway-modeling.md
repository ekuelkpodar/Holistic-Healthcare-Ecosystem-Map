---
id: d04-s3
summary: Biological pathway modeling represents signalling, metabolic and gene-regulatory pathways as curated diagrams and mathematical models in order to explain how cells process signals and how feedback shapes their responses.
technologyIds: [tech-systems-biology, tech-bioinformatics, tech-bayesian-modeling, tech-scientific-machine-learning]
relatedSubdomainIds: [d04-s2, d04-s5, d03-s2, d03-s3, d01-s2, d02-s2]
keyTerms:
  - term: Signalling pathway
    definition: An ordered set of molecular interactions by which a cell converts an external or internal signal, typically detected by a receptor, into a specific response such as a change in gene expression.
  - term: Pathway enrichment analysis
    definition: A statistical test of whether the genes in an experimental list belong to a predefined pathway more often than expected by chance, used to interpret omics results.
  - term: Boolean network
    definition: A qualitative dynamic model in which each component is either on or off and is updated by a logic rule of its regulators, requiring no kinetic parameters.
  - term: Flux balance analysis
    definition: A constraint-based method that predicts steady-state metabolic reaction rates by optimising an objective, such as growth, subject to stoichiometric mass balance and capacity limits.
  - term: Crosstalk
    definition: Interaction between nominally separate pathways through shared components or mutual regulation, which allows a signal in one pathway to alter the output of another.
referenceIds: [ref-d04-d06-reactome, ref-d04-d06-alon-2007-network-motifs, ref-d04-d06-hucka-2003-sbml, ref-d04-d06-biomodels]
reviewStatus: ai-drafted-unreviewed
---
## Overview

A pathway is a curated, ordered description of molecular events that accomplish a function: a receptor activates a kinase cascade, an enzyme chain converts a nutrient, a transcription factor switches on target genes. Pathway modelling ranges from static, human-curated reaction maps to executable mathematical models. It occupies the middle ground of [systems biology](/domains/systems-biology-and-network-medicine) between genome-scale [interaction networks](/domains/systems-biology-and-network-medicine/protein-interaction-networks) and detailed [mechanistic simulations](/domains/systems-biology-and-network-medicine/mechanistic-biological-simulations).

## Plain-language explanation

A cell receives messages — a hormone, a growth signal, a sign of damage — and must decide what to do. The message is handed along a chain of molecules, a bit like a relay race, until it reaches the cell's control room and changes which genes are active. A pathway model is the diagram of that relay, sometimes with numbers attached so a computer can predict what happens if one runner is slowed, removed or blocked by a drug.

## How it works

**Curation.** Experts read the experimental literature and encode reactions — binding, phosphorylation, transport, catalysis — with their participants, cellular location and supporting evidence. Reactome is an open, peer-reviewed knowledge base of this kind [[ref-d04-d06-reactome]].

**Static analysis.** Lists of genes or proteins from [transcriptomics](/domains/multi-omics-and-computational-biology/transcriptomics) or other omics experiments are tested for over-representation in pathways. Topology-aware variants weight genes by their position in the pathway.

**Qualitative dynamics.** Boolean or logic models capture the order of activation and the existence of stable states using only the wiring and logic rules.

**Quantitative dynamics.** Ordinary differential equations with mass-action or enzyme kinetics describe concentrations over time. Feedback structure determines behaviour: negative feedback gives adaptation or oscillation, positive feedback gives switches, and feed-forward loops act as filters or pulse generators [[ref-d04-d06-alon-2007-network-motifs]].

**Constraint-based metabolism.** Flux balance analysis predicts metabolic fluxes from stoichiometry without kinetic parameters and is widely used with [metabolomics](/domains/multi-omics-and-computational-biology/metabolomics) data.

## Workflow and stakeholders

Curators and modellers at [academic research institutions](/stakeholders/academic-research-institutions) maintain pathway resources. Analysts at [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) use them to interpret compound-induced expression changes, to reason about on-target and off-target effects in [toxicity and efficacy prediction](/domains/ai-drug-discovery-and-development/toxicity-and-efficacy-prediction), and to understand drug-metabolism routes relevant to [pharmacogenomics](/domains/genomics-and-precision-medicine/pharmacogenomics). Molecular tumour boards may view a patient's variants in pathway context, though such use is interpretive rather than a validated decision tool.

## Data, algorithms and AI

Inputs are curated reactions, omics measurements, time-course phospho-proteomic or imaging data and kinetic constants. Parameter estimation uses optimisation and [Bayesian modeling](/technologies/bayesian-modeling); [scientific machine learning](/technologies/scientific-machine-learning) can learn unknown rate terms within a mechanistic scaffold. [Large language models](/technologies/large-language-models) are being explored to assist literature curation, but extracted assertions need expert verification before entering a reference resource.

## Standards and infrastructure

Executable models are exchanged in the Systems Biology Markup Language (SBML), which encodes species, compartments, reactions, parameters and rate laws so that different simulators can run the same model [[ref-d04-d06-hucka-2003-sbml]]. Curated models are archived in BioModels [[ref-d04-d06-biomodels]]. Gene Ontology and stable protein and chemical identifiers link pathways to other resources and to [knowledge graphs](/technologies/knowledge-graphs).

## Limitations and challenges

- **Pathways are human abstractions.** Boundaries are conventions; real signalling is a densely cross-wired network, and crosstalk routinely defeats single-pathway reasoning.
- **Enrichment is associational.** A significant pathway shows that its genes changed together with the condition, not that the pathway drives the condition. Gene-set overlap and annotation bias toward well-studied processes inflate some results.
- **Context dependence.** Canonical diagrams merge findings from different cell types and species.
- **Parameter uncertainty.** Kinetic constants are sparse, measured in vitro, and often not identifiable from available data.

## Research directions

Active areas include cell-type-specific pathway activity inferred from single-cell data, automated yet auditable curation, large-scale logic models trained on perturbation screens, and coupling signalling models to metabolism and gene regulation.

## Practical example

Hypothetical example: A synthetic study treats cultured cells with an invented inhibitor, "compound Z", and measures gene expression. Enrichment analysis flags a growth-factor signalling pathway. The team builds a small ODE model of the receptor–kinase cascade with one negative feedback loop and fits it to time-course data. The model predicts a rebound in pathway activity after several hours because inhibition relieves the feedback. A follow-up experiment measuring kinase phosphorylation over time is planned to test that prediction; until then, the rebound is a model-derived hypothesis.
