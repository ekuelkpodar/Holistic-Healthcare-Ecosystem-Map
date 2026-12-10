---
id: d01-s1
summary: Computational generation of novel molecular structures — small molecules, peptides and proteins — optimised against multiple predicted properties, together with the synthesisability and validation constraints that determine whether generated designs can ever be tested.
technologyIds:
  - tech-generative-ai
  - tech-deep-learning
  - tech-graph-neural-networks
  - tech-reinforcement-learning
  - tech-cheminformatics
  - tech-computational-chemistry
relatedSubdomainIds:
  - d01-s3
  - d01-s5
  - d01-s2
  - d03-s1
  - d04-s2
keyTerms:
  - term: SMILES
    definition: Simplified Molecular Input Line Entry System, a text notation encoding a molecular graph as a character string, which lets sequence models treat chemistry as language.
  - term: Synthetic accessibility score
    definition: A heuristic or learned estimate of how difficult a proposed molecule would be to synthesise, used to filter generated structures that no chemist could practically make.
  - term: Scaffold hopping
    definition: Replacing the central structural framework of an active molecule with a different framework that preserves the key interaction pattern, often to escape patents or improve properties.
  - term: Multi-parameter optimisation
    definition: Simultaneous optimisation of several competing molecular objectives such as potency, solubility, metabolic stability and safety, rather than maximising any single property.
  - term: Inverse design
    definition: Specifying desired properties first and then generating structures predicted to have them, the reverse of screening existing structures and measuring what they do.
referenceIds:
  - ref-d01-d03-lipinski-2001-rule-of-five
  - ref-d01-d03-stokes-2020-antibiotic
  - ref-d01-d03-abramson-2024-alphafold3
  - ref-d01-d03-chembl-home
reviewStatus: ai-drafted-unreviewed
---
## Overview

Molecular generation and design inverts the traditional discovery question. Instead of asking what a library of existing compounds does, it asks what structure would satisfy a specified property profile, and lets a model propose candidates. The field covers small molecules, peptides, antibodies and de novo proteins, and it is inseparable from the property predictors that score the output and the synthetic chemistry that must realise it. Design belongs to the wider [AI drug discovery and development](/domains/ai-drug-discovery-and-development) pipeline, downstream of target choice and upstream of assay.

## Plain-language explanation

Imagine you know the shape of a lock and want a key. Screening means rummaging through a drawer of existing keys to find one that turns. Generation means sketching a new key designed for that lock. A computer can sketch millions of keys, but a locksmith can only file a handful, and only the real lock can tell you whether a key works. So the hard part is not sketching — it is sketching things that can actually be made, and choosing which few to make first.

## How it works

Three generative families dominate. Sequence models treat a molecule as text, typically SMILES or the more robust SELFIES notation, and learn to continue valid strings. Graph models build molecules atom by atom or fragment by fragment, enforcing valence rules structurally rather than statistically. Three-dimensional models — diffusion and flow-matching approaches — generate atomic coordinates directly, which allows generation *inside* a protein pocket so that shape complementarity is built in rather than checked afterwards.

Optimisation is layered on top. Conditional generation supplies the desired property values as input. Reinforcement learning rewards a generator for producing molecules that score well on surrogate predictors, with a penalty keeping it near realistic chemistry so it does not collapse into degenerate structures that fool the scorer. Bayesian optimisation and active learning choose which few generated candidates to synthesise, balancing predicted quality against predicted uncertainty.

For proteins and biologics, the mechanism differs: backbone geometry is generated or sampled, sequences are designed to fold into that geometry, and structure predictors act as an in silico filter by checking whether the designed sequence is predicted to adopt the intended fold and complex [[ref-d01-d03-abramson-2024-alphafold3]].

## Data, algorithms and AI

Training corpora are drawn from curated bioactivity and structure resources [[ref-d01-d03-chembl-home]] plus enumerated make-on-demand catalogues. Property filters descend from early physicochemical heuristics for oral drug-likeness [[ref-d01-d03-lipinski-2001-rule-of-five]], now supplemented by learned ADMET models (see [toxicity and efficacy prediction](/domains/ai-drug-discovery-and-development/toxicity-and-efficacy-prediction)). Retrosynthesis models predict routes and reagent availability, converting "interesting" into "orderable". Evaluation uses validity, uniqueness, novelty, distributional similarity and — the only measure that matters prospectively — experimentally confirmed activity, as in published deep-learning-guided discovery of an antibacterial compound [[ref-d01-d03-stokes-2020-antibiotic]].

## Standards and infrastructure

Chemistry interchange relies on SMILES, InChI for canonical identity, SDF for coordinates and reaction SMILES for transformations rather than on clinical standards. Infrastructure needs GPU capacity for generation and scoring, CPU capacity for conformer generation and docking, a compound registry that canonicalises structures and prevents duplicate identifiers, and an electronic laboratory notebook linking each design to its synthesis and assay outcome. See [high-performance computing](/domains/healthcare-cloud-and-computing/high-performance-computing).

## Limitations and challenges

Generators optimise the scorer, not reality; weak surrogates produce confidently wrong molecules. Novelty metrics reward structures that are unusual but sometimes unmakeable or unstable. Patent-space navigation is a legal problem a model cannot evaluate. Generated biologics raise immunogenicity questions that structure prediction does not address. And benchmark performance on retrospective datasets correlates poorly with prospective success, so published metrics should be read with care.

## Economics and adoption

Adoption is widespread for analogue enumeration and idea generation in lead optimisation, and more selective for fully de novo programmes. Value accrues through fewer synthesis cycles to a candidate rather than through cheaper compounds. Platform companies license design capability or co-develop programmes; see [representative companies](/companies) and [opportunities](/opportunities).

## Research directions

Open problems include joint conditioning on structure, synthesis route and ADMET; reliable uncertainty estimates that survive distribution shift; design for modalities such as degraders, macrocycles and RNA binders; closed-loop integration with automated synthesis (see [laboratory automation](/domains/medical-robotics/laboratory-automation)); and prospective, time-split benchmarks that report failures as well as successes.

## Practical example

Hypothetical example: a fictional team optimising a lead against the invented target "KNX-7" needs to cut a predicted liver-enzyme interaction while keeping potency. A pocket-conditioned 3D generator proposes 12,000 analogues; filters for synthetic accessibility and predicted clearance reduce this to 310; chemists synthesise 24. In this invented scenario 9 retain potency, 4 of those improve the predicted liability, and 1 is selected for profiling — with all numbers fabricated for illustration.
