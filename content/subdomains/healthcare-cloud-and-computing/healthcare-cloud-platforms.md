---
id: d20-s1
summary: Healthcare cloud platforms are rented computing, storage and managed data services configured to host clinical applications and health data under sector-specific security and contractual requirements.
technologyIds: [tech-distributed-systems, tech-privacy-preserving-computation, tech-machine-learning]
relatedSubdomainIds: [d20-s3, d20-s4, d18-s1, d18-s2, d17-s5, d16-s1, d29-s4, d30-s1]
keyTerms:
  - term: Shared responsibility model
    definition: The division of security duties in cloud computing, under which the provider secures the underlying infrastructure and the customer secures its own configurations, identities and data.
  - term: Business associate agreement
    definition: A contract required under US HIPAA rules between a covered entity and a vendor that handles protected health information on its behalf, setting out permitted uses and safeguards.
  - term: Infrastructure as code
    definition: The practice of defining servers, networks and policies in version-controlled configuration files so that environments can be reviewed, reproduced and audited.
  - term: Object storage
    definition: A storage service that holds data as discrete objects with metadata in a flat namespace, designed for durability and scale rather than low-latency transactional access.
  - term: Data residency
    definition: A requirement, arising from law, contract or policy, that data be stored and processed within a specified country or region.
referenceIds:
  - ref-d19-d21-nist-sp-800-145
  - ref-d19-d21-hhs-hipaa-cloud
  - ref-d19-d21-hhs-hipaa-security-rule
reviewStatus: ai-drafted-unreviewed
---
## Overview

A healthcare cloud platform is general-purpose cloud infrastructure plus the services, controls and contractual terms needed to run health workloads. Providers offer raw building blocks such as virtual machines, networks and storage, along with managed services that understand healthcare formats. Health systems use these platforms to host applications, operate analytics environments and build AI services, usually alongside facilities they still run themselves. The platform layer underpins the data architectures described in [healthcare data engineering](/domains/healthcare-data-engineering).

## Plain-language explanation

Running your own servers is like owning a car: you pay up front, maintain it and it sits idle much of the time. Cloud computing is closer to a taxi service: you pay for the ride you take, and someone else maintains the fleet. For hospitals there is an extra condition. Because the cargo is private medical information, the cloud company must formally promise to protect it, and the hospital must still lock its own doors, meaning it must set up its accounts and permissions correctly.

## How it works

The NIST definition distinguishes three service models [[ref-d19-d21-nist-sp-800-145]]. With infrastructure as a service, the customer rents virtual machines and storage and manages everything above the operating system. With platform as a service, the provider also operates databases, container platforms or analytics engines. With software as a service, the customer simply uses a finished application. Most health systems use all three at once.

Healthcare-oriented managed services typically include a data store that exposes the [HL7 FHIR](/standards/hl7-fhir) interface, ingestion of [HL7 v2](/standards/hl7-v2) messages, [DICOM](/standards/dicom) image storage with standard web retrieval, and tools for de-identification and medical text analysis.

{{diagram:fhir-exchange}}

A well-run deployment starts with a *landing zone*: a predefined account structure, network layout, identity integration, logging and policy guardrails into which every workload is placed. Resources are declared as code and deployed through pipelines, so that changes are reviewed and traceable. Data are encrypted in transit and at rest, with keys managed by the customer where policy requires. Workloads are spread across multiple availability zones, which are physically separate facilities within a region, to tolerate a facility failure.

## Workflow and stakeholders

Migration proceeds application by application. A team inventories dependencies, classifies the data, chooses whether to move the system unchanged, modify it or replace it, runs both environments in parallel, cuts over during a planned window and retires the old hardware. Participants include infrastructure and security engineers at [hospitals](/stakeholders/hospitals), [healthcare cloud providers](/stakeholders/healthcare-cloud-providers), [EHR vendors](/stakeholders/ehr-vendors) whose products dictate supported configurations, compliance and privacy officers, and clinical leaders who approve downtime windows.

## Data, algorithms and AI

Cloud platforms are where most healthcare [machine learning](/technologies/machine-learning) is developed, because elastic GPU capacity and managed data services shorten setup time. Platforms increasingly offer hosted foundation models behind an interface. When such a service processes patient data, the same contractual and privacy analysis applies as for any other processing, including whether prompts are retained and where they are processed.

## Regulation, privacy and risk

In the US, HHS guidance treats a cloud provider that maintains electronic protected health information as a business associate, even when the data are encrypted and the provider holds no key; a business associate agreement must be in place before such data are stored [[ref-d19-d21-hhs-hipaa-cloud]]. The covered entity's own obligations under the [HIPAA Security Rule](/regulations/hipaa-security-rule), such as risk analysis and access control, are not transferred by the contract [[ref-d19-d21-hhs-hipaa-security-rule]]. Under [GDPR](/regulations/gdpr), controllers must have a lawful basis, a processing agreement and a valid mechanism for any transfer outside the European Economic Area. Certifications against [ISO/IEC 27001](/regulations/iso-27001) and similar schemes offer evidence about a provider's controls but do not make a customer's deployment compliant. These are general descriptions, not legal advice.

The most common technical failures are on the customer's side of the shared responsibility line: publicly exposed storage, excessive permissions, unrotated credentials and unmonitored accounts. See [patient data protection](/domains/healthcare-cybersecurity/patient-data-protection).

## Limitations and challenges

Many clinical applications were designed for a single data centre and gain little from cloud hosting without redesign. Latency-sensitive integrations with on-site devices can suffer when the application moves away. Provider outages, though infrequent, affect many customers simultaneously. Exit is hard: proprietary services and data transfer charges make switching providers expensive.

## Economics and adoption

Cloud replaces capital purchases with metered operating expense. The model favours variable and experimental workloads; steady, predictable workloads may cost more than owned equipment unless capacity is committed in advance. Cost governance, including tagging, budgets and shutting down idle resources, becomes a continuing operational discipline.

## Practical example

Hypothetical example: a fictional health system moves its imaging research archive to the cloud. The team creates a dedicated account inside its landing zone, confirms a business associate agreement covers the services involved, and loads de-identified DICOM studies into a managed imaging store. Access is limited to a research role, all reads are logged, and a lifecycle rule moves studies untouched for a year to an archival tier. A monthly report shows spend by project.
