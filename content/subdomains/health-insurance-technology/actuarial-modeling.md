---
id: d24-s3
summary: The statistical and financial methods health actuaries use to project claim costs, set premiums, value benefit designs, estimate reserves for unpaid claims and assess the solvency of insurance programs.
technologyIds: [tech-bayesian-modeling, tech-time-series-forecasting, tech-machine-learning, tech-survival-analysis, tech-uncertainty-quantification, tech-causal-inference]
relatedSubdomainIds: [d24-s5, d24-s4, d24-s1, d26-s5, d05-s4, d07-s4, d18-s1, d21-s4]
keyTerms:
  - term: Per member per month (PMPM)
    definition: The standard unit for expressing health plan costs and revenues, calculated as a total amount divided by member months of enrollment in the period.
  - term: Incurred but not reported (IBNR)
    definition: An estimate of the liability for services that have already been delivered to members but for which claims have not yet been received or fully paid by the plan.
  - term: Actuarial value
    definition: The percentage of total average costs for covered benefits that a plan is expected to pay for a standard population, with the remainder paid by members through cost sharing.
  - term: Medical trend
    definition: The projected rate of change in per-member claim cost over time, combining changes in unit prices, utilization, service mix and intensity.
  - term: Credibility
    definition: The weight, between zero and one, that an actuary assigns to a group's own claims experience relative to a broader benchmark when projecting its future costs.
referenceIds: [ref-d22-d24-actuarial-standards-board, ref-d22-d24-cms-medical-loss-ratio, ref-d22-d24-arrow-1963-uncertainty, ref-d22-d24-manning-1987-rand-hie, ref-d22-d24-healthcare-gov-glossary]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Actuarial modeling is the quantitative backbone of insurance. Health actuaries estimate what a covered population will cost, convert that estimate into premiums or budgets, determine how much money must be held for claims already incurred, and test whether the insurer or program will remain solvent under adverse scenarios. Their work also prices the effect of benefit designs, such as deductibles and coinsurance, on both plan liability and member behavior. This subdomain of [health insurance technology](/domains/health-insurance-technology) is conceptually international, but the regulatory details given are **US-specific**.

## Plain-language explanation

An insurer has to set next year's price before knowing next year's bills. Actuaries make that estimate. They look at what a group of people cost in the past, adjust for how the group has changed, how prices are rising and what the plan will cover, then add the cost of running the plan and a safety margin. They also work out how much money the insurer must set aside today for care that has already happened but has not been billed yet.

## How it works

**Pricing.** A standard build-up starts with base-period claims expressed per member per month, then applies adjustments:

```
projected claims PMPM = base PMPM × trend × demographic/morbidity change × benefit change × network/contract change
premium PMPM = projected claims PMPM ÷ target loss ratio   (covering administration, taxes, risk margin)
```

Expected cost can be decomposed into frequency (services per member) × severity (cost per service). For small groups the group's own experience is blended with a manual rate using a credibility weight.

**Benefit valuation.** Actuaries apply a plan's cost-sharing rules to a distribution of annual member spending (a "continuance table") to compute the share paid by the plan, its actuarial value. US marketplace metal tiers are defined by actuarial value: roughly 60% bronze, 70% silver, 80% gold and 90% platinum [[ref-d22-d24-healthcare-gov-glossary]]. Because cost sharing changes behavior, an induced-utilization adjustment is added; the RAND Health Insurance Experiment remains a foundational empirical source for that effect [[ref-d22-d24-manning-1987-rand-hie]].

**Reserving.** Claims arrive with a lag. The completion-factor (chain-ladder) method arranges paid claims in a triangle of incurral month by payment month, estimates the proportion of each incurral month that is complete, and divides paid-to-date by that factor to estimate ultimate cost; the difference is the IBNR reserve. Recent months, where completion is low, are usually estimated from projected PMPM instead.

**Risk and capital.** Stochastic and scenario models estimate the probability that claims exceed premiums, informing margins, reinsurance or stop-loss purchase, and regulatory risk-based capital.

## Workflow and stakeholders

Actuaries at [commercial insurers](/stakeholders/commercial-insurers), [managed care organizations](/stakeholders/managed-care-organizations) and consulting firms prepare rate filings, Medicare Advantage bids and Medicaid capitation rates; government actuaries at [CMS](/stakeholders/cms) project program spending. State regulators review rate filings. [Employers](/stakeholders/employers) use actuarial projections to budget self-funded plans. Finance teams book the reserves, and auditors test them.

## Data, algorithms and AI

Core data are enrollment and claims with incurral and payment dates, benefit designs, provider contracts and external trend benchmarks. Classical tools are generalized linear models, credibility theory and time-series methods; see [time-series forecasting](/technologies/time-series-forecasting) and [Bayesian modeling](/technologies/bayesian-modeling), the latter providing a formal basis for credibility. [Machine learning](/technologies/machine-learning), particularly gradient-boosted trees, is used for individual-level cost prediction and for identifying emerging high-cost claimants, and [survival analysis](/technologies/survival-analysis) for disability and long-term-care products relevant to [aging and long-term care](/domains/aging-disability-and-long-term-care). Annual health cost is highly skewed, with a small share of members accounting for a large share of spending, so models are judged on calibration in the tail as well as on average fit. Using predicted cost as a proxy for health need can embed inequities, a concern discussed under [risk adjustment](/domains/health-insurance-technology/risk-adjustment).

## Standards and infrastructure

In the US, professional practice is governed by Actuarial Standards of Practice issued by the Actuarial Standards Board [[ref-d22-d24-actuarial-standards-board]]. Work is performed in statistical software over a [clinical data warehouse](/domains/healthcare-data-engineering/clinical-data-warehouses) or claims warehouse. Reproducibility and documented data lineage matter because filings are certified by a named actuary.

## Regulation, privacy and risk

US-specific rules constrain pricing: in the individual and small-group markets, premiums may vary only by age (within a limited ratio), tobacco use, geography and family size, not by health status; minimum medical loss ratios require rebates when too little premium is spent on care [[ref-d22-d24-cms-medical-loss-ratio]]; Medicaid managed care capitation rates must be certified as actuarially sound. Elsewhere, for example under the EU's Solvency II regime, different capital rules apply. Modeling uses identifiable claims data and falls under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) for US plans.

## Limitations and challenges

Projections assume the future resembles the adjusted past; new therapies with very high unit costs, pandemics, and policy changes break that assumption. Small groups have volatile experience. Behavioral responses to benefit changes are uncertain. Adverse selection, the tendency Arrow identified for insurance markets to be distorted by asymmetric information, can invalidate pricing if enrollment differs from what was assumed [[ref-d22-d24-arrow-1963-uncertainty]].

## Economics and adoption

Pricing too low threatens solvency; pricing too high loses membership and may trigger rebates. Actuarial estimates therefore sit at the center of insurer strategy and of public budgeting. Adoption of machine-learning methods is gradual, tempered by regulatory expectations of explainability.

## Research directions

Pricing of one-time, very high-cost therapies such as gene therapies; integrating clinical data into cost models; quantifying uncertainty in reserves; and fairness constraints in predictive models.

## Practical example

Hypothetical example: A synthetic plan has paid $900,000 to date for services incurred in March. Historical triangles suggest March is 90% complete, so estimated ultimate cost is $900,000 ÷ 0.90 = $1,000,000 and the IBNR reserve for March is $100,000. For pricing, base claims are $400 PMPM; with 7% annual trend over one year and a 2% benefit reduction, projected claims are $400 × 1.07 × 0.98 ≈ $419 PMPM; at an 85% target loss ratio the premium is about $493 PMPM. All values are invented.
