---
id: d19
referenceIds:
  - ref-chk-chebi-license
  - ref-d19-d21-w3c-rdf11-concepts
  - ref-d19-d21-w3c-owl2-overview
  - ref-d19-d21-w3c-sparql11-query
  - ref-d19-d21-w3c-shacl
  - ref-d19-d21-ashburner-2000-gene-ontology
  - ref-d19-d21-smith-2007-obo-foundry
  - ref-d19-d21-bodenreider-2004-umls
  - ref-d19-d21-bodenreider-2018-clinical-terminologies
  - ref-d19-d21-kohler-2021-hpo
  - ref-d19-d21-hastings-2016-chebi
  - ref-d19-d21-mondo-home
  - ref-d19-d21-nlm-umls
  - ref-d19-d21-nlm-rxnorm
  - ref-d19-d21-snomed-international
  - ref-d19-d21-loinc-home
  - ref-d19-d21-gene-ontology-home
  - ref-d19-d21-himmelstein-2017-hetionet
  - ref-d19-d21-chandak-2023-primekg
---
## Executive summary

Biomedical knowledge engineering is the discipline of writing down what medicine and biology know in a form that software can store, query and reason over. Its raw materials are identifiers, definitions and typed relationships: "this code means type 2 diabetes mellitus", "this disease is a kind of metabolic disease", "this drug inhibits this protein". Its products are terminologies, ontologies, mappings and [knowledge graphs](/technologies/knowledge-graphs) that let independent systems agree on meaning.

The field rests on two families of tools. The first is the Semantic Web stack standardised by the World Wide Web Consortium (W3C): the [Resource Description Framework (RDF)](/standards/rdf) for statements, the [Web Ontology Language (OWL)](/standards/owl) for logical definitions, and [SPARQL](/standards/sparql) for queries. The second is a set of curated vocabularies, including [SNOMED CT](/standards/snomed-ct), [LOINC](/standards/loinc), [RxNorm](/standards/rxnorm), the Unified Medical Language System (UMLS), the Mondo Disease Ontology (MONDO), the Human Phenotype Ontology (HPO), the Gene Ontology (GO) and Chemical Entities of Biological Interest (ChEBI). Each has its own licence, and respecting those terms is part of the engineering work. The Atlas's own [knowledge graph explorer](/knowledge-graph) is a small applied example.

## Plain-language explanation

Imagine three hospitals that each record the same illness. One writes "heart attack", one writes "MI", and one stores a billing code. A person sees that these mean the same thing; a computer does not. Knowledge engineering gives every idea one agreed label and then records how ideas connect, in the way a family tree records how people are related.

Once the connections are written down, a computer can follow them. If it has been told that a heart attack is a kind of heart disease, then a search for "heart disease" can also find the heart attack records without anyone listing every variation by hand. The work is slow and careful, much like maintaining a very large dictionary and a very large map at the same time, but nearly every other digital health system depends on it.

## Historical development

Controlled medical vocabularies long predate computing; statistical classifications of causes of death are the ancestors of today's [ICD-10-CM](/standards/icd-10-cm). In 1986 the US National Library of Medicine (NLM) began the UMLS project to connect the many vocabularies already in use, grouping synonymous terms from different sources under shared concept identifiers [[ref-d19-d21-bodenreider-2004-umls]]. LOINC was started at the Regenstrief Institute in the 1990s to name laboratory observations consistently, SNOMED CT appeared in the early 2000s from the merger of two earlier clinical terminologies, and NLM developed RxNorm to give clinical drugs normalised names [[ref-d19-d21-bodenreider-2018-clinical-terminologies]].

Biology followed a parallel track. The Gene Ontology Consortium formed so that databases for different model organisms could describe gene products in the same terms [[ref-d19-d21-ashburner-2000-gene-ontology]]. The Open Biological and Biomedical Ontologies (OBO) Foundry later set shared design principles, such as open availability, a common relation vocabulary and clearly bounded scope, so that ontologies could be combined rather than merely coexist [[ref-d19-d21-smith-2007-obo-foundry]]. HPO, MONDO and ChEBI grew up inside this community. The W3C published RDF, OWL and SPARQL over the same period, and in the 2010s the term "knowledge graph" became the common name for large networks of typed entities and relationships.

## Scientific and technical foundations

**RDF** represents knowledge as triples of subject, predicate and object, where things and relations are named by Internationalized Resource Identifiers (IRIs) and a set of triples forms a directed, labelled graph [[ref-d19-d21-w3c-rdf11-concepts]]. Because identifiers are global, two graphs built separately can be merged by simple union.

**OWL** adds logic. OWL 2 is grounded in description logics, a family of decidable fragments of first-order logic, and lets an author state that a class is a subclass of another, is equivalent to a combination of others, or is disjoint from them [[ref-d19-d21-w3c-owl2-overview]]. A program called a reasoner then computes consequences: it classifies terms into an inferred hierarchy and reports contradictions. OWL reasons under the open-world assumption, meaning that a missing statement is treated as unknown rather than false. That suits incomplete scientific knowledge but surprises engineers used to databases. Data-quality checks of the form "every patient record must have a birth date" are therefore usually written in the Shapes Constraint Language (SHACL), which validates a graph against closed-world shapes [[ref-d19-d21-w3c-shacl]].

**SPARQL** is the query language for RDF. A query is a graph pattern containing variables; the engine returns every binding of those variables that matches the data [[ref-d19-d21-w3c-sparql11-query]].

**Graph databases** come in two main kinds. Triple stores implement RDF and SPARQL natively. Labelled property graph databases attach key-value properties directly to nodes and edges and are queried with languages such as Cypher. Property graphs are convenient for application development and path analytics; RDF is stronger for global identifiers, standards-based exchange and formal semantics. Many biomedical teams author in OWL and deploy in a property graph.

## Problems addressed

- **Synonymy and ambiguity.** One concept has many names, and one abbreviation has many meanings.
- **Data integration.** Combining [electronic health record](/domains/electronic-health-records) data, omics results and literature requires shared identifiers.
- **Aggregation.** Hierarchies let an analyst ask for "all antibiotics" or "all inherited cardiac diseases" without enumerating members.
- **Computable definitions.** Quality measures, trial eligibility criteria and [clinical decision support](/domains/clinical-decision-support) rules must refer to precisely defined sets of codes.
- **Grounding for AI.** Language models produce more checkable output when tied to curated identifiers, which is the motivation for [GraphRAG](/domains/biomedical-knowledge-engineering/graphrag).

## How it works

The major vocabularies divide the territory roughly as follows, and each has a distinct licensing position. The table describes the terms in general; always read the current licence before use.

| Resource | Covers | Steward | Licensing situation |
|---|---|---|---|
| SNOMED CT | Clinical findings, procedures, body structures and more | SNOMED International | Proprietary. Free to use in member countries under an affiliate licence (in the US, obtained through the UMLS licence); fees may apply elsewhere [[ref-d19-d21-snomed-international]] |
| LOINC | Laboratory tests and clinical observations | Regenstrief Institute | Free of charge under the LOINC licence, which requires attribution and restricts creating competing code systems [[ref-d19-d21-loinc-home]] |
| RxNorm | Normalised clinical drug names (US) | NLM | NLM-authored content is freely usable; content drawn from proprietary source vocabularies needs a UMLS licence [[ref-d19-d21-nlm-rxnorm]] |
| UMLS | Metathesaurus linking many source vocabularies | NLM | Free, but requires signing a licence agreement; individual sources carry additional restrictions [[ref-d19-d21-nlm-umls]] |
| MONDO | Harmonised disease classes | Monarch Initiative | Open (Creative Commons Attribution) [[ref-d19-d21-mondo-home]] |
| HPO | Phenotypic abnormalities | Monarch Initiative | Freely available under its own licence, with attribution and conditions on modified versions [[ref-d19-d21-kohler-2021-hpo]] |
| GO | Gene product function, process and location | GO Consortium | Open (Creative Commons Attribution) [[ref-d19-d21-gene-ontology-home]] |
| ChEBI | Small molecules and chemical roles | EMBL-EBI | Open Creative Commons terms [[ref-d19-d21-hastings-2016-chebi]] [[ref-chk-chebi-license]] |

A minimal illustration in Turtle, a text syntax for RDF, using an invented namespace:

```turtle
@prefix ex:   <http://example.org/atlas/> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .

ex:MetabolicDisease rdfs:subClassOf ex:Disease .

ex:ExampleDiseaseA a ex:MetabolicDisease ;
    rdfs:label "Example disease A (synthetic)" ;
    ex:hasPhenotype ex:ExamplePhenotype1 ;
    ex:associatedGene ex:GENE1 .

ex:ExampleDrugX ex:targets ex:GENE1 .
```

A SPARQL query can then ask for drugs that target a gene associated with any kind of disease but are not yet recorded as treating it:

```sparql
PREFIX ex:   <http://example.org/atlas/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT ?drug ?disease WHERE {
  ?disease a/rdfs:subClassOf* ex:Disease ;
           ex:associatedGene ?gene .
  ?drug ex:targets ?gene .
  FILTER NOT EXISTS { ?drug ex:treats ?disease }
}
```

The result is a hypothesis to examine, not a finding. Two further processes make real graphs usable. **Entity resolution** decides which records or text mentions denote the same real-world thing, for example by normalising the string "MI" in a cardiology note to a single concept. **Terminology alignment** records how concepts in different vocabularies correspond: exact, broader, narrower or merely related. MONDO is largely an alignment product, reconciling several disease resources into one hierarchy with explicit equivalences [[ref-d19-d21-mondo-home]].

{{diagram:data-pipeline}}

## Healthcare workflow

In clinical operations, terminology work appears as mapping and value-set maintenance. A laboratory maps each local test code to LOINC during the [laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle); a pharmacy system maps formulary entries to RxNorm for [electronic prescribing](/workflows/electronic-prescription-lifecycle); informaticists define value sets, which are named lists of codes, for quality measures and alerts. In research, curators and pipelines assemble graphs that support [drug target identification](/domains/ai-drug-discovery-and-development/drug-target-identification) and [genetic variant interpretation](/domains/genomics-and-precision-medicine/genetic-variant-interpretation), where HPO terms describing a patient are compared with disease profiles.

## Stakeholders

Stewards include [NIH](/stakeholders/nih) through NLM, SNOMED International, Regenstrief and academic consortia. Users include [hospitals](/stakeholders/hospitals), [EHR vendors](/stakeholders/ehr-vendors), [diagnostic laboratories](/stakeholders/diagnostic-laboratories), [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) and [academic research institutions](/stakeholders/academic-research-institutions). In the US, [ASTP/ONC](/stakeholders/astp-onc) names specific vocabularies in certification criteria and in [USCDI](/standards/uscdi).

## Data inputs and outputs

Inputs are source terminologies and ontologies, curated databases such as those listed under [data sources](/data-sources), literature, and local codes and free text from clinical systems. Outputs are ontology releases, mapping tables, value sets, knowledge graphs, annotations that attach ontology terms to data, and query or search services.

## Algorithms and AI applications

[Natural language processing](/technologies/natural-language-processing) performs named entity recognition and concept normalisation, linking text spans to identifiers. Description-logic reasoners implement [semantic reasoning](/technologies/semantic-reasoning). Knowledge graph embeddings and [graph neural networks](/technologies/graph-neural-networks) predict missing edges, a technique explored for [drug repurposing](/domains/ai-drug-discovery-and-development/drug-repurposing) in resources such as Hetionet and PrimeKG [[ref-d19-d21-himmelstein-2017-hetionet]] [[ref-d19-d21-chandak-2023-primekg]]. Such predictions are research hypotheses that require experimental and clinical validation. [Information retrieval](/technologies/information-retrieval) combines lexical and embedding-based ranking, and [retrieval-augmented generation](/technologies/retrieval-augmented-generation) supplies retrieved facts to [large language models](/technologies/large-language-models).

## Software architecture

A typical stack has an authoring layer (an ontology editor and version control with automated reasoner checks), a build pipeline that imports sources and applies mappings, a store (triple store or property graph), a terminology service that answers lookups and expansions, and consuming applications. Provenance is recorded for each assertion: its source, evidence type and date.

## Interoperability standards

Beyond RDF, OWL and SPARQL, the Simple Knowledge Organization System (SKOS) supplies mapping predicates such as exact and broad match. [HL7 FHIR](/standards/hl7-fhir) defines CodeSystem, ValueSet and ConceptMap resources and terminology operations for expansion, validation and translation. The [OMOP Common Data Model](/standards/omop-cdm) ships standardised vocabularies that map source codes to standard concepts for observational research.

## Representative companies and institutions

Stewardship is dominated by public and non-profit bodies: NLM, SNOMED International, Regenstrief Institute, EMBL-EBI, the GO Consortium and the Monarch Initiative. Commercial participants include data platform companies such as [Palantir](/companies/palantir) and [Datavant](/companies/datavant), cloud providers, and EHR vendors that embed terminology services.

## Public datasets

Openly accessible resources include the Gene Ontology, HPO and MONDO releases, the Open Targets Platform, Reactome, STRING and ChEMBL, all listed under [data sources](/data-sources). UMLS is free but licensed. Hetionet and PrimeKG are published research graphs.

## Regulatory considerations

Vocabulary choice is sometimes regulated. In the US, HIPAA administrative simplification names code sets for claims, and ONC certification criteria reference SNOMED CT, LOINC and RxNorm for specified data elements; these are US-specific requirements, and other jurisdictions adopt different editions and extensions. Software that uses a knowledge base to drive patient-specific recommendations may fall under [FDA clinical decision support guidance](/regulations/fda-cds-guidance) depending on its function.

## Privacy and cybersecurity risks

Public ontologies contain no patient data, but graphs that link patient records do. Linking increases re-identification risk because rare combinations of phenotypes and diagnoses can single out individuals, so patient-level graphs need the same controls as any protected health information under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) or [GDPR](/regulations/gdpr). Knowledge bases are also an integrity target: a corrupted mapping silently alters downstream decisions, which argues for signed releases and review of changes.

## Limitations

Ontologies encode a consensus view that lags behind science and omits uncertainty and context. Mappings between vocabularies are frequently inexact, and chaining inexact mappings compounds error. Knowledge graphs built from literature inherit publication bias and extraction mistakes. Formal reasoning is only as sound as the axioms supplied.

## Implementation challenges

Vocabularies release on different schedules, so versions drift. Local codes are poorly documented and mapping them is labour-intensive. Licensing limits redistribution: a graph that embeds SNOMED CT content cannot simply be published openly. Skilled ontologists are scarce, and the benefits of curation accrue to downstream users rather than to the team that pays for it.

## Economic and business considerations

Terminologies behave like public goods: costly to maintain and cheap to copy. They are funded by government agencies, membership fees or grants rather than by per-use revenue. For provider organisations, mapping is a recurring operational cost justified by reporting, exchange and analytics requirements.

## Research opportunities and future developments

Active research topics include language-model-assisted curation with human review, automated mapping with explicit confidence, neuro-symbolic methods that combine embeddings with logical constraints, and evaluation methods for graph-grounded question answering. Whether these methods improve clinical outcomes remains largely unestablished.

## Practical example

Hypothetical example: a fictional regional health system, "Lakeshore Synthetic Health", wants to count patients with any inherited cardiomyopathy across three hospitals that use different local diagnosis lists. An informaticist maps each local entry to SNOMED CT, uses the hierarchy to select all descendants of the relevant parent concept, and publishes the result as a FHIR ValueSet. A terminology service expands the value set, and the analytics query uses the expansion. When a new local code appears, the nightly mapping report flags it as unmapped, and a reviewer assigns it before the next refresh. All names and details here are invented.

## Sections not applicable

- **Hardware and physical infrastructure**: knowledge engineering has no specialised hardware beyond the general compute and storage described in [healthcare cloud and computing](/domains/healthcare-cloud-and-computing).
