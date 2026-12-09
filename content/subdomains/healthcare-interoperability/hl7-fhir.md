---
id: d17-s1
summary: HL7 FHIR is a standard that represents health data as modular resources and exchanges them through a RESTful web API, with profiles, SMART authorization and bulk export building on that base.
technologyIds: [tech-distributed-systems, tech-semantic-reasoning, tech-large-language-models]
relatedSubdomainIds: [d17-s2, d17-s5, d17-s3, d16-s4, d16-s1, d18-s3, d18-s2, d19-s5, d24-s2]
keyTerms:
  - term: FHIR profile
    definition: A set of constraints and extensions applied to a base FHIR resource, stating which elements are required, which terminologies must be used and which extensions are allowed for a particular use case.
  - term: Bundle
    definition: A FHIR resource that packages a collection of other resources, used for search results, transactions, messages and documents.
  - term: CapabilityStatement
    definition: A FHIR resource that a server publishes to declare which resource types, interactions, search parameters, profiles and security mechanisms it supports.
  - term: FHIR Bulk Data Access
    definition: An HL7 implementation guide defining an asynchronous export operation by which authorized clients retrieve large populations of FHIR resources as newline-delimited JSON files.
  - term: Must Support
    definition: A flag in a FHIR profile indicating that implementations claiming conformance must be able to populate or process the element meaningfully, as defined by the implementation guide.
referenceIds:
  - ref-d16-d18-hl7-fhir-spec
  - ref-d16-d18-hl7-us-core
  - ref-d16-d18-hl7-smart-app-launch
  - ref-d16-d18-mandel-2016-smart-on-fhir
  - ref-d16-d18-hl7-bulk-data
  - ref-d16-d18-onc-cures-final-rule
reviewStatus: ai-drafted-unreviewed
---
## Overview

Fast Healthcare Interoperability Resources (FHIR, pronounced "fire") is an HL7 standard that combines a content model, a set of small, composable **resources**, with an exchange model based on ordinary web technology: HTTPS, JSON or XML, and REST conventions [[ref-d16-d18-hl7-fhir-spec]]. It was designed to be implementable by general web developers, in contrast to earlier healthcare-specific protocols. The full standard entry is at [/standards/hl7-fhir](/standards/hl7-fhir), and synthetic examples are in the [FHIR explorer](/standards/fhir-explorer).

## Plain-language explanation

FHIR breaks a medical record into standard building blocks, one for the patient, one for each test result, one for each prescription and so on, and gives every block a web address. An app can ask a hospital's server for "this patient's blood test results" in much the same way a weather app asks a server for a forecast.

## How it works

{{diagram:fhir-exchange}}

**Resources.** Each resource type defines elements with data types and cardinalities. Resources link by reference: an Observation points to its Patient and Encounter. A minimal synthetic Patient:

```json
{
  "resourceType": "Patient",
  "id": "syn-000123",
  "identifier": [{ "system": "urn:example:synth-hosp:mrn", "value": "SYN-000123" }],
  "name": [{ "family": "Testpatient", "given": ["Alex"] }],
  "birthDate": "1980-01-01"
}
```

**REST interactions.** Clients use `GET [base]/Patient/syn-000123` (read), `GET [base]/Condition?patient=syn-000123` (search, returning a Bundle), `POST` (create), `PUT` or `PATCH` (update) and `DELETE`. Named operations prefixed with `$`, such as `$everything` or `$export`, cover actions that do not fit simple create-read-update-delete semantics.

**Profiles and implementation guides.** Base resources make almost every element optional so that they can be used worldwide. Implementation guides constrain them. US Core, for example, profiles resources so that specified elements must be supported and bound to particular value sets, aligned with [USCDI](/standards/uscdi) [[ref-d16-d18-hl7-us-core]].

**Authorization.** [SMART on FHIR](/standards/smart-on-fhir) defines how an app obtains an OAuth 2.0 access token with scopes limited to particular resource types and to one patient or a user's permissions, and how it receives launch context from the EHR [[ref-d16-d18-hl7-smart-app-launch]]. The design goal was an app written once and run against many vendors' systems [[ref-d16-d18-mandel-2016-smart-on-fhir]]. A companion "backend services" pattern covers system-to-system access without a user present.

**Bulk export.** For population-scale needs, Bulk Data Access defines a kick-off request, a status-polling endpoint and downloadable newline-delimited JSON files, one per resource type [[ref-d16-d18-hl7-bulk-data]]. This is a main feed for [ETL pipelines](/domains/healthcare-data-engineering/etl-pipelines).

## Workflow and stakeholders

[EHR vendors](/stakeholders/ehr-vendors) expose FHIR servers; app developers register client applications; provider organizations approve which apps may connect; patients authorize apps through [patient portals](/domains/electronic-health-records/patient-portals). Payers use FHIR for patient access and for [prior authorization](/domains/health-insurance-technology/prior-authorization) exchange. Standards are developed through HL7 work groups and tested at connectathons.

## Data, algorithms and AI

FHIR's uniform JSON structure makes it a convenient substrate for analytics and for [large language model](/technologies/large-language-models) tools that retrieve patient data through function calls. For tabular analysis, nested resources must be flattened, a task addressed by community specifications for SQL views over FHIR and by transformation to models such as [OMOP](/standards/omop-cdm).

## Standards and infrastructure

FHIR is published in numbered releases, with R4 widely deployed and R5 published in 2023; servers on different releases are not automatically compatible. FHIR relies on external terminologies ([SNOMED CT](/standards/snomed-ct), [LOINC](/standards/loinc), [RxNorm](/standards/rxnorm)) and on terminology services to validate codes. Open-source and commercial server implementations exist, and cloud providers offer managed FHIR stores (see [healthcare API infrastructure](/domains/healthcare-interoperability/healthcare-api-infrastructure)).

## Regulation, privacy and risk

In the United States, the ONC Cures Act Final Rule added a certification criterion for a standardized API based on FHIR, with associated implementation guides [[ref-d16-d18-onc-cures-final-rule]]. This binds developers of certified health IT under a voluntary certification program; it does not make FHIR legally required for all health software, and the specific versions named are updated by rulemaking. API security depends on correct scope enforcement, token lifetimes and client registration practices.

## Limitations and challenges

Conformance to FHIR does not guarantee plug-and-play exchange. Servers differ in supported resources, search parameters and write capability, and many production APIs are largely read-only. Profiles from different guides can conflict. Extensions carry local data that other systems may ignore. Data quality problems in the source record pass through unchanged.

## Practical example

Hypothetical example: A developer builds a blood-pressure tracking app. It reads the server's CapabilityStatement, launches through SMART, receives a token scoped to one synthetic patient's Observations, and queries `Observation?patient=syn-000123&code=http://loinc.org|85354-9`. The server returns a Bundle of blood pressure panels, which the app charts over time.
