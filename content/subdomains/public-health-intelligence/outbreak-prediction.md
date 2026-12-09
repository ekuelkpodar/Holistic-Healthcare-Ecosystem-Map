---
id: d26-s3
summary: Outbreak prediction combines aberration detection, nowcasting and short-term forecasting to recognize unusual disease activity early and to project its near-term course with quantified uncertainty.
technologyIds: [tech-time-series-forecasting, tech-anomaly-detection, tech-bayesian-modeling, tech-machine-learning, tech-uncertainty-quantification]
relatedSubdomainIds: [d26-s1, d26-s2, d26-s4, d21-s4, d14-s2, d22-s3, d13-s1]
keyTerms:
  - term: Nowcasting
    definition: Estimating the current true level of disease activity by statistically correcting recent counts for reporting delays that leave the latest data incomplete.
  - term: Aberration detection
    definition: Statistical monitoring that flags counts significantly above an expected baseline derived from historical data, adjusting for trend, seasonality and day-of-week effects.
  - term: Effective reproduction number (Rt)
    definition: The average number of secondary infections per case at time t given current immunity and behaviour; values above 1 indicate growing transmission.
  - term: Ensemble forecast
    definition: A forecast formed by combining the predictive distributions of several independent models, which is typically more reliable than most individual members.
  - term: Probabilistic forecast
    definition: A forecast expressed as a distribution or set of quantiles rather than a single number, allowing its calibration and sharpness to be scored against outcomes.
referenceIds: [ref-d25-d27-ginsberg-2009-flu-search, ref-d25-d27-lazer-2014-google-flu, ref-d25-d27-cori-2013-reproduction-number, ref-d25-d27-cdc-cfa]
reviewStatus: ai-drafted-unreviewed
---
## Overview

"Outbreak prediction" covers three distinct tasks that are often conflated. Detection asks whether something unusual is happening now. Nowcasting asks what the true current situation is, given that recent data are incomplete. Forecasting asks what will happen over the coming days or weeks. Predicting where and when an entirely new pathogen will emerge is a fourth and much harder problem for which reliable methods do not exist; risk mapping can indicate where spillover is more likely but not when.

## Plain-language explanation

Health agencies try to treat disease the way meteorologists treat weather. First they check whether today's numbers look abnormal for the season. Then, because reports arrive late, they estimate what today's real numbers probably are. Finally they forecast the next few weeks, giving a range rather than one number. Like weather forecasts, these are useful for the near future and unreliable far ahead, especially because people change their behaviour when they hear the forecast.

## How it works

**Detection.** A baseline is modelled from past data, for example by regression with seasonal terms or by moving averages, and the current count is compared with a threshold. Cumulative-sum (CUSUM) methods accumulate small excesses to detect gradual rises; spatial scan statistics search for geographic clusters. Sensitivity trades off against false alarms, each of which costs investigator time.

**Nowcasting.** The historical distribution of delays between event and report is used to inflate recent counts, usually within a [Bayesian](/technologies/bayesian-modeling) model that yields credible intervals.

**Transmission tracking.** Rt is estimated from the incidence series and serial interval distribution [[ref-d25-d27-cori-2013-reproduction-number]]; a sustained estimate above 1 signals growth before raw counts look alarming.

**Forecasting.** Approaches include statistical [time-series models](/technologies/time-series-forecasting), mechanistic models from [epidemiological modeling](/domains/public-health-intelligence/epidemiological-modeling) and [machine learning](/technologies/machine-learning). Collaborative hubs collect quantile forecasts from many teams in a common format and publish an ensemble; forecasts are scored with proper scoring rules such as the weighted interval score and checked for calibration (do 90% intervals contain the truth about 90% of the time?).

## Workflow and stakeholders

Forecasters in agencies such as the [CDC](/stakeholders/cdc) [[ref-d25-d27-cdc-cfa]] and in [universities](/stakeholders/academic-research-institutions) publish outputs for health officials, [hospitals](/stakeholders/hospitals) planning staffing and beds (see [capacity forecasting](/domains/hospital-operations-intelligence/capacity-forecasting)), and supply planners managing antivirals, vaccines and protective equipment ([inventory forecasting](/domains/healthcare-supply-chain/inventory-forecasting)). Communication is part of the method: a forecast that decision-makers misread as certain can do harm.

## Data, algorithms and AI

Signals come from the streams described in [infectious disease surveillance](/domains/public-health-intelligence/infectious-disease-surveillance): case and hospitalization counts, syndromic visits, laboratory positivity, wastewater concentrations and genomic variant frequencies. Non-traditional signals include search queries, over-the-counter sales, absenteeism and aggregated data from [wearable biosensors](/domains/wearables-and-remote-monitoring/biosensors). Google Flu Trends showed both the appeal and the hazard: a model built on search queries estimated influenza-like illness ahead of official reports [[ref-d25-d27-ginsberg-2009-flu-search]], but later produced large overestimates, attributed to overfitting among many candidate queries and to changes in the search platform and in user behaviour [[ref-d25-d27-lazer-2014-google-flu]]. The lesson generally drawn is that digital signals work best as supplements anchored to conventional surveillance, with continual recalibration.

## Standards and infrastructure

Forecast hubs define submission schemas (target, horizon, location, quantile) and maintain open archives that allow retrospective evaluation. Pipelines depend on timely, versioned surveillance data, because data revisions change both training targets and scores.

## Regulation, privacy and risk

Forecasts are not regulated, but [uncertainty quantification](/technologies/uncertainty-quantification) and clear statements of assumptions are professional obligations. Mobility and search data must be aggregated to prevent re-identification. Over-warning erodes trust; under-warning costs lives.

## Limitations and challenges

Skill declines quickly beyond a few weeks. Turning points (peaks and resurgences) are the hardest to forecast and the most important. Novel variants, policy changes and behavioural feedback break historical relationships. Models trained on one pathogen or period transfer poorly.

## Economics and adoption

The value of a forecast lies in decisions it improves, which is hard to measure; sustained investment has therefore lagged behind demonstrated technical feasibility.

## Research directions

Forecasts conditioned on variant dynamics, behaviour-aware models, principled fusion of wastewater with clinical data, and decision-focused evaluation.

## Practical example

Hypothetical example: a fictional state's ensemble gives a median of 400 synthetic influenza admissions next week with a 90% interval of 280 to 560. A hospital coalition plans to the upper bound, opening surge beds, and afterwards compares the observed value of 450 with the interval to track calibration.
