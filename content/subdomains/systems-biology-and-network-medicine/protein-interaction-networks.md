---
id: d04-s2
summary: Protein interaction networks map which proteins physically bind or functionally associate, providing the scaffold on which disease modules, network propagation and drug-target analyses are computed.
technologyIds: [tech-network-science, tech-bioinformatics, tech-graph-neural-networks, tech-deep-learning]
relatedSubdomainIds: [d04-s1, d04-s3, d03-s1, d01-s2, d19-s2]
keyTerms:
  - term: Protein–protein interaction (PPI)
    definition: A physical contact between two or more protein molecules, detected by assays such as yeast two-hybrid or affinity purification followed by mass spectrometry.
  - term: Yeast two-hybrid
    definition: An assay that detects direct binary binding between two proteins by reconstituting a transcription factor in yeast when the fused bait and prey proteins interact.
  - term: Affinity purification–mass spectrometry
    definition: A method that isolates a tagged bait protein together with its bound partners and identifies them by mass spectrometry, revealing membership of protein complexes rather than direct pairwise contacts.
  - term: Hub protein
    definition: A node with an unusually large number of interaction partners in a network; hubs dominate many topological statistics and are over-represented among well-studied proteins.
  - term: Random walk with restart
    definition: A propagation algorithm in which a walker moves along network edges and returns to the seed nodes with fixed probability at each step, yielding a steady-state proximity score for every node.
referenceIds: [ref-d04-d06-string, ref-d04-d06-luck-2020-huri, ref-d04-d06-cowen-2017-network-propagation, ref-d04-d06-menche-2015-disease-modules]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Proteins rarely act alone; they bind into complexes, modify one another and relay signals. A protein interaction network records these relationships as a graph and is the main scaffold of [network medicine](/domains/systems-biology-and-network-medicine). Two broad kinds exist. *Physical* networks contain experimentally detected binding. *Functional association* networks, such as STRING, add indirect evidence — co-expression, genomic context, text mining, transfer from other species — and assign each edge a confidence score [[ref-d04-d06-string]].

## Plain-language explanation

Imagine a social network for the proteins in a cell: a line joins two proteins that "work together". Some proteins have a handful of contacts, a few have hundreds. If several proteins known to be involved in a disease are all friends of the same, previously unsuspected protein, that protein becomes worth investigating. The map is useful but unfinished, and a line only says two proteins *can* interact, not that their interaction causes anything.

## How it works

**Experimental mapping.** Yeast two-hybrid screens test pairs of proteins for direct binary binding. A systematic screen of this type produced a human reference map of roughly 53,000 binary interactions, and its authors emphasised that it covers the proteome more evenly than literature-curated maps, which concentrate on heavily studied proteins [[ref-d04-d06-luck-2020-huri]]. Affinity purification–mass spectrometry ([proteomics](/domains/multi-omics-and-computational-biology/proteomics)) instead identifies co-complex membership. Each method has characteristic false positives and false negatives, so databases record the detection method.

**Computational prediction.** Interactions are also inferred from sequence co-evolution, structural modelling of complexes and [deep learning](/technologies/deep-learning) on sequences; predicted edges are hypotheses until assayed.

**Analysis.** Once assembled, the network supports topological description (degree, clustering, modules), disease-module detection, and network propagation. In random walk with restart, scores flow from seed proteins to neighbours and the steady state ranks every protein by proximity to the seeds [[ref-d04-d06-cowen-2017-network-propagation]]. The Atlas [network propagation simulation](/simulations/network-propagation) lets you place seeds on a small synthetic network and watch scores diffuse.

## Workflow and stakeholders

Consortia at [academic research institutions](/stakeholders/academic-research-institutions) generate and curate maps, largely with public funding such as the [NIH](/stakeholders/nih). [Drug discovery laboratories](/stakeholders/drug-discovery-laboratories) and [biotechnology companies](/stakeholders/biotechnology-companies) use them for [drug target identification](/domains/ai-drug-discovery-and-development/drug-target-identification), for interpreting [genetic variants](/domains/genomics-and-precision-medicine/genetic-variant-interpretation) that disrupt binding interfaces, and for anticipating on-pathway toxicity.

## Data, algorithms and AI

Typical inputs are interaction records with evidence codes, protein identifiers from UniProt, expression data to restrict the network to a tissue, and structures from the Protein Data Bank or AlphaFold Database (see [data sources](/data-sources)). [Graph neural networks](/technologies/graph-neural-networks) perform link prediction and node classification (for example, predicting disease-gene status), but evaluation is delicate: random edge hold-out leaks information through hubs, so performance should be reported on held-out proteins and against degree-only baselines.

## Standards and infrastructure

Interaction data are exchanged in community formats maintained by the proteomics standards community, and cross-referenced by UniProt accession. Semantic representations use [RDF](/standards/rdf) and feed [knowledge graphs](/technologies/knowledge-graphs).

## Limitations and challenges

- **Incompleteness.** Current maps capture only part of the real interactome, so absence of an edge is weak evidence of no interaction [[ref-d04-d06-menche-2015-disease-modules]].
- **Study bias.** Literature-derived maps over-sample popular proteins, making them appear as hubs [[ref-d04-d06-luck-2020-huri]].
- **Lack of context.** A reference map pools interactions that may occur only in particular cell types, compartments or states.
- **No direction, sign or kinetics.** A binding edge does not say which protein regulates which, whether the effect is activating, or how fast.
- **Binding is not causation.** A physical interaction establishes possibility of coupling; demonstrating that it matters for a phenotype requires perturbation of the interaction itself.

## Research directions

Priorities include cell-type-specific interactomes from [single-cell and spatial biology](/domains/multi-omics-and-computational-biology/single-cell-and-spatial-biology), structure-resolved networks that identify the interface affected by a variant, mapping how mutations rewire ("edgetic" effects) rather than delete nodes, and principled confidence calibration across evidence types.

## Practical example

Hypothetical example: An invented research group has eight proteins linked by genetics to a fictional muscle disorder. On a functional association network filtered to high-confidence edges, six of the eight connect through a single unlisted scaffold protein. Random walk with restart ranks the scaffold first, and it remains significant against 1,000 degree-matched random seed sets. The group designs a binary binding assay and a knockdown experiment; only if those succeed will they describe the scaffold as part of the disease mechanism.
