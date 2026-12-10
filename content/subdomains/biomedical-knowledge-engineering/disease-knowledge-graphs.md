---
id: d19-s2
summary: Disease knowledge graphs integrate diseases, genes, drugs, phenotypes and pathways into one network of typed relationships that can be queried, analysed and used to generate research hypotheses.
technologyIds: [tech-knowledge-graphs, tech-graph-neural-networks, tech-network-science, tech-natural-language-processing]
relatedSubdomainIds: [d19-s1, d19-s4, d04-s1, d01-s2, d01-s4, d18-s4]
keyTerms:
  - term: Triple
    definition: The basic unit of an RDF knowledge graph, consisting of a subject, a predicate and an object, such as a drug, the relation "targets" and a protein.
  - term: Entity resolution
    definition: The process of determining which records, identifiers or text mentions from different sources refer to the same real-world entity so that they can be merged into one node.
  - term: Link prediction
    definition: A machine learning task that scores how plausible a missing edge between two nodes of a graph is, used to propose candidate relationships for later validation.
  - term: Provenance
    definition: Recorded information about where an assertion came from, including its source, the evidence supporting it and the date it was captured.
  - term: Labelled property graph
    definition: A graph data model in which nodes and edges carry type labels and key-value properties, commonly used by graph databases as an alternative to RDF.
referenceIds:
  - ref-d19-d21-himmelstein-2017-hetionet
  - ref-d19-d21-chandak-2023-primekg
  - ref-d19-d21-w3c-rdf11-concepts
  - ref-d19-d21-w3c-sparql11-query
  - ref-d19-d21-mondo-home
reviewStatus: ai-drafted-unreviewed
---
## Overview

A disease knowledge graph represents biomedical entities as nodes and their relationships as typed edges: a gene is *associated with* a disease, a drug *targets* a protein, a disease *presents* a phenotype. The value lies in integration. Facts that live in separate databases become one connected structure, so questions that span sources can be answered by following paths. The approach is a practical expression of [network medicine](/domains/systems-biology-and-network-medicine/disease-interaction-networks) and one of the main applications of [knowledge graph](/technologies/knowledge-graphs) technology. The Atlas [knowledge graph explorer](/knowledge-graph) shows the same idea applied to the healthcare ecosystem itself.

## Plain-language explanation

Picture a wall covered in index cards. Each card names something: a disease, a medicine, a gene, a symptom. Strings connect related cards, and each string has a tag saying what the connection is. A researcher can start at one disease and trace strings outward to see which genes are involved, which medicines act on those genes and which other diseases share them. A knowledge graph is that wall, stored in a computer and containing far more cards than a person could hold in mind.

## How it works

Construction follows a pipeline.

1. **Select sources.** Typical inputs include curated databases such as the Open Targets Platform, ChEMBL, Reactome and STRING, ontologies, and relationships extracted from literature.
2. **Define a schema.** The schema lists the allowed node types and edge types. Reusing a shared schema makes graphs from different groups easier to combine.
3. **Resolve entities.** Every source uses its own identifiers. Genes, chemicals and diseases are normalised to chosen reference identifiers; for diseases, the Mondo Disease Ontology supplies cross-references among several disease vocabularies [[ref-d19-d21-mondo-home]]. Errors here are costly: merging two distinct entities fabricates connections, while failing to merge duplicates hides them.
4. **Load and annotate.** Edges are stored with provenance, so that a user can see which source asserted each fact.
5. **Serve.** The graph is exposed through a query language, an application programming interface or a visual explorer.

{{diagram:data-pipeline}}

Storage may be an [RDF](/standards/rdf) triple store queried with [SPARQL](/standards/sparql) [[ref-d19-d21-w3c-rdf11-concepts]] [[ref-d19-d21-w3c-sparql11-query]] or a labelled property graph. Two published research graphs illustrate the pattern. Hetionet integrated many public resources into a network of several node and edge types and used it to prioritise drug repurposing candidates [[ref-d19-d21-himmelstein-2017-hetionet]]. PrimeKG assembled a multimodal graph oriented to precision medicine, with disease nodes linked to drugs, phenotypes, exposures and biological processes [[ref-d19-d21-chandak-2023-primekg]].

## Workflow and stakeholders

In [drug discovery](/workflows/drug-discovery-lifecycle), computational biologists at [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) and [biotechnology companies](/stakeholders/biotechnology-companies) query graphs during [target identification](/domains/ai-drug-discovery-and-development/drug-target-identification) to assemble the evidence linking a target to a disease. Clinical geneticists use phenotype-to-gene edges when ranking candidate variants. Curators and data engineers maintain the build, and domain scientists review surprising results.

## Data, algorithms and AI

Three families of analysis are common. Path queries retrieve explicit chains of evidence. [Network science](/technologies/network-science) methods such as random walks and diffusion spread a signal from known disease genes to their neighbours; the Atlas [network propagation simulation](/simulations/network-propagation) demonstrates the intuition. Embedding models and [graph neural networks](/technologies/graph-neural-networks) learn vector representations of nodes and score unobserved edges, a task called link prediction. A high score indicates that an edge resembles known edges. It is a statistical association, not a demonstrated mechanism, and candidates require laboratory and clinical testing.

## Regulation, privacy and risk

Graphs built only from public reference data carry little privacy risk but must respect source licences; some resources forbid redistribution or commercial use. Graphs that include patient-level nodes are a different matter, because linking many attributes raises re-identification risk and brings the data under rules such as the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) in the US.

## Limitations and challenges

Knowledge graphs inherit the biases of their sources. Well-studied genes and common diseases have many edges; poorly studied ones have few, and algorithms tend to favour highly connected nodes. Most graphs record that a relationship exists without its direction, strength, tissue or conditions. Negative results are rarely captured, which complicates training and evaluation. Evaluation by hiding known edges and predicting them can overstate performance when near-duplicate information leaks between training and test sets.

## Research directions

Open problems include representing context and uncertainty on edges, temporal graphs that track how knowledge changes, benchmark design that avoids leakage, combining graphs with [large language models](/technologies/large-language-models) as described under [GraphRAG](/domains/biomedical-knowledge-engineering/graphrag), and linking research graphs to real-world clinical data.

## Practical example

Hypothetical example: a synthetic biotech team investigating an invented inflammatory condition loads a public-source graph and asks for all approved drugs whose targets lie within two interaction steps of genes linked to the condition. The query returns a short list, each with the chain of supporting edges and their sources. A scientist discards two candidates whose supporting edge came from a single text-mined sentence, and the remaining candidates are passed on for laboratory assessment.
