---
id: d07-s4
summary: Clinical risk prediction estimates an individual patient's probability of a future or current health state from their data, using scores and statistical or machine-learned models that require validation, calibration and monitoring.
technologyIds: [tech-machine-learning, tech-survival-analysis, tech-time-series-forecasting, tech-uncertainty-quantification, tech-deep-learning, tech-bayesian-modeling]
relatedSubdomainIds: [d14-s4, d14-s1, d09-s4, d09-s2, d26-s5, d24-s5, d30-s3, d07-s1]
keyTerms:
  - term: Discrimination
    definition: A prediction model's ability to assign higher risk to people who experience the outcome than to those who do not, often summarized by the area under the ROC curve.
  - term: Calibration
    definition: Agreement between predicted probabilities and observed outcome frequencies, so that among patients given a 10% risk about 10 in 100 have the event.
  - term: External validation
    definition: Evaluation of a prediction model on data from a different time, place or population than the data used to develop it.
  - term: Dataset shift
    definition: A change between the data a model was trained on and the data it encounters in use, which can silently degrade performance.
  - term: Decision curve analysis
    definition: A method that evaluates a prediction model by its net benefit across a range of risk thresholds at which a clinician would act.
referenceIds:
  - ref-d07-d09-van-calster-2019-calibration
  - ref-d07-d09-collins-2024-tripod-ai
  - ref-d07-d09-wong-2021-sepsis-model
  - ref-d07-d09-adams-2022-trews
  - ref-d07-d09-vickers-2006-decision-curve
  - ref-d07-d09-obermeyer-2019-bias
  - ref-d07-d09-onc-hti-1
  - ref-d07-d09-tangri-2011-kfre
reviewStatus: ai-drafted-unreviewed
---
## Overview

Risk prediction turns patient data into a probability: of having a condition now (diagnostic models) or of an event within a time horizon (prognostic models). Familiar examples include cardiovascular risk equations used to guide preventive therapy, bedside early-warning scores built from vital signs, and equations predicting progression of kidney disease [[ref-d07-d09-tangri-2011-kfre]]. A prediction becomes decision support only when it is attached to a threshold and an action.

## Plain-language explanation

A weather forecast that says "70% chance of rain" does not tell you whether to carry an umbrella, but it helps you decide. A clinical risk model does the same for health events. It looks at people who resembled this patient in the past and reports how often something happened to them. It is an estimate about a group applied to one person, and it can be wrong, especially when the patient differs from the people the model learned from.

## How it works

Development follows a pipeline: define the outcome and the prediction time point, assemble a cohort, choose predictors available at that time point, fit a model, and validate it.

{{diagram:data-pipeline}}

Simple scores assign points to a few variables and can be calculated by hand. Regression models produce a continuous probability. [Machine-learning](/technologies/machine-learning) models such as gradient-boosted trees and recurrent or transformer networks use hundreds of variables and update as new data arrive (see [time-series forecasting](/technologies/time-series-forecasting)). [Survival analysis](/technologies/survival-analysis) handles censoring, where follow-up ends before the event is observed.

Three properties are assessed. **Discrimination** measures ranking. **Calibration** measures whether probabilities are trustworthy; a model can rank well and still systematically over- or under-estimate risk, which misleads any decision based on a threshold [[ref-d07-d09-van-calster-2019-calibration]]. **Clinical utility** asks whether acting on the model does more good than harm at a realistic threshold, for which decision curve analysis is one method [[ref-d07-d09-vickers-2006-decision-curve]].

## Workflow and stakeholders

Scores surface as a column on a patient list, a banner, or an interruptive alert to a [nurse](/stakeholders/nurses) or [physician](/stakeholders/physicians), sometimes routed first to a rapid-response team. The paired action matters more than the number: a deterioration score with no defined response protocol changes nothing. Applications span [sepsis prediction](/domains/emergency-and-critical-care-technology/sepsis-prediction), [ICU intelligence](/domains/emergency-and-critical-care-technology/icu-intelligence), readmission, and [population risk assessment](/domains/public-health-intelligence/population-risk-assessment). Payer [risk adjustment](/domains/health-insurance-technology/risk-adjustment) uses similar mathematics for a financial rather than clinical purpose.

## Data, algorithms and AI

Predictors come from [longitudinal patient records](/domains/electronic-health-records/longitudinal-patient-records). Several pitfalls are specific to healthcare data. *Label leakage* occurs when a predictor encodes the clinician's existing suspicion (an antibiotic order "predicting" sepsis). *Informative missingness* means that whether a test was ordered is itself a signal. *Proxy outcomes* embed inequity: an algorithm that predicted healthcare cost as a stand-in for health need under-identified Black patients with the same illness burden [[ref-d07-d09-obermeyer-2019-bias]].

## Standards and infrastructure

Models are served from within the EHR or through [FHIR](/standards/hl7-fhir)-based services; outputs can be stored as RiskAssessment resources. Reporting guidance such as TRIPOD+AI specifies what developers should disclose about data, methods, performance and fairness [[ref-d07-d09-collins-2024-tripod-ai]]. Public critical-care data from MIMIC-IV supports method development.

## Regulation, privacy and risk

In the US, the [HTI-1 rule](/regulations/onc-hti-1) requires certified health IT to make source attributes of predictive decision support available to users [[ref-d07-d09-onc-hti-1]]. Whether a model is a medical device depends on its inputs, intended use and transparency under the FDA [CDS guidance](/regulations/fda-cds-guidance) and [SaMD](/regulations/samd) framework. Local [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance) is expected regardless of regulatory status.

## Limitations and challenges

Performance reported by a developer may not hold elsewhere. An external validation of a widely implemented proprietary sepsis model found poor discrimination and calibration and a high alert burden while missing many cases [[ref-d07-d09-wong-2021-sepsis-model]]. By contrast, a prospective multi-site study of a different sepsis early-warning system reported that timely clinician response to its alerts was associated with lower mortality, although the design was not randomized [[ref-d07-d09-adams-2022-trews]]. The contrast shows that results belong to a specific model, site and workflow. Models also drift as practice, coding and populations change, and a successful model can erase its own signal by prompting interventions that prevent the predicted outcome.

## Research directions

Priorities include continuous monitoring and recalibration, subgroup fairness auditing, conformal and other [uncertainty quantification](/technologies/uncertainty-quantification) methods that allow abstention, [federated learning](/domains/healthcare-cloud-and-computing/federated-learning) for multi-site training, and randomized evaluation of model-triggered interventions.

## Practical example

Hypothetical example: A fictional hospital evaluates a readmission model in silent mode for three months (all figures here are invented). Ranking is acceptable, but predicted risks are about twice the observed rates, so the planned 30% threshold would flag far too many patients. The team recalibrates on local data, sets the threshold by transitional-care nurse capacity, and schedules quarterly performance reviews by age group and language before any alert goes live.
