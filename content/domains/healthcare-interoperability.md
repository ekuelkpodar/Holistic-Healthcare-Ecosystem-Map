---
id: d17
referenceIds:
  - ref-d16-d18-hl7-fhir-spec
  - ref-d16-d18-hl7-v2-standard
  - ref-d16-d18-hl7-ccda
  - ref-d16-d18-hl7-us-core
  - ref-d16-d18-hl7-smart-app-launch
  - ref-d16-d18-mandel-2016-smart-on-fhir
  - ref-d16-d18-hl7-fhir-terminology
  - ref-d16-d18-onc-uscdi
  - ref-d16-d18-onc-tefca
  - ref-d16-d18-sequoia-rce
  - ref-d16-d18-onc-cures-final-rule
  - ref-d16-d18-cms-interoperability
  - ref-d16-d18-ihe-profiles
  - ref-d16-d18-fellegi-sunter-1969
  - ref-d16-d18-dicom-standard
---
## Executive summary

Healthcare interoperability is the ability of independently built systems, in hospitals, laboratories, pharmacies, medical devices, insurers and government agencies, to exchange information and use it without manual re-entry. It is achieved by a stack of agreements: transport protocols, message and document formats, shared terminologies, identity matching, security frameworks and legal trust arrangements. Three generations of HL7 standards coexist in practice: [HL7 v2](/standards/hl7-v2) event messages, [C-CDA](/standards/c-cda) clinical documents and [HL7 FHIR](/standards/hl7-fhir) resources exposed through REST application programming interfaces (APIs). Around them sit [SMART on FHIR](/standards/smart-on-fhir) for app authorization, the US [USCDI](/standards/uscdi) content baseline, interface engines, terminology services, master patient indexes, health information exchanges and, in the United States, the TEFCA network framework.

## Plain-language explanation

Every clinic, laboratory and pharmacy runs its own software, often from different companies, each with its own way of naming things. Interoperability is the set of shared rules that lets those programs talk. It works a little like international post. There must be an agreed envelope format and address system (so the message arrives), an agreed language inside the letter (so it can be read), an agreed dictionary (so "glucose" means the same test to both parties), a way to be sure the letter is about the right person, and an agreement about who is allowed to send what to whom.

## Historical development

Health Level Seven (HL7) published its version 2 messaging standard in the late 1980s to connect departmental systems inside hospitals. The Clinical Document Architecture followed in the 2000s, and its US implementation guides were consolidated into C-CDA in the early 2010s to support summary exchange under the [HITECH Act](/regulations/hitech-act) incentive programs. FHIR (Fast Healthcare Interoperability Resources) began as a draft in the early 2010s, applying web conventions to health data; Release 4, published in 2019, was the first to include normative content. The SMART project, begun in 2010 to let apps run unmodified across different health IT systems, adopted FHIR in 2013 [[ref-d16-d18-mandel-2016-smart-on-fhir]]. The US [21st Century Cures Act](/regulations/21st-century-cures-act) of 2016 then made standardized APIs and the prohibition of [information blocking](/regulations/information-blocking) matters of federal policy.

## Scientific and technical foundations

Interoperability is usually analyzed in layers:

| Layer | Question | Examples |
|---|---|---|
| Transport | How do bytes move securely? | TCP with MLLP framing, HTTPS, secure email (Direct) |
| Syntactic | How is the payload structured? | HL7 v2 segments, CDA XML, FHIR JSON, DICOM, X12, NCPDP |
| Semantic | What do the codes mean? | [SNOMED CT](/standards/snomed-ct), [LOINC](/standards/loinc), [RxNorm](/standards/rxnorm), [ICD-10-CM](/standards/icd-10-cm) |
| Identity | Who is this about, and who is asking? | Master patient index, provider directories, digital certificates |
| Organizational | Who may exchange what, for which purpose? | Data use agreements, TEFCA Common Agreement, consent policy |

Exchange also follows a small number of interaction patterns: **push** of an event (a result is sent when it is ready), **query** (a system asks for data when it needs them), **publish–subscribe** (a system registers interest in a kind of event) and **document** exchange (a signed, self-contained snapshot).

## Problems addressed

Without interoperability, results are faxed and retyped, tests are repeated because earlier ones cannot be found, medication lists diverge between settings, public health reporting is delayed and patients carry paper between providers. Interoperability reduces transcription error, makes information available at the point of decision and lets data collected once be reused for payment, quality measurement, research and surveillance.

## How it works

{{diagram:fhir-exchange}}

**HL7 v2 messages.** A v2 message is delimited text made of segments. A trigger event, such as a patient admission or a finalized result, causes the source system to send a message, and the receiver returns an acknowledgement [[ref-d16-d18-hl7-v2-standard]]. The following synthetic laboratory result uses invented identifiers and names:

```
MSH|^~\&|LABSYS|SYNTH_LAB|EHR|SYNTH_HOSP|20260115083000||ORU^R01^ORU_R01|MSG00001|T|2.5.1
PID|1||SYN-000123^^^SYNTH_HOSP^MR||TESTPATIENT^ALEX^Q||19800101|U
OBR|1|ORD-9001|FIL-7001|2345-7^Glucose [Mass/volume] in Serum or Plasma^LN|||20260115074500
OBX|1|NM|2345-7^Glucose [Mass/volume] in Serum or Plasma^LN||95|mg/dL|70-99|N|||F
```

MSH is the header (sender, receiver, message type `ORU^R01`, control id, version), PID identifies the patient, OBR describes the order and OBX carries one observation. See [HL7 v2](/domains/healthcare-interoperability/hl7-v2).

**C-CDA documents.** A C-CDA document is an XML file with a header (patient, author, custodian) and templated sections such as problems, medications and results, each with human-readable text and coded entries [[ref-d16-d18-hl7-ccda]]. It is the usual payload for transitions of care.

**FHIR resources and REST.** FHIR defines resources, such as Patient, Encounter, Observation, Condition and MedicationRequest, each addressable at a URL and manipulated with HTTP verbs: `GET [base]/Observation/obs-glucose-001` reads one resource, and `GET [base]/Observation?patient=syn-000123&category=laboratory` searches [[ref-d16-d18-hl7-fhir-spec]]. The same synthetic result as a FHIR resource:

```json
{
  "resourceType": "Observation",
  "id": "obs-glucose-001",
  "status": "final",
  "category": [{ "coding": [{ "system": "http://terminology.hl7.org/CodeSystem/observation-category", "code": "laboratory" }] }],
  "code": { "coding": [{ "system": "http://loinc.org", "code": "2345-7", "display": "Glucose [Mass/volume] in Serum or Plasma" }] },
  "subject": { "reference": "Patient/syn-000123" },
  "effectiveDateTime": "2026-01-15T07:45:00Z",
  "valueQuantity": { "value": 95, "unit": "mg/dL", "system": "http://unitsofmeasure.org", "code": "mg/dL" }
}
```

More synthetic resources can be browsed in the [FHIR explorer](/standards/fhir-explorer). Base FHIR is deliberately flexible, so **profiles** in implementation guides constrain it; US Core defines the profiles that correspond to USCDI data elements [[ref-d16-d18-hl7-us-core]].

**SMART on FHIR.** SMART App Launch layers OAuth 2.0 on FHIR. An app discovers the server's authorization endpoints, requests scopes such as `patient/Observation.rs`, the user authenticates and approves, and the app receives an access token together with launch context such as the current patient [[ref-d16-d18-hl7-smart-app-launch]].

**Terminology services.** A terminology server hosts code systems, value sets and concept maps and offers operations such as `$validate-code`, `$expand`, `$lookup`, `$subsumes` and `$translate`, so that applications do not each embed their own copies of large vocabularies [[ref-d16-d18-hl7-fhir-terminology]]. The underlying vocabularies are covered in [medical terminology systems](/domains/biomedical-knowledge-engineering/medical-terminology-systems).

**Master patient indexes and identity matching.** The United States has no universal patient identifier, so systems link records by comparing demographics. Deterministic rules require exact agreement on chosen fields; probabilistic methods based on the Fellegi–Sunter model assign agreement weights to each field and compare a total score with thresholds for match, non-match and manual review [[ref-d16-d18-fellegi-sunter-1969]]. See [patient identity resolution](/domains/healthcare-data-engineering/patient-identity-resolution).

## Healthcare workflow

The [healthcare data exchange workflow](/workflows/healthcare-data-exchange) traces a typical sequence. Within a hospital, an admission in the [EHR](/domains/electronic-health-records) emits a v2 ADT message that an interface engine fans out to laboratory, pharmacy, radiology and billing. Orders and results travel as v2 messages ([laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle)); images move by [DICOM](/standards/dicom) ([medical imaging lifecycle](/workflows/medical-imaging-lifecycle)); prescriptions use [NCPDP SCRIPT](/standards/ncpdp-script) ([electronic prescription lifecycle](/workflows/electronic-prescription-lifecycle)); eligibility, claims and remittances use X12 transactions such as [270/271](/standards/x12-270-271) and [837](/standards/x12-837) ([insurance claims lifecycle](/workflows/insurance-claims-lifecycle)); reportable results go to health departments ([public health surveillance](/workflows/public-health-surveillance)). At discharge, a C-CDA summary is sent or made queryable through a [health information exchange](/domains/healthcare-interoperability/health-information-exchanges).

## Stakeholders

[Hospitals](/stakeholders/hospitals), [diagnostic laboratories](/stakeholders/diagnostic-laboratories), [imaging centers](/stakeholders/imaging-centers) and [pharmacies](/stakeholders/retail-and-specialty-pharmacies) are the main data holders. [EHR vendors](/stakeholders/ehr-vendors) and [interoperability companies](/stakeholders/healthcare-interoperability-companies) build the connectivity. [Commercial insurers](/stakeholders/commercial-insurers) and [government programs](/stakeholders/government-insurance-programs) are both recipients and, under recent US rules, API providers. [ASTP/ONC](/stakeholders/astp-onc), [CMS](/stakeholders/cms) and the [CDC](/stakeholders/cdc) set US policy and public health requirements. [Patients](/stakeholders/patients-and-caregivers) increasingly direct exchange themselves.

## Data inputs and outputs

Inputs are the events and records of source systems: admissions, orders, results, documents, images, prescriptions and claims. Outputs are normalized messages, documents and API responses delivered to other systems, plus acknowledgements, error queues and audit records that show what was sent to whom.

## Algorithms and AI applications

Record linkage is the most established algorithmic component. [Machine learning](/technologies/machine-learning) and [natural language processing](/technologies/natural-language-processing) are used to suggest mappings from local codes to standard terminologies and to extract structured data from documents; mapping suggestions generally require human confirmation. Agents built on [large language models](/technologies/large-language-models) are being explored as clients of FHIR APIs, which makes scoped authorization and auditability more important rather than less.

## Software architecture

An **interface engine** sits between systems. It receives messages over one protocol, filters them, transforms structure and codes, routes them to subscribers and queues them for guaranteed delivery, replacing a mesh of point-to-point links with a hub. A typical modern estate adds an API gateway and FHIR façade in front of the EHR, a terminology server, an enterprise master patient index and, for cross-organization exchange, connections to one or more networks. See [healthcare API infrastructure](/domains/healthcare-interoperability/healthcare-api-infrastructure).

## Interoperability standards

Beyond HL7's families, the landscape includes DICOM for imaging [[ref-d16-d18-dicom-standard]], X12 and NCPDP for administrative and pharmacy transactions, and IHE profiles, which specify how to combine base standards for a use case, for example cross-enterprise document sharing and patient identifier cross-referencing [[ref-d16-d18-ihe-profiles]]. USCDI is a US list of data classes and elements, versioned annually, that sets the content baseline for certified health IT [[ref-d16-d18-onc-uscdi]]. The [standards index](/standards) describes each.

## Representative companies and institutions

Representative examples, not endorsements: [InterSystems](/companies/intersystems) and [Rhapsody](/companies/rhapsody) supply integration engines and platforms; [Redox](/companies/redox), [Health Gorilla](/companies/health-gorilla), [Particle Health](/companies/particle-health) and [1upHealth](/companies/1uphealth) offer API-based connectivity; [Surescripts](/companies/surescripts) operates an e-prescribing network; and [CommonWell Health Alliance](/companies/commonwell-health-alliance) operates a record-location and exchange network.

## Public datasets

The [HL7 FHIR specification](/data-sources#ds-hl7-fhir-docs) publishes example resources, [Synthea](/data-sources#ds-synthea) generates synthetic FHIR and C-CDA records for testing, and [UMLS](/data-sources#ds-umls) provides cross-vocabulary mappings under licence.

## Regulatory considerations

The following is US-specific. The ONC Cures Act Final Rule added a certification criterion requiring certified health IT to offer a standardized FHIR-based API, and defined information blocking and its exceptions [[ref-d16-d18-onc-cures-final-rule]]. This is a condition of certification for developers who participate in the voluntary program, not a general mandate on all software; which versions of FHIR, US Core and USCDI are required changes through rulemaking such as [HTI-1](/regulations/onc-hti-1), so current requirements should be checked at the source. [CMS interoperability rules](/regulations/cms-interoperability-rules) place API obligations on certain regulated payers [[ref-d16-d18-cms-interoperability]]. TEFCA, called for by the Cures Act, defines a Common Agreement that Qualified Health Information Networks (QHINs) sign; it is administered by a Recognized Coordinating Entity, and participation is voluntary [[ref-d16-d18-onc-tefca]] [[ref-d16-d18-sequoia-rce]]. The first QHINs were designated in December 2023. In the European Union, the [European Health Data Space](/regulations/ehds) regulation sets a separate framework.

## Privacy and cybersecurity risks

Every interface is a path by which data leave an organization. Risks include over-broad API scopes, credentials embedded in integrations, unencrypted legacy v2 feeds on internal networks, misdirected messages and mismatched patients. Controls include transport encryption, mutual authentication, least-privilege scopes, audit logging of disclosures and monitoring of interface traffic; see [clinical network security](/domains/healthcare-cybersecurity/clinical-network-security) and the [HIPAA Security Rule](/regulations/hipaa-security-rule) (US).

## Limitations

Standards permit variation. Two valid v2 feeds can place the same fact in different fields; two conformant FHIR servers can support different search parameters. Syntactic exchange frequently succeeds while semantic use fails because of local codes or free text. Received data are often displayed in a separate "outside records" view rather than integrated. Identity matching produces both false matches and missed matches.

## Implementation challenges

Each connection requires agreement on specifications, test environments, mapping tables, error handling and operational monitoring, and each must be retested when either side upgrades. Terminology maps decay as code systems are updated. Organizations participate in several overlapping networks with different rules, and must reconcile duplicate data arriving by more than one route.

## Economic and business considerations

Interface development and maintenance are a recurring cost for providers, and data exchange has historically conflicted with some commercial incentives to retain patients and customers, which is the behavior information-blocking rules target. Business models include interface engine licences, per-connection or per-transaction API fees and network membership; see [economics](/economics).

## Research opportunities and future developments

Active areas include FHIR subscriptions for event notification, [Bulk Data export](/domains/healthcare-interoperability/hl7-fhir) for population-level access, payer–provider exchange for [prior authorization](/domains/health-insurance-technology/prior-authorization), privacy-preserving record linkage, and evaluation of whether exchanged data are actually used in clinical decisions.

## Practical example

Hypothetical example: A synthetic patient is discharged from "Northfield Hospital" and visits an unaffiliated primary care clinic a week later. The hospital's discharge triggered a v2 ADT A03 message, which its interface engine converted into a notification sent to the clinic through a regional exchange. At the visit, the clinic's EHR queries the network; a master patient index matches the patient on name, date of birth and address, and a C-CDA discharge summary is retrieved. A laboratory result coded with a LOINC code is imported into the clinic's results flowsheet, while a second result carrying only a local code appears as text and cannot be trended.

## Sections not applicable

- Hardware and physical infrastructure: interoperability is implemented in software and network services; the underlying compute and network infrastructure is covered in [healthcare cloud and computing](/domains/healthcare-cloud-and-computing).
