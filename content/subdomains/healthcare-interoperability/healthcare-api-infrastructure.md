---
id: d17-s5
summary: Healthcare API infrastructure is the middleware between clinical systems and their consumers, including interface engines, API gateways, FHIR servers, authorization servers, terminology services and master patient indexes.
technologyIds: [tech-distributed-systems, tech-semantic-reasoning, tech-agentic-ai, tech-anomaly-detection]
relatedSubdomainIds: [d17-s1, d17-s2, d17-s3, d16-s1, d18-s3, d18-s4, d19-s5, d20-s3, d29-s3, d24-s2]
keyTerms:
  - term: FHIR façade
    definition: A service that presents a FHIR API to clients while translating each request into calls on an underlying system that stores data in a different, often proprietary, format.
  - term: API gateway
    definition: A component placed in front of backend services that enforces authentication, authorization, rate limits and logging for every API request before forwarding it.
  - term: Value set
    definition: A defined collection of codes drawn from one or more code systems that are allowed in a particular data element, such as the set of LOINC codes representing blood pressure measurements.
  - term: Concept map
    definition: A machine-readable set of mappings from codes in one code system or value set to codes in another, used for translation between local and standard terminologies.
  - term: CDS Hooks
    definition: An HL7 specification defining how an EHR calls an external decision-support service at specific workflow moments and receives suggestion cards in response.
referenceIds:
  - ref-d16-d18-hl7-fhir-terminology
  - ref-d16-d18-hl7-smart-app-launch
  - ref-d16-d18-hl7-cds-hooks
  - ref-d16-d18-hl7-v2-to-fhir
  - ref-d16-d18-hl7-bulk-data
  - ref-d16-d18-hhs-security-rule
reviewStatus: ai-drafted-unreviewed
---
## Overview

Standards describe messages and resources; infrastructure makes them flow. Between an EHR and the laboratories, apps, payers and analytics platforms that need its data sits a layer of integration components. This article describes that layer: what each component does, how they fit together and how they are operated.

## Plain-language explanation

Imagine a hospital's computer systems as buildings in a city. API infrastructure is the roads, traffic lights, translators and security checkpoints between them. It makes sure a message leaving one building reaches the right door of another, in a language the receiver understands, and that only authorized visitors get in.

## How it works

**Interface engine.** The long-established hub for [HL7 v2](/domains/healthcare-interoperability/hl7-v2) and other feeds. Each connection is a channel with a source connector, filters, transformers and destination connectors. The engine persists every message, retries failed deliveries, preserves order where required and exposes queues and error logs to analysts. It replaces point-to-point links, whose number grows roughly with the square of the number of systems, with one connection per system.

**FHIR server or façade.** Either a native repository storing resources or a translation layer over the EHR database. HL7's v2-to-FHIR mapping guide supports façades that build resources from message streams [[ref-d16-d18-hl7-v2-to-fhir]].

**Authorization server and API gateway.** The authorization server implements SMART App Launch: client registration, user authentication, consent, token issuance and scope enforcement [[ref-d16-d18-hl7-smart-app-launch]]. The gateway validates tokens, applies rate limits and writes access logs.

**Terminology server.** Hosts code systems, value sets and concept maps, and answers `$validate-code`, `$expand`, `$lookup`, `$subsumes` and `$translate` requests [[ref-d16-d18-hl7-fhir-terminology]]. An interface engine might call `$translate` to convert a local laboratory code to [LOINC](/standards/loinc) in flight.

**Master patient index.** Assigns an enterprise identifier and cross-references local identifiers, so that requests can be resolved to the correct person (see [patient identity resolution](/domains/healthcare-data-engineering/patient-identity-resolution)).

**Event and decision services.** CDS Hooks lets the EHR call external services at defined workflow points [[ref-d16-d18-hl7-cds-hooks]]; FHIR Subscriptions notify clients of new data; Bulk Data export serves population-level extraction [[ref-d16-d18-hl7-bulk-data]].

## Workflow and stakeholders

Integration teams in [hospitals](/stakeholders/hospitals) own interface specifications, change control and monitoring, often with on-call coverage because a stalled interface can stop results reaching clinicians. [Interoperability companies](/stakeholders/healthcare-interoperability-companies) offer hosted alternatives in which a customer integrates once with a vendor API that fans out to many EHRs. App developers register clients and pass security review. Representative vendors, as examples only, include [InterSystems](/companies/intersystems), [Rhapsody](/companies/rhapsody), [Redox](/companies/redox) and [1upHealth](/companies/1uphealth); [cloud providers](/stakeholders/healthcare-cloud-providers) offer managed FHIR and DICOM stores.

## Data, algorithms and AI

Interface traffic is itself a monitoring signal: [anomaly detection](/technologies/anomaly-detection) on message volumes can reveal a silent feed failure before clinicians notice missing results. Mapping local codes to standards is assisted by lexical and machine-learning matching with human review. [Agentic AI](/technologies/agentic-ai) systems that call healthcare APIs autonomously are an emerging client type; they inherit the same need for narrowly scoped tokens, audit trails and human oversight of consequential actions.

## Standards and infrastructure

The component standards are [HL7 FHIR](/standards/hl7-fhir), [SMART on FHIR](/standards/smart-on-fhir), [HL7 v2](/standards/hl7-v2), [C-CDA](/standards/c-cda), [DICOM](/domains/healthcare-interoperability/dicom) and, for administrative traffic, X12 transactions such as [278](/standards/x12-278) for [prior authorization](/domains/health-insurance-technology/prior-authorization). Reliability patterns come from [distributed systems](/domains/healthcare-cloud-and-computing/distributed-systems) engineering: durable queues, idempotent processing, back-pressure and replay.

## Regulation, privacy and risk

Each integration is a disclosure pathway. In the US, the HIPAA Security Rule's requirements for access control, audit controls and transmission security apply to these components, and third-party operators handling protected health information typically act as business associates [[ref-d16-d18-hhs-security-rule]]. Practical safeguards include mutual TLS, short-lived tokens, least-privilege scopes, secrets management, segregation of test and production data, and review of who can read message logs, since logs contain full patient data. See [clinical network security](/domains/healthcare-cybersecurity/clinical-network-security).

## Limitations and challenges

Integration logic accumulates. Mature organizations run hundreds of interfaces with embedded mapping tables and scripts whose authors have left, which makes change risky. Façades expose only what the underlying system can supply, and write-back is often limited. Vendor APIs differ in coverage despite common standards. Terminology content must be updated on each code-system release.

## Economics and adoption

Organizations choose between building integrations in-house on an engine, buying a hosted integration service, or relying on the EHR vendor's app marketplace. The trade-offs are control and unit cost against speed and staffing.

## Practical example

Hypothetical example: A synthetic clinic adopts a remote blood-pressure monitoring service. The vendor's platform posts FHIR Observations to the clinic's gateway using a backend-services token limited to creating Observations. The gateway validates the token, the terminology server confirms the LOINC code is in the permitted value set, the master patient index resolves the patient identifier, and the readings appear in the EHR flowsheet.
