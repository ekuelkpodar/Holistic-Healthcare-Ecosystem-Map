---
id: d29-s1
summary: Medical device security is the shared work of manufacturers and healthcare providers to keep connected devices safe, effective and available across a long service life, treating cybersecurity as part of device safety.
technologyIds: [tech-anomaly-detection, tech-edge-ai, tech-machine-learning, tech-knowledge-graphs]
relatedSubdomainIds: [d29-s3, d29-s5, d29-s2, d11-s2, d11-s4, d11-s3, d11-s1, d13-s1, d30-s2, d22-s2]
keyTerms:
  - term: Cyber device
    definition: Under US law, a device that includes software, can connect to the internet and has technological characteristics that could be vulnerable to cybersecurity threats.
  - term: MDS2 form
    definition: The Manufacturer Disclosure Statement for Medical Device Security, a standard questionnaire in which a manufacturer describes a device's security features for purchasers.
  - term: Compensating control
    definition: A safeguard applied around a system that cannot itself be fixed, such as isolating an unpatchable device on a restricted network segment.
  - term: Coordinated vulnerability disclosure
    definition: A process in which finders report security flaws to a manufacturer, which then develops mitigations and informs users in an orderly way.
  - term: Healthcare technology management (HTM)
    definition: The hospital function, also called clinical or biomedical engineering, that selects, maintains and retires medical equipment.
referenceIds:
  - ref-d28-d30-fda-cybersecurity
  - ref-d28-d30-nema-mds2
  - ref-d28-d30-ntia-sbom
  - ref-d28-d30-hhs-405d
  - ref-d28-d30-fda-mdr
reviewStatus: ai-drafted-unreviewed
---
## Overview

Infusion pumps, patient monitors, imaging scanners, laboratory analysers, ventilators and implantable device programmers are computers with clinical functions. Many are networked to send data to the record, receive drug libraries or orders, and allow remote service. This connectivity brings clinical benefit and also means that a security weakness could affect device availability, data integrity or, in the worst case, therapy. Medical device security therefore treats cybersecurity as a component of safety and effectiveness. This article is defensive and conceptual: it describes how risk is managed, not how devices could be attacked.

## Plain-language explanation

A hospital may own tens of thousands of devices from hundreds of manufacturers. Some are new; others were bought fifteen years ago and still work perfectly well as medical instruments, but run old software that no longer receives fixes. The hospital usually cannot simply install an update itself, because any change to a medical device has to be tested by the manufacturer to make sure the device still works safely. So protecting devices is teamwork: manufacturers build security in and supply fixes, and hospitals keep track of what they own, place devices on protected parts of the network and plan for replacement.

## How it works

**Manufacturer side (total product lifecycle).**

- Security risk analysis during design, alongside safety risk management under [ISO 14971](/regulations/iso-14971) and a secure development lifecycle such as [IEC 81001-5-1](/regulations/iec-81001-5-1).
- Design controls such as authentication, authenticity checks on software updates, protection of data in transit and at rest, logging, and a safe-state behaviour if something goes wrong.
- A software bill of materials (SBOM) listing third-party components so that exposure can be assessed when a component flaw is announced [[ref-d28-d30-ntia-sbom]].
- A post-market plan: monitoring for vulnerabilities, coordinated disclosure, and timely patches.

**Provider side.**

- An accurate inventory: make, model, software version, location, network address, clinical criticality.
- Pre-purchase assessment using documents such as the MDS2 form [[ref-d28-d30-nema-mds2]] and contractual terms on patching and support life.
- Network placement in restricted zones with only necessary communication allowed (see [clinical network security](/domains/healthcare-cybersecurity/clinical-network-security)).
- Patch coordination with the manufacturer, scheduled around clinical use.
- Compensating controls and replacement planning for legacy devices.
- Secure decommissioning, including removal of patient data.

{{diagram:infusion-pump}}

A [smart infusion system](/domains/medical-devices/smart-infusion-systems) illustrates the dependencies: the pump, its drug-library server, the wireless network and the record integration must all be trustworthy for programmed doses to be correct.

## Workflow and stakeholders

[Medical device manufacturers](/stakeholders/medical-device-manufacturers) hold design authority. In [hospitals](/stakeholders/hospitals), HTM, IT security, procurement and clinical users share responsibility, a split that historically left gaps because HTM managed devices and IT managed networks. [FDA](/stakeholders/fda) reviews premarket submissions and issues safety communications; security researchers and information-sharing organizations feed coordinated disclosure. The stages map onto the [medical device lifecycle](/workflows/medical-device-lifecycle).

## Data, algorithms and AI

Specialized platforms passively observe network traffic to identify device types and models, build an inventory automatically, and learn each device class's normal communication pattern so that deviations can be flagged with [anomaly detection](/technologies/anomaly-detection). Because most devices talk to few peers in repetitive ways, baselines are comparatively stable. Matching inventories against SBOMs and published advisories helps prioritize remediation by clinical criticality rather than by technical severity score alone. For [AI-enabled devices](/domains/medical-devices/ai-enabled-medical-devices), protecting model integrity and update channels is an additional design concern.

## Standards and infrastructure

Device data flows use [HL7 v2](/standards/hl7-v2), [DICOM](/standards/dicom) and vendor protocols; security depends on how these are configured and contained. Relevant security standards include IEC 81001-5-1 and [IEC 62304](/regulations/iec-62304) for software lifecycle processes.

## Regulation, privacy and risk

In the US, [FDA device cybersecurity](/regulations/fda-device-cybersecurity) requirements enacted in 2022 oblige sponsors of "cyber devices" to submit a plan for post-market vulnerability management, maintain secure development processes and provide an SBOM, and FDA guidance describes expected premarket documentation [[ref-d28-d30-fda-cybersecurity]]. Manufacturers' quality systems fall under the [QMSR](/regulations/fda-qmsr). Device problems that cause or could cause serious harm are reportable through medical device reporting [[ref-d28-d30-fda-mdr]]. In the EU, the [MDR](/regulations/eu-mdr) includes IT security among general safety requirements. Providers' obligations for protected health information on devices arise under the [HIPAA Security Rule](/regulations/hipaa-security-rule). Guidance is not itself binding law; statutes and regulations are.

## Limitations and challenges

- Device lifetimes exceed software support lifetimes.
- Patches require validation and clinical downtime.
- Inventories are often incomplete, especially for mobile and loaned equipment.
- Security features can conflict with emergency usability, for example lockouts on a device needed immediately.
- Small providers lack dedicated HTM security staff; the HHS 405(d) practices offer scaled guidance [[ref-d28-d30-hhs-405d]].

## Economics and adoption

Replacing functional but unsupported equipment is costly, so risk-based prioritization is unavoidable. Purchasers increasingly write security requirements, support periods and SBOM delivery into contracts, shifting incentives toward manufacturers that design for maintainability.

## Research directions

Safe automated updating, formal assurance for device software, usable SBOM exchange and vulnerability-exploitability statements, security for [implantable devices](/domains/medical-devices/implantable-devices) under tight power budgets, and evidence on how security events affect clinical outcomes.

## Practical example

Hypothetical example: a manufacturer notifies the fictional "Northfield Hospital" that a software component used in one of its monitor models has a newly disclosed weakness and that a validated patch will follow in six weeks. HTM uses its inventory to find 140 affected units, security confirms they sit in a restricted segment and tightens the permitted connections further, and units in intensive care are scheduled first for patching during planned maintenance. All details are synthetic.
