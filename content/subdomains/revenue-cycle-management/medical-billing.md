---
id: d23-s1
summary: The US process of turning documented services into charges, claims and patient statements, covering charge capture, claim forms, fee schedules, patient responsibility and collections.
technologyIds: [tech-machine-learning, tech-natural-language-processing, tech-agentic-ai, tech-anomaly-detection]
relatedSubdomainIds: [d23-s2, d23-s3, d23-s4, d23-s5, d24-s1, d24-s2, d16-s4, d08-s5, d30-s4]
keyTerms:
  - term: Charge capture
    definition: The process of recording every billable service, supply and drug delivered during an encounter so that it appears on the patient's account and can be included on a claim.
  - term: Superbill
    definition: An itemized encounter form, now usually electronic, on which a clinician indicates the services performed and diagnoses addressed, serving as the source for professional claim creation.
  - term: Guarantor
    definition: The person financially responsible for a patient's account, who may differ from the patient, for example a parent of a minor, and to whom statements are addressed.
  - term: Balance billing
    definition: Billing a patient for the difference between a provider's charge and the plan's allowed amount; it is generally prohibited by contract for in-network care and restricted by law in some out-of-network situations.
  - term: Coordination of benefits
    definition: The rules that determine the order in which two or more health plans covering the same person pay a claim, so that combined payments do not exceed the allowed expense.
referenceIds: [ref-d22-d24-cms-administrative-simplification, ref-d22-d24-cms-no-surprises, ref-d22-d24-tseng-2018-billing-costs, ref-d22-d24-ama-cpt, ref-d22-d24-healthcare-gov-glossary]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Medical billing is the set of activities that convert care already delivered into requests for payment, first to insurers and then to patients. It is the operational core of [revenue cycle management](/domains/revenue-cycle-management). **The description here is US-specific**: other countries with single-payer or global-budget systems have far simpler provider billing. Billing is distinct from coding, which assigns the codes (see [automated medical coding](/domains/revenue-cycle-management/automated-medical-coding)); billers assemble, submit, follow up and collect.

## Plain-language explanation

After a visit, the clinic adds up what was done, sends the list to your insurance company, waits for the insurer to say how much it will pay and how much is your share, and then sends you a statement for your share. Hospitals often send two bills for one visit: one from the hospital for the room, equipment and staff, and one from the doctor for professional work. The "price" on the bill is a list price; insurers pay a lower contracted amount, and the difference is written off, not charged to you, when the provider is in your plan's network.

## How it works

**Two claim types.** Professional services are billed on the CMS-1500 form or its electronic equivalent, the 837P; facility services on the UB-04 or 837I [[ref-d22-d24-cms-administrative-simplification]]. Professional lines carry CPT or HCPCS codes with modifiers, units and diagnosis pointers linking each service to the diagnosis that justifies it [[ref-d22-d24-ama-cpt]]. Institutional claims add revenue codes, condition and occurrence codes, and for inpatients the ICD-10-PCS procedures that drive DRG assignment.

**Charges.** Hospitals price services from a chargemaster; physician practices use a fee schedule. Charges are deliberately set above any payer's allowed amount, because payers pay the lesser of charge or allowed.

**Payer billing.** Claims are scrubbed and submitted (see [claims processing](/domains/revenue-cycle-management/claims-processing)). If the patient has two plans, the primary is billed first and the secondary receives the claim with the primary's payment information.

**Patient billing.** After remittance, the patient's deductible, copayment and coinsurance become the patient balance [[ref-d22-d24-healthcare-gov-glossary]]. Providers issue statements, offer payment plans, screen for financial assistance (nonprofit hospitals in the US must maintain financial assistance policies under federal tax law), and may eventually refer unpaid accounts to collection agencies.

## Workflow and stakeholders

Front-desk staff collect copayments and verify coverage ([insurance eligibility](/domains/health-insurance-technology/insurance-eligibility)). Charge-entry staff and clinicians capture services. Billers work claim edits and payer follow-up queues. Patient financial counselors handle estimates and assistance. Many organizations outsource parts of this to [revenue cycle management companies](/stakeholders/revenue-cycle-management-companies). [Patients and caregivers](/stakeholders/patients-and-caregivers) interact mainly through statements and [patient portals](/domains/electronic-health-records/patient-portals).

## Data, algorithms and AI

Billing systems are rule-driven: edits check required fields, code validity, modifier logic and payer-specific rules. [Machine learning](/technologies/machine-learning) is applied to find missed charges by comparing documentation and orders against billed items, to predict a patient's likelihood of paying so that outreach or assistance can be targeted, and to generate cost estimates. [Agentic AI](/technologies/agentic-ai) and robotic process automation log into payer portals to check claim status. Propensity-to-pay scoring raises fairness questions, since it can steer different collection treatment toward different groups; such models are operational tools whose equity effects are not well studied.

## Standards and infrastructure

Electronic claims use the [X12 837](/standards/x12-837); remittances the [X12 835](/standards/x12-835); eligibility the [X12 270/271](/standards/x12-270-271). Codes come from [ICD-10-CM](/standards/icd-10-cm), [CPT](/standards/cpt) and [HCPCS](/standards/hcpcs). The practice-management or patient-accounting system is usually part of the [EHR platform](/domains/electronic-health-records/ehr-platforms).

## Regulation, privacy and risk

Billing data are protected health information under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule). The federal No Surprises Act (effective 2022) protects patients from most balance bills for emergency care and for certain out-of-network clinicians at in-network facilities, and gives uninsured or self-pay patients a right to a good-faith estimate [[ref-d22-d24-cms-no-surprises]]. Knowingly billing for services not rendered or not documented can violate the federal False Claims Act. Rules on medical debt collection and credit reporting vary by state and have been changing; check current sources.

## Limitations and challenges

Bills are hard for patients to understand, list prices bear little relation to payments, and facility and professional bills arrive separately. Rules differ by payer and product. Administrative cost is substantial: one study estimated billing and insurance-related costs of roughly $20 for a primary care visit and $215 for an inpatient surgical procedure at one academic system [[ref-d22-d24-tseng-2018-billing-costs]].

## Economics and adoption

Growth in high-deductible plans has made patients a larger source of provider revenue, which is slower and less certain to collect than payer revenue. This drives investment in up-front estimates, point-of-service collection and digital payment tools from vendors such as [Cedar](/companies/cedar) and [Experian Health](/companies/experian-health) (representative examples).

## Research directions

Accurate real-time patient cost estimation, plain-language and consolidated billing, evaluation of the equity effects of collection analytics, and measurement of how billing complexity affects care-seeking.

## Practical example

Hypothetical example: "Alex Demo", an invented patient with a plan that has a $1,000 deductible (of which $900 is already met) and 20% coinsurance, has an outpatient procedure at a fictional in-network surgery center. The center bills $4,000; the plan's allowed amount is $2,500. The contractual adjustment is $1,500. Alex owes the remaining $100 of deductible plus 20% of the next $2,400 ($480), for $580; the plan pays $1,920. The statement shows charge, adjustment, insurer payment and patient balance as four separate lines. All amounts are synthetic.
