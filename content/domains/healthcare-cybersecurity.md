---
id: d29
referenceIds:
  - ref-d28-d30-nist-csf
  - ref-d28-d30-nist-sp800-66r2
  - ref-d28-d30-nist-sp800-207
  - ref-d28-d30-nist-incident-response
  - ref-d28-d30-nist-sp800-34
  - ref-d28-d30-hhs-405d
  - ref-d28-d30-hhs-cpgs
  - ref-d28-d30-hhs-security-rule
  - ref-d28-d30-hhs-breach-notification
  - ref-d28-d30-fda-cybersecurity
  - ref-d28-d30-cisa-healthcare
  - ref-d28-d30-nao-2017-wannacry
  - ref-d28-d30-ntia-sbom
  - ref-d28-d30-aspr-tracie-cybersecurity
  - ref-d28-d30-cms-emergency-preparedness
---
## Executive summary

Healthcare cybersecurity protects the confidentiality, integrity and availability of the information systems and connected devices on which modern care depends. Its distinctive feature is that failure is a patient-safety event, not only a data-protection event: when electronic health records, laboratory, pharmacy, imaging or communication systems are unavailable, clinicians work more slowly and with less information, procedures are postponed and patients may be diverted elsewhere. This article is strictly defensive and conceptual. It explains why healthcare is exposed, the main protective ideas (asset knowledge, identity management, network segmentation, device security, backup architecture, supplier risk management), and how organizations prepare for, respond to and recover from incidents while keeping care going. It contains no attack techniques, and every scenario is synthetic. For a stage-by-stage view see the [hospital cybersecurity incident workflow](/workflows/hospital-cybersecurity-incident); to explore how failures propagate, see the [infrastructure cascade simulation](/simulations/infrastructure-cascade) and the [infrastructure dependencies](/infrastructure) page.

## Plain-language explanation

A hospital runs on information. A nurse checks the computer to see which medicine is due. The laboratory sends results to the doctor's screen. The scanner sends images to a specialist. Pumps, monitors and analysers are all small computers on the hospital network.

If those systems stop, whether from a technical fault or because criminals have broken in and locked them, the hospital does not close, but everything becomes slower and riskier. Staff switch to paper. Results are carried by hand. Some patients are sent to other hospitals.

Cybersecurity in healthcare is the work of making that less likely and less damaging: knowing what is connected, making sure only the right people can log in, separating systems so a problem in one area cannot spread everywhere, keeping safe copies of data, checking suppliers, and practising what to do when computers are down, just as hospitals practise fire drills.

## Historical development

Early hospital systems were isolated departmental computers, and security meant locked rooms and passwords. In the United States the HIPAA Security Rule, in force since the mid-2000s, established baseline administrative, physical and technical safeguards for electronic protected health information [[ref-d28-d30-hhs-security-rule]], and the HITECH Act of 2009 added breach notification and extended obligations to business associates. For a decade attention centred on confidentiality: lost laptops and unauthorized record access.

Widespread adoption of electronic records and networked devices then made availability the dominant concern. In 2017 a global malware outbreak disrupted parts of England's National Health Service; the UK National Audit Office reported cancelled appointments and diverted patients and concluded that basic IT practices would have reduced the impact [[ref-d28-d30-nao-2017-wannacry]]. Subsequent years saw repeated, publicly reported disruptions of hospitals and of shared service providers, including a 2024 incident at a large US claims clearinghouse that interrupted payment flows for many providers. Policy responded: US law added medical device cybersecurity requirements in 2022, and HHS published voluntary sector performance goals in 2024 [[ref-d28-d30-fda-cybersecurity]] [[ref-d28-d30-hhs-cpgs]].

## Scientific and technical foundations

- **The CIA triad.** Confidentiality (only authorized disclosure), integrity (data and device behaviour are correct and unaltered) and availability (systems work when needed).
- **Risk management.** Risk is assessed as a combination of likelihood and impact across assets, threats and weaknesses, then treated by reducing, transferring, avoiding or accepting it.
- **Defence in depth.** Independent layers so that no single control failure is catastrophic.
- **Least privilege and zero trust.** Access decisions are made per request on the basis of verified identity, device state and need, rather than on network location [[ref-d28-d30-nist-sp800-207]].
- **Resilience engineering.** Assume some failures will occur and design to limit their spread and recover quickly; hospital systems behave as tightly coupled networks in which dependencies can cascade (see [network science](/technologies/network-science)).
- **Safety and security co-engineering.** For devices, security risks are analysed alongside safety risks under [ISO 14971](/regulations/iso-14971).

## Problems addressed

Healthcare's exposure has structural causes: thousands of heterogeneous systems and devices; equipment with lifetimes far longer than its software support; round-the-clock operation that leaves little maintenance time; a workforce that needs fast, shared access in emergencies; many remote connections to vendors, partners and patients; valuable, permanent personal data; and limited security budgets, especially in small and rural organizations. The problems to solve are preventing unauthorized access and disclosure, preventing corruption of data or device function, and above all preventing or shortening outages.

## How it works

A security programme is commonly organized using the six functions of the NIST Cybersecurity Framework 2.0 [[ref-d28-d30-nist-csf]]:

{{diagram:security-programme-functions}}

| Function | Healthcare meaning |
|---|---|
| Govern | Board-level accountability, policies, risk appetite, supplier oversight |
| Identify | Inventory of systems, devices, data flows and clinical dependencies; risk analysis |
| Protect | Identity and access control, segmentation, patching, encryption, training, backups |
| Detect | Monitoring of logs, endpoints and network behaviour for anomalies |
| Respond | Incident command, containment, communication, regulatory notification |
| Recover | Prioritized restoration, validation of data integrity, lessons learned |

**Identity management** gives each person a unique account, strong authentication (ideally multi-factor), role-based access, tightly controlled administrator accounts and audited emergency "break-glass" access. **Network segmentation** separates clinical devices, core servers, office computing, building systems and guest networks, allowing only required traffic. **Backup architecture** keeps multiple copies, including at least one that is offline or immutable, with restoration tested against recovery time and recovery point objectives [[ref-d28-d30-nist-sp800-34]]. **Supply chain risk management** assesses vendors before purchase, sets contractual security and notification terms, and uses software bills of materials to find affected components when a flaw is disclosed [[ref-d28-d30-ntia-sbom]]. The HHS 405(d) programme translates these ideas into practices scaled to small, medium and large organizations [[ref-d28-d30-hhs-405d]].

## Healthcare workflow

**How an incident interrupts care.** When core systems are unavailable, clinicians lose medication administration records, allergy lists, order entry with decision support, results delivery, imaging access, bed boards and often telephones or paging. Typical consequences are slower throughput, manual transcription with attendant error risk, postponed elective procedures, ambulance diversion and transfer of time-critical patients, and a later backlog when paper records must be entered and reconciled. Revenue cycle functions also stall, which strains finances well after clinical recovery.

The response sequence, detailed in the [incident workflow](/workflows/hospital-cybersecurity-incident), follows the lifecycle described by NIST: preparation; detection and analysis; containment, eradication and recovery; and post-incident learning [[ref-d28-d30-nist-incident-response]]. Hospitals run it through the same incident command structure used for other emergencies, with clinical leaders deciding what care can safely continue. Downtime procedures (pre-printed forms, read-only copies of key patient data, manual specimen labelling, runners, radios) keep care moving; US emergency-preparedness requirements expect an all-hazards approach to planning and exercises [[ref-d28-d30-cms-emergency-preparedness]] [[ref-d28-d30-aspr-tracie-cybersecurity]].

## Stakeholders

Inside a [hospital](/stakeholders/hospitals): the chief information security officer, IT operations, clinical engineering (healthcare technology management), privacy and compliance officers, emergency management, clinical leadership and every staff member. Outside: [medical device manufacturers](/stakeholders/medical-device-manufacturers), [EHR vendors](/stakeholders/ehr-vendors), [cloud providers](/stakeholders/healthcare-cloud-providers), [cybersecurity vendors](/stakeholders/healthcare-cybersecurity-vendors), [clearinghouses](/stakeholders/claims-clearinghouses), insurers that underwrite cyber risk, regulators such as [HHS](/stakeholders/hhs) and [FDA](/stakeholders/fda), national cybersecurity agencies [[ref-d28-d30-cisa-healthcare]], sector information-sharing organizations and law enforcement.

## Data inputs and outputs

Inputs: asset inventories, network flow records, authentication and audit logs, endpoint telemetry, vulnerability advisories, software bills of materials, supplier assessments and threat intelligence. Outputs: risk registers, alerts, incident records, access reviews, regulatory notifications and board reports.

## Algorithms and AI applications

[Anomaly detection](/technologies/anomaly-detection) and [machine learning](/technologies/machine-learning) are used defensively to profile normal behaviour of users and devices and flag deviations, to classify device types from passive network observation, to detect inappropriate record access, and to prioritize alerts. Medical devices are good candidates for behavioural baselining because their communication patterns are narrow and repetitive. Limitations are false positives, drift and the need for skilled analysts. Clinical AI systems are themselves assets needing protection of their data, models and integrations (see [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance)).

## Software architecture

Common building blocks are identity providers with single sign-on, privileged access management, endpoint protection, centralized log analysis, network access control, email and web filtering, vulnerability management and backup platforms. Application integration uses standards-based authorization such as [SMART on FHIR](/standards/smart-on-fhir), built on OAuth 2.0, for [API access](/domains/healthcare-interoperability/healthcare-api-infrastructure). Cloud hosting shifts some responsibilities to providers under a shared-responsibility model (see [healthcare cloud platforms](/domains/healthcare-cloud-and-computing/healthcare-cloud-platforms)).

## Hardware and physical infrastructure

Physical elements include segmented switching and firewalls, redundant data centres or cloud regions, offline or immutable backup storage, badge readers at shared workstations, secured equipment rooms and backup power. Cyber resilience interacts with other dependencies such as electricity, cooling, telecommunications and water, as mapped on the [/infrastructure](/infrastructure) page.

## Interoperability standards

Exchange standards such as [HL7 v2](/standards/hl7-v2) and [DICOM](/standards/dicom) were designed for trusted internal networks, so transport encryption and node authentication are added through profiles and configuration. [HL7 FHIR](/standards/hl7-fhir) APIs rely on TLS and OAuth-based authorization. Security-specific standards include [ISO/IEC 27001](/regulations/iso-27001) for management systems and [IEC 81001-5-1](/regulations/iec-81001-5-1) for health software lifecycle security.

## Representative companies and institutions

Representative, non-exhaustive examples: [Claroty](/companies/claroty), [Armis](/companies/armis), [Cynerio](/companies/cynerio), [Asimily](/companies/asimily) and [Ordr](/companies/ordr) work on visibility and protection of connected devices; [MedCrypt](/companies/medcrypt) on security for device manufacturers; [Imprivata](/companies/imprivata) on clinical identity and access; [Censinet](/companies/censinet) on third-party risk; and [Fortified Health Security](/companies/fortified-health-security) on managed security services. Public institutions include NIST, CISA and the HHS 405(d) programme.

## Public datasets

Open data are limited by design. The HHS Office for Civil Rights publishes a list of reported breaches affecting 500 or more individuals, and FDA publishes device recalls and safety communications (see [FDA device databases](/data-sources)). Detailed incident data are rarely public.

## Regulatory considerations

US: the [HIPAA Security Rule](/regulations/hipaa-security-rule) (regulation) requires risk analysis and safeguards, with NIST offering an implementation resource guide [[ref-d28-d30-nist-sp800-66r2]]; the [Breach Notification Rule](/regulations/hipaa-breach-notification-rule) requires notice to individuals and HHS [[ref-d28-d30-hhs-breach-notification]]; [FDA device cybersecurity](/regulations/fda-device-cybersecurity) provisions apply to manufacturers. As of 2025, HHS had proposed revisions to the Security Rule and federal critical-infrastructure incident-reporting rules were in development; readers should check current status. The [NIST CSF](/regulations/nist-csf) and HHS performance goals are voluntary. In the EU, the [GDPR](/regulations/gdpr) governs personal data. This is educational content, not legal advice.

## Privacy and cybersecurity risks

Security monitoring itself processes sensitive data, such as staff activity and patient record access logs, and needs governance. Emergency access mechanisms can be misused if not audited. Controls that slow clinicians encourage unsafe workarounds such as shared passwords, so usability is a security property.

## Limitations

No programme eliminates risk. Compliance does not equal security. Legacy devices may be unpatchable for years. Detection tools produce noise. Paper downtime is workable for hours or days but degrades safety and capacity over weeks.

## Implementation challenges

Incomplete inventories, competition for capital with clinical needs, shortages of skilled staff, clinical resistance to friction, maintenance windows that conflict with 24-hour operations, vendor-controlled systems that the hospital may not modify, and mergers that join dissimilar networks.

## Economic and business considerations

Security spending is insurance-like: benefits are avoided losses that are hard to measure. Incident costs include recovery, lost revenue, notification, legal exposure and reputational harm. Cyber insurers increasingly require specific controls. Concentration in a few shared vendors creates sector-wide risk that individual organizations cannot manage alone, which is one rationale for public policy and for shared services for small providers.

## Research opportunities and future developments

Measuring the effect of outages on patient outcomes; modelling cascades across interdependent clinical systems; secure-by-design medical devices and safe remote updating; usable authentication for clinical settings; [privacy-preserving computation](/technologies/privacy-preserving-computation); resilience metrics; and assurance of AI systems.

## Practical example

Hypothetical example: at 02:10 the fictional "Lakeside Regional Hospital" detects unusual behaviour on several office workstations. The on-call security lead activates the incident plan; network zones are isolated as a precaution and the record system is taken offline. The emergency department opens its downtime kit, prints the latest census from a read-only copy, and switches to paper orders; the laboratory telephones critical results. Incident command pauses elective surgery for the day and arranges for stroke patients to be redirected to a neighbouring hospital. Over the next days systems are rebuilt and restored from isolated backups in a clinically agreed order (pharmacy and laboratory first), paper records are back-entered and checked, and regulators are notified as required. A review afterwards leads to more frequent restoration tests and refreshed downtime training. All details are synthetic.
