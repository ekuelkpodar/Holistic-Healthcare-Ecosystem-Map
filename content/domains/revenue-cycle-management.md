---
id: d23
referenceIds:
  - ref-d22-d24-cms-administrative-simplification
  - ref-d22-d24-x12-org
  - ref-d22-d24-caqh-core-operating-rules
  - ref-d22-d24-cdc-nchs-icd-10-cm
  - ref-d22-d24-cms-icd-10
  - ref-d22-d24-ama-cpt
  - ref-d22-d24-cms-hcpcs
  - ref-d22-d24-cms-ms-drg
  - ref-d22-d24-fetter-1980-drg
  - ref-d22-d24-cms-ncci
  - ref-d22-d24-cms-medicare-ffs-appeals
  - ref-d22-d24-cms-no-surprises
  - ref-d22-d24-tseng-2018-billing-costs
  - ref-d22-d24-hhs-change-healthcare-incident
---
## Executive summary

Revenue cycle management (RCM) is the end-to-end process by which a healthcare provider gets paid for a patient encounter. **This article describes the United States**, where care is financed by many public and private payers, each with its own coverage rules and contracts; the code sets, transactions and regulations named here (ICD-10-CM, CPT, HCPCS, MS-DRGs, X12, HIPAA, Medicare and Medicaid) are US-specific unless stated otherwise. The cycle runs from scheduling and registration, through insurance eligibility verification, clinical documentation, coding and charge capture, to claim submission via a clearinghouse, payer adjudication, remittance, and collection of the patient's share. Each handoff is a point where information can be lost, which is why claims are rejected or denied and why a large administrative workforce and software industry exist around the process. The stage-by-stage view is the [insurance claims lifecycle workflow](/workflows/insurance-claims-lifecycle); the [claims cash-flow simulation](/simulations/claims-cash-flow) shows how denial rates and payment lags affect a provider's cash.

{{diagram:revenue-cycle}}

## Plain-language explanation

When you visit a doctor in the US, the clinic usually does not know exactly what it will be paid, and you usually do not pay the full amount at the desk. Instead, the clinic checks your insurance, treats you, writes down what was wrong and what was done, translates that into standard codes, and sends a bill (a "claim") to your insurer. The insurer checks the claim against your plan's rules and its contract with the clinic, decides how much is "allowed", pays its part, and tells the clinic how much you owe. The clinic then bills you for that remainder. If any detail is wrong, such as a misspelled name, a missing approval, or a code that does not match, the claim bounces back and someone has to fix it. Revenue cycle management is the work of making this go right the first time and repairing it when it does not.

## Historical development

Paper claim forms (the professional CMS-1500 and the institutional UB-04, which remain the conceptual templates) dominated until the 1990s. Two changes shaped the modern cycle. First, Medicare's 1983 move to an inpatient prospective payment system paid hospitals a fixed amount per stay based on diagnosis-related groups (DRGs), a classification developed at Yale by Fetter and colleagues [[ref-d22-d24-fetter-1980-drg]]; this made coding accuracy financially decisive. Second, the administrative simplification provisions of the Health Insurance Portability and Accountability Act of 1996 (HIPAA) mandated standard electronic transactions and code sets [[ref-d22-d24-cms-administrative-simplification]]. The US moved from ICD-9-CM to ICD-10-CM and ICD-10-PCS on 1 October 2015. More recently, high-deductible plans shifted more collection to patients, and federal price-transparency and surprise-billing rules added new obligations [[ref-d22-d24-cms-no-surprises]].

## Scientific and technical foundations

RCM rests on classification and messaging rather than natural science.

- **[ICD-10-CM](/standards/icd-10-cm)** reports diagnoses in every setting. Codes have three to seven alphanumeric characters with increasing specificity (laterality, episode of care). It is maintained by the National Center for Health Statistics, with CMS [[ref-d22-d24-cdc-nchs-icd-10-cm]].
- **[ICD-10-PCS](/standards/icd-10-pcs)** reports procedures for hospital inpatient stays only, using seven-character codes built from axes such as body system, root operation and approach [[ref-d22-d24-cms-icd-10]].
- **[CPT](/standards/cpt)** (Current Procedural Terminology), owned and licensed by the American Medical Association, reports physician and outpatient services with five-character codes, for example the office-visit family 99202–99215, refined by two-character modifiers [[ref-d22-d24-ama-cpt]].
- **[HCPCS](/standards/hcpcs)** (Healthcare Common Procedure Coding System): Level I is CPT; Level II is a CMS-maintained alphanumeric set for drugs, supplies, equipment and services not in CPT [[ref-d22-d24-cms-hcpcs]].
- **DRGs** are not submitted codes but payment groups. Grouper software assigns each inpatient stay to one Medicare Severity DRG (MS-DRG) from the principal diagnosis, secondary diagnoses classed as complications or comorbidities (CC) or major ones (MCC), procedures, and discharge status [[ref-d22-d24-cms-ms-drg]]. Payment ≈ DRG relative weight × hospital base rate, with adjustments for wages, teaching, disproportionate share and outliers.

Professional services under Medicare are instead priced by relative value units multiplied by geographic indices and a conversion factor; hospital outpatient services by ambulatory payment classifications. Commercial payers negotiate their own rates, often referencing these systems.

## Problems addressed

RCM exists to ensure providers are paid correctly and promptly for covered care, to give patients accurate bills, to keep providers compliant with billing law, and to control the administrative cost of doing so. One time-driven costing study at a US academic health system estimated billing and insurance-related costs ranging from about $20 for a primary care visit to about $215 for an inpatient surgical procedure (2016–2017 data) [[ref-d22-d24-tseng-2018-billing-costs]].

## How it works

1. **Scheduling and registration.** Demographics, guarantor and insurance details are captured. Errors here cause a large share of later failures.
2. **Eligibility and benefits verification.** The provider sends an [X12 270](/standards/x12-270-271) inquiry and receives a 271 response with coverage status, plan, copayment, deductible and coinsurance information. See [insurance eligibility](/domains/health-insurance-technology/insurance-eligibility).
3. **Authorization.** If the plan requires [prior authorization](/domains/health-insurance-technology/prior-authorization), it is requested, by portal, fax or the [X12 278](/standards/x12-278) transaction.
4. **Encounter and documentation.** Clinicians record the visit in the [electronic health record](/domains/electronic-health-records); the note must support medical necessity and the level of service. See [clinical documentation](/domains/clinical-documentation).
5. **Charge capture and coding.** Services become charges via the chargemaster or professional fee entry; coders or software assign ICD-10-CM, CPT/HCPCS and, for inpatients, ICD-10-PCS codes. See [automated medical coding](/domains/revenue-cycle-management/automated-medical-coding).
6. **Claim creation and scrubbing.** The billing system assembles an [X12 837](/standards/x12-837) claim (837P professional, 837I institutional, 837D dental) and applies edits such as Medicare's National Correct Coding Initiative pairs [[ref-d22-d24-cms-ncci]].
7. **Clearinghouse.** The clearinghouse validates syntax and payer-specific rules, routes the claim, and returns acknowledgements. A claim failing here is **rejected**: it never reached adjudication and must be corrected and resubmitted.
8. **Adjudication.** The payer verifies eligibility on the date of service, checks coverage, authorization, coding edits, duplicates and medical policy, prices each line at the contracted allowed amount, and applies patient cost sharing. A line the payer declines to pay is **denied**. Status can be queried with the [X12 276/277](/standards/x12-276-277) pair. See [claims processing](/domains/revenue-cycle-management/claims-processing).
9. **Remittance and posting.** The payer sends an [X12 835](/standards/x12-835) electronic remittance advice and an electronic funds transfer; the provider posts payments and contractual adjustments. See [payment reconciliation](/domains/revenue-cycle-management/payment-reconciliation).
10. **Denial follow-up and appeals.** Denials are corrected, appealed or written off. See [denial management](/domains/revenue-cycle-management/denial-management).
11. **Patient billing and collection.** The remaining patient responsibility is billed by statement, with payment plans, financial assistance or, eventually, collections. See [medical billing](/domains/revenue-cycle-management/medical-billing).

## Healthcare workflow

Operationally the cycle is divided into **front end** (patient access: steps 1–3), **mid-cycle** (clinical documentation integrity, coding, charge capture: steps 4–5) and **back end** (patient financial services: steps 6–11). Hospitals usually run separate hospital (facility) and professional billing streams for the same encounter. Work is organized into queues of exceptions, and performance is tracked with measures such as clean-claim rate, initial denial rate, days in accounts receivable, discharged-not-final-billed days and net collection rate.

## Stakeholders

Providers ([hospitals](/stakeholders/hospitals), [clinics](/stakeholders/primary-care-clinics), [physicians](/stakeholders/physicians)) originate claims. [Claims clearinghouses](/stakeholders/claims-clearinghouses) route them. Payers ([commercial insurers](/stakeholders/commercial-insurers), [government programs](/stakeholders/government-insurance-programs), [managed care organizations](/stakeholders/managed-care-organizations), [third-party administrators](/stakeholders/third-party-administrators)) adjudicate. [Revenue cycle management companies](/stakeholders/revenue-cycle-management-companies) provide outsourced services and software. [CMS](/stakeholders/cms) sets Medicare rules and enforces transaction standards. [Patients](/stakeholders/patients-and-caregivers) receive the final bill.

## Data inputs and outputs

Inputs: demographics, coverage, orders, clinical notes, charges, codes, authorizations, payer contracts and fee schedules. Outputs: claims, acknowledgements, remittances, patient statements, denial worklists, accounts-receivable ledgers and compliance audit trails. Claims are also a major secondary data source for [real-world evidence](/domains/clinical-trials-and-research-intelligence/real-world-evidence-analytics) and [risk adjustment](/domains/health-insurance-technology/risk-adjustment).

## Algorithms and AI applications

Rule engines (claim scrubbers, groupers, pricers) remain the core. [Natural language processing](/technologies/natural-language-processing) and [large language models](/technologies/large-language-models) support computer-assisted and autonomous coding and draft appeal letters. [Machine learning](/technologies/machine-learning) classifiers predict denial risk before submission and prioritize follow-up by expected recovery. [Agentic AI](/technologies/agentic-ai) and robotic process automation operate payer portals for status checks. [Anomaly detection](/technologies/anomaly-detection) flags underpayments and compliance outliers. Vendor performance claims are common; independent peer-reviewed evaluations are comparatively few, and both providers and payers deploying automation changes the dynamics on each side.

## Software architecture

A patient-accounting or practice-management system, usually a module of the EHR, holds accounts and work queues. It connects to eligibility services, an encoder and grouper, a claim scrubber, one or more clearinghouses over batch or real-time connections, lockbox and bank feeds, patient-payment portals and an analytics warehouse. Interfaces from clinical systems commonly use [HL7 v2](/standards/hl7-v2) ADT and charge (DFT) messages.

## Interoperability standards

HIPAA-adopted transactions are X12 version 5010 for medical claims and NCPDP standards for retail pharmacy claims [[ref-d22-d24-cms-administrative-simplification]]. X12 implementation guides are licensed and are not reproduced here [[ref-d22-d24-x12-org]]. CAQH CORE operating rules add requirements such as response times and connectivity [[ref-d22-d24-caqh-core-operating-rules]]. Providers and payers are identified by the National Provider Identifier and payer IDs. [HL7 FHIR](/standards/hl7-fhir) defines Claim, ClaimResponse, Coverage and ExplanationOfBenefit resources, used so far mainly for patient-access and prior-authorization APIs rather than core claim submission; see [healthcare interoperability](/domains/healthcare-interoperability).

## Representative companies and institutions

Representative examples only: clearinghouse and RCM technology vendors such as [Waystar](/companies/waystar), [Availity](/companies/availity), [FinThrive](/companies/finthrive) and [Experian Health](/companies/experian-health); services firms such as [R1 RCM](/companies/r1-rcm) and [Ensemble Health Partners](/companies/ensemble-health-partners); coding technology from [Solventum](/companies/solventum); automation from [AKASA](/companies/akasa); patient-billing tools from [Cedar](/companies/cedar); and EHR vendors with integrated billing such as [Epic Systems](/companies/epic-systems) and [athenahealth](/companies/athenahealth).

## Public datasets

CMS publishes Medicare fee schedules, MS-DRG tables, provider utilization and payment files, and the NPPES provider registry. AHRQ's HCUP offers hospital discharge data. Synthetic generators such as Synthea produce claim-like records for teaching. Commercial claims and contract rates are largely proprietary, although US price-transparency rules now require hospitals and plans to post negotiated rates.

## Regulatory considerations

All US-specific. [HIPAA administrative simplification](/regulations/cms-administrative-simplification) mandates transactions and code sets; the [HIPAA Privacy](/regulations/hipaa-privacy-rule) and [Security](/regulations/hipaa-security-rule) Rules govern the protected health information in claims. Submitting false claims to federal programs can incur liability under the False Claims Act, which makes coding compliance and auditing ([healthcare auditing](/domains/healthcare-regulatory-intelligence/healthcare-auditing)) integral. Medicare fee-for-service has a five-level appeals process [[ref-d22-d24-cms-medicare-ffs-appeals]]. The No Surprises Act limits certain out-of-network balance billing [[ref-d22-d24-cms-no-surprises]]. State prompt-pay and patient-billing laws vary. Nothing here is legal advice.

## Privacy and cybersecurity risks

Claims contain identifiers, diagnoses and financial data, and flow through many intermediaries. Concentration is a systemic risk: the February 2024 cyberattack on Change Healthcare, a large US clearinghouse, disrupted claim submission and payment for providers nationwide [[ref-d22-d24-hhs-change-healthcare-incident]]. Redundant clearinghouse connections and cash reserves are resilience measures; see [ransomware defense](/domains/healthcare-cybersecurity/ransomware-defense).

## Limitations

Codes compress clinical reality and are shaped by payment incentives. Payer rules are numerous, change frequently and are not fully published in machine-readable form. Patients often cannot know their cost in advance.

## Implementation challenges

Fragmented systems after mergers, payer-specific edits, staff turnover in coding and billing, keeping rules current, and measuring automation benefit net of rework.

## Economic and business considerations

Providers hold revenue as accounts receivable until paid, so delays and denials are a working-capital cost. Payment models are shifting some revenue from fee-for-service toward bundled and capitated arrangements, which change but do not remove the need for coding and claims-like encounter reporting. See [healthcare economics](/economics) and [health insurance technology](/domains/health-insurance-technology).

## Research opportunities and future developments

Real-time adjudication at the point of care, FHIR-based prior authorization, machine-readable payer policy, rigorous evaluation of autonomous coding accuracy and bias, and measurement of total system administrative cost.

## Practical example

Hypothetical example: "Jordan Sample", an invented patient, has an office visit at the fictional "Maple Street Clinic". Registration captures the plan; a 270/271 check shows active coverage with a $30 copayment. The physician documents an established-patient visit for hypertension; coding assigns an illustrative CPT office-visit code and an ICD-10-CM hypertension code. The 837P claim, billed at $180, is first **rejected** by the clearinghouse because the subscriber ID is missing a digit; staff correct and resubmit. The payer adjudicates: allowed amount $110, copayment $30, payment $80, contractual adjustment $70. The 835 arrives with the deposit; the poster applies it and the account closes at zero. All values are synthetic.

## Sections not applicable

- Hardware and physical infrastructure: RCM runs on general-purpose enterprise computing with no domain-specific hardware beyond scanners and payment terminals.
