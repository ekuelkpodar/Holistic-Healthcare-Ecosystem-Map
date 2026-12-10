---
id: d04-s1
summary: Disease interaction networks connect diseases to one another through shared genes, molecular neighbourhoods, symptoms or co-occurrence in patients, revealing relationships that organ-based classification hides.
technologyIds: [tech-network-science, tech-knowledge-graphs, tech-graph-neural-networks, tech-causal-inference]
relatedSubdomainIds: [d04-s2, d04-s4, d19-s2, d01-s4, d02-s3, d26-s5]
keyTerms:
  - term: Diseasome
    definition: A network in which nodes are diseases and edges link diseases that share an underlying feature, classically one or more associated genes.
  - term: Comorbidity network
    definition: A disease–disease network whose edges indicate that two diagnoses co-occur in patient records more often than expected by chance, without implying a shared cause.
  - term: Network separation
    definition: A measure comparing the average interactome distance between the genes of two diseases with the distances within each disease, used to judge whether two disease modules overlap.
  - term: Bipartite network
    definition: A network with two kinds of nodes, such as diseases and genes, in which edges only connect nodes of different kinds; it can be projected into a single-kind network.
referenceIds: [ref-d04-d06-goh-2007-human-disease-network, ref-d04-d06-barabasi-2011-network-medicine, ref-d04-d06-menche-2015-disease-modules, ref-d04-d06-open-targets]
reviewStatus: ai-drafted-unreviewed
---
## Overview

A disease interaction network treats diseases themselves as nodes and asks what connects them. Edges can be defined molecularly (shared associated genes, overlapping disease modules, shared pathways), phenotypically (shared symptoms) or epidemiologically (co-occurrence in the same patients). The 2007 "human disease network" built such a map from curated gene–disorder associations and showed that many disorders belong to one large connected cluster, with cancers and neurological diseases forming visibly dense groups [[ref-d04-d06-goh-2007-human-disease-network]]. The idea is a core part of [network medicine](/domains/systems-biology-and-network-medicine) [[ref-d04-d06-barabasi-2011-network-medicine]].

## Plain-language explanation

Medicine usually sorts diseases by the organ they affect. A disease network sorts them by what they have in common underneath. If two conditions involve the same faulty genes, or keep showing up in the same people, a line is drawn between them. The resulting picture can show, for example, that two illnesses treated by different specialists are molecular neighbours — a hint, not proof, that they share causes or might respond to related treatments.

## How it works

1. **Build a bipartite graph** of diseases and features (genes, symptoms, pathways). Disease identifiers are normalised to an ontology such as Mondo and phenotypes to the Human Phenotype Ontology (see [medical ontologies](/domains/biomedical-knowledge-engineering/medical-ontologies)).
2. **Project** it: two diseases are linked if they share a feature, with a weight such as the count or Jaccard index of shared features.
3. **Or compare modules in the interactome.** Each disease's genes are mapped onto a [protein interaction network](/domains/systems-biology-and-network-medicine/protein-interaction-networks) and a separation score compares between-disease distances to within-disease distances. Overlapping modules have been reported to go with greater similarity in symptoms, gene co-expression and comorbidity, while well-separated modules appear clinically distinct [[ref-d04-d06-menche-2015-disease-modules]].
4. **Or mine records.** Comorbidity edges are estimated from diagnosis codes ([ICD-10-CM](/standards/icd-10-cm) in the US) using relative risk or correlation, with adjustment for age, sex and how often patients are seen.
5. **Test significance** against randomised gene sets or permuted records.

## Workflow and stakeholders

[Academic research institutions](/stakeholders/academic-research-institutions) build these maps; [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) use them to propose new indications for existing compounds ([drug repurposing](/domains/ai-drug-discovery-and-development/drug-repurposing)); epidemiologists use comorbidity networks in [population risk assessment](/domains/public-health-intelligence/population-risk-assessment). Clinicians are indirect users: the maps inform research hypotheses rather than individual care.

## Data, algorithms and AI

Inputs include curated gene–disease resources, genome-wide association results, the Open Targets Platform [[ref-d04-d06-open-targets]], phenotype annotations and de-identified claims or electronic health record data standardised to models such as the [OMOP CDM](/standards/omop-cdm). Algorithms include bipartite projection, community detection, shortest-path proximity and embedding methods; [graph neural networks](/technologies/graph-neural-networks) are used for predicting missing disease–gene and drug–disease edges. [Disease knowledge graphs](/domains/biomedical-knowledge-engineering/disease-knowledge-graphs) generalise the idea to many node and edge types.

## Regulation, privacy and risk

Molecular disease networks use public, non-personal data. Comorbidity networks derive from patient records, so in the US the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) de-identification requirements and data-use agreements apply, and rare disease combinations can make individuals re-identifiable in small cells.

## Limitations and challenges

- **Association is not mechanism.** A shared gene or a comorbidity edge can reflect a common cause, one disease causing the other, a shared treatment side effect, diagnostic habits, or billing practice. Only follow-up studies — genetic causal inference, experiments, trials — can discriminate.
- **Knowledge bias.** Well-studied diseases have more known genes and therefore more edges.
- **Classification dependence.** Results change with how finely diseases are split or lumped.
- **Incomplete interactome.** Module-based distances are computed on a partial map [[ref-d04-d06-menche-2015-disease-modules]].

## Research directions

Current work integrates molecular, phenotypic and record-based layers into multiplex networks, builds tissue-specific versions, adds temporal ordering to comorbidity (disease trajectories), and uses genetic instruments to orient edges causally.

## Practical example

Hypothetical example: A synthetic analysis of an invented record set finds that fictional "condition A" (a skin disorder) and "condition B" (a bowel disorder) co-occur three times more often than chance. Mapping their associated genes shows overlapping modules in the interactome. The team reports this as a *shared-neighbourhood association* and proposes, as a hypothesis for laboratory testing, that an immune signalling pathway is common to both. No causal claim is made until perturbation experiments are done.
