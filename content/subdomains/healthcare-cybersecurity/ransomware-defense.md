---
id: d29-s2
summary: Ransomware defense in healthcare is the preparation, prevention, detection, response and recovery work that limits the chance and the clinical impact of extortion-driven system outages, explained here from a purely defensive viewpoint.
technologyIds: [tech-anomaly-detection, tech-machine-learning, tech-distributed-systems, tech-system-dynamics]
relatedSubdomainIds: [d29-s5, d29-s3, d29-s4, d29-s1, d21-s2, d14-s2, d14-s3, d16-s1, d23-s3, d20-s1]
keyTerms:
  - term: Ransomware
    definition: Malicious software used by criminals to make an organization's data or systems unusable, and often to steal data, in order to demand payment.
  - term: Immutable backup
    definition: A backup copy stored so that it cannot be altered or deleted for a defined retention period, even by an administrator account.
  - term: Incident response plan
    definition: A documented, rehearsed set of roles, decisions and steps an organization follows when a security incident is suspected or confirmed.
  - term: Tabletop exercise
    definition: A discussion-based rehearsal in which leaders and staff walk through a simulated incident to test plans, decisions and communication.
  - term: Ambulance diversion
    definition: A temporary status in which an emergency department asks ambulances to take patients to other hospitals because it cannot safely accept them.
referenceIds:
  - ref-d28-d30-cisa-stopransomware
  - ref-d28-d30-hhs-ransomware-fact-sheet
  - ref-d28-d30-nist-incident-response
  - ref-d28-d30-nao-2017-wannacry
  - ref-d28-d30-hhs-cpgs
  - ref-d28-d30-aspr-tracie-cybersecurity
reviewStatus: ai-drafted-unreviewed
---
## Overview

Ransomware is the cyber threat most associated with interruption of clinical care, because its effect is to make systems and data unavailable, frequently across an entire organization at once. Criminal groups pursue healthcare organizations because downtime is intolerable and data are sensitive. This article describes the defender's perspective only: how organizations reduce likelihood, limit spread, keep caring for patients during an outage, and recover. It gives no description of attack methods. A complete stage-by-stage scenario is in the [hospital cybersecurity incident workflow](/workflows/hospital-cybersecurity-incident).

## Plain-language explanation

Imagine arriving at work to find every computer in the hospital showing a message that the files are locked. The patient list, the medication charts, the laboratory results and the scheduling system are all unreachable. Patients are still in their beds and ambulances are still arriving. Ransomware defense is everything done beforehand so that this is less likely, so that it affects fewer systems if it happens, so that staff know how to work safely on paper, and so that clean copies of data exist to rebuild from without depending on criminals.

## How it works

Defence is usually described in phases, following national guidance [[ref-d28-d30-cisa-stopransomware]] and the incident lifecycle used by NIST [[ref-d28-d30-nist-incident-response]].

**Prepare and prevent.**

- Maintain offline or immutable, regularly test-restored backups of data and system configurations.
- Require multi-factor authentication, especially for remote access and administrator accounts.
- Keep internet-facing systems patched and remove unneeded remote access.
- Filter email and train staff to report suspicious messages.
- Segment networks and restrict administrative privileges so a problem cannot spread freely.
- Write and exercise an incident response plan and clinical downtime procedures.

These overlap heavily with the voluntary HHS cybersecurity performance goals for the sector [[ref-d28-d30-hhs-cpgs]].

**Detect.** Monitoring looks for early signs such as unusual account behaviour or mass file changes, so that containment can begin before the whole environment is affected.

**Respond.** The organization activates incident command, isolates affected zones, engages forensic, legal and insurance partners, notifies law enforcement and regulators as required, and communicates with staff, patients and neighbouring hospitals.

**Recover.** Systems are rebuilt from known-good sources and data restored in a clinically prioritized order, then validated before going live. Paper records created during downtime are reconciled into the record.

## Workflow and stakeholders

The clinical side matters as much as the technical side. During an outage clinicians lose electronic medication administration, allergy and history lookup, order entry, results delivery and imaging access. Hospitals respond by opening downtime kits, using read-only snapshots of key data where available, labelling specimens by hand and telephoning critical results. Leaders decide which services continue: elective procedures may be postponed, and time-critical services such as stroke or trauma care may be redirected, which shifts load onto nearby hospitals and [ambulance systems](/domains/emergency-and-critical-care-technology/ambulance-systems). A 2017 malware outbreak affecting England's National Health Service led to cancelled appointments and diversions, as documented by the UK National Audit Office [[ref-d28-d30-nao-2017-wannacry]]. Stakeholders include [hospital](/stakeholders/hospitals) executives, security and IT teams, emergency management, [nurses](/stakeholders/nurses) and [physicians](/stakeholders/physicians), [cybersecurity vendors](/stakeholders/healthcare-cybersecurity-vendors), insurers, [HHS](/stakeholders/hhs) and law enforcement.

## Data, algorithms and AI

Behavioural analytics on endpoints and identity systems use [anomaly detection](/technologies/anomaly-detection) to spot patterns consistent with an incident in progress. Planning benefits from modelling: [system dynamics](/technologies/system-dynamics) and discrete-event models can estimate how loss of specific systems reduces throughput and how diversion propagates across a region; the Atlas's [infrastructure cascade simulation](/simulations/infrastructure-cascade) and [hospital patient flow simulation](/simulations/hospital-patient-flow) illustrate the idea with synthetic parameters.

## Standards and infrastructure

Key infrastructure is the backup and recovery environment, isolated from the production network and from ordinary administrator credentials, plus an out-of-band way to communicate when email and telephony are down. Recovery objectives are set per system in a business impact analysis (see [infrastructure resilience](/domains/healthcare-cybersecurity/infrastructure-resilience)).

## Regulation, privacy and risk

US guidance from the HHS Office for Civil Rights states that when ransomware encrypts electronic protected health information, a breach is presumed to have occurred unless the entity can demonstrate a low probability that the information was compromised, which brings the [Breach Notification Rule](/regulations/hipaa-breach-notification-rule) into play [[ref-d28-d30-hhs-ransomware-fact-sheet]]. The [HIPAA Security Rule](/regulations/hipaa-security-rule) requires contingency planning, including data backup, disaster recovery and emergency-mode operation plans. Whether to pay an extortion demand raises legal, ethical and practical issues, including sanctions law and the absence of any guarantee; authorities generally discourage payment. Decisions need legal counsel; this article is not legal advice.

## Limitations and challenges

- Prevention is never complete; recovery capability is the decisive factor.
- Restoring hundreds of interdependent systems takes days to weeks even with good backups.
- Staff who trained after paper charts disappeared may never have practised manual workflows.
- Stolen data cannot be recovered by restoring systems.
- Incidents at suppliers can cause outages the provider cannot directly fix.

## Economics and adoption

Costs include recovery work, lost revenue from cancelled services, delayed billing, notification and legal expenses. Cyber insurance underwriting has pushed adoption of specific controls. Small and rural providers often rely on managed services and shared regional resources [[ref-d28-d30-aspr-tracie-cybersecurity]].

## Research directions

Quantifying patient-outcome effects of outages, regional mutual-aid models, faster verified restoration, and resilience measures that boards can track.

## Practical example

Hypothetical example: the fictional "Riverbend Health" runs a tabletop exercise in which its record system is assumed unavailable for five days. The exercise reveals that downtime medication forms are out of date and that the pharmacy's dispensing cabinets depend on a server nobody had listed as critical. Both gaps are fixed, the cabinet server is added to the priority restoration list, and a quarterly restore test is scheduled. All details are synthetic.
