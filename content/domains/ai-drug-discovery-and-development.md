---
id: d01
referenceIds:
  - ref-d01-d03-jumper-2021-alphafold
  - ref-d01-d03-abramson-2024-alphafold3
  - ref-d01-d03-lipinski-2001-rule-of-five
  - ref-d01-d03-pushpakom-2019-repurposing
  - ref-d01-d03-stokes-2020-antibiotic
  - ref-d01-d03-lyu-2019-ultralarge-docking
  - ref-d01-d03-nelson-2015-genetic-support
  - ref-d01-d03-wong-2019-trial-success
  - ref-d01-d03-fda-drug-development-process
  - ref-d01-d03-ich-guidelines
  - ref-d01-d03-chembl-home
  - ref-d01-d03-open-targets-platform
  - ref-d01-d03-tox21-program
  - ref-d01-d03-alphafold-db
---
## Executive summary

AI drug discovery and development is the use of computational models — statistical, physics-based and machine-learned — to decide which biological targets to pursue, which molecules to make, and which experiments to run next. It spans small molecules and biologics, molecular docking and protein structure prediction, quantitative structure-activity relationship (QSAR) and ADMET (absorption, distribution, metabolism, excretion, toxicity) modelling, generative chemistry, preclinical development and the experimental validation that must confirm every prediction.

The domain exists because drug development is extraordinarily lossy. Candidate molecules enter human testing and most never reach approval, with estimated overall success from Phase 1 to approval differing substantially by disease area [[ref-d01-d03-wong-2019-trial-success]]. The two dominant failure causes — the drug does not work well enough, or it harms people — both reflect a translational gap between models and human biology. Computation attacks that gap in two ways: by improving *selection* (better targets, better molecules, better trial populations) and by improving *throughput* (evaluating billions of virtual compounds instead of millions of physical ones).

Two bottlenecks genuinely changed in the last decade. Protein structure prediction moved from a specialist exercise to a routine lookup for most single-chain proteins [[ref-d01-d03-jumper-2021-alphafold]], and later to joint prediction of complexes including ligands and nucleic acids [[ref-d01-d03-abramson-2024-alphafold3]]. Structure-based virtual screening scaled from catalogues of millions to libraries of hundreds of millions of make-on-demand molecules, with experimentally confirmed hit rates reported for ultra-large docking campaigns [[ref-d01-d03-lyu-2019-ultralarge-docking]]. Neither change removed the need for synthesis, assays, animal toxicology or clinical trials. The domain connects tightly to [genomics and precision medicine](/domains/genomics-and-precision-medicine), [multi-omics and computational biology](/domains/multi-omics-and-computational-biology), [systems biology and network medicine](/domains/systems-biology-and-network-medicine) and [clinical trials and research intelligence](/domains/clinical-trials-and-research-intelligence).

## Plain-language explanation

Making a new medicine is a long series of expensive guesses. You must guess which part of the body's machinery to interfere with, guess a chemical that interferes with it in the right way, and guess that the chemical will help sick people without hurting them. Each guess is tested in the laboratory, then in animals, then in people — and each test costs more than the last.

Computers help by making the early guesses cheaper and better informed. A protein is a molecular machine folded into a specific shape, and a drug usually works by wedging into a pocket on that shape. If you know the shape, you can let a computer try millions of candidate molecules in that pocket overnight and keep only the few hundred that seem to fit. Other programs look at a molecule's structure and estimate whether it will dissolve, survive the liver, reach the right tissue or damage the heart. Still others invent new molecules from scratch, like a designer sketching keys for a lock.

The crucial point is that these are estimates. A computer can rank candidates; only an experiment can tell you the truth, and only a clinical trial can tell you whether patients benefit. So the realistic picture is not "the computer designs the drug" but "the computer decides what the chemists and biologists should spend the next month doing". That reordering is valuable precisely because laboratory time, animal studies and patient volunteers are the scarce resources.

## Historical development

Quantitative structure-activity relationships date to mid-twentieth-century physical organic chemistry, which related substituent properties such as hydrophobicity and electronic effects to biological potency. Computer-aided drug design grew in the 1970s and 1980s as protein crystal structures became available and force-field methods made energy calculations tractable; molecular docking programs for rigid and then flexible ligands followed.

High-throughput screening industrialised empirical discovery in the 1990s: robotic plates testing large compound collections against one assay. The disappointment that followed — large libraries producing few developable leads — motivated property-based filtering, most famously heuristics relating oral absorption to molecular weight, lipophilicity and hydrogen-bonding counts [[ref-d01-d03-lipinski-2001-rule-of-five]]. The genomics era then multiplied candidate targets without proportionally multiplying approvals, a lesson that pushed the field toward target validation evidence rather than target quantity [[ref-d01-d03-nelson-2015-genetic-support]].

Machine learning entered as a better QSAR engine, then as representation learning on molecular graphs, and from the late 2010s as generative modelling. Published examples include deep-learning-guided screening that identified a structurally unusual antibacterial compound from a chemical library, with the prediction confirmed experimentally [[ref-d01-d03-stokes-2020-antibiotic]]. Structure prediction advanced in parallel, and public structure resources made predicted models broadly available [[ref-d01-d03-alphafold-db]].

## Scientific and technical foundations

Four scientific layers underpin the domain.

**Molecular recognition.** Binding affinity is governed by the free energy difference between bound and unbound states, with contributions from shape complementarity, hydrogen bonding, electrostatics, hydrophobic burial, desolvation and conformational entropy. Docking scoring functions approximate this; free energy perturbation methods compute relative binding free energies more rigorously at far higher cost.

**Pharmacology.** Dose-response relationships, receptor occupancy, agonism versus antagonism, selectivity across related proteins, and the distinction between target engagement and clinical effect. A molecule can bind perfectly and still be useless if the target is not driving the disease.

**Pharmacokinetics.** Concentration at the site of action over time, determined by absorption, plasma protein binding, tissue distribution, metabolism (largely cytochrome P450 enzymes) and renal or biliary clearance. See [pharmacology](/disciplines#disc-pharmacology) and [toxicology](/disciplines#disc-toxicology).

**Statistical learning.** Supervised models on sparse, biased, heterogeneous assay data; applicability domains; and the fact that random train-test splits dramatically overstate performance for chemistry because analogue series leak across the split. Scaffold-based or temporal splits are the minimum honest evaluation, and uncertainty quantification matters as much as accuracy.

## Problems addressed

- **Target selection under uncertainty.** Integrating human genetics, expression, pathway and literature evidence to rank candidate targets, as aggregated in platforms such as the Open Targets Platform [[ref-d01-d03-open-targets-platform]].
- **Searching chemical space.** The number of synthesisable drug-like molecules vastly exceeds any physical collection, so virtual enumeration plus scoring is the only way to explore it.
- **Multi-parameter optimisation.** Potency, selectivity, solubility, permeability, metabolic stability and safety must improve together; chemists historically traded one against another by intuition.
- **Attrition from toxicity.** Early flagging of cardiac, hepatic and genotoxic liabilities, supported by public toxicology screening data [[ref-d01-d03-tox21-program]].
- **Reuse of known drugs.** Finding new indications for compounds with established human safety, which shortens development substantially [[ref-d01-d03-pushpakom-2019-repurposing]].

## How it works

{{diagram:drug-development-pipeline}}

The pipeline runs: target identification and validation → hit finding → hit-to-lead → lead optimisation → candidate selection → preclinical safety and manufacturing → clinical phases 1–3 → regulatory review → post-approval study [[ref-d01-d03-fda-drug-development-process]].

Computation enters at each stage. In target work, multi-omics and network analysis nominate proteins (see [drug-target identification](/domains/ai-drug-discovery-and-development/drug-target-identification)). In hit finding, docking or ligand-based similarity screens virtual libraries (see [virtual drug screening](/domains/ai-drug-discovery-and-development/virtual-drug-screening)). In optimisation, generative models propose analogues subject to property constraints (see [molecular generation and design](/domains/ai-drug-discovery-and-development/molecular-generation-and-design)), while predictive models triage for ADMET and toxicity (see [toxicity and efficacy prediction](/domains/ai-drug-discovery-and-development/toxicity-and-efficacy-prediction)). Repurposing runs as a parallel track (see [drug repurposing](/domains/ai-drug-discovery-and-development/drug-repurposing)).

The operating loop is design–make–test–analyse. A model proposes; chemists synthesise a selected subset; assays measure; results retrain the model. Because each cycle takes weeks, the value of a model is measured by how much it improves the *next* cycle's hit rate, not by its retrospective accuracy.

## Healthcare workflow

Discovery sits upstream of care delivery but is coupled to it. The [drug discovery lifecycle](/workflows/drug-discovery-lifecycle) hands off to the [clinical trial lifecycle](/workflows/clinical-trial-lifecycle), which depends on recruiting patients from health systems, and ultimately on the [electronic prescription lifecycle](/workflows/electronic-prescription-lifecycle) once a product is marketed. Biomarker-defined eligibility links discovery to [genetic variant interpretation](/domains/genomics-and-precision-medicine/genetic-variant-interpretation) and to [laboratory diagnostics](/domains/medical-diagnostics/laboratory-diagnostics), because a targeted therapy needs a test to find the right patients.

## Stakeholders

[Pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) and [biotechnology companies](/stakeholders/biotechnology-companies) fund and own programmes; [drug discovery laboratories](/stakeholders/drug-discovery-laboratories) and [contract research organizations](/stakeholders/contract-research-organizations) execute screening, synthesis and toxicology; [academic research institutions](/stakeholders/academic-research-institutions) generate target biology and methods; [institutional review boards](/stakeholders/institutional-review-boards) oversee human studies; the [FDA](/stakeholders/fda), [European Medicines Agency](/stakeholders/european-medicines-agency) and other authorities decide marketing authorisation; [patients and caregivers](/stakeholders/patients-and-caregivers) participate in trials and bear the consequences of both success and delay.

## Data inputs and outputs

Inputs include chemical structures and measured bioactivities from curated resources such as ChEMBL [[ref-d01-d03-chembl-home]] and PubChem; protein sequences and annotations; experimental and predicted structures; omics measurements; patents; and internal assay results. Representations matter: SMILES strings, molecular graphs, 3D conformers, fingerprints, protein sequences and multiple sequence alignments each suit different models.

Outputs are ranked candidate lists, predicted properties with uncertainty, proposed synthetic routes, structure-activity hypotheses and design rationales. For clinical-stage work, data move into standardised research formats — [CDISC](/standards/cdisc) for submission datasets — and marketed product information is encoded with [RxNorm](/standards/rxnorm) for clinical systems.

## Algorithms and AI applications

- **Graph neural networks** on molecular graphs for property prediction, using message passing over atoms and bonds; see [graph neural networks](/technologies/graph-neural-networks).
- **Generative models** — autoregressive sequence models over SMILES or SELFIES, diffusion and flow models over 3D coordinates, and fragment-based assembly — optionally steered by reinforcement learning toward property objectives; see [generative AI](/technologies/generative-ai).
- **Structure prediction** using evolutionary couplings from multiple sequence alignments plus learned geometric reasoning [[ref-d01-d03-jumper-2021-alphafold]], extended to complexes [[ref-d01-d03-abramson-2024-alphafold3]].
- **Physics-based simulation**: docking, molecular dynamics, free energy perturbation; see [computational chemistry](/technologies/computational-chemistry).
- **Active learning and Bayesian optimisation** to choose the most informative next experiments, supported by [uncertainty quantification](/technologies/uncertainty-quantification).
- **Literature and knowledge mining** with [retrieval-augmented generation](/technologies/retrieval-augmented-generation) and [knowledge graphs](/technologies/knowledge-graphs) for target rationale assembly.
- **Pretrained biomedical models** on sequence and chemical corpora as reusable encoders; see [biomedical foundation models](/technologies/biomedical-foundation-models).

## Software architecture

A representative platform has: a registration layer giving every compound and batch a canonical identifier with standardised structures; an assay data store linking measurements to protocols, plates and controls; a feature and model service exposing inference over queues; a workflow orchestrator for docking or simulation campaigns distributed across compute; an electronic laboratory notebook and inventory system; and analytics surfaces for medicinal chemists. Reproducibility requires versioning of data snapshots, model weights and parameters together, because a prediction is only interpretable alongside the training set that produced it.

## Hardware and physical infrastructure

GPU clusters for model training and inference; CPU fleets for embarrassingly parallel docking; high-performance computing for molecular dynamics and free energy calculations (see [high-performance computing](/domains/healthcare-cloud-and-computing/high-performance-computing)). On the wet side: automated liquid handlers, plate readers, mass spectrometers, nuclear magnetic resonance and X-ray or cryo-electron microscopy structural pipelines, and increasingly closed-loop synthesis platforms — overlapping with [laboratory automation](/domains/medical-robotics/laboratory-automation).

## Interoperability standards

Chemistry uses de facto formats rather than healthcare standards: SMILES and InChI for structures, SDF and MOL for molecules with coordinates, mmCIF and PDB for macromolecular structures. Clinical-stage data use [CDISC](/standards/cdisc) models for study data submission; real-world evidence work uses the [OMOP CDM](/standards/omop-cdm); [HL7 FHIR](/standards/hl7-fhir) carries trial and medication data between research and care systems; [SNOMED CT](/standards/snomed-ct) and [RxNorm](/standards/rxnorm) encode conditions and drugs. Good practice guidance for trial conduct comes from the ICH framework [[ref-d01-d03-ich-guidelines]].

## Representative companies and institutions

Representative examples, not endorsements or rankings: [Recursion](/companies/recursion) and [Insilico Medicine](/companies/insilico-medicine) in machine-learning-led discovery; [Isomorphic Labs](/companies/isomorphic-labs) in structure-based design; [Schrödinger](/companies/schr-dinger) and [XtalPi](/companies/xtalpi) in physics-based modelling platforms; [Relay Therapeutics](/companies/relay-therapeutics) in protein-motion-informed design; [Absci](/companies/absci) and [Generate:Biomedicines](/companies/generate-biomedicines) in computational protein and biologics design; [Iambic Therapeutics](/companies/iambic-therapeutics) in integrated model-driven programmes; [NVIDIA](/companies/nvidia) in accelerated computing for life sciences; [Benchling](/companies/benchling) in research data infrastructure; and established developers including [Pfizer](/companies/pfizer), [Novartis](/companies/novartis), [AstraZeneca](/companies/astrazeneca) and [Eli Lilly and Company](/companies/eli-lilly-and-company). Company strategies and partnerships change; treat any specific arrangement as needing verification.

## Public datasets

[ChEMBL](/data-sources#ds-chembl) for curated bioactivities, [PubChem](/data-sources#ds-pubchem) for compounds and screens, [Protein Data Bank](/data-sources#ds-pdb) for experimental structures, [AlphaFold Protein Structure Database](/data-sources#ds-alphafold-db) for predicted models, [UniProt](/data-sources#ds-uniprot) for protein annotation, [Open Targets Platform](/data-sources#ds-open-targets) for target-disease evidence, [ClinicalTrials.gov](/data-sources#ds-clinicaltrials-gov) for study registration, [FDA drug databases](/data-sources#ds-fda-drug-databases) for approvals, labelling and adverse event reports, and [DailyMed](/data-sources#ds-dailymed) for current labels. Licences differ; check terms before redistribution.

## Regulatory considerations

Human studies in the United States require an [Investigational New Drug application and compliance with 21 CFR Parts 50, 56 and 312](/regulations/fda-clinical-trial-requirements); research involving human subjects may also fall under the [Common Rule](/regulations/common-rule); trial conduct follows [ICH E6 Good Clinical Practice](/regulations/ich-e6-gcp). A companion diagnostic developed alongside a therapy is regulated as a device under [FDA medical device oversight](/regulations/fda-medical-device-oversight). European trials and data handling engage [GDPR](/regulations/gdpr), and AI systems used in regulated contexts may engage the [EU AI Act](/regulations/eu-ai-act) depending on use. Regulators assess the product's evidence, not the discovery method; computational results typically support prioritisation and study design rather than substituting for required studies. These are US- and EU-specific frameworks; requirements vary by jurisdiction and change over time.

## Privacy and cybersecurity risks

Discovery data are usually not personal health information, but clinical-stage datasets are, and re-identification risk rises with genomic and rare-disease data. The dominant security concern is confidentiality of intellectual property: structures, assay results and model weights are high-value targets, and model inversion or membership inference against externally exposed models is a theoretical exfiltration path. Standard defensive controls include strict segmentation between research and corporate networks, least-privilege access to compound registries, logging of bulk exports, and supply-chain review of scientific software — conceptually aligned with the [NIST Cybersecurity Framework](/regulations/nist-csf) and discussed further in [healthcare cybersecurity](/domains/healthcare-cybersecurity).

## Limitations

Predictive accuracy is bounded by data. Public bioactivity data are biased toward well-studied targets and chemotypes, assay values from different laboratories are not strictly comparable, and negative results are under-reported. Scoring functions correlate only loosely with measured affinity, so docking enriches rather than ranks reliably. Predicted protein structures are usually accurate for folded domains but less so for disordered regions, induced-fit pockets and conformational ensembles — and a static structure says little about dynamics. ADMET and toxicity models generalise poorly outside their chemical neighbourhoods. Most fundamentally, no computational method currently predicts human clinical efficacy; that remains the dominant source of attrition [[ref-d01-d03-wong-2019-trial-success]].

## Implementation challenges

Organisations struggle with data readiness — decades of assay results in inconsistent schemas with unrecorded protocol detail. Model-chemist trust must be earned through prospective wins, not retrospective metrics. Synthesis capacity and compound-ordering lead times gate the loop. Evaluation discipline is hard: teams that report random-split metrics mislead themselves. And incentives inside large organisations reward programme progression, which can discourage the honest negative results that models most need.

## Economic and business considerations

Development is capital-intensive and failure-dominated, so the economics hinge on reducing late-stage failure and time to decision rather than on cheaper early chemistry. Business models include wholly owned pipelines, platform-plus-partnership arrangements with milestone and royalty structures, software and service licensing, and contract research. Repurposing offers a shorter path but constrained exclusivity, which affects willingness to invest [[ref-d01-d03-pushpakom-2019-repurposing]]. See [economics](/economics) for financing and payment context, and [opportunities](/opportunities) for structured problem statements.

## Research opportunities and future developments

Priorities include: predicting clinical efficacy and human-relevant toxicity rather than in vitro surrogates; generative design conditioned jointly on structure, synthesisability and ADMET; better treatment of protein flexibility and cryptic pockets; design for previously undruggable modalities such as protein degraders, macrocycles and RNA-targeting molecules; closed-loop autonomous laboratories; causal rather than correlative target evidence linking to [causal inference](/technologies/causal-inference); and federated learning across organisations to pool assay data without exposing proprietary structures (see [federated learning](/domains/healthcare-cloud-and-computing/federated-learning)). Benchmarks with prospective, time-split evaluation remain an under-served need.

## Practical example

Hypothetical example: a fictional research group targets "KNX-7", an invented kinase with synthetic human genetic evidence linking loss-of-function variants to reduced fibrosis risk. No experimental structure exists, so the group uses a predicted model, identifies a pocket adjacent to the hinge region, and docks a make-on-demand library of synthetic size "~400 million" entries, retaining the top 0.01% by score. Clustering yields 60 diverse scaffolds; chemists order 48, of which 31 are delivered. Biochemical assay confirms 5 compounds with measurable inhibition — a hit rate the team records honestly alongside the 43 inactives, and feeds both into retraining. Two scaffolds show predicted hERG liability and are deprioritised; one is advanced into three rounds of generative analogue design constrained to a synthetic-accessibility threshold. The resulting lead shows adequate microsomal stability in a synthetic assay but fails a hypothetical 14-day rodent toxicology study with liver findings, and the programme returns to the second scaffold. Every number, compound and result in this scenario is invented for illustration.

## Sections not applicable

- None. All canonical sections apply to this domain, though "Hardware and physical infrastructure" concerns laboratory and compute equipment rather than patient-facing devices.
