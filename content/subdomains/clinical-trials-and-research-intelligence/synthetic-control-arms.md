---
id: d05-s3
summary: Synthetic control arms, more precisely called external control arms, use data from patients outside a trial—earlier trials, registries or routine care—as the comparison group when a concurrent randomized control is infeasible or to reduce its size.
technologyIds: [tech-causal-inference, tech-bayesian-modeling, tech-survival-analysis, tech-machine-learning, tech-privacy-preserving-computation]
relatedSubdomainIds: [d05-s2, d05-s4, d18-s5, d18-s1, d09-s1, d04-s4]
keyTerms:
  - term: External control arm
    definition: A comparison group drawn from outside the trial itself, such as historical trial participants or routinely treated patients, rather than from concurrent randomization.
  - term: Propensity score
    definition: The estimated probability that a patient would be in the treated group given measured baseline characteristics, used to match or weight groups so that those characteristics are balanced.
  - term: Dynamic borrowing
    definition: A Bayesian approach that incorporates external control data into a trial analysis with a weight that shrinks automatically when external and concurrent control outcomes disagree.
  - term: Single-arm trial
    definition: A trial in which all participants receive the investigational treatment, so any comparison must be made against a fixed benchmark or an external control.
  - term: Unmeasured confounding
    definition: Bias that arises when a factor influencing both treatment assignment and outcome is not recorded and therefore cannot be adjusted for in the analysis.
referenceIds: [ref-d04-d06-fda-external-controls, ref-d04-d06-hernan-2016-target-trial]
reviewStatus: ai-drafted-unreviewed
---
## Overview

In some settings a randomized concurrent control is hard to justify or recruit: very rare diseases, life-threatening conditions with no effective therapy, or small biomarker-defined cancer subgroups. An external control arm supplies the comparison from patients who were not randomized in the trial. The popular label "synthetic control arm" is ambiguous — it does not mean artificially generated patients (see [synthetic healthcare data](/domains/healthcare-data-engineering/synthetic-healthcare-data)), and it differs from the econometric "synthetic control method". The US FDA's draft guidance uses the term *externally controlled trial* and stresses that such designs are susceptible to bias and need careful justification [[ref-d04-d06-fda-external-controls]].

## Plain-language explanation

Normally a trial compares people who got the new treatment with similar people in the same trial who did not. Sometimes that second group is impractical — the disease may be so rare that every willing patient is needed for the treatment group. Researchers then borrow a comparison group from elsewhere: past studies or the medical records of patients treated the usual way. The difficulty is making sure the borrowed group is truly similar, because without the coin toss there is no guarantee.

## How it works

1. **Specify the target trial** the externally controlled study is meant to emulate: eligibility, time zero, treatment strategies, outcomes and follow-up [[ref-d04-d06-hernan-2016-target-trial]].
2. **Select a fit-for-purpose data source**: control arms of earlier trials (similar data quality), disease registries or natural-history studies, or curated health-record data ([real-world evidence analytics](/domains/clinical-trials-and-research-intelligence/real-world-evidence-analytics)).
3. **Apply the trial's eligibility criteria** to external patients and align the start of follow-up (for example, the start of the same line of therapy) to avoid immortal-time bias.
4. **Balance measured prognostic factors** using propensity-score matching or weighting, or outcome regression.
5. **Estimate the effect**, commonly with [survival analysis](/technologies/survival-analysis) for time-to-event endpoints.
6. **Stress-test**: sensitivity analyses for unmeasured confounding, alternative data sources, and differences in outcome assessment.

A *hybrid* design keeps a smaller randomized control arm and augments it with external data through Bayesian dynamic borrowing, which discounts the external data when they conflict with the concurrent controls ([Bayesian modeling](/technologies/bayesian-modeling)).

## Workflow and stakeholders

Sponsors ([pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers), [biotechnology companies](/stakeholders/biotechnology-companies)) propose the design, usually after discussion with the [FDA](/stakeholders/fda) or [European Medicines Agency](/stakeholders/european-medicines-agency). Data are licensed from registries, [academic medical centers](/stakeholders/academic-medical-centers) or real-world data organisations such as [Flatiron Health](/companies/flatiron-health) (a registry example, not an endorsement). Statisticians and epidemiologists pre-specify the analysis; payers and health technology assessment bodies later scrutinise the comparison.

## Standards and infrastructure

External data are mapped to trial data structures ([CDISC](/standards/cdisc)) or to a common model such as the [OMOP CDM](/standards/omop-cdm). Endpoint definitions need harmonising: progression assessed from routine scans is not equivalent to protocol-scheduled, centrally reviewed imaging.

## Regulation, privacy and risk

Regulators evaluate external controls case by case. FDA draft guidance (2023) discusses design, data and analysis considerations and recommends early consultation; as draft guidance it reflects current thinking and is not binding [[ref-d04-d06-fda-external-controls]]. Acceptance has been most common where the disease course is well characterised and the expected effect is large. Patient-level external data carry privacy obligations under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) or [GDPR](/regulations/gdpr), and data-sharing agreements govern reuse of prior trial data.

## Limitations and challenges

- **No randomization**: adjustment only balances *measured* variables; unmeasured confounding remains possible.
- **Selection differences**: trial participants are often healthier than routinely treated patients.
- **Temporal drift**: supportive care, diagnostics and staging change over time, biasing historical comparisons.
- **Measurement differences**: visit schedules and outcome ascertainment differ between trials and practice.
- **Missing data** on key prognostic variables in routine records.
- **Analytic flexibility**: choosing the comparator after seeing outcomes invites bias, so pre-specification and blinding of outcome data during cohort selection matter.

## Economics and adoption

The appeal is fewer participants assigned to control, faster enrolment and feasibility in rare diseases; the cost is weaker evidence and greater regulatory and payer uncertainty.

## Research directions

Methods to quantify bias using negative-control outcomes, robust dynamic-borrowing priors, prognostic-score covariate adjustment within randomized trials, [privacy-preserving](/technologies/privacy-preserving-computation) analysis across data holders, and validation studies that test whether external controls can reproduce the control arms of completed randomized trials.

## Practical example

Hypothetical example: An invented sponsor runs a single-arm trial of fictional "RV-9" in 45 patients with a synthetic ultra-rare enzyme disorder. A natural-history registry holds 120 untreated patients. After applying the trial's criteria and aligning time zero to diagnosis-plus-six-months, 70 remain. Propensity weighting balances age, genotype class and baseline function. The pre-specified analysis shows slower decline with RV-9; a sensitivity analysis reports how strong an unmeasured confounder would have to be to explain the difference. The sponsor presents the result as supportive, non-randomized evidence.
