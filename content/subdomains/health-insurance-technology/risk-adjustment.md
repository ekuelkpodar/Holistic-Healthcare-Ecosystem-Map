---
id: d24-s5
summary: Statistical methods that adjust payments to health plans or providers according to the expected cost of their enrollees, based on demographics and diagnoses, so that covering sicker people is not financially penalized.
technologyIds: [tech-machine-learning, tech-natural-language-processing, tech-causal-inference, tech-bayesian-modeling, tech-large-language-models]
relatedSubdomainIds: [d24-s3, d24-s4, d24-s1, d23-s2, d08-s5, d26-s5, d07-s4, d30-s4, d19-s5]
keyTerms:
  - term: Hierarchical condition category (HCC)
    definition: A group of clinically related diagnosis codes with similar expected cost, arranged in hierarchies so that only the most severe manifestation of a disease contributes to the risk score.
  - term: Risk score
    definition: A number expressing an individual's expected healthcare cost relative to the average of a reference population, where a score of 1.0 denotes average expected cost.
  - term: Coding intensity
    definition: The degree to which diagnoses are documented and reported for a population; differences in coding effort between payment systems change risk scores without any change in underlying health.
  - term: Risk adjustment data validation (RADV)
    definition: An audit process in which a sample of enrollees' submitted diagnoses is checked against medical records to confirm that each condition used for payment is supported.
  - term: Risk selection
    definition: Actions by a health plan, deliberate or through benefit and network design, that attract enrollees with lower expected costs or discourage those with higher expected costs.
referenceIds: [ref-d22-d24-pope-2004-cms-hcc, ref-d22-d24-cms-ma-risk-adjustment, ref-d22-d24-obermeyer-2019-racial-bias, ref-d22-d24-doj-false-claims-act, ref-d22-d24-medicare-gov]
reviewStatus: ai-drafted-unreviewed
---
## Overview

When a payer gives a health plan a fixed amount per enrollee, the plan profits by enrolling healthy people and loses by enrolling sick ones. Risk adjustment corrects this by scaling payments to each enrollee's expected cost. It is central to US Medicare Advantage, the Affordable Care Act individual and small-group markets, Medicaid managed care and many value-based provider contracts, and it is also used outside payment to make fair comparisons of quality and cost between providers. This subdomain of [health insurance technology](/domains/health-insurance-technology) focuses on **US programs**; other countries with competing insurers, such as the Netherlands, Germany and Switzerland, operate their own risk-equalization schemes.

## Plain-language explanation

Suppose two insurers each receive the same yearly amount for every member. One happens to enroll mostly healthy 30-year-olds; the other enrolls many people with diabetes and heart failure. The second will lose money through no fault of its own, and every insurer will learn to avoid sick people. Risk adjustment fixes the incentive: insurers are paid more for members who are expected to need more care, based on their age and recorded medical conditions.

## How it works

A risk-adjustment model is typically a regression of annual cost on indicator variables. The CMS-HCC model used for Medicare Advantage, implemented in 2004, illustrates the design [[ref-d22-d24-pope-2004-cms-hcc]]:

1. **Classify diagnoses.** ICD diagnosis codes map to condition categories; only a subset judged clinically significant and predictive of cost are payment categories.
2. **Apply hierarchies.** Within a disease family, a more severe category supersedes less severe ones, so a person is counted once at the highest severity.
3. **Add demographics.** Age-sex cells, Medicaid dual status, disability as the original reason for entitlement, and institutional status.
4. **Sum coefficients.** Each factor has a coefficient estimated from fee-for-service Medicare data, expressed relative to average cost. The enrollee's risk score is the sum.
5. **Pay.** Payment ≈ the plan's base rate × the risk score, after normalization and a coding-intensity adjustment [[ref-d22-d24-cms-ma-risk-adjustment]].

The Medicare model is *prospective*: diagnoses from one year predict the next year's cost. The Affordable Care Act model is *concurrent* (same-year diagnoses) and works by transferring funds between plans in a state market, so that plans with below-average risk pay those with above-average risk. Medicaid programs use various models chosen by states.

Diagnoses generally must come from a face-to-face or qualifying telehealth encounter with an acceptable provider type in the data-collection year and be supported in the medical record. Chronic conditions must be re-documented each year.

## Workflow and stakeholders

Plans collect diagnoses from claims and encounter data, supplement them with chart review, and submit them to [CMS](/stakeholders/cms). Because revenue depends on complete capture, [managed care organizations](/stakeholders/managed-care-organizations) and risk-bearing provider groups run programs to close "suspected" documentation gaps: annual wellness visits, in-home assessments, and prompts to [physicians](/stakeholders/physicians) at the point of care. Coders validate documentation; compliance teams audit. Vendors such as [Inovalon](/companies/inovalon), [Cotiviti](/companies/cotiviti) and [Optum](/companies/optum) are representative suppliers of risk-adjustment analytics.

## Data, algorithms and AI

Model development uses large claims files and weighted least-squares regression, judged by individual-level R² and, more importantly, by predictive ratios (predicted ÷ actual cost) for subgroups; a good model pays accurately on average for groups defined by condition or cost decile. On the operational side, [machine learning](/technologies/machine-learning) "suspecting" models flag members likely to have an undocumented condition from prescriptions, laboratory results or prior-year codes, and [natural language processing](/technologies/natural-language-processing) scans charts for supported but unsubmitted diagnoses; see [automated medical coding](/domains/revenue-cycle-management/automated-medical-coding). The same tools can identify submitted diagnoses that lack support and should be deleted, which is equally a compliance obligation.

Using cost as the outcome has a known hazard: where a group receives less care for the same illness, a cost-trained model assigns it lower predicted need. This mechanism was demonstrated for a commercial care-management algorithm, which underestimated the needs of Black patients [[ref-d22-d24-obermeyer-2019-racial-bias]].

## Standards and infrastructure

Inputs are [ICD-10-CM](/standards/icd-10-cm) codes carried on [X12 837](/standards/x12-837)-format encounter submissions. CMS publishes the model software, code-to-category mappings and coefficients annually. Clinical data exchange through [HL7 FHIR](/standards/hl7-fhir) increasingly supports chart retrieval; see [documentation quality](/domains/clinical-documentation/documentation-quality).

## Regulation, privacy and risk

CMS revises the Medicare model periodically; a version with restructured categories and removal of some diagnosis codes began phasing in from payment year 2024, so current specifications should be checked [[ref-d22-d24-cms-ma-risk-adjustment]]. CMS and the HHS Office of Inspector General audit submitted diagnoses through risk adjustment data validation, and submission of unsupported diagnoses has been the subject of False Claims Act litigation [[ref-d22-d24-doj-false-claims-act]]. Chart retrieval for risk adjustment involves protected health information handled under HIPAA.

## Limitations and challenges

Models explain only a modest share of individual cost variation, leaving room for selection on unmeasured factors. Payment tied to coded diagnoses rewards coding intensity, so risk scores in capitated plans tend to rise faster than in fee-for-service settings, where there is less incentive to code completely. Diagnoses capture presence, not severity or social circumstances. Annual re-documentation is burdensome for clinicians.

## Economics and adoption

Risk adjustment redistributes very large sums and shapes plan strategy, including investment in documentation programs whose value to patients is debated. Policy proposals include using encounter-based or survey-based measures, limiting diagnoses from chart reviews and health-risk assessments, and stronger coding-intensity adjustments.

## Research directions

Models less sensitive to discretionary coding; incorporation of social risk factors and functional status; machine-learning estimators constrained for fairness and incentive compatibility; and outcome-based rather than cost-based targets.

## Practical example

Hypothetical example: An invented Medicare Advantage enrollee, a 72-year-old woman, has documented diabetes with a complication and heart failure. Using made-up coefficients for illustration (demographic factor 0.40, diabetes with complication 0.30, heart failure 0.35), her risk score is 1.05. With a synthetic monthly base rate of $1,000, the plan's payment is about $1,050 for her. If the heart-failure diagnosis is not re-documented in the following year, the score falls to 0.70 and payment to about $700, although her health is unchanged. Real coefficients differ and are published by CMS.
