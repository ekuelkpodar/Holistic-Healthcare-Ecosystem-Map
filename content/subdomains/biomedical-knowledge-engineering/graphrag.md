---
id: d19-s4
summary: GraphRAG grounds large language model answers in a knowledge graph by retrieving connected entities, relationships and their sources rather than isolated text passages.
technologyIds: [tech-graphrag, tech-retrieval-augmented-generation, tech-knowledge-graphs, tech-large-language-models]
relatedSubdomainIds: [d19-s2, d19-s3, d07-s5, d08-s4, d30-s3]
keyTerms:
  - term: Grounding
    definition: Constraining a language model's output to information retrieved from identified sources so that each claim can be traced and checked.
  - term: Subgraph retrieval
    definition: Selecting the small set of nodes and edges from a knowledge graph that is relevant to a question, for use as context when generating an answer.
  - term: Entity linking
    definition: Identifying mentions of entities in a question or document and mapping each to its corresponding node identifier in a knowledge graph.
  - term: Multi-hop question
    definition: A question whose answer requires combining two or more separate facts, such as linking a drug to a target and that target to a disease.
  - term: Hallucination
    definition: Output from a generative model that is fluent and plausible but unsupported by, or contradictory to, the available evidence.
referenceIds:
  - ref-d19-d21-lewis-2020-rag
  - ref-d19-d21-edge-2024-graphrag
  - ref-d19-d21-w3c-sparql11-query
  - ref-d19-d21-chandak-2023-primekg
reviewStatus: ai-drafted-unreviewed
---
## Overview

Retrieval-augmented generation (RAG) supplies a [large language model](/technologies/large-language-models) with retrieved documents at the time of a question, so that the answer draws on external evidence rather than only on what the model absorbed during training [[ref-d19-d21-lewis-2020-rag]]. GraphRAG is a family of designs in which the retrieved evidence comes from, or is organised by, a [knowledge graph](/technologies/knowledge-graphs). The term covers several patterns, and no single architecture is standard. It is an emerging technique: published demonstrations exist, but evidence of benefit in clinical use is limited as of 2026. See also the Atlas entry on [GraphRAG as a technology](/technologies/graphrag).

## Plain-language explanation

A chatbot answering from memory is like a student sitting an exam without notes: often right, sometimes confidently wrong. Ordinary RAG lets the student look up a few relevant pages first. GraphRAG gives the student a map as well, showing how the facts connect, so that a question needing several linked facts can be answered by following the connections. Because the map records where each fact came from, the answer can show its working.

## How it works

Biomedical questions are often multi-hop: "which approved drugs act on proteins in the pathway disrupted in this disease?" The answer is spread across facts that rarely sit together in one passage. Text-only retrieval may find each fragment separately or miss one entirely. Graph-based retrieval follows the edges.

Common patterns include:

- **Entity-anchored subgraph retrieval.** Entities in the question are linked to graph nodes; the system collects their neighbourhood or the paths between them, converts those triples into text and places them in the prompt.
- **Query generation.** The model translates the question into a formal query such as [SPARQL](/standards/sparql) or Cypher, which runs against the graph [[ref-d19-d21-w3c-sparql11-query]]. The result is exact, provided the generated query is correct.
- **Graph-organised summarisation.** A graph is first extracted from a document collection by a language model, clustered into communities and summarised at several levels; broad questions are then answered from the community summaries [[ref-d19-d21-edge-2024-graphrag]]. This approach was described for general document collections, not specifically for medicine.
- **Hybrid retrieval.** Graph facts are combined with passages from [semantic search](/domains/biomedical-knowledge-engineering/semantic-search), giving the model both structured relations and the surrounding prose.

In each pattern the final step instructs the model to answer only from the supplied context and to cite the nodes, edges or documents used.

## Workflow and stakeholders

Likely users include researchers exploring a [disease knowledge graph](/domains/biomedical-knowledge-engineering/disease-knowledge-graphs) through natural-language questions, medical information teams at [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers), and informatics groups at [academic medical centers](/stakeholders/academic-medical-centers) building guideline or policy assistants. Building such a system involves knowledge engineers who maintain the graph, machine learning engineers who build retrieval and prompts, and domain experts who write evaluation questions and review answers.

## Data, algorithms and AI

Inputs are a curated or extracted graph, optional source documents, and the user's question. Key components are entity linking, a retrieval strategy that limits the subgraph to what fits in the model's context, and a serialisation format for triples. Research graphs such as PrimeKG are frequently used as test beds [[ref-d19-d21-chandak-2023-primekg]]. Evaluation should measure separately whether the right facts were retrieved, whether the answer is faithful to them, and whether the answer is correct, because a system can fail at any stage.

## Regulation, privacy and risk

A question-answering tool used by clinicians for patient-specific decisions may meet the definition of a medical device depending on its function and jurisdiction; in the US, the relevant analysis runs through [FDA clinical decision support guidance](/regulations/fda-cds-guidance). Governance expectations for transparency and monitoring are discussed under [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance) and in the [NIST AI Risk Management Framework](/regulations/nist-ai-rmf). If the graph contains licensed terminology content or patient-level data, the licence terms and privacy rules extend to the generated output and to any prompts sent to an external model provider.

## Limitations and challenges

Grounding reduces but does not eliminate unsupported output: a model can misread retrieved triples or blend them with prior knowledge. The graph itself may be wrong, stale or incomplete, and a confident citation to a wrong edge is arguably worse than an unsupported claim. Graphs extracted automatically by language models contain extraction errors that then propagate. Entity linking fails on ambiguous abbreviations. Generated queries can be syntactically valid yet semantically mistaken. Building and refreshing the graph adds cost compared with text-only RAG, and the benefit depends on how relational the questions really are.

## Research directions

Open questions include when graph retrieval outperforms well-tuned text retrieval, how to represent uncertainty and conflicting evidence in the prompt, how to verify generated answers against the graph automatically, and how [agentic AI](/technologies/agentic-ai) systems should plan multi-step graph exploration.

## Practical example

Hypothetical example: a synthetic medical information team builds an internal assistant over a graph of invented compounds, targets and conditions. A user asks which compounds share a target with "Compound Q" and what conditions those compounds are being studied for. The system links "Compound Q" to its node, retrieves its targets, the other compounds on those targets and their linked conditions, and passes about forty triples to the model. The answer lists three compounds, each with the edge identifiers and source documents behind it, and states that no evidence was found for a fourth the user mentioned.
