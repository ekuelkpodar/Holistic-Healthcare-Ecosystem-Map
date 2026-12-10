---
id: d29-s5
summary: Infrastructure resilience is the capacity of a healthcare organization's digital and physical systems to withstand disruption, keep essential clinical services running in a degraded mode, and recover in a planned, prioritized way.
technologyIds: [tech-distributed-systems, tech-system-dynamics, tech-agent-based-modeling, tech-network-science, tech-operations-research]
relatedSubdomainIds: [d29-s2, d29-s3, d29-s1, d20-s1, d20-s3, d21-s4, d21-s2, d22-s4, d15-s3, d14-s1]
keyTerms:
  - term: Business continuity
    definition: An organization's ability to keep delivering its essential services at an acceptable level during and after a disruptive event.
  - term: Disaster recovery
    definition: The technical process and plans for restoring IT systems and data after a major outage, a component of wider business continuity.
  - term: Business impact analysis (BIA)
    definition: A structured assessment of which processes and systems are most critical, how long each can be unavailable and what each depends on.
  - term: Single point of failure
    definition: A component whose failure alone would stop a whole system or service because no alternative path or backup exists.
  - term: Hospital Incident Command System (HICS)
    definition: A standardized management structure hospitals use to coordinate roles, decisions and communication during emergencies of any type.
referenceIds:
  - ref-d28-d30-nist-sp800-34
  - ref-d28-d30-cms-emergency-preparedness
  - ref-d28-d30-aspr-tracie-cybersecurity
  - ref-d28-d30-nist-csf
  - ref-d28-d30-hhs-security-rule
  - ref-d28-d30-cisa-healthcare
reviewStatus: ai-drafted-unreviewed
---
## Overview

Resilience shifts the question from "how do we stop every failure?" to "how do we keep caring for patients when something fails?" Disruption may come from a cyber incident, a software fault, a failed update, a supplier outage, a power or cooling loss, a flood or a telecommunications cut; the clinical consequences are similar whatever the cause. Infrastructure resilience therefore takes an all-hazards view and spans technology (redundancy, backups, recovery) and operations (downtime procedures, incident command, mutual aid). The dependencies involved are mapped on the Atlas [/infrastructure](/infrastructure) page and can be explored in the [infrastructure cascade simulation](/simulations/infrastructure-cascade).

## Plain-language explanation

Hospitals have emergency generators because the electricity sometimes fails, and nobody thinks that is pessimistic. The same thinking applies to computers and networks. Resilience means having spares for the most important parts, keeping safe copies of information, knowing in advance which systems to bring back first, and making sure staff can do the essential jobs by hand for a while. A resilient hospital has a bad day when its systems go down; a fragile one has a crisis.

## How it works

1. **Business impact analysis.** For each clinical and business process, identify supporting systems, maximum tolerable downtime, and upstream dependencies such as identity services, networks, interfaces and suppliers. Set a recovery time objective and recovery point objective per system [[ref-d28-d30-nist-sp800-34]].
2. **Eliminate single points of failure.** Redundant power, cooling, network paths, servers and data centres or cloud regions; redundant telecommunications carriers.
3. **Backup architecture.** Multiple copies on different media, at least one off-site and one offline or immutable; separate credentials for backup administration; routine test restores of full systems, not only files.
4. **Degraded-mode operation.** Read-only record copies on local devices, downtime forms, manual medication and specimen processes, alternative communications. Procedures are kept current with clinical practice and drilled.
5. **Prioritized recovery.** A pre-agreed restoration order reflecting clinical criticality and technical dependency, for example identity and network services first, then pharmacy, laboratory and the core record.
6. **Exercise and learn.** Tabletop and functional exercises, after-action reviews, and updates to plans.

The US [HIPAA Security Rule](/regulations/hipaa-security-rule) frames part of this as contingency planning: a data backup plan, a disaster recovery plan and an emergency-mode operation plan [[ref-d28-d30-hhs-security-rule]].

## Workflow and stakeholders

Emergency management, IT, clinical engineering, facilities and clinical leadership plan together; in an event they operate under the Hospital Incident Command System. Decisions about pausing services or diverting patients are clinical and operational, informed by IT status. External parties include utilities, telecommunications carriers, [cloud providers](/stakeholders/healthcare-cloud-providers), key software vendors, regional healthcare coalitions, neighbouring [hospitals](/stakeholders/hospitals) and public agencies [[ref-d28-d30-cisa-healthcare]]. The full sequence appears in the [hospital cybersecurity incident workflow](/workflows/hospital-cybersecurity-incident).

## Data, algorithms and AI

Dependency data (which service needs which) form a directed graph. [Network science](/technologies/network-science) measures identify components whose loss would disconnect many services; cascade models show how one failure overloads or disables others. [System dynamics](/technologies/system-dynamics), [agent-based modeling](/technologies/agent-based-modeling) and discrete-event simulation estimate clinical effects, such as emergency department queues when laboratory turnaround triples; see [hospital simulation](/domains/healthcare-digital-twins/hospital-simulation) and [capacity forecasting](/domains/hospital-operations-intelligence/capacity-forecasting). Such models are planning aids built on assumptions, not predictions.

## Standards and infrastructure

Resilience engineering in software draws on [distributed systems](/domains/healthcare-cloud-and-computing/distributed-systems) practice: replication, failover, health checks and graceful degradation. Cloud hosting can improve redundancy but concentrates dependence on a provider and on internet connectivity; contracts and architecture should reflect that. The Recover function of the [NIST Cybersecurity Framework](/regulations/nist-csf) gives a common vocabulary [[ref-d28-d30-nist-csf]]. Management-system standards such as [ISO/IEC 27001](/regulations/iso-27001) include continuity controls.

## Regulation, privacy and risk

US providers participating in Medicare and Medicaid must maintain all-hazards emergency preparedness programmes, including risk assessment, plans, communication and training [[ref-d28-d30-cms-emergency-preparedness]]. Accreditation bodies set their own continuity expectations. Supplier dependence is a growing regulatory and board concern because an outage at one widely used vendor can affect many organizations at once; [supplier intelligence](/domains/healthcare-supply-chain/supplier-intelligence) and contractual resilience terms address it in part. Downtime paper records still contain protected information and need secure handling.

## Limitations and challenges

- Redundancy is expensive, and correlated failures can defeat it.
- Plans decay as systems and staff change.
- Extended downtime exhausts staff and erodes safety margins.
- Full-scale tests are disruptive, so many organizations test only partially.
- Some dependencies, such as national-scale vendors, are outside local control.

## Economics and adoption

Investment is justified by the avoided cost of outages, which grows with digital dependence. Tiering systems by criticality lets organizations spend most on what matters clinically. Regional coalitions and public resources help smaller providers plan and exercise [[ref-d28-d30-aspr-tracie-cybersecurity]].

## Research directions

Validated metrics of clinical resilience, better models of cross-organization cascades, design of records and devices for safe offline operation, and evidence on which drills actually improve performance.

## Practical example

Hypothetical example: a business impact analysis at the fictional "Summit General" shows that the laboratory system can be down for four hours before care is seriously affected, yet its only interface server sits in one room with one cooling unit. The hospital adds a second server at another site and updates the laboratory downtime procedure. Six months later a cooling failure disables the first room; laboratory results continue to flow through the second server and no downtime is declared. All details are synthetic.
