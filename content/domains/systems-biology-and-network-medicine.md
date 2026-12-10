---
id: d04
referenceIds: [ref-d04-d06-barabasi-2011-network-medicine, ref-d04-d06-kitano-2002-systems-biology, ref-d04-d06-hodgkin-huxley-1952, ref-d04-d06-alon-2007-network-motifs, ref-d04-d06-goh-2007-human-disease-network, ref-d04-d06-menche-2015-disease-modules, ref-d04-d06-davey-smith-2003-mr, ref-d04-d06-cowen-2017-network-propagation, ref-d04-d06-string, ref-d04-d06-reactome, ref-d04-d06-hucka-2003-sbml, ref-d04-d06-biomodels, ref-d04-d06-open-targets, ref-d04-d06-fda-cms-credibility, ref-d04-d06-luck-2020-huri]
---
## Executive summary

Systems biology studies how the components of living systems — genes, proteins, metabolites, cells — produce behaviour through their interactions rather than one at a time. Network medicine applies the same idea to disease: it represents molecular interactions as a graph (the "interactome") and asks where in that graph a disease lives, how perturbations spread, and which nodes are sensible points of intervention [[ref-d04-d06-barabasi-2011-network-medicine]]. The field combines two modelling traditions. Structural (graph) models describe *who interacts with whom* and support methods such as disease-module detection and network propagation. Dynamic models describe *how quantities change over time* using differential equations, logic rules or stochastic simulation, and explain feedback, oscillation, switching and other emergent behaviour [[ref-d04-d06-kitano-2002-systems-biology]].

A recurring discipline in this domain is separating **statistical association** (two things co-occur in data) from **experimentally established causal mechanism** (intervening on one thing has been shown to change the other). Most network edges and most network-derived predictions are hypotheses of the first kind until perturbation experiments or trials confirm them.

## Plain-language explanation

Think of a city's road map. Knowing that one junction exists tells you little; knowing how all the roads connect tells you where traffic jams will spread. Cells work similarly. Thousands of proteins pass signals to one another, and a fault in one protein can cause trouble several steps away. Network medicine draws the "road map" of these connections and looks for the neighbourhoods where the faults behind a particular disease cluster together.

Some parts of the map also behave like thermostats or switches. A thermostat (negative feedback) keeps things steady, like blood sugar. A switch (positive feedback) locks a cell into a decision, like dividing. To understand these, scientists write down equations and run them on a computer, like a flight simulator for a cell.

One caution matters throughout: a map showing two things are *near each other* or *tend to appear together* does not prove one *causes* the other. Only experiments that deliberately change one thing and watch the result can establish that.

## Historical development

Quantitative, mechanistic modelling of physiology long predates the term "systems biology". Hodgkin and Huxley's 1952 model described the nerve action potential with differential equations for voltage-gated sodium and potassium currents fitted to voltage-clamp measurements in squid axon, and remains the template for mechanistic modelling [[ref-d04-d06-hodgkin-huxley-1952]]. Through the later twentieth century, metabolic control analysis, biochemical kinetics and control theory supplied further tools.

High-throughput measurement changed the scale. Genome sequencing, yeast two-hybrid screens and mass spectrometry made it possible to list parts and interactions genome-wide, and around 2000 systems biology was articulated as a programme for understanding system structure, dynamics, control and design [[ref-d04-d06-kitano-2002-systems-biology]]. Network science contributed the analysis of recurring wiring patterns ("network motifs") such as feed-forward loops [[ref-d04-d06-alon-2007-network-motifs]]. The "human disease network" of 2007 linked diseases that share associated genes [[ref-d04-d06-goh-2007-human-disease-network]], and later work showed that genes for a given disease tend to form connected neighbourhoods — disease modules — in the interactome, even though the map is far from complete [[ref-d04-d06-menche-2015-disease-modules]].

## Scientific and technical foundations

**Graphs.** A biological network is a set of nodes (genes, proteins, metabolites, diseases, drugs) and edges (physical binding, phosphorylation, regulation, co-expression, shared genes). Edge semantics matter: a physical protein–protein interaction, a signed and directed regulatory edge, and a correlation edge support very different inferences. Topological measures — degree, betweenness, shortest-path distance, modularity — summarise position; see [network science](/technologies/network-science).

**Disease modules.** The disease-module hypothesis holds that gene products implicated in a disease are not scattered randomly but occupy a connected neighbourhood. The network distance between two modules has been reported to track similarity in symptoms, co-expression and comorbidity [[ref-d04-d06-menche-2015-disease-modules]].

**Dynamics.** A dynamic model assigns each species a state and a rule of change. With mass-action or Michaelis–Menten kinetics this yields ordinary differential equations (ODEs) such as `d[X]/dt = production − degradation`. Negative feedback yields homeostasis and, with delay, oscillation; positive feedback yields bistability and hysteresis; feed-forward loops filter noise or generate pulses [[ref-d04-d06-alon-2007-network-motifs]]. **Emergence** refers to such system-level properties — robustness, switching, rhythm — that no single component possesses.

**Cellular signalling.** Receptors convert extracellular ligands into intracellular cascades (for example kinase cascades) that end in transcriptional change. Crosstalk and feedback explain why inhibiting one node can activate a compensating route — one mechanism of drug resistance.

### Association versus established causal mechanism

| Evidence type | Example | What it supports |
|---|---|---|
| Statistical association | Genome-wide association signal; co-expression; comorbidity in records | Hypothesis; may reflect confounding, reverse causation or linkage |
| Physical interaction | Two proteins bind in an assay | Possibility of functional coupling, not its direction or relevance in vivo |
| Genetic causal inference | Mendelian randomization using inherited variants as instruments | Stronger causal evidence under stated assumptions [[ref-d04-d06-davey-smith-2003-mr]] |
| Experimental perturbation | Knockout, CRISPR edit, selective inhibitor changes phenotype | Causal mechanism in the model system studied |
| Randomized trial | Drug against target changes patient outcome | Causal effect in humans (see [clinical trials](/domains/clinical-trials-and-research-intelligence)) |

Atlas articles in this domain label network-derived findings as predictions unless experimental confirmation is cited. See also [causal inference](/technologies/causal-inference).

## Problems addressed

- Complex diseases involve many genes of small effect; single-gene reasoning fails to explain them.
- Genetic association studies yield long, noisy candidate lists that need prioritisation [[ref-d04-d06-cowen-2017-network-propagation]].
- Drugs have off-target and pathway-level effects that cause adverse events or suggest [repurposing](/domains/ai-drug-discovery-and-development/drug-repurposing).
- Comorbidity and shared mechanisms across diagnoses are invisible in organ-based disease classification.
- Feedback and redundancy make intuitive prediction of intervention effects unreliable.

## How it works

{{diagram:network-medicine-pipeline}}

1. **Assemble a network** from curated databases — for example protein associations from STRING [[ref-d04-d06-string]] and reactions from Reactome [[ref-d04-d06-reactome]] — and filter by evidence type and confidence.
2. **Seed** the network with entities implicated in a disease: associated genes, differentially expressed transcripts from [multi-omics](/domains/multi-omics-and-computational-biology) experiments, or drug targets.
3. **Propagate or cluster.** Network propagation spreads seed scores to neighbours, typically by random walk with restart: `p(t+1) = (1 − r)·W·p(t) + r·p(0)`, where `W` is the normalised adjacency matrix and `r` the restart probability. Nodes that accumulate score despite not being seeds become candidates [[ref-d04-d06-cowen-2017-network-propagation]]. Try the interactive [network propagation simulation](/simulations/network-propagation) to see how the restart parameter and hub nodes shape the result.
4. **Test against null models** (degree-preserving randomisation) because well-studied hub proteins score highly for almost any seed set.
5. **Build dynamic models** for the prioritised subsystem, estimate parameters from time-course data and simulate perturbations.
6. **Validate experimentally**, then refine. Only this step converts a prediction into mechanism.

## Healthcare workflow

Systems biology sits upstream of care delivery. Its outputs feed target identification and biomarker hypotheses in the [drug discovery lifecycle](/workflows/drug-discovery-lifecycle), stratification ideas in [precision medicine](/domains/genomics-and-precision-medicine), and mechanistic components of [healthcare digital twins](/domains/healthcare-digital-twins). Quantitative systems pharmacology models may inform dose selection before and during the [clinical trial lifecycle](/workflows/clinical-trial-lifecycle). Direct use at the bedside is uncommon and mostly investigational.

## Stakeholders

[Academic research institutions](/stakeholders/academic-research-institutions) and the [NIH](/stakeholders/nih) fund and produce most reference networks and models. [Pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers), [biotechnology companies](/stakeholders/biotechnology-companies) and [drug discovery laboratories](/stakeholders/drug-discovery-laboratories) apply them to target and biomarker selection. Regulators such as the [FDA](/stakeholders/fda) review modelling evidence submitted in applications.

## Data inputs and outputs

Inputs: interaction databases, pathway knowledge bases, genetic association statistics, transcriptomic/proteomic/metabolomic profiles, perturbation screens, kinetic parameters, and literature-curated assertions. Outputs: ranked gene or target lists, disease modules, drug–disease proximity scores, parameterised models, simulated trajectories, and sensitivity analyses identifying which parameters control behaviour.

## Algorithms and AI applications

Classical methods include random walk with restart, heat diffusion, community detection, shortest-path proximity and enrichment testing. [Graph neural networks](/technologies/graph-neural-networks) learn node and edge representations for link prediction (new interactions, drug–target or drug–disease edges). [Knowledge graphs](/technologies/knowledge-graphs) integrate heterogeneous biomedical relations; see [biomedical knowledge engineering](/domains/biomedical-knowledge-engineering). [Scientific machine learning](/technologies/scientific-machine-learning) combines neural networks with differential-equation structure for parameter estimation, and [Bayesian modeling](/technologies/bayesian-modeling) quantifies parameter uncertainty. Machine-learned predictions inherit the biases of the training network and remain hypotheses until tested.

## Software architecture

A typical stack has a graph store or in-memory graph library, an annotation layer mapping identifiers across databases, a workflow engine for reproducible analysis, and numerical solvers for ODE, stochastic and constraint-based models. Models are exchanged in community formats so they can be re-run in different simulators.

## Interoperability standards

The Systems Biology Markup Language (SBML) is an XML-based format for exchanging biochemical network models between software tools [[ref-d04-d06-hucka-2003-sbml]]; curated, reusable models are deposited in repositories such as BioModels [[ref-d04-d06-biomodels]]. Semantic-web standards ([RDF](/standards/rdf), [OWL](/standards/owl)) and ontologies such as Gene Ontology underpin identifier mapping. These are voluntary community standards, not regulatory mandates.

## Representative companies and institutions

Public resources dominate: STRING, Reactome, UniProt and the Open Targets Platform, a public–private partnership whose founding members included EMBL-EBI, the Wellcome Sanger Institute and [GSK](/companies/gsk) [[ref-d04-d06-open-targets]]. Among companies in the Atlas registry, [Recursion](/companies/recursion) and [Insilico Medicine](/companies/insilico-medicine) describe network- and pathway-informed approaches to target discovery; these are examples, not endorsements.

## Public datasets

STRING, Reactome, Open Targets, UniProt, Gene Ontology, the Human Protein Atlas and GEO are catalogued on the Atlas [data sources](/data-sources) page with access terms.

## Regulatory considerations

Research use of networks is not itself regulated. When modelling supports a regulatory decision, credibility must be argued: the FDA has issued guidance on assessing the credibility of computational modelling and simulation in medical device submissions, framed around the model's context of use and risk [[ref-d04-d06-fda-cms-credibility]]. Model-informed evidence in drug applications is reviewed case by case.

## Limitations

- **Incompleteness and bias.** Interactome maps cover only part of the true interaction space, and literature-curated maps over-represent heavily studied proteins [[ref-d04-d06-luck-2020-huri]] [[ref-d04-d06-menche-2015-disease-modules]].
- **Context.** Most maps are static and tissue-agnostic, whereas real interactions depend on cell type, state and localisation.
- **Identifiability.** Dynamic models often have more parameters than the data can constrain; many parameter sets fit equally well.
- **Causality.** Proximity, correlation and propagation scores do not establish mechanism.

## Implementation challenges

Identifier reconciliation across databases, version drift of reference networks, reproducibility of published models, and the cost of experimental follow-up are the practical bottlenecks. Privacy issues arise mainly when patient-level omics data are used; those are covered under [genomics](/domains/genomics-and-precision-medicine).

## Economic and business considerations

The economic case rests on reducing late-stage attrition in drug development by choosing better-validated targets and anticipating toxicity earlier. Evidence that network methods improve success rates prospectively remains limited; most support is retrospective.

## Research opportunities and future developments

Active directions include tissue- and cell-type-specific interactomes built from [single-cell and spatial data](/domains/multi-omics-and-computational-biology/single-cell-and-spatial-biology), structure-based interaction prediction, large-scale perturbation atlases to supply causal edges, hybrid mechanistic–machine-learning models, and whole-cell and multiscale models linking molecules to organs (see [multiscale](/multiscale)).

## Practical example

Hypothetical example: A synthetic research team studies an invented inflammatory condition, "disease X". A genetic study yields 40 associated genes. The team maps them onto a protein association network, finds that 22 form a connected module (more than expected under degree-preserving randomisation), and runs random walk with restart. A kinase that was not among the 40 seeds ranks third. This is a *prediction based on association and topology*. The team then knocks the kinase down in a cell model and observes reduced cytokine release — *experimental evidence of mechanism in that model*. Whether inhibiting it helps patients would still require clinical trials.

## Sections not applicable

- **Hardware and physical infrastructure**: no domain-specific hardware; computation runs on general research computing covered in [healthcare cloud and computing](/domains/healthcare-cloud-and-computing).
- **Privacy and cybersecurity risks**: reference networks are non-personal public data; patient-level omics privacy is addressed in the genomics domain.
