---
id: d19-s1
summary: Medical ontologies are formal, logic-based models of biomedical entities and their relationships that let software classify, aggregate and check knowledge automatically.
technologyIds: [tech-semantic-reasoning, tech-knowledge-graphs, tech-natural-language-processing]
relatedSubdomainIds: [d19-s2, d19-s5, d02-s3, d04-s1, d07-s5]
keyTerms:
  - term: Description logic
    definition: A family of decidable fragments of first-order logic that underlies OWL and allows automated classification and consistency checking of ontologies.
  - term: Reasoner
    definition: Software that derives the logical consequences of an ontology's axioms, such as inferred subclass relationships and unsatisfiable classes.
  - term: Open-world assumption
    definition: The convention, used by OWL, that a statement absent from a knowledge base is unknown rather than false.
  - term: Semantic similarity
    definition: A numerical measure of how closely related two ontology terms, or two sets of terms, are, computed from their positions in the hierarchy and how specific they are.
  - term: OBO Foundry
    definition: A community of biological and biomedical ontology developers that follows shared principles so that its ontologies are open, non-overlapping and interoperable.
referenceIds:
  - ref-chk-chebi-license
  - ref-chk-go-citation-policy
  - ref-d19-d21-w3c-owl2-overview
  - ref-d19-d21-smith-2007-obo-foundry
  - ref-d19-d21-ashburner-2000-gene-ontology
  - ref-d19-d21-kohler-2021-hpo
  - ref-d19-d21-mondo-home
  - ref-d19-d21-hastings-2016-chebi
  - ref-d19-d21-gene-ontology-home
reviewStatus: ai-drafted-unreviewed
---
## Overview

An ontology, in the informatics sense, is a formal specification of the kinds of things that exist in a domain and the relationships that hold between them. It differs from a simple code list in that its terms carry logical definitions a computer can reason over. Medical and biological ontologies are the reference layer of [biomedical knowledge engineering](/domains/biomedical-knowledge-engineering): other data are annotated with ontology terms, and the ontology supplies the hierarchy and meaning. This article covers the open scientific ontologies; the clinical coding systems are treated under [medical terminology systems](/domains/biomedical-knowledge-engineering/medical-terminology-systems).

## Plain-language explanation

Think of a library catalogue that not only lists books but also knows that "cardiology" is part of "medicine" and that a book about heart valves belongs to both. An ontology is that kind of catalogue for scientific ideas. Each idea gets a permanent identifier and a definition, and the ontology records statements such as "a seizure is a kind of nervous system abnormality". Because those statements are stored as logic rather than prose, a program can work out new facts that nobody typed in.

## How it works

Most biomedical ontologies are written in the [Web Ontology Language (OWL)](/standards/owl), which sits on top of [RDF](/standards/rdf). OWL 2 provides classes, properties and individuals, plus constructors for building complex class expressions [[ref-d19-d21-w3c-owl2-overview]]. An author might define an invented class "bacterial pneumonia" as equivalent to "pneumonia that has a causative agent which is some bacterium". A reasoner then places the class automatically beneath both "pneumonia" and "bacterial infectious disease". This pattern, in which terms are composed from simpler ones and the hierarchy is inferred, keeps large ontologies consistent in a way that hand-maintained hierarchies cannot. OWL 2 defines profiles that trade expressiveness for speed; the EL profile supports very large ontologies with polynomial-time classification and is widely used in biomedicine.

Four open ontologies recur across the Atlas:

- **Gene Ontology (GO)** describes gene products along three aspects: molecular function, biological process and cellular component [[ref-d19-d21-ashburner-2000-gene-ontology]]. It is published under a Creative Commons Attribution licence [[ref-d19-d21-gene-ontology-home]] [[ref-chk-go-citation-policy]].
- **Human Phenotype Ontology (HPO)** describes phenotypic abnormalities seen in human disease and is used to encode patient features in rare-disease diagnostics [[ref-d19-d21-kohler-2021-hpo]]. It is free to use under its own licence, which sets conditions on attribution and on distributing modified versions.
- **Mondo Disease Ontology (MONDO)** merges several disease resources into a single hierarchy with precise equivalence statements, openly licensed [[ref-d19-d21-mondo-home]].
- **Chemical Entities of Biological Interest (ChEBI)** classifies small molecules by structure and by biological or chemical role, under open Creative Commons terms [[ref-d19-d21-hastings-2016-chebi]] [[ref-chk-chebi-license]].

The OBO Foundry coordinates these and many other ontologies around shared principles, including a common set of relations and a commitment to open availability [[ref-d19-d21-smith-2007-obo-foundry]].

## Workflow and stakeholders

Ontology development resembles open-source software development. Curators, often employed at [academic research institutions](/stakeholders/academic-research-institutions) and funded by agencies such as [NIH](/stakeholders/nih), propose new terms through issue trackers, edit the source file, run a reasoner and quality checks in continuous integration, and publish versioned releases. Clinicians and laboratory scientists request terms; database teams annotate records; software teams consume releases.

## Data, algorithms and AI

Annotations link data to terms: a gene product to a GO term, a disease to its HPO features. Two analyses built on annotations are routine. *Enrichment analysis* tests whether a gene list from a [transcriptomics](/domains/multi-omics-and-computational-biology/transcriptomics) experiment is annotated to some GO term more often than chance predicts. *Semantic similarity* compares a patient's HPO profile with known disease profiles to rank candidate diagnoses, supporting [genetic variant interpretation](/domains/genomics-and-precision-medicine/genetic-variant-interpretation). Language models are increasingly used to draft definitions and suggest term placements, with human curators retaining approval.

## Standards and infrastructure

OWL and the older OBO text format are the exchange formats. Persistent identifiers follow the pattern of a prefix and a number, resolved through stable web addresses. Public browsers and programmatic lookup services host most OBO ontologies; see the Atlas [data sources](/data-sources) list.

## Limitations and challenges

Ontologies represent agreed, general knowledge and handle exceptions, probabilities and disputed science poorly. Annotation is incomplete and biased toward well-studied genes and diseases, which distorts enrichment statistics. Releases change: terms are merged or made obsolete, so analyses must record the ontology version. Expressive logic is powerful but difficult to author correctly, and a single faulty axiom can produce many wrong inferences.

## Research directions

Current work includes machine-assisted curation, automatic detection of missing or inconsistent axioms, ontology embeddings that feed [graph neural networks](/technologies/graph-neural-networks), and better alignment between research ontologies and clinical terminologies so that findings move more easily between laboratory and clinic.

## Practical example

Hypothetical example: a synthetic research group studying an invented condition records each participant's features as HPO terms. To find all participants with any abnormality of heart morphology, the analyst does not list individual malformations. The query asks for the parent term and every descendant, and the ontology hierarchy supplies the rest. When the group upgrades to a newer HPO release, a report lists two terms that have been merged, and the annotations are updated accordingly.
