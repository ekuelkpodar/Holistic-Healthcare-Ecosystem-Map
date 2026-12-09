---
id: d19-s3
summary: Semantic search retrieves biomedical documents and records by meaning rather than exact wording, using controlled vocabularies, concept normalisation and learned text embeddings.
technologyIds: [tech-information-retrieval, tech-natural-language-processing, tech-large-language-models, tech-knowledge-graphs]
relatedSubdomainIds: [d19-s4, d19-s5, d08-s4, d07-s5, d05-s1]
keyTerms:
  - term: Query expansion
    definition: Automatically adding synonyms, narrower terms or related concepts to a user's search query so that relevant documents using different wording are also retrieved.
  - term: Dense retrieval
    definition: A search method that encodes queries and documents as numerical vectors and retrieves the documents whose vectors lie closest to the query vector.
  - term: Concept normalisation
    definition: Mapping a span of free text, such as an abbreviation or misspelling, to the identifier of the concept it denotes in a controlled vocabulary.
  - term: Recall
    definition: In information retrieval, the fraction of all relevant items in a collection that a search actually returns.
  - term: Inverted index
    definition: A data structure that lists, for each term, the documents containing it, allowing fast lexical search over large collections.
referenceIds:
  - ref-d19-d21-bodenreider-2004-umls
  - ref-d19-d21-lee-2020-biobert
  - ref-d19-d21-lewis-2020-rag
  - ref-d19-d21-nlm-umls
reviewStatus: ai-drafted-unreviewed
---
## Overview

Biomedical language is unusually variable. The same concept appears as a formal name, an abbreviation, a brand name, an eponym or a misspelling, and the same abbreviation can denote unrelated things in different specialties. Keyword search therefore misses relevant material and returns irrelevant material. Semantic search addresses this by matching on meaning. It is the biomedical application of [information retrieval](/technologies/information-retrieval) and the retrieval half of [retrieval-augmented generation](/technologies/retrieval-augmented-generation).

## Plain-language explanation

A plain search box looks for the exact letters typed. Someone searching for "heart attack" will not find a paper that only says "myocardial infarction", even though the two mean the same thing. Semantic search tries to understand what the person is asking about and then finds documents about that idea, whatever words they use. It does this in two ways: by consulting a thesaurus of medical concepts, and by using language models that have learned which phrases tend to mean similar things.

## How it works

Three techniques are typically combined.

**Lexical retrieval** builds an inverted index and ranks documents with a term-weighting function such as BM25, which rewards rare query terms and penalises very long documents. It is fast, transparent and precise for exact identifiers such as gene symbols or drug names.

**Concept-based retrieval** uses curated vocabularies. Documents are indexed with controlled terms, either by human indexers or by automated concept normalisation, and queries are expanded with synonyms and narrower concepts. PubMed, for example, maps query words to Medical Subject Headings and by default includes more specific headings beneath them. The Unified Medical Language System (UMLS) Metathesaurus groups synonymous strings from many vocabularies under shared concept identifiers and is a common source of synonyms for expansion [[ref-d19-d21-bodenreider-2004-umls]]. UMLS use requires a licence from the US National Library of Medicine [[ref-d19-d21-nlm-umls]].

**Dense retrieval** encodes text into vectors with a neural language model, so that passages with similar meaning lie close together even when they share no words. Models pre-trained on biomedical text, of which BioBERT is an early and widely cited example, represent domain vocabulary better than general-purpose models [[ref-d19-d21-lee-2020-biobert]]. Vectors are stored in an approximate nearest-neighbour index for fast lookup.

Production systems usually run lexical and dense retrieval in parallel, merge the candidate lists and apply a more expensive re-ranking model to the top results. This hybrid design compensates for the weaknesses of each method: dense models can miss exact rare tokens, and lexical methods miss paraphrase.

## Workflow and stakeholders

Use cases span the ecosystem. Clinicians search literature and guidelines at the point of care, which connects to [clinical guideline intelligence](/domains/clinical-decision-support/clinical-guideline-intelligence). Research coordinators search records for patients who may meet trial criteria, as discussed under [patient recruitment and matching](/domains/clinical-trials-and-research-intelligence/patient-recruitment-and-matching). Chart search inside the [electronic health record](/domains/electronic-health-records) helps [physicians](/stakeholders/physicians) and [nurses](/stakeholders/nurses) find a prior result in a long record. Medical librarians and informaticists design search strategies and maintain the vocabularies.

## Data, algorithms and AI

Corpora include the literature indexed in PubMed and Europe PMC, trial registrations, drug labels and clinical notes. Clinical text raises specific difficulties: negation ("no evidence of pneumonia"), uncertainty, family history and copied-forward text all change whether a mention is relevant. Pipelines therefore pair concept normalisation with assertion detection. When search feeds a [large language model](/technologies/large-language-models), retrieved passages are placed in the prompt so that the answer can cite them [[ref-d19-d21-lewis-2020-rag]]; retrieval quality then bounds answer quality.

## Regulation, privacy and risk

Search over clinical notes processes protected health information and falls under the access controls and audit requirements of the [HIPAA Security Rule](/regulations/hipaa-security-rule) in the US. Embedding vectors derived from patient text should be treated as sensitive, since they can leak information about the source text. Search results must respect the user's authorisation: a query should not reveal the existence of records the user may not open.

## Limitations and challenges

Relevance is subjective and task-dependent, and building judged test collections is expensive. Dense models can return fluent but off-topic neighbours and are harder to debug than keyword matches. Vocabularies and literature change, so indexes need refreshing. For systematic reviews, where missing a study matters, high recall is required and exhaustive Boolean strategies remain standard practice.

## Research directions

Active topics include domain-adapted embedding models, retrieval that follows multi-step reasoning across documents, combining text retrieval with graph traversal as in [GraphRAG](/domains/biomedical-knowledge-engineering/graphrag), and evaluation methods that measure whether retrieved evidence actually supports a generated answer.

## Practical example

Hypothetical example: a clinician at a fictional hospital types "kidney injury after contrast" into a literature tool. The system normalises the phrase to the relevant concepts, expands the query with synonyms including the formal term for contrast-associated nephropathy, runs lexical and dense retrieval, and re-ranks the merged results. The top hits include a guideline that never uses the clinician's wording. Each result shows which concepts matched, so the clinician can judge why it was returned.
