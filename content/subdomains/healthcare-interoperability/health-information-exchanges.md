---
id: d17-s3
summary: Health information exchanges are organizations and networks that move clinical data between unaffiliated providers, payers and agencies, supplying identity matching, record location, trust agreements and, in the US, connectivity under TEFCA.
technologyIds: [tech-distributed-systems, tech-privacy-preserving-computation, tech-machine-learning]
relatedSubdomainIds: [d17-s1, d17-s2, d17-s5, d16-s5, d18-s4, d26-s2, d30-s1, d14-s2, d28-s5]
keyTerms:
  - term: Health information exchange (HIE)
    definition: Used both as a verb, the electronic sharing of health information across organizations, and as a noun, an organization that provides the technology and governance for such sharing in a region or network.
  - term: Qualified Health Information Network (QHIN)
    definition: A network that has been designated under the US TEFCA framework after meeting technical and governance requirements and that connects its participants to those of other designated networks.
  - term: Query-based exchange
    definition: A mode of exchange in which a provider searches for and requests a patient's records from other organizations at the time they are needed, such as during unplanned care.
  - term: Directed exchange
    definition: A mode of exchange in which a known sender pushes information to a known recipient, for example a referral or discharge summary sent through secure messaging.
  - term: Exchange purpose
    definition: The declared reason for a data request, such as treatment, payment, health care operations, public health or individual access, which determines whether a responder is permitted or required to reply.
referenceIds:
  - ref-d16-d18-onc-tefca
  - ref-d16-d18-sequoia-rce
  - ref-d16-d18-ihe-profiles
  - ref-d16-d18-hl7-ccda
  - ref-d16-d18-fellegi-sunter-1969
  - ref-d16-d18-cms-interoperability
reviewStatus: ai-drafted-unreviewed
---
## Overview

Standards define how to format data; health information exchanges (HIEs) supply everything else needed to share data between organizations that have no direct relationship: a legal agreement, a way to find the patient, a way to find the records, and an operator who runs the connections. HIEs range from state and regional non-profit organizations to national networks operated by vendor consortia.

## Plain-language explanation

If every hospital had to sign a contract and build a link with every other hospital, the number of links would be unmanageable. An exchange works like a telephone network: each organization connects once to the network, agrees to its rules, and can then reach every other member.

## How it works

Three exchange modes are commonly distinguished.

- **Directed exchange.** A sender pushes a document to a specific recipient, for example a referral letter by Direct secure messaging, which is encrypted email using certificates.
- **Query-based exchange.** A clinician's system asks the network who holds records for a patient and retrieves them.
- **Consumer-mediated exchange.** Patients obtain and pass on their own data, increasingly through apps.

Query-based exchange has three steps. First, **patient discovery**: demographics are sent to other members, whose master patient indexes return candidate matches, using linkage approaches rooted in the Fellegi–Sunter model [[ref-d16-d18-fellegi-sunter-1969]]. Second, **document query**: the requester asks matching organizations for a list of available documents. Third, **retrieve**: selected documents, usually [C-CDA](/standards/c-cda) summaries, are returned [[ref-d16-d18-hl7-ccda]]. IHE profiles specify these transactions [[ref-d16-d18-ihe-profiles]]. Networks are adding [FHIR](/domains/healthcare-interoperability/hl7-fhir)-based exchange alongside document exchange.

Many regional HIEs also maintain a centralized repository and offer services on top of it: event notifications when a patient is admitted or discharged, a community-wide results viewer, public health reporting and data for quality measurement.

## Workflow and stakeholders

[Hospitals](/stakeholders/hospitals), clinics, [laboratories](/stakeholders/diagnostic-laboratories), long-term care providers, payers and health departments are participants. [EHR vendors](/stakeholders/ehr-vendors) usually connect their customers to national networks by default. In [emergency triage](/domains/emergency-and-critical-care-technology/emergency-triage), an automatic query at registration can surface outside medications and allergies. The complete sequence is illustrated in the [healthcare data exchange workflow](/workflows/healthcare-data-exchange), and the resulting merged view is the [longitudinal patient record](/domains/electronic-health-records/longitudinal-patient-records).

## Data, algorithms and AI

The core algorithmic task is [patient identity resolution](/domains/healthcare-data-engineering/patient-identity-resolution). Secondary tasks include deduplicating clinical content received from several sources and normalizing local codes. HIE data are also used for public health analytics and population risk stratification, subject to the permitted purposes in each network's agreements.

## Standards and infrastructure

Document exchange relies on IHE profiles for cross-enterprise sharing, cross-community access and patient discovery, typically over SOAP web services with mutual TLS and SAML assertions describing the requester and purpose. Content follows C-CDA and, in the US, [USCDI](/standards/uscdi). Representative network operators and connectivity vendors include [CommonWell Health Alliance](/companies/commonwell-health-alliance), [Health Gorilla](/companies/health-gorilla) and [Particle Health](/companies/particle-health), named as examples only.

## Regulation, privacy and risk

The following is US-specific. TEFCA, called for by the [21st Century Cures Act](/regulations/21st-century-cures-act), consists of a Trusted Exchange Framework of principles and a Common Agreement signed by QHINs, with flow-down terms for their participants [[ref-d16-d18-onc-tefca]]. A Recognized Coordinating Entity, The Sequoia Project, administers it [[ref-d16-d18-sequoia-rce]]. The first QHINs were designated in December 2023. Participation is voluntary. TEFCA defines exchange purposes and specifies which requests must be answered; details have continued to evolve, so current versions of the Common Agreement and its operating procedures should be consulted. Separately, a CMS rule requires hospitals to send admission, discharge and transfer notifications, which many fulfil through HIEs [[ref-d16-d18-cms-interoperability]].

Consent models differ by state: some exchanges include patients unless they opt out, others require opt-in, and certain sensitive data categories carry additional restrictions. A recognized risk is misuse of the treatment purpose by requesters who are not actually treating the patient, which networks address through vetting, audit and dispute processes.

## Limitations and challenges

Coverage is incomplete, and a "no records found" response is not proof that none exist. Retrieved documents can be long, duplicative and difficult to review. Match rates vary with demographic data quality. Financial sustainability has been a persistent problem for regional exchanges, which depend on grants, state funding or participant fees. Overlapping networks can return the same records more than once.

## Economics and adoption

Benefits of exchange, such as avoided duplicate testing, often accrue to payers and patients rather than to the provider that bears the cost of connecting, a misalignment that public funding and regulation have tried to offset.

## Practical example

Hypothetical example: A synthetic patient is discharged from a hospital that participates in a regional exchange. The hospital's ADT feed triggers a notification to the patient's primary care clinic, which is subscribed to alerts for its panel. A nurse there retrieves the discharge summary through the exchange and schedules a follow-up call within two days.
