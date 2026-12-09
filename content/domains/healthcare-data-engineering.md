---
id: d18
referenceIds:
  - ref-d16-d18-ohdsi-cdm
  - ref-d16-d18-book-of-ohdsi
  - ref-d16-d18-hripcsak-2015-ohdsi
  - ref-d16-d18-kahn-2016-data-quality
  - ref-d16-d18-hl7-fhir-spec
  - ref-d16-d18-hl7-bulk-data
  - ref-d16-d18-w3c-prov
  - ref-d16-d18-hhs-deidentification
  - ref-d16-d18-dwork-roth-2014-differential-privacy
  - ref-d16-d18-fellegi-sunter-1969
  - ref-d16-d18-walonoski-2018-synthea
---
## Executive summary

Healthcare data engineering is the discipline of moving data out of the operational systems where care is recorded and turning them into documented, quality-assessed, privacy-protected assets that analysts, researchers, operational teams and AI models can rely on. Its subject matter includes clinical data models, the handling of structured and unstructured information, normalization to standard terminologies, data quality assessment, provenance and metadata, batch and streaming architecture, lineage and privacy-preserving analytics. Two models anchor much current practice: the [OMOP Common Data Model](/standards/omop-cdm) for population-level analysis and [HL7 FHIR](/standards/hl7-fhir) as an ingestion and exchange format. The domain sits downstream of [electronic health records](/domains/electronic-health-records) and [interoperability](/domains/healthcare-interoperability) and upstream of nearly every analytic and AI domain in this Atlas.

## Plain-language explanation

Hospitals record information in order to treat and bill patients, not to answer questions like "how many of our diabetic patients had an eye examination last year?". The facts needed are scattered across systems, written in different codes, duplicated, sometimes wrong and sometimes buried in typed notes. Data engineering is the plumbing and quality control that gathers those facts, cleans and labels them consistently, keeps track of where each one came from, protects people's identities, and delivers the result in a form that can be queried safely.

## Historical development

Early clinical data warehouses were built by individual academic centers from the 1990s onward. Research networks then developed common data models so that one query could run at many sites. The Observational Medical Outcomes Partnership (OMOP), a public–private effort begun in the late 2000s to study methods for drug safety surveillance, produced a data model that the Observational Health Data Sciences and Informatics (OHDSI) collaborative has maintained and extended [[ref-d16-d18-hripcsak-2015-ohdsi]]. In parallel, general data engineering moved from on-premises warehouses to cloud object storage, data lakes and "lakehouse" designs, and FHIR gave healthcare a web-native interchange format with a bulk export capability [[ref-d16-d18-hl7-bulk-data]].

## Scientific and technical foundations

**Clinical data models.** A data model fixes how facts are organized. Operational EHR schemas are optimized for transactions and are vendor-specific. Dimensional (star-schema) models organize facts and dimensions for reporting. Common data models are shared across institutions. Entity–attribute–value designs store heterogeneous observations as rows of (entity, attribute, value).

**The OMOP Common Data Model.** OMOP is person-centric and relational. Clinical events are stored in domain tables such as PERSON, OBSERVATION_PERIOD, VISIT_OCCURRENCE, CONDITION_OCCURRENCE, DRUG_EXPOSURE, PROCEDURE_OCCURRENCE, MEASUREMENT and OBSERVATION [[ref-d16-d18-ohdsi-cdm]]. Its distinctive feature is the standardized vocabulary: every event carries a `concept_id` referring to a standard concept, with conditions generally mapped to [SNOMED CT](/standards/snomed-ct), drugs to [RxNorm](/standards/rxnorm) and measurements to [LOINC](/standards/loinc), while the original code is retained in `source_value` and `source_concept_id` columns. Hierarchy tables allow a query for a drug class or disease category to include all descendants [[ref-d16-d18-book-of-ohdsi]].

**FHIR-based data architecture.** FHIR represents data as nested resources linked by references [[ref-d16-d18-hl7-fhir-spec]]. As an analytic substrate, it is typically landed as newline-delimited JSON from Bulk Data export, stored in columnar files, and then flattened into tabular views or transformed to OMOP. FHIR preserves source detail and provenance well; OMOP makes cross-site analysis uniform. Many organizations use both.

| | FHIR | OMOP CDM |
|---|---|---|
| Primary purpose | Exchange of individual records between systems | Analysis across populations |
| Shape | Nested resources with references | Flat relational tables |
| Terminology | Multiple codings permitted per element; profiles bind value sets | One standard concept per event, source code retained |
| Typical access | REST API, bulk export | SQL |

**Structured and unstructured information.** Structured data are coded fields; unstructured data include notes, reports, scanned documents, images and waveforms. [Natural language processing](/technologies/natural-language-processing) converts text into coded facts with attributes such as negation and temporality, and the output should be stored with its extraction method and confidence, distinct from clinician-entered codes.

**Data quality.** A harmonized framework groups checks into conformance (do values obey format and relational rules?), completeness (are expected values present?) and plausibility (are values believable, alone and over time?), each assessed by verification against internal expectations or validation against an external reference [[ref-d16-d18-kahn-2016-data-quality]]. Quality is judged relative to an intended use.

**Provenance, metadata and lineage.** Provenance records where a datum originated and how it was produced; the W3C PROV model describes it in terms of entities, activities and agents [[ref-d16-d18-w3c-prov]]. Lineage traces a value through each transformation to the outputs that depend on it. Metadata catalogs document definitions, owners, sensitivity and refresh schedules.

## Problems addressed

Data engineering addresses fragmentation across source systems, inconsistent coding, duplicate patient identities, undocumented transformations that make results irreproducible, analytic queries that would otherwise slow production systems, and the legal and ethical need to limit exposure of identifiable information.

## How it works

{{diagram:data-pipeline}}

A typical pipeline has six stages:

1. **Ingest.** Data arrive by database replication or change data capture from the EHR, [HL7 v2](/domains/healthcare-interoperability/hl7-v2) message streams, FHIR bulk export, claims files, device feeds and document stores.
2. **Land.** Raw data are stored unmodified with load metadata, so that any later step can be rerun.
3. **Resolve identity.** Records for the same person are linked (see [patient identity resolution](/domains/healthcare-data-engineering/patient-identity-resolution)), using deterministic rules or probabilistic linkage in the Fellegi–Sunter tradition [[ref-d16-d18-fellegi-sunter-1969]].
4. **Normalize.** Local codes are mapped to standard terminologies, units are converted, dates and time zones are standardized and duplicates are removed.
5. **Conform.** Data are loaded into the target model, such as OMOP tables or a dimensional mart, by [ETL pipelines](/domains/healthcare-data-engineering/etl-pipelines).
6. **Assure and publish.** Quality checks run, results are recorded, access controls are applied and datasets are released to consumers.

**Streaming architecture.** Where timeliness matters, events are published to a durable log and processed continuously. Design concerns include ordering (an HL7 result correction must follow the original), late and out-of-order data, exactly-once or idempotent processing, and schema evolution. Streaming feeds bedside analytics such as [sepsis prediction](/domains/emergency-and-critical-care-technology/sepsis-prediction) and operational dashboards for [patient flow](/domains/hospital-operations-intelligence/patient-flow-optimization).

## Healthcare workflow

Data engineering supports rather than performs care. A request typically begins with a question from a quality, operations, finance or research team. An analyst defines a cohort and variables as a computable phenotype; engineers confirm that source data exist and are fit for the purpose; a governance body approves access; and the dataset or dashboard is delivered with documentation. For research, an [institutional review board](/stakeholders/institutional-review-boards) may review the use. The same assets feed [real-world evidence analytics](/domains/clinical-trials-and-research-intelligence/real-world-evidence-analytics) and [risk adjustment](/domains/health-insurance-technology/risk-adjustment).

## Stakeholders

[Hospitals](/stakeholders/hospitals) and [academic medical centers](/stakeholders/academic-medical-centers) operate data platforms. [Academic research institutions](/stakeholders/academic-research-institutions), [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) and [contract research organizations](/stakeholders/contract-research-organizations) consume research-grade data. [Healthcare cloud providers](/stakeholders/healthcare-cloud-providers) supply infrastructure. [Patients](/stakeholders/patients-and-caregivers) are the data subjects whose interests governance is meant to protect.

## Data inputs and outputs

Inputs: EHR tables, messages, FHIR resources, [C-CDA](/standards/c-cda) documents, claims and remittances, [DICOM](/standards/dicom) images, device waveforms, registries and reference vocabularies. Outputs: conformed tables, feature sets for models, quality reports, de-identified research extracts, regulatory and public health submissions, and metadata describing all of these.

## Algorithms and AI applications

Engineering itself uses algorithms: record linkage, terminology mapping assisted by lexical matching and [machine learning](/technologies/machine-learning), NLP extraction, and [anomaly detection](/technologies/anomaly-detection) on data volumes and distributions to catch pipeline faults. Downstream, curated data are the training and validation basis for [clinical risk prediction](/domains/clinical-decision-support/clinical-risk-prediction) and [causal inference](/technologies/causal-inference). Models trained on poorly documented data inherit hidden biases, so dataset documentation is part of [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance).

## Software architecture

Common patterns are the enterprise [clinical data warehouse](/domains/healthcare-data-engineering/clinical-data-warehouses), the [data lake](/domains/healthcare-data-engineering/healthcare-data-lakes) on object storage with open table formats, and layered "raw, cleaned, curated" zones. Orchestration tools schedule and monitor jobs; transformation logic is version-controlled and tested; a catalog and lineage service record what was built from what. Compute and storage choices are discussed in [healthcare cloud and computing](/domains/healthcare-cloud-and-computing).

## Interoperability standards

Besides OMOP and FHIR, relevant standards include [CDISC](/standards/cdisc) models for clinical trial submissions, the [USCDI](/standards/uscdi) element list, and the terminologies described in [medical terminology systems](/domains/biomedical-knowledge-engineering/medical-terminology-systems). Other research common data models, such as those of PCORnet, Sentinel and i2b2, are also in use.

## Representative companies and institutions

Representative examples, not endorsements: [Snowflake](/companies/snowflake), [Databricks](/companies/databricks), [Amazon Web Services](/companies/amazon-web-services), [Google Cloud](/companies/google-cloud) and [Microsoft](/companies/microsoft) provide data platforms; [Health Catalyst](/companies/health-catalyst), [Innovaccer](/companies/innovaccer) and [Arcadia](/companies/arcadia) offer healthcare-specific data platforms; [Datavant](/companies/datavant) and [HealthVerity](/companies/healthverity) work on linkage of de-identified data; [Truveta](/companies/truveta) aggregates health-system data. OHDSI is the open community behind OMOP.

## Public datasets

[OMOP CDM documentation](/data-sources#ds-omop-cdm-docs) and [OHDSI resources](/data-sources#ds-ohdsi) include specifications and tools; [Synthea](/data-sources#ds-synthea) produces synthetic patients for pipeline testing [[ref-d16-d18-walonoski-2018-synthea]]; [MIMIC-IV](/data-sources#ds-mimic-iv) offers de-identified critical-care data under a data use agreement.

## Regulatory considerations

In the United States, the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) defines two de-identification methods: Safe Harbor, which removes eighteen listed categories of identifiers, and Expert Determination, in which a qualified expert concludes that re-identification risk is very small [[ref-d16-d18-hhs-deidentification]]. It also provides for limited data sets under a data use agreement. Research use may fall under the [Common Rule](/regulations/common-rule). In the European Union, the [GDPR](/regulations/gdpr) applies a different concept of anonymization and treats pseudonymized data as personal data, and the [European Health Data Space](/regulations/ehds) regulation addresses secondary use.

## Privacy and cybersecurity risks

Analytic stores concentrate records for entire populations, so a single misconfiguration can expose far more than one chart. Re-identification is possible from combinations of quasi-identifiers such as dates, locations and rare diagnoses. **Privacy-preserving analytics** includes de-identification, access through secure enclaves with output checking, tokenized linkage that joins datasets without sharing direct identifiers, [federated learning](/technologies/federated-learning) and federated queries in which only aggregates leave each site, and differential privacy, which adds calibrated noise so that outputs change little whether or not any one person's data are included [[ref-d16-d18-dwork-roth-2014-differential-privacy]]. See [privacy-preserving computation](/technologies/privacy-preserving-computation) and [patient data protection](/domains/healthcare-cybersecurity/patient-data-protection).

## Limitations

Data reflect documentation and billing behavior as well as biology. Absence of a code does not establish absence of a condition; patients receive care outside the data holder's view; coding practices drift over time and differ between sites. Mapping to standard concepts loses nuance. Quality checks can show that data are plausible, not that they are true.

## Implementation challenges

Source schemas change with EHR upgrades and break pipelines. Terminology maps require continual maintenance. Skilled staff who understand both clinical semantics and software engineering are scarce. Governance must balance timely access against privacy, and refresh cycles against cost.

## Economic and business considerations

Costs include platform fees, engineering labor and governance overhead, and benefits are indirect, realized through better operations, research capacity and contract performance. A commercial market exists for de-identified data, which raises questions of consent, benefit sharing and public trust beyond legal compliance. See [economics](/economics).

## Research opportunities and future developments

Open questions include automated and auditable terminology mapping, standard tabular projections of FHIR, quality metrics that predict fitness for a specific analysis, privacy guarantees for [synthetic data](/domains/healthcare-data-engineering/synthetic-healthcare-data), and lineage that extends through model training to individual predictions.

## Practical example

Hypothetical example: A synthetic health system wants to join a multi-site study of anticoagulant outcomes. Engineers export FHIR resources in bulk, land them unchanged, and build an OMOP instance. Mapping reveals that a share of medication orders carry only a local formulary code; a pharmacist reviews suggested RxNorm mappings. A plausibility check flags body weights recorded in pounds in a kilogram field at one clinic, and a unit rule is added. The site then runs the study's analysis package locally and returns only aggregate results to the coordinating center.

## Sections not applicable

- Hardware and physical infrastructure: data engineering runs on general-purpose compute and storage, which are covered in [healthcare cloud and computing](/domains/healthcare-cloud-and-computing).
