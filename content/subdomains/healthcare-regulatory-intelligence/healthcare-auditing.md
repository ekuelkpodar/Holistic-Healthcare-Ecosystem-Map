---
id: d30-s4
summary: Healthcare auditing is the independent, evidence-based examination of whether clinical, billing, privacy, security and quality-system activities conform to legal requirements, standards, contracts and an organization's own policies.
technologyIds: [tech-anomaly-detection, tech-machine-learning, tech-natural-language-processing, tech-large-language-models, tech-knowledge-graphs]
relatedSubdomainIds: [d30-s1, d30-s5, d30-s3, d30-s2, d23-s2, d23-s4, d24-s4, d24-s5, d08-s5, d29-s4, d16-s1]
keyTerms:
  - term: Compliance programme
    definition: An organization's structured system of oversight, policies, training, reporting channels, auditing and corrective action intended to prevent and detect violations.
  - term: Audit trail
    definition: A chronological record of who did what and when in an information system, used to reconstruct events and verify appropriate use.
  - term: Corrective and preventive action (CAPA)
    definition: A quality-system process for investigating a problem's root cause, fixing it and preventing its recurrence, with documented verification.
  - term: Clinical audit
    definition: A quality-improvement cycle that measures care against explicit criteria, implements change and re-measures to confirm improvement.
  - term: Overpayment
    definition: A payment a provider received from a payer to which it was not entitled, for example because a service was coded incorrectly or not documented.
referenceIds:
  - ref-d28-d30-oig-compliance-guidance
  - ref-d28-d30-hhs-ocr-audit
  - ref-d28-d30-cms-recovery-audit
  - ref-d28-d30-cms-quality-measures
  - ref-d28-d30-hhs-security-rule
reviewStatus: ai-drafted-unreviewed
---
## Overview

Auditing is how an organization, or an outside body, checks that what should be happening is in fact happening. In healthcare the term covers several distinct activities: **compliance audits** of billing and coding, **privacy and security audits** of access to patient information, **clinical audits** of care against guidelines, **quality-system audits** of manufacturers, **accreditation surveys** of facilities, and **financial and IT audits**. Each has a different criterion (a regulation, a standard, a contract or an internal policy), a different auditor and different consequences. Distinguishing the criterion in use is the first step in understanding any audit finding. This article is educational, not legal advice.

## Plain-language explanation

An audit is a careful second look. Someone independent takes a sample of the work (bills sent, records opened, patients treated, products made), compares it with the rules, and writes down where the two do not match. Good auditing is less about catching individuals and more about finding weak processes early so they can be fixed before patients are harmed or money has to be paid back.

## How it works

The generic cycle:

1. **Plan.** Choose topics by risk, such as high-volume services, new regulations, prior findings or data outliers, and define criteria and scope.
2. **Sample.** Select records randomly, by statistical design or by targeted risk indicators.
3. **Test.** Compare evidence with criteria: does the documentation support the billed code? Was the record access linked to a care relationship? Was the procedure followed?
4. **Report.** Document findings, error rates and root causes.
5. **Correct.** Repay overpayments where required, retrain, fix systems, apply CAPA.
6. **Follow up.** Re-audit to confirm the fix worked.

**Main audit types.**

- *Coding and billing.* Internal teams and payers compare claims with clinical documentation (see [automated medical coding](/domains/revenue-cycle-management/automated-medical-coding) and [denial management](/domains/revenue-cycle-management/denial-management)). In US Medicare, contractors including recovery auditors review claims after payment to identify improper payments [[ref-d28-d30-cms-recovery-audit]]. [Risk adjustment](/domains/health-insurance-technology/risk-adjustment) submissions by health plans are audited against medical records.
- *Privacy and security.* The [HIPAA Security Rule](/regulations/hipaa-security-rule) requires audit controls and regular review of information system activity [[ref-d28-d30-hhs-security-rule]]; the HHS Office for Civil Rights runs its own audit programme [[ref-d28-d30-hhs-ocr-audit]].
- *Clinical quality.* Audit-and-feedback cycles and externally reported quality measures [[ref-d28-d30-cms-quality-measures]]; see [documentation quality](/domains/clinical-documentation/documentation-quality).
- *Quality systems.* Manufacturers undergo internal audits, supplier audits, certification audits to [ISO 13485](/regulations/iso-13485) and regulatory inspections under the [QMSR](/regulations/fda-qmsr).
- *Research.* Monitoring and audits against [good clinical practice](/regulations/ich-e6-gcp) and review-board requirements.
- *Accreditation.* Periodic surveys by accrediting bodies against their standards.

## Workflow and stakeholders

Compliance officers, internal auditors, coders, health information management staff, privacy and security officers and quality managers conduct internal work and report to a compliance committee and the board. External auditors include payers and their contractors, [CMS](/stakeholders/cms), [HHS](/stakeholders/hhs) components, [FDA](/stakeholders/fda), state agencies, accreditors, certification bodies and independent accounting firms. The HHS Office of Inspector General's voluntary guidance describes auditing and monitoring as one of the core elements of an effective compliance programme [[ref-d28-d30-oig-compliance-guidance]].

## Data, algorithms and AI

Audit data include claims, clinical documentation, system audit trails, policies, training records and prior findings. Analytics shift auditing from small random samples toward risk-based and continuous monitoring: [anomaly detection](/technologies/anomaly-detection) compares providers' billing patterns with peers; rules and [machine learning](/technologies/machine-learning) flag record accesses without an evident care relationship; [natural language processing](/technologies/natural-language-processing) and [large language models](/technologies/large-language-models) check whether note content supports assigned codes. The same methods underpin payer [fraud detection](/domains/health-insurance-technology/fraud-detection). An outlier is a reason to look, not a finding: legitimate differences in case mix explain many anomalies, and AI-assisted determinations need human review and an explainable basis. AI systems are themselves becoming audit subjects (see [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance)).

## Standards and infrastructure

Audit trails depend on systems logging consistently; [HL7 FHIR](/standards/hl7-fhir) defines AuditEvent and Provenance resources for this purpose. Coding audits rely on code-set rules for [ICD-10-CM](/standards/icd-10-cm), [CPT](/standards/cpt) and [HCPCS](/standards/hcpcs). Management-system standards such as [ISO/IEC 27001](/regulations/iso-27001) require internal audit as part of the system itself. Independent attestations and certifications are voluntary market instruments rather than regulatory approvals.

## Regulation, privacy and risk

In the US, knowingly submitting false claims to federal programmes can lead to substantial liability, and identified overpayments must be reported and returned within defined periods, which gives audits legal weight. Audit work products may be sensitive, and how they are handled can affect legal privilege, so organizations involve counsel. Auditors see large amounts of patient information and must themselves follow the [Privacy Rule](/regulations/hipaa-privacy-rule)'s limits. Audit criteria differ by payer and jurisdiction.

## Limitations and challenges

- Samples can miss rare but serious problems.
- Audits measure documentation, which may not reflect the care actually given.
- Excessive external auditing adds administrative burden and provider appeals.
- Findings without follow-through change nothing.
- Auditor independence can be compromised by reporting lines.

## Economics and adoption

Internal auditing is a cost centre justified by avoided repayments, penalties and harm. Some external audit contractors have been paid in relation to amounts recovered, which has been debated for its incentives. Automation lowers per-record cost and enables broader coverage, though it also increases the volume of flagged items requiring review.

## Research directions

Continuous-assurance methods, statistically valid sampling for extrapolation, fairness and accuracy of automated audit flags, standardized audit logs across systems, and methods for auditing AI models.

## Practical example

Hypothetical example: the compliance team at the fictional "Pinecrest Medical Group" sees that one clinic bills high-level visit codes far more often than its peers. It samples forty notes; coders find documentation supports the code in most cases because the clinic sees complex referrals, but six notes fall short. The group refunds those claims, gives targeted education, and re-audits in ninety days. All details are synthetic.
