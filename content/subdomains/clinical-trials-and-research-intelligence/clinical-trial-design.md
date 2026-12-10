---
id: d05-s2
summary: Clinical trial design is the set of scientific choices—question, population, comparator, randomization, blinding, endpoints, sample size and analysis plan—that determine whether a trial can give a valid and useful answer.
technologyIds: [tech-bayesian-modeling, tech-survival-analysis, tech-causal-inference, tech-optimization-algorithms, tech-machine-learning]
relatedSubdomainIds: [d05-s1, d05-s3, d05-s4, d05-s5, d04-s4, d01-s5, d30-s2]
keyTerms:
  - term: Adaptive design
    definition: A trial design that allows pre-specified modifications, such as stopping early or changing allocation ratios, based on accumulating data while preserving statistical validity.
  - term: Non-inferiority trial
    definition: A trial designed to show that a new treatment is not worse than an active comparator by more than a pre-specified margin, rather than to show superiority.
  - term: Intention-to-treat analysis
    definition: An analysis that includes all randomized participants in the group to which they were assigned, regardless of the treatment actually received, preserving the benefit of randomization.
  - term: Type I error
    definition: The error of concluding that a treatment effect exists when it does not; its probability is the significance level, conventionally controlled at 5 percent two-sided.
  - term: Platform trial
    definition: A trial conducted under a master protocol in which multiple treatments are evaluated against a shared control and arms can be added or dropped over time.
referenceIds: [ref-d04-d06-ich-efficacy, ref-d04-d06-schulz-2010-consort, ref-d04-d06-cdisc, ref-d04-d06-clinicaltrials-gov]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Design decisions made before the first participant enrols fix what a trial can and cannot conclude. Good design states a precise question, removes bias through randomization and blinding, chooses endpoints that matter, and enrols enough participants to distinguish a real effect from chance — without exposing more people than necessary to an unproven intervention. The principles are codified in international guidelines on statistical principles, estimands and control-group choice [[ref-d04-d06-ich-efficacy]] and in reporting standards such as CONSORT, which lists what readers need to judge a randomized trial [[ref-d04-d06-schulz-2010-consort]].

## Plain-language explanation

Designing a trial is like designing a fair race. You decide who may enter, make sure the starting line is the same for everyone by assigning lanes at random, hide from the judges who is in which lane, agree beforehand what counts as winning, and make sure there are enough runners that one lucky sprint does not decide the result. If any of these is done badly, the result cannot be trusted no matter how carefully the race is run afterwards.

## How it works

**Question and estimand.** The protocol defines population, treatment, comparator, outcome variable and how intercurrent events (stopping treatment, rescue medication, death) are handled.

**Structure.**

| Design | Idea | Typical use |
|---|---|---|
| Parallel group | Each participant receives one arm | Default for confirmatory trials |
| Crossover | Each participant receives treatments in sequence with washout | Stable chronic conditions, short-acting treatments |
| Factorial | Two interventions tested at once in a 2×2 layout | Independent interventions |
| Cluster randomized | Sites or communities are randomized | Service-level or public-health interventions |
| Group sequential / adaptive | Planned interim looks with stopping or modification rules | Ethical and efficient confirmatory trials |
| Basket, umbrella, platform | Master protocols covering several diseases or treatments | Biomarker-defined [oncology](/domains/specialty-medicine/oncology-ai) and pandemics |

**Hypothesis.** Superiority, non-inferiority or equivalence; non-inferiority needs a justified margin and a comparator with established effect.

**Sample size.** Computed from significance level, power, variability and target effect; for time-to-event endpoints the number of *events*, not participants, drives power ([survival analysis](/technologies/survival-analysis)).

**Error control.** Multiple endpoints, arms and interim analyses inflate Type I error unless handled by hierarchical testing, alpha-spending functions or other pre-specified methods.

**Analysis.** The intention-to-treat principle preserves randomization; per-protocol and sensitivity analyses probe robustness. Missing data strategy is specified in advance.

## Workflow and stakeholders

Clinicians, biostatisticians, clinical pharmacologists, operations staff and patient representatives at the sponsor ([pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers), [academic medical centers](/stakeholders/academic-medical-centers)) draft the protocol and statistical analysis plan. Sponsors may seek scientific advice from the [FDA](/stakeholders/fda) or [European Medicines Agency](/stakeholders/european-medicines-agency). [Institutional review boards](/stakeholders/institutional-review-boards) assess whether risks are justified by the design.

## Data, algorithms and AI

Design draws on prior-phase data, natural-history data, [computational disease models](/domains/systems-biology-and-network-medicine/computational-disease-modeling) for dose rationale, and [real-world data](/domains/clinical-trials-and-research-intelligence/real-world-evidence-analytics) for event rates and eligibility impact. Clinical trial simulation evaluates operating characteristics (power, Type I error, expected size) of complex designs. [Bayesian modeling](/technologies/bayesian-modeling) supports response-adaptive randomization and borrowing of external information. [Machine learning](/technologies/machine-learning) is used for prognostic covariate adjustment and enrichment hypotheses; these uses must be pre-specified to avoid data-driven bias.

## Standards and infrastructure

[CDISC](/standards/cdisc) standards cover protocol representation, data collection, tabulation and analysis datasets [[ref-d04-d06-cdisc]]. Trial registration with pre-specified outcomes on a public registry makes later outcome switching visible [[ref-d04-d06-clinicaltrials-gov]].

## Regulation, privacy and risk

[ICH E6 Good Clinical Practice](/regulations/ich-e6-gcp) and, in the US, [FDA clinical trial requirements](/regulations/fda-clinical-trial-requirements) frame design obligations. These are a mix of binding regulation and guidance; regulators accept alternative approaches if justified. See [FDA regulatory intelligence](/domains/healthcare-regulatory-intelligence/fda-regulatory-intelligence).

## Limitations and challenges

- Protocol complexity — many procedures and criteria — increases burden, amendments and missing data.
- Surrogate endpoints speed trials but may not predict clinical benefit.
- Adaptive designs demand more planning, simulation and firewalling of interim results.
- Subgroup findings are prone to false positives unless pre-specified and replicated.
- Explanatory designs with tight control may not reflect routine practice; pragmatic designs trade control for generalisability.

## Research directions

Estimand-centred design, platform trials as standing infrastructure, digital and patient-centred endpoints, Bayesian borrowing from [external controls](/domains/clinical-trials-and-research-intelligence/synthetic-control-arms), and trials embedded in health-record systems are active areas.

## Practical example

Hypothetical example: An invented sponsor plans a Phase 2 dose-finding study of fictional "BR-204" at three doses versus placebo. Simulation of 10,000 synthetic trials shows that a design with one interim analysis, dropping doses that meet a futility rule, reaches the same power with fewer expected participants than a fixed four-arm design, while keeping Type I error at the planned level. The rule, timing and statistical boundaries are written into the protocol before enrolment starts.
