---
id: d30-s1
summary: HIPAA compliance is the ongoing programme by which US covered entities and business associates meet the Privacy, Security and Breach Notification Rules that govern protected health information.
technologyIds: [tech-anomaly-detection, tech-natural-language-processing, tech-privacy-preserving-computation, tech-machine-learning]
relatedSubdomainIds: [d30-s4, d30-s3, d29-s4, d29-s3, d29-s2, d16-s4, d17-s5, d18-s5, d23-s3, d24-s1]
keyTerms:
  - term: Covered entity
    definition: Under HIPAA, a health plan, a healthcare clearinghouse, or a healthcare provider that conducts certain standard transactions electronically.
  - term: Business associate agreement (BAA)
    definition: A contract required by HIPAA in which a vendor handling protected health information for a covered entity commits to safeguard it and report breaches.
  - term: Risk analysis
    definition: The HIPAA Security Rule requirement to assess potential risks and vulnerabilities to the confidentiality, integrity and availability of electronic protected health information.
  - term: Addressable implementation specification
    definition: A Security Rule specification that an entity must implement if reasonable and appropriate, or else document why not and adopt an equivalent alternative.
  - term: Right of access
    definition: An individual's right under the HIPAA Privacy Rule to inspect and obtain a copy of their health information held in a designated record set.
referenceIds:
  - ref-d28-d30-hhs-hipaa
  - ref-d28-d30-hhs-privacy-rule
  - ref-d28-d30-hhs-security-rule
  - ref-d28-d30-hhs-breach-notification
  - ref-d28-d30-ecfr-45-cfr-164
  - ref-d28-d30-nist-sp800-66r2
  - ref-d28-d30-hhs-ocr-audit
  - ref-d28-d30-hhs-deidentification
reviewStatus: ai-drafted-unreviewed
---
## Overview

The Health Insurance Portability and Accountability Act of 1996 (HIPAA) is a US federal statute. Its "administrative simplification" provisions led the Department of Health and Human Services (HHS) to issue regulations: the [Privacy Rule](/regulations/hipaa-privacy-rule), the [Security Rule](/regulations/hipaa-security-rule), the [Breach Notification Rule](/regulations/hipaa-breach-notification-rule) (added following the [HITECH Act](/regulations/hitech-act)) and rules on standard transactions and code sets ([CMS administrative simplification](/regulations/cms-administrative-simplification)). The privacy and security regulations are codified at 45 CFR Parts 160 and 164 [[ref-d28-d30-ecfr-45-cfr-164]] and enforced by the HHS Office for Civil Rights (OCR) [[ref-d28-d30-hhs-hipaa]]. HIPAA is US-specific, and it does not cover all health data: it applies to defined entity types, not to information as such. This article is educational and not legal advice.

## Plain-language explanation

HIPAA sets ground rules for how doctors, hospitals, insurers and the companies that work for them handle your health information. It says when they may use or share it without asking you (for example to treat you or get paid), when they need your written permission, what rights you have (such as getting a copy of your records), what protections they must put around electronic records, and what they must do if information is exposed. A fitness app you download yourself is usually not covered by HIPAA, even though it holds health data; other laws may apply to it.

## How it works

**Who is covered.** Covered entities (health plans, clearinghouses and providers that conduct standard electronic transactions) and their business associates, meaning vendors that create, receive, maintain or transmit protected health information (PHI) on their behalf.

**Privacy Rule.** Permits use and disclosure for treatment, payment and healthcare operations and for specified public-interest purposes; requires authorization for most other uses; applies a "minimum necessary" standard to many disclosures; requires a notice of privacy practices; and grants individuals rights including access and requesting amendment [[ref-d28-d30-hhs-privacy-rule]]. It defines two de-identification methods, Safe Harbor and Expert Determination [[ref-d28-d30-hhs-deidentification]].

**Security Rule.** Applies to electronic PHI and requires administrative, physical and technical safeguards. It is deliberately flexible and technology-neutral: entities perform a risk analysis and implement "required" specifications, and "addressable" ones where reasonable and appropriate [[ref-d28-d30-hhs-security-rule]]. As of 2025 HHS had proposed revisions to the Security Rule; readers should check its current status.

**Breach Notification Rule.** An impermissible use or disclosure of unsecured PHI is presumed to be a breach unless a documented risk assessment shows a low probability of compromise. Affected individuals must be notified without unreasonable delay and within 60 days of discovery; HHS, and in larger breaches the media, must also be notified [[ref-d28-d30-hhs-breach-notification]].

**A compliance programme** turns this into routine work: designate privacy and security officials; inventory PHI and systems; perform and update the risk analysis; adopt policies; train the workforce; execute BAAs; manage access; log and review activity; handle patient requests; investigate incidents; apply sanctions; and keep documentation.

## Workflow and stakeholders

Privacy and security officers lead, with IT, health information management, legal, procurement and every workforce member involved. [Patients](/stakeholders/patients-and-caregivers) exercise rights and file complaints. OCR investigates complaints and breach reports, conducts periodic audits and can impose corrective action plans and civil money penalties [[ref-d28-d30-hhs-ocr-audit]]; state attorneys general may also enforce. [EHR vendors](/stakeholders/ehr-vendors), [cloud providers](/stakeholders/healthcare-cloud-providers) and [clearinghouses](/stakeholders/claims-clearinghouses) commonly act as business associates.

## Data, algorithms and AI

Compliance generates and consumes data: access logs, disclosure records, training records, risk registers. [Anomaly detection](/technologies/anomaly-detection) on audit logs helps find inappropriate access; [natural language processing](/technologies/natural-language-processing) supports de-identification of free text and review of contracts for required terms. Use of PHI to train or run AI systems must fit a permitted purpose or be authorized or de-identified, and sending PHI to an external AI service generally requires a BAA; see [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance).

## Standards and infrastructure

The Security Rule names no specific technologies. NIST publishes a resource guide that links its requirements to practical activities and to the [NIST Cybersecurity Framework](/regulations/nist-csf) [[ref-d28-d30-nist-sp800-66r2]]; this is a voluntary aid, not a regulation. Patient access increasingly runs through [HL7 FHIR](/standards/hl7-fhir) APIs with [SMART on FHIR](/standards/smart-on-fhir) authorization required by health IT certification and [CMS interoperability rules](/regulations/cms-interoperability-rules). Third-party certifications and attestations are market tools; none is an official HIPAA certification, because HHS does not certify compliance.

## Regulation, privacy and risk

HIPAA interacts with other law. Stricter state privacy laws are not pre-empted. Substance use disorder treatment records have additional federal protections. Research uses also engage the [Common Rule](/regulations/common-rule). [Information blocking](/regulations/information-blocking) rules penalize unreasonable refusal to share electronic health information, so entities must balance protection with required access. Organizations operating in Europe face the [GDPR](/regulations/gdpr), which differs in scope and concepts. Common enforcement themes reported by OCR include absent or outdated risk analyses and failures to give individuals timely access.

## Limitations and challenges

- Coverage gaps: consumer apps and many data brokers fall outside HIPAA.
- Flexibility creates uncertainty about what is "reasonable and appropriate".
- De-identified data can carry residual re-identification risk.
- Small practices lack dedicated compliance staff.
- Paper compliance (policies without practice) is a recurring failure.

## Economics and adoption

Costs include staff, tools, training, assessments and breach response; penalties scale with culpability. Vendors treat readiness to sign BAAs and to evidence security as a condition of market entry. Efficient compliance comes from building privacy and security into systems (see [patient data protection](/domains/healthcare-cybersecurity/patient-data-protection)) rather than adding it afterwards.

## Research directions

Quantifying re-identification risk, computable consent and disclosure rules, automated evidence collection, and policy research on protecting health data outside HIPAA's scope.

## Practical example

Hypothetical example: a fictional five-clinician practice, "Willow Family Medicine", plans to adopt a cloud transcription service. Its privacy officer confirms the vendor will handle PHI, obtains a signed BAA, adds the service to the risk analysis, limits which staff can use it, updates the training module, and documents the decision. Six months later a mis-addressed email exposes one patient's summary; the practice performs the breach risk assessment, notifies the patient and logs the incident for annual reporting. All details are synthetic and not legal advice.
