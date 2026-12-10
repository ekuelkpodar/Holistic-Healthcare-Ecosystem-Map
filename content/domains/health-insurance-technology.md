---
id: d24
referenceIds:
  - ref-d22-d24-arrow-1963-uncertainty
  - ref-d22-d24-manning-1987-rand-hie
  - ref-d22-d24-finkelstein-2012-oregon
  - ref-d22-d24-medicare-gov
  - ref-d22-d24-medicaid-gov
  - ref-d22-d24-macpac
  - ref-d22-d24-healthcare-gov-glossary
  - ref-d22-d24-cms-medical-loss-ratio
  - ref-d22-d24-cms-0057-f
  - ref-d22-d24-hl7-da-vinci
  - ref-d22-d24-pope-2004-cms-hcc
  - ref-d22-d24-obermeyer-2019-racial-bias
  - ref-d22-d24-cms-administrative-simplification
  - ref-d22-d24-hhs-oig-fraud
---
## Executive summary

Health insurance spreads the unpredictable cost of illness across a population and, in doing so, becomes the main channel through which money reaches healthcare providers. Health insurance technology is the body of systems and methods that payers use to run this function: enrollment and eligibility, benefit configuration, provider networks and contracts, utilization management, claim adjudication, actuarial pricing, risk adjustment, fraud control and member service. **Most of this article describes the United States**, whose mix of public programs (Medicare, Medicaid), employer-sponsored insurance and individual-market plans is unusually complex; statements about specific programs, laws and transactions are US-specific unless noted, and other systems are mentioned for contrast. Insurance is the counterpart of provider [revenue cycle management](/domains/revenue-cycle-management): the same claim is a receivable to one side and a liability to the other, as traced in the [insurance claims lifecycle](/workflows/insurance-claims-lifecycle).

## Plain-language explanation

Most people have modest medical costs in a given year, but a few have very large ones, and nobody knows in advance who. Insurance solves this by having everyone pay a regular amount, the **premium**, into a common pool that pays the big bills. To keep premiums down and discourage unnecessary use, plans ask members to share costs when they use care:

- a **deductible**: what you pay yourself each year before the plan starts paying;
- a **copayment**: a flat fee for a service, such as a set amount per visit;
- **coinsurance**: a percentage of the price you pay after the deductible;
- an **out-of-pocket maximum**: a yearly ceiling after which the plan pays everything covered [[ref-d22-d24-healthcare-gov-glossary]].

Plans also sign contracts with a **network** of doctors and hospitals at agreed prices; care inside the network costs you less. And for some expensive services they require approval beforehand. The technology in this domain is what keeps track of who is covered, what is covered, what was agreed, and what should be paid.

## Historical development

Organized health insurance in the US grew from hospital prepayment plans in the 1930s; wartime wage controls and favorable tax treatment then tied coverage to employment. Medicare and Medicaid were enacted in 1965. Arrow's 1963 analysis framed medical care as a market shaped by uncertainty and information asymmetry [[ref-d22-d24-arrow-1963-uncertainty]]. The Health Maintenance Organization Act of 1973 encouraged prepaid managed care, which expanded through the 1980s and 1990s. The RAND Health Insurance Experiment showed, by random assignment, that higher cost sharing reduces use of services, with an estimated price elasticity of about −0.2 [[ref-d22-d24-manning-1987-rand-hie]]. Medicare added private plan options and, from 2006, outpatient drug coverage (Part D). The Affordable Care Act of 2010 reformed the individual market, created marketplaces and allowed states to expand Medicaid. The Oregon Health Insurance Experiment later used a lottery to show that Medicaid coverage increased use of care, reduced financial strain and improved self-reported health in its first year [[ref-d22-d24-finkelstein-2012-oregon]].

## Scientific and technical foundations

Insurance rests on the pooling of independent risks: as a pool grows, average cost per member becomes more predictable. Two information problems complicate it. **Adverse selection**: people who expect high costs are more likely to buy generous coverage, raising its price and potentially unravelling the pool. **Moral hazard**: insured people and their providers use more care because its marginal price is lowered. Mandates, subsidies, open-enrollment periods and [risk adjustment](/domains/health-insurance-technology/risk-adjustment) address the first; cost sharing, networks and utilization management address the second. Pricing and reserving are the province of actuarial science (see [actuarial modeling](/domains/health-insurance-technology/actuarial-modeling)).

## Problems addressed

Financial protection for households; a financing mechanism for providers; purchasing leverage to negotiate prices; and, in managed care, coordination and oversight of utilization and quality. Payer technology addresses the administrative problems this creates: accurate eligibility, correct and timely payment, control of improper payments, and regulatory reporting.

## How it works

**Sources of coverage (US).**

- **Employer-sponsored insurance** covers the largest share of people under 65. Employers either buy a *fully insured* policy, or *self-fund* (pay claims themselves) and hire an insurer or [third-party administrator](/stakeholders/third-party-administrators) for administration and network access. Self-funded plans are governed mainly by the federal Employee Retirement Income Security Act (ERISA) rather than state insurance law.
- **Medicare** is the federal program for people 65 and over and certain younger people with disabilities or end-stage kidney disease. Part A covers hospital care, Part B outpatient and physician services, Part D prescription drugs; Part C (Medicare Advantage) lets beneficiaries receive Parts A and B through private plans paid a risk-adjusted capitated amount [[ref-d22-d24-medicare-gov]].
- **Medicaid** and the Children's Health Insurance Program are financed jointly by states and the federal government and administered by states within federal rules, so eligibility and benefits vary by state [[ref-d22-d24-medicaid-gov]]. Most states contract with private managed care organizations to deliver much of the program [[ref-d22-d24-macpac]].
- **Individual-market plans** are sold through marketplaces with income-based subsidies and standardized "metal" tiers defined by actuarial value.
- Other public coverage includes military and veterans' programs.

**Other countries** organize financing differently, for example tax-funded national health services, single public insurers, or regulated competing non-profit funds; cost-sharing vocabulary and the role of private insurance differ accordingly.

**Managed care and networks.** A health maintenance organization (HMO) generally limits coverage to network providers and uses a primary-care gatekeeper; a preferred provider organization (PPO) covers out-of-network care at higher cost sharing; exclusive provider and point-of-service designs sit between. Payers build networks by contracting with providers at negotiated rates, credentialing them, and maintaining directories; regulators set network adequacy standards.

**Covered services and reimbursement.** A benefit plan defines covered services, exclusions, limits and cost sharing; medical policies define when a service is considered medically necessary. Providers are reimbursed by fee-for-service schedules, case rates such as DRGs, per-diems, bundled payments, or capitation, sometimes with quality incentives (value-based payment).

**Payer operations.** Core functions are enrollment and premium billing; [eligibility](/domains/health-insurance-technology/insurance-eligibility) responses; [prior authorization](/domains/health-insurance-technology/prior-authorization) and other utilization management; claim adjudication (see [claims processing](/domains/revenue-cycle-management/claims-processing)); payment integrity and [fraud detection](/domains/health-insurance-technology/fraud-detection); care management; appeals and grievances; and quality and regulatory reporting.

## Healthcare workflow

A member enrolls during an open or special enrollment period; the sponsor sends an enrollment file to the plan; the plan issues an ID card. At the point of care the provider checks eligibility, obtains any authorization, delivers care and submits a claim. The plan adjudicates it against benefits and contract, pays the provider, and sends the member an explanation of benefits. Pharmacy claims follow a parallel real-time path through [pharmacy benefit managers](/stakeholders/pharmacy-benefit-managers); see the [electronic prescription lifecycle](/workflows/electronic-prescription-lifecycle).

{{diagram:coverage-claim-flow}}

## Stakeholders

[Commercial insurers](/stakeholders/commercial-insurers), [government insurance programs](/stakeholders/government-insurance-programs) and [managed care organizations](/stakeholders/managed-care-organizations) bear or administer risk. [Employers](/stakeholders/employers) sponsor plans. [CMS](/stakeholders/cms) runs Medicare, oversees Medicaid and the federal marketplace; state insurance departments and Medicaid agencies regulate locally. [Physicians](/stakeholders/physicians) and [hospitals](/stakeholders/hospitals) contract as network providers. [Patients](/stakeholders/patients-and-caregivers) are members, and sometimes appellants.

## Data inputs and outputs

Inputs: enrollment files, provider rosters and contracts, benefit configurations, claims, authorizations, pharmacy transactions, clinical data obtained for quality and risk adjustment. Outputs: eligibility responses, authorization decisions, payments and remittances, explanations of benefits, premium rates, reserves, risk scores, quality measures, and regulatory submissions. Claims data are a principal resource for [population risk assessment](/domains/public-health-intelligence/population-risk-assessment) and [real-world evidence](/domains/clinical-trials-and-research-intelligence/real-world-evidence-analytics).

## Algorithms and AI applications

Rules engines dominate adjudication. [Machine learning](/technologies/machine-learning) is used for cost prediction, care-management targeting, authorization triage and member outreach; [anomaly detection](/technologies/anomaly-detection) and [network science](/technologies/network-science) for fraud; [natural language processing](/technologies/natural-language-processing) for chart review. A landmark study found that a widely used commercial algorithm that predicted future cost as a proxy for health need systematically underestimated the needs of Black patients, because less is spent on them at a given level of illness [[ref-d22-d24-obermeyer-2019-racial-bias]]; the lesson, that the choice of prediction target can embed inequity, applies broadly. See [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance).

## Software architecture

A core administration platform holds members, providers, benefits and claims. Around it sit enrollment and billing, a utilization-management system, a pricing and editing layer, a data warehouse, member and provider portals, and an API gateway. Trading partners connect through EDI gateways and clearinghouses; see [healthcare data engineering](/domains/healthcare-data-engineering).

## Interoperability standards

HIPAA-adopted X12 transactions carry enrollment (834), eligibility ([270/271](/standards/x12-270-271)), authorization ([278](/standards/x12-278)), claims ([837](/standards/x12-837)), status ([276/277](/standards/x12-276-277)) and remittance ([835](/standards/x12-835)) [[ref-d22-d24-cms-administrative-simplification]]. US rules also require many regulated payers to offer [HL7 FHIR](/standards/hl7-fhir) APIs for patient access and provider directories, and a 2024 CMS rule adds provider-access, payer-to-payer and prior-authorization APIs with compliance dates phased over subsequent years [[ref-d22-d24-cms-0057-f]]. The HL7 Da Vinci Project publishes the relevant FHIR implementation guides [[ref-d22-d24-hl7-da-vinci]].

## Representative companies and institutions

Representative examples only: insurers and managed care organizations such as [UnitedHealth Group](/companies/unitedhealth-group), [Elevance Health](/companies/elevance-health), [CVS Health](/companies/cvs-health) (Aetna), [The Cigna Group](/companies/the-cigna-group), [Humana](/companies/humana), [Centene](/companies/centene), [Molina Healthcare](/companies/molina-healthcare), [Kaiser Permanente](/companies/kaiser-permanente) (an integrated plan and delivery system) and [Oscar Health](/companies/oscar-health); and payer-technology vendors such as [Cohere Health](/companies/cohere-health), [Cotiviti](/companies/cotiviti) and [Inovalon](/companies/inovalon).

## Public datasets

CMS publishes Medicare enrollment, spending and plan data and public use files; AHRQ's Medical Expenditure Panel Survey describes coverage and spending for US households; OECD, WHO and World Bank indicators allow cross-country comparison of financing. Commercial claims are mostly proprietary.

## Regulatory considerations

US-specific: insurance is regulated by states, except that ERISA governs self-funded employer plans; the Affordable Care Act sets market rules such as guaranteed issue, essential health benefits and minimum medical loss ratios (80% in the individual and small-group markets, 85% in the large-group market) [[ref-d22-d24-cms-medical-loss-ratio]]; CMS regulates Medicare Advantage, Part D and Medicaid managed care. See [CMS interoperability and prior authorization rules](/regulations/cms-interoperability-rules). In the EU, health insurers processing personal data fall under the [GDPR](/regulations/gdpr).

## Privacy and cybersecurity risks

Health plans are HIPAA covered entities subject to the [Privacy](/regulations/hipaa-privacy-rule) and [Security](/regulations/hipaa-security-rule) Rules. They hold identity, financial and diagnostic data on very large populations, making them prime targets; see [patient data protection](/domains/healthcare-cybersecurity/patient-data-protection). Fraud and abuse drain public programs [[ref-d22-d24-hhs-oig-fraud]].

## Limitations

Coverage does not guarantee access: narrow networks, cost sharing and authorization requirements can deter needed as well as unneeded care, because patients are generally poor judges of which services are clinically valuable. Administrative complexity is costly. Claims data reflect billing, not clinical truth.

## Implementation challenges

Legacy core systems, benefit-configuration errors, inaccurate provider directories, frequent regulatory change, and integrating clinical data for authorization and quality.

## Economic and business considerations

Insurers earn underwriting margin on fully insured business, fees on self-funded business, and risk-adjusted capitation in public programs; medical loss ratio rules cap the first. Vertical integration of insurers with pharmacy benefit managers, pharmacies and provider groups is a notable structural trend as of the mid-2020s. See [healthcare economics](/economics).

## Research opportunities and future developments

Automated, transparent prior authorization; fairness auditing of payer algorithms; risk-adjustment designs less sensitive to coding; real-time benefit and price information at the point of care; and evaluation of value-based payment.

## Practical example

Hypothetical example: "Riley Example", an invented employee, is enrolled in a synthetic PPO with a $1,500 deductible, 20% coinsurance and a $4,000 out-of-pocket maximum. Riley has in-network surgery with an allowed amount of $20,000. Riley pays the $1,500 deductible, then 20% of the remaining $18,500 ($3,700), but the total of $5,200 exceeds the maximum, so Riley's liability is capped at $4,000 and the plan pays $16,000. Had the surgeon been out of network, a higher deductible and no contracted rate could have applied. All figures are synthetic.

## Sections not applicable

- Hardware and physical infrastructure: payer operations run on general-purpose enterprise and cloud computing with no domain-specific hardware.
