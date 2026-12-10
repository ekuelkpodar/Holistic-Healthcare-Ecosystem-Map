---
id: d29-s4
summary: Patient data protection is the set of technical and organizational safeguards that keep health information confidential, accurate and appropriately available throughout its life, from collection and clinical use to sharing, research and disposal.
technologyIds: [tech-privacy-preserving-computation, tech-federated-learning, tech-anomaly-detection, tech-machine-learning, tech-natural-language-processing]
relatedSubdomainIds: [d29-s3, d29-s2, d30-s1, d30-s4, d18-s5, d18-s4, d20-s5, d16-s4, d17-s5, d17-s1]
keyTerms:
  - term: Protected health information (PHI)
    definition: Under US HIPAA, individually identifiable health information held or transmitted by a covered entity or its business associate, in any form.
  - term: De-identification
    definition: Removing or transforming identifying information so that data cannot reasonably be linked to an individual; HIPAA defines Safe Harbor and Expert Determination methods.
  - term: Encryption at rest
    definition: Storing data in an encoded form so that it is unreadable without the decryption key, protecting it if storage media or files are obtained.
  - term: Data loss prevention (DLP)
    definition: Tools and policies that detect and block sensitive data from leaving approved systems through email, uploads, printing or removable media.
  - term: Minimum necessary
    definition: The HIPAA principle that uses and disclosures of health information should be limited to what is needed for the purpose, with certain exceptions such as treatment.
referenceIds:
  - ref-d28-d30-hhs-security-rule
  - ref-d28-d30-hhs-privacy-rule
  - ref-d28-d30-hhs-breach-notification
  - ref-d28-d30-hhs-deidentification
  - ref-d28-d30-hhs-ocr-breach-portal
  - ref-d28-d30-nist-sp800-66r2
reviewStatus: ai-drafted-unreviewed
---
## Overview

Health information is unusually sensitive, unusually persistent (a diagnosis cannot be changed like a password) and unusually widely shared: a single hospital stay touches clinicians, laboratories, pharmacies, insurers, registries and often researchers. Patient data protection aims to let that legitimate flow happen while preventing unauthorized access, alteration or loss. It joins security engineering with privacy law, which in the United States centres on HIPAA and is discussed further under [HIPAA compliance](/domains/healthcare-regulatory-intelligence/hipaa-compliance).

## Plain-language explanation

Your medical record contains things you might not tell your closest friends. You expect your nurse to see it, your insurer to see the parts needed to pay the bill, and nobody else to browse it out of curiosity. You also expect it to be correct and to be there when an emergency doctor needs it. Protecting patient data means building systems and habits that meet all three expectations: private, accurate and available.

## How it works

Protection follows the data lifecycle.

1. **Know and classify.** Map where patient data live (record systems, imaging archives, data warehouses, devices, backups, email, vendor systems) and how they flow.
2. **Control access.** Unique identities, role-based permissions, extra protection for specially sensitive records, and patient-facing access through [portals](/domains/electronic-health-records/patient-portals).
3. **Protect in storage and transit.** Encryption at rest and in transit with sound key management; secure configuration of databases and cloud storage.
4. **Monitor use.** Audit logs record who viewed or changed what; analytics flag inappropriate access, such as viewing a record with no care relationship.
5. **Share deliberately.** Disclosures to partners occur under agreements and through authorized interfaces; apps obtain scoped, patient-authorized access.
6. **Minimize for secondary use.** Analytics and research use de-identified, limited or [synthetic data](/domains/healthcare-data-engineering/synthetic-healthcare-data) where possible.
7. **Retain and dispose.** Keep records for required periods, then destroy media securely.
8. **Respond.** Assess suspected incidents and notify affected people and authorities when required.

{{diagram:fhir-exchange}}

## Workflow and stakeholders

Privacy officers, security teams, health information management staff and data governance committees set and enforce rules; clinicians and administrative staff apply them daily. [Patients](/stakeholders/patients-and-caregivers) hold rights of access and, in many jurisdictions, rights to request corrections and an accounting of disclosures. Vendors that handle data for a provider act as business associates in US terms. Regulators, in the US the [HHS](/stakeholders/hhs) Office for Civil Rights, investigate complaints and breaches.

## Data, algorithms and AI

- **Access-pattern analytics.** [Anomaly detection](/technologies/anomaly-detection) on audit logs finds unusual viewing, though explanations require human review.
- **De-identification.** HIPAA describes two routes: Safe Harbor, which removes 18 specified categories of identifiers, and Expert Determination, in which a qualified expert concludes that re-identification risk is very small [[ref-d28-d30-hhs-deidentification]]. [Natural language processing](/technologies/natural-language-processing) helps find identifiers in free text, imperfectly.
- **Privacy-enhancing technologies.** [Privacy-preserving computation](/technologies/privacy-preserving-computation), including differential privacy and secure multiparty computation, and [federated learning](/domains/healthcare-cloud-and-computing/federated-learning) reduce the need to pool raw data, at some cost in complexity and accuracy.
- **AI-specific issues.** Data sent to external AI services, and models that may memorize training records, are newer exposure points that need contractual and technical controls.

## Standards and infrastructure

[HL7 FHIR](/standards/hl7-fhir) defines security labels, Consent, AuditEvent and Provenance resources; [SMART on FHIR](/standards/smart-on-fhir) provides scoped authorization for apps. [DICOM](/standards/dicom) specifies de-identification profiles for images, which can contain identifiers in both metadata and pixels. Infrastructure includes key management services, logging platforms and secure data enclaves for research (see [clinical data warehouses](/domains/healthcare-data-engineering/clinical-data-warehouses)).

## Regulation, privacy and risk

In the US, the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) governs permitted uses and disclosures [[ref-d28-d30-hhs-privacy-rule]], the [Security Rule](/regulations/hipaa-security-rule) requires safeguards for electronic PHI [[ref-d28-d30-hhs-security-rule]], and the [Breach Notification Rule](/regulations/hipaa-breach-notification-rule) requires notifying affected individuals without unreasonable delay and no later than 60 days after discovery, with larger breaches also reported promptly to HHS and listed publicly [[ref-d28-d30-hhs-breach-notification]] [[ref-d28-d30-hhs-ocr-breach-portal]]. HIPAA covers specific entity types; health data held by many consumer apps fall under other laws. The EU's [GDPR](/regulations/gdpr) treats health data as a special category. [Information blocking](/regulations/information-blocking) rules add a counterweight: privacy and security must not be used as a pretext to withhold data improperly. This is educational, not legal advice.

## Limitations and challenges

- De-identified data can sometimes be re-identified when combined with other sources.
- Insider misuse is hard to distinguish from legitimate broad clinical access.
- Data sprawl into spreadsheets, email and shadow systems defeats central controls.
- Encryption protects against some threats but not against misuse of valid credentials.

## Economics and adoption

Breach costs include notification, credit monitoring, investigation, penalties and loss of trust. Good data governance also has positive value, enabling research partnerships and analytics that would otherwise be too risky. NIST provides a resource guide that maps Security Rule requirements to practical activities [[ref-d28-d30-nist-sp800-66r2]].

## Research directions

Quantitative re-identification risk measurement, practical differential privacy for clinical analytics, fine-grained computable consent, privacy auditing of machine-learning models, and usable patient control over sharing.

## Practical example

Hypothetical example: audit analytics at the fictional "Cedar Valley Clinic" flag that one employee opened the records of twelve patients with whom she had no scheduled interaction, all of whom live on her own street. The privacy officer investigates, confirms the access was not work-related, applies the sanctions policy, assesses the event under breach rules and notifies the affected patients. Access rules for that role are narrowed. All details are synthetic.
