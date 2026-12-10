---
id: d01-s3
summary: Computational evaluation of large compound libraries against a biological target using structure-based docking, physics-based free energy methods and ligand-based machine learning, in order to decide which few molecules are worth buying, making and assaying.
technologyIds:
  - tech-computational-chemistry
  - tech-cheminformatics
  - tech-deep-learning
  - tech-machine-learning
  - tech-uncertainty-quantification
  - tech-distributed-systems
relatedSubdomainIds:
  - d01-s1
  - d01-s2
  - d01-s5
  - d01-s4
  - d04-s2
keyTerms:
  - term: Enrichment factor
    definition: A measure of screening performance expressing how much more frequently true actives appear in a top-ranked fraction of a library than they would by random selection.
  - term: Scoring function
    definition: The approximate energy or learned model used to rank docked poses, trading physical rigour for the speed needed to evaluate millions or billions of molecules.
  - term: Make-on-demand library
    definition: An enumerated virtual catalogue of molecules not yet synthesised but assembled from validated reactions and available building blocks, so selected entries can be ordered.
  - term: Free energy perturbation
    definition: A rigorous molecular simulation method that computes relative binding free energies between closely related ligands by gradually transforming one into the other.
  - term: Pharmacophore
    definition: An abstract description of the spatial arrangement of chemical features required for molecular recognition, used to search for structurally dissimilar molecules with equivalent interactions.
referenceIds:
  - ref-d01-d03-lyu-2019-ultralarge-docking
  - ref-d01-d03-jumper-2021-alphafold
  - ref-d01-d03-alphafold-db
  - ref-d01-d03-chembl-home
reviewStatus: ai-drafted-unreviewed
---
## Overview

Virtual screening ranks compounds computationally so that physical experiments are spent on the most promising few. It comes in two flavours: structure-based, which requires a three-dimensional model of the target site and evaluates fit; and ligand-based, which requires known actives and finds molecules resembling them in relevant respects. Both are triage tools whose purpose is enrichment — raising the proportion of actives in the tested set — rather than accurate affinity prediction.

## Plain-language explanation

Suppose you must find the few people in a city who can play a specific piece of music. Testing everyone is impossible, so you use proxies: who owns an instrument, who studied music, who has the right hand span. Virtual screening does this for molecules. It uses shape and chemistry as proxies for binding, discards the overwhelming majority, and hands a shortlist to the laboratory, which performs the only test that counts.

## How it works

Structure-based screening needs a target structure, which may be experimental or, increasingly, predicted [[ref-d01-d03-jumper-2021-alphafold]] and retrieved from public structure resources [[ref-d01-d03-alphafold-db]]. The pocket is defined, protonation and tautomer states assigned, and each library molecule is sampled over conformers, positions and orientations. A scoring function estimates interaction energy for each pose, and the best score per molecule becomes its rank. Campaigns against libraries of hundreds of millions of make-on-demand compounds have yielded experimentally confirmed novel chemotypes [[ref-d01-d03-lyu-2019-ultralarge-docking]], with the caveat that confirmation rates vary greatly by target.

Ligand-based screening computes similarity in fingerprint, pharmacophore or learned-embedding space against known actives drawn from curated bioactivity data [[ref-d01-d03-chembl-home]], or trains a classifier to separate actives from inactives. Machine-learned surrogates are increasingly used to pre-screen vast libraries, with docking reserved for the surviving fraction — an approach that makes otherwise intractable library sizes affordable.

More rigorous methods follow triage rather than replace it: molecular dynamics assesses pose stability, and free energy perturbation estimates relative affinities within a congeneric series at a cost that only permits tens to hundreds of calculations.

## Workflow and stakeholders

Screening sits between [drug-target identification](/domains/ai-drug-discovery-and-development/drug-target-identification) and hit-to-lead chemistry within the [drug discovery lifecycle](/workflows/drug-discovery-lifecycle). Computational chemists run campaigns; medicinal chemists select and order; biologists run confirmatory and dose-response assays; [drug discovery laboratories](/stakeholders/drug-discovery-laboratories) and [contract research organizations](/stakeholders/contract-research-organizations) supply compounds and assay capacity.

## Data, algorithms and AI

Inputs are target structures, pocket definitions, enumerated libraries with precomputed conformers, and historical assay results. Algorithms span systematic and stochastic pose search, empirical and knowledge-based scoring, gradient-boosted and graph-neural surrogate models, and active learning that iteratively docks only the regions of library space a surrogate finds promising. Honest evaluation requires prospective confirmation rates and scaffold- or time-split retrospective tests, with [uncertainty quantification](/technologies/uncertainty-quantification) guiding how deep into a ranked list to order.

## Standards and infrastructure

Formats are chemistry-native: SMILES and SDF for ligands, mmCIF or PDB for receptors, with InChIKeys for deduplication. Large campaigns are embarrassingly parallel and run on CPU fleets or GPU-accelerated docking codes, orchestrated by job schedulers with careful result deduplication; surrogate-model inference runs on GPU. See [high-performance computing](/domains/healthcare-cloud-and-computing/high-performance-computing) and [distributed systems](/technologies/distributed-systems).

## Regulation, privacy and risk

Virtual screening itself is unregulated — it involves no human subjects and no patient data. Regulatory relevance begins when results feed nonclinical packages supporting an investigational application under [FDA clinical trial requirements](/regulations/fda-clinical-trial-requirements). The principal institutional risks are scientific and economic: false positives waste synthesis budget, and false negatives silently discard viable chemistry. Compound libraries and proprietary structures are valuable intellectual property requiring access control.

## Limitations and challenges

Scoring functions correlate weakly with measured affinity, so ranking within the top of a list is unreliable even when enrichment is real. Receptor flexibility, water networks, metal coordination and protonation ambiguity each introduce error. Predicted structures may miss induced-fit or cryptic pockets. Assay artefacts — aggregation, reactivity, fluorescence interference — generate apparent hits that are not genuine binders. And retrospective benchmarks with decoy sets systematically flatter methods relative to prospective practice.

## Economics and adoption

Virtual screening is mature and near-universal in structure-enabled programmes because its marginal cost is compute rather than chemistry. Make-on-demand catalogues shifted the economics by letting a programme order arbitrary selections rather than buy whole plates. The expensive resources remain synthesis turnaround and assay capacity, so campaign design optimises for information per compound ordered.

## Research directions

Active areas include learned scoring functions trained on binding data with rigorous splits, ensemble docking over conformational states, cryptic pocket detection, generative-plus-docking hybrid loops (see [molecular generation and design](/domains/ai-drug-discovery-and-development/molecular-generation-and-design)), and shared prospective benchmarks reporting confirmation rates by target class.

## Practical example

Hypothetical example: against the invented target "KNX-7", a team docks an enumerated library of synthetic size "~400 million". A surrogate model pre-ranks the library, the top 2% is docked fully, and clustering of the best-scoring 40,000 poses yields 60 scaffolds. Chemists order 48; 31 arrive; 5 show measurable inhibition in an invented biochemical assay, two of which are later shown to be aggregators and discarded. All figures here are fabricated for illustration.
