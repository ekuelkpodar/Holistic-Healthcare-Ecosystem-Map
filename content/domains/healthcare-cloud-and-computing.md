---
id: d20
referenceIds:
  - ref-d19-d21-nist-sp-800-145
  - ref-d19-d21-nist-sp-800-34
  - ref-d19-d21-hhs-hipaa-cloud
  - ref-d19-d21-hhs-hipaa-security-rule
  - ref-d19-d21-kleppmann-2017-ddia
  - ref-d19-d21-jumper-2021-alphafold
  - ref-d19-d21-poplin-2018-deepvariant
  - ref-d19-d21-mcmahan-2017-fedavg
  - ref-d19-d21-rieke-2020-federated-learning
  - ref-d19-d21-sheller-2020-federated-medicine
  - ref-d19-d21-dayan-2021-exam-federated
---
## Executive summary

Every digital capability described in this Atlas runs on computing infrastructure: servers, storage, networks and the software that coordinates them. Healthcare cloud and computing covers where that infrastructure lives (hospital data centres, vendor-hosted facilities, public cloud regions and devices at the bedside), how it is architected for reliability, and how it supports demanding workloads such as medical imaging archives, genomic analysis and the training of machine learning models on graphics processing units (GPUs).

Healthcare places unusual demands on infrastructure. Clinical systems must be available around the clock because care does not stop; data must be retained for years and protected as highly sensitive; and data often cannot be freely pooled across institutions, which motivates privacy-preserving techniques such as [federated learning](/technologies/federated-learning). The domain therefore combines general [distributed systems](/technologies/distributed-systems) engineering with sector-specific obligations for security, continuity and privacy.

## Plain-language explanation

When a nurse opens a patient's chart, the information comes from a computer somewhere else: perhaps in the hospital basement, perhaps in a large shared facility hundreds of kilometres away. "The cloud" simply means renting computers and storage from a specialist company instead of owning them. The hospital pays for what it uses, much as it pays for electricity rather than running its own power station.

Three ideas matter most. First, copies: important data are kept in more than one place so that a fire, flood or hardware failure does not destroy them. Second, backup plans: staff need a way to keep working, even on paper, if the computers stop. Third, location: some computing happens far away in big facilities, and some happens right next to the patient, inside a monitor or scanner, because a device that watches a heartbeat cannot wait for a slow internet connection.

## Historical development

Hospital computing began on mainframes and minicomputers running billing and laboratory systems, housed in on-site computer rooms. Client-server architectures followed, and the spread of [electronic health records](/domains/electronic-health-records) made the hospital data centre a critical clinical facility. Virtualisation allowed many logical servers to share one physical machine, and EHR vendors began offering remote hosting. Public cloud computing matured in the late 2000s; NIST published its widely used definition in 2011 [[ref-d19-d21-nist-sp-800-145]]. Healthcare adoption lagged other sectors because of regulatory caution, legacy software and concern about control over patient data, then accelerated as cloud providers agreed to sign the contracts that US privacy law requires and as analytics and AI workloads outgrew local capacity. GPU computing, originally built for graphics, became central after deep learning proved effective on images and sequences.

## Scientific and technical foundations

NIST defines cloud computing by five characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity and measured service. It distinguishes three service models, infrastructure, platform and software as a service, and four deployment models: private, community, public and hybrid [[ref-d19-d21-nist-sp-800-145]].

Reliability engineering supplies the vocabulary of availability. Availability is the fraction of time a service is usable; "three nines" (99.9%) allows roughly 8.8 hours of downtime per year and "four nines" (99.99%) roughly 53 minutes. Two recovery targets shape design: the recovery time objective (RTO), how long a service may be down, and the recovery point objective (RPO), how much recent data may be lost. Redundancy removes single points of failure, but only if the redundant components do not share a hidden dependency such as one power feed or one identity service.

Distributed data systems replicate data across machines for durability and partition it for scale. Replication forces a trade-off: synchronous replication guarantees that a second copy exists before a write is acknowledged, at the cost of latency, whereas asynchronous replication is faster but can lose recent writes on failover. When a network partition separates replicas, a system must choose between refusing some requests and risking inconsistent answers [[ref-d19-d21-kleppmann-2017-ddia]]. For a medication order or an allergy list, engineers generally prefer consistency; for an audit log or imaging archive, eventual consistency is often acceptable.

## Problems addressed

- **Continuous availability** of clinical systems, including during maintenance and component failure.
- **Storage growth** from imaging, genomics, waveform data and long retention periods.
- **Elastic compute** for workloads that are intense but intermittent, such as model training or a large [genomic sequencing](/domains/genomics-and-precision-medicine/genomic-sequencing) batch.
- **Low-latency processing** near devices and patients.
- **Disaster recovery** after outages, natural hazards and ransomware.
- **Collaboration without data pooling**, where law, contract or trust prevents centralising patient data.

## How it works

A typical health system runs a hybrid estate. The core EHR may be hosted in the organisation's own data centre, in a vendor-operated facility or, increasingly, on public cloud infrastructure. Around it sit hundreds of other applications. Analytics platforms such as [clinical data warehouses](/domains/healthcare-data-engineering/clinical-data-warehouses) and [data lakes](/domains/healthcare-data-engineering/healthcare-data-lakes) are commonly cloud-based because storage and compute can scale independently.

{{diagram:data-pipeline}}

Storage is tiered. Block storage backs transactional databases; object storage holds images, documents and genomic files cheaply and durably by keeping multiple copies or erasure-coded fragments across facilities; archival tiers trade retrieval speed for lower cost. Compute is delivered as virtual machines, containers managed by an orchestrator, or serverless functions. GPU nodes serve two patterns: training, which needs many GPUs for hours or days, and inference, which needs fewer GPUs but predictable response times.

At the other extreme, [edge computing](/domains/healthcare-cloud-and-computing/edge-computing) places processing in or beside devices. For disaster recovery, organisations replicate data to a second site or region, keep offline or immutable backups, and rehearse failover. Clinical areas maintain downtime procedures such as read-only chart copies and paper forms, so that care continues while systems are restored.

## Healthcare workflow

Infrastructure is mostly invisible in the [patient care journey](/workflows/patient-care-journey) until it fails. A planned EHR upgrade involves scheduling a downtime window, notifying units, printing or caching key information, switching to downtime procedures, and reconciling paper records afterwards. An unplanned outage follows the same path without warning; the [hospital cybersecurity incident workflow](/workflows/hospital-cybersecurity-incident) shows the stages. Research workflows differ: a bioinformatics team submits batch jobs, and a data science team requests GPU capacity for a defined project.

## Stakeholders

[Hospitals](/stakeholders/hospitals) and [academic medical centers](/stakeholders/academic-medical-centers) own the risk and employ infrastructure, security and clinical informatics teams. [Healthcare cloud providers](/stakeholders/healthcare-cloud-providers) and [EHR vendors](/stakeholders/ehr-vendors) supply platforms and hosting. [Medical device manufacturers](/stakeholders/medical-device-manufacturers) ship devices with embedded computing. Clinicians experience the consequences of latency and downtime, and [patients](/stakeholders/patients-and-caregivers) bear the ultimate risk. Regulators such as [HHS](/stakeholders/hhs) set security and privacy requirements.

## Data inputs and outputs

Inputs include transactional clinical data, [DICOM](/standards/dicom) images, device waveforms, sequencing reads, logs and telemetry. Outputs are served applications, stored and replicated data, analytical results, trained models, and operational evidence such as audit logs, backup verification reports and availability metrics.

## Algorithms and AI applications

Infrastructure both hosts and uses AI. It hosts GPU workloads: [deep learning](/technologies/deep-learning) for imaging, [large language models](/technologies/large-language-models) for documentation, protein structure prediction of the kind demonstrated by AlphaFold [[ref-d19-d21-jumper-2021-alphafold]], and neural variant calling such as DeepVariant [[ref-d19-d21-poplin-2018-deepvariant]]. It uses [anomaly detection](/technologies/anomaly-detection) and [time-series forecasting](/technologies/time-series-forecasting) for capacity planning and for detecting failures or intrusions.

[Privacy-preserving computation](/technologies/privacy-preserving-computation) changes where learning happens. In federated learning, each institution trains on its own data and shares only model updates, which a coordinator averages into a global model [[ref-d19-d21-mcmahan-2017-fedavg]]. Multi-institution medical imaging studies have reported federated models approaching the quality of centrally trained ones [[ref-d19-d21-sheller-2020-federated-medicine]], and a consortium of hospitals trained a model to predict outcomes in patients with COVID-19 without exchanging patient records [[ref-d19-d21-dayan-2021-exam-federated]]. Complementary techniques include differential privacy, secure aggregation, homomorphic encryption and trusted execution environments [[ref-d19-d21-rieke-2020-federated-learning]].

## Software architecture

Common patterns include infrastructure defined as code, so that environments are reproducible and reviewable; network segmentation that separates clinical, administrative, device and guest traffic; centralised identity with least-privilege roles; encryption in transit and at rest with managed keys; and observability through metrics, logs and traces. Integration relies on interface engines and application programming interfaces described under [healthcare API infrastructure](/domains/healthcare-interoperability/healthcare-api-infrastructure).

## Hardware and physical infrastructure

A data centre is a building engineered around power and cooling. It needs redundant utility feeds, uninterruptible power supplies that bridge the seconds before generators start, fuel supply, cooling plant, fire suppression and physical access control. GPU clusters raise power density per rack and may need liquid cooling. Hospitals also contain distributed computing spaces: network closets on each floor, imaging equipment rooms and bedside devices. These dependencies on electricity, water and telecommunications are mapped on the Atlas [infrastructure](/infrastructure) page and explored in the [infrastructure cascade simulation](/simulations/infrastructure-cascade).

## Interoperability standards

Cloud platforms commonly offer managed services that speak [HL7 FHIR](/standards/hl7-fhir), [HL7 v2](/standards/hl7-v2) and DICOM, with [SMART on FHIR](/standards/smart-on-fhir) for application authorisation. Infrastructure itself is governed more by security frameworks than by data standards, notably [ISO/IEC 27001](/regulations/iso-27001) and the [NIST Cybersecurity Framework](/regulations/nist-csf).

## Representative companies and institutions

Representative public cloud and platform providers include [Amazon Web Services](/companies/amazon-web-services), [Microsoft](/companies/microsoft) and [Google Cloud](/companies/google-cloud). [NVIDIA](/companies/nvidia) supplies GPUs and associated software. [Snowflake](/companies/snowflake) and [Databricks](/companies/databricks) provide data platforms, and [DNAnexus](/companies/dnanexus) provides a genomics analysis platform. EHR vendors such as [Epic Systems](/companies/epic-systems) and [Oracle Health](/companies/oracle-health) offer or support hosted deployments. These are examples, not endorsements.

## Regulatory considerations

In the US, the [HIPAA Security Rule](/regulations/hipaa-security-rule) requires administrative, physical and technical safeguards for electronic protected health information, including a contingency plan with data backup, disaster recovery and emergency-mode operation [[ref-d19-d21-hhs-hipaa-security-rule]]. HHS guidance states that a cloud service provider that creates, receives, maintains or transmits such information for a covered entity is a business associate, even if it stores only encrypted data and holds no key, so a business associate agreement is required [[ref-d19-d21-hhs-hipaa-cloud]]. In the European Union, [GDPR](/regulations/gdpr) governs processing and cross-border transfer of personal data. Contingency planning guidance from NIST, written for US federal systems, is widely used as a reference [[ref-d19-d21-nist-sp-800-34]].

## Privacy and cybersecurity risks

Cloud security follows a shared responsibility model: the provider secures the underlying facilities and services, and the customer remains responsible for configuration, identities and data. Misconfigured storage and over-broad credentials are recurring causes of exposure. Concentration is a systemic risk, since many organisations depend on the same few providers and vendors. Ransomware makes recoverability a security property, which is developed under [infrastructure resilience](/domains/healthcare-cybersecurity/infrastructure-resilience) and [ransomware defense](/domains/healthcare-cybersecurity/ransomware-defense). Federated learning reduces data movement but does not by itself guarantee privacy, because model updates can leak information about training data.

## Limitations

Cloud services fail too, and a regional outage can affect many customers at once. Elasticity does not help software that was not designed to scale horizontally. Network dependence means that a hospital with all systems remote is exposed to connectivity loss. Redundancy that is never tested often does not work when needed.

## Implementation challenges

Legacy clinical applications may require specific operating systems or hardware and resist migration. Moving large imaging archives is slow and costly. Skills in cloud architecture and security are scarce in provider organisations. Contracts must address data location, exit and incident notification. Downtime procedures decay unless practised.

## Economic and business considerations

Cloud shifts spending from capital to operating expense and from fixed to variable cost. Variable cost is an advantage for intermittent workloads and a hazard for steady ones, where reserved capacity or owned hardware can be cheaper. Charges for moving data out of a provider and reliance on proprietary services raise switching costs. GPU capacity is expensive and at times scarce, so utilisation and scheduling matter.

## Research opportunities and future developments

Open areas include confidential computing for multi-party analysis, practical privacy accounting for federated learning, energy-efficient AI inference at the edge, automated verification of recovery readiness, and architectures that let hospitals degrade gracefully rather than fail completely.

## Practical example

Hypothetical example: "Riverbend Synthetic Medical Center", a fictional hospital, sets an RTO of four hours and an RPO of fifteen minutes for its medication administration system. The database replicates synchronously to a second availability zone and asynchronously to a distant region; immutable backups are taken nightly. In a scheduled exercise the team fails over to the second zone, measures the actual recovery time, and discovers that a label-printing service still points at the original site. The finding is fixed and the test is repeated the following quarter. All details are invented.

## Sections not applicable

- **Public datasets**: this domain concerns infrastructure rather than a body of data; datasets that run on it are listed under [data sources](/data-sources) and in the domains that use them.
