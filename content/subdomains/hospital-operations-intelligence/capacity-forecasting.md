---
id: d21-s4
summary: Capacity forecasting predicts future patient arrivals, admissions, census and resource demand over horizons from hours to years so that hospitals can plan beds, staff and surge responses.
technologyIds: [tech-time-series-forecasting, tech-machine-learning, tech-uncertainty-quantification, tech-bayesian-modeling, tech-survival-analysis]
relatedSubdomainIds: [d21-s1, d21-s2, d21-s3, d26-s3, d22-s3, d14-s2, d07-s4]
keyTerms:
  - term: Forecast horizon
    definition: The length of time into the future that a forecast covers, which determines the decisions it can inform and the accuracy that can be expected.
  - term: Seasonality
    definition: A pattern in a time series that repeats at a fixed interval, such as hour of day, day of week or time of year.
  - term: Prediction interval
    definition: A range, stated with a probability, within which a future observation is expected to fall, conveying the uncertainty of a forecast.
  - term: Backtesting
    definition: Evaluating a forecasting method by repeatedly generating forecasts from past data as if in real time and comparing them with what subsequently happened.
  - term: Surge capacity
    definition: A hospital's ability to expand beds, staff and supplies beyond normal operating levels in response to a sudden or sustained rise in demand.
referenceIds:
  - ref-d19-d21-jones-2008-ed-forecasting
  - ref-d19-d21-bagust-1999-bed-dynamics
  - ref-d19-d21-hall-2006-patient-flow
reviewStatus: ai-drafted-unreviewed
---
## Overview

Operational decisions in hospitals are commitments made before demand is known: rosters are published weeks ahead, elective surgery is booked days ahead, and beds must be freed hours before the patients who need them arrive. Capacity forecasting supplies the estimates on which those commitments rest. It is the main hospital application of [time-series forecasting](/technologies/time-series-forecasting) and feeds [bed management](/domains/hospital-operations-intelligence/bed-management), [workforce scheduling](/domains/hospital-operations-intelligence/workforce-scheduling) and [resource allocation](/domains/hospital-operations-intelligence/resource-allocation).

## Plain-language explanation

A weather forecast does not tell you exactly what will happen, but it is good enough to decide whether to carry an umbrella. Hospitals need the same kind of help. How many people will come to the emergency department tomorrow? How many beds will be full on Friday? Past patterns give strong hints: Mondays are usually busy, winters bring more respiratory illness, and a patient who had major surgery yesterday will probably still be here tomorrow. Forecasting turns those patterns into numbers, with an honest statement of how uncertain they are.

## How it works

Forecasts are organised by horizon.

- **Hours to a day**: ED arrivals, admissions from the ED, discharges and end-of-day census, used to decide placements and escalation.
- **Days to weeks**: unit-level census and surgical demand, used for staffing and elective scheduling.
- **Months to years**: service-line volumes for budgeting, recruitment and facility planning.

Census at a future time equals current census plus arrivals minus departures, so a forecast combines three components. *Unscheduled arrivals* are modelled statistically. Daily ED volumes have marked weekly and seasonal patterns, and a comparison of methods at three hospitals concluded that regression on calendar variables, with allowance for site-specific special days and autocorrelation, was a sound approach that more complex models did not consistently beat [[ref-d19-d21-jones-2008-ed-forecasting]]. *Scheduled arrivals* are read from the surgical and admission schedules. *Departures* depend on each current patient's remaining length of stay, which can be estimated from historical distributions by diagnosis and procedure or by patient-level models, including [survival analysis](/technologies/survival-analysis) methods that handle patients whose stay has not yet ended.

A useful forecast is probabilistic. Capacity decisions hinge on peaks, not averages: a unit sized for mean demand will face demand above its capacity on roughly half of days. Simulation work on emergency admissions illustrates how the risk of bed shortage depends on the distribution of demand relative to capacity [[ref-d19-d21-bagust-1999-bed-dynamics]]. Forecasts are therefore best expressed as prediction intervals or as the probability of exceeding a threshold, drawing on [uncertainty quantification](/technologies/uncertainty-quantification).

## Workflow and stakeholders

Analysts in hospital operations or finance build and maintain models. Bed managers, nursing supervisors and staffing offices consume short-horizon forecasts at daily huddles; perioperative and service-line leaders use medium-horizon ones; executives and planners at [hospitals](/stakeholders/hospitals) and [national and regional healthcare authorities](/stakeholders/national-and-regional-healthcare-authorities) use long-horizon projections. Forecasts earn trust when their track record is visible and when they are tied to an explicit action, such as a staffing trigger.

## Data, algorithms and AI

Core inputs are historical admit-discharge-transfer events, ED timestamps and schedules. External signals can add information: public holidays, school terms, weather, local events and indicators from [infectious disease surveillance](/domains/public-health-intelligence/infectious-disease-surveillance). Methods range from seasonal naive baselines, exponential smoothing and autoregressive models to gradient-boosted trees and neural networks, and to [Bayesian modeling](/technologies/bayesian-modeling) for hierarchical forecasts across units. Good practice evaluates candidates by backtesting against simple baselines, reports error by horizon and checks the calibration of intervals. Patient-level [machine learning](/technologies/machine-learning) predictions of admission or discharge can be summed into census forecasts; such models share the validation concerns discussed under [clinical risk prediction](/domains/clinical-decision-support/clinical-risk-prediction).

## Regulation, privacy and risk

Aggregate forecasting poses little direct clinical risk, but models built on patient-level data process protected health information and need appropriate safeguards. Patient-level discharge predictions shown to clinicians could influence care decisions, which raises governance questions about transparency and bias. Over-reliance on a point forecast is an operational risk; planning should consider the plausible range.

## Limitations and challenges

Forecasts assume that the future resembles the past. Structural breaks, such as a pandemic, a new service, the closure of a nearby hospital or a change in admission policy, invalidate learned patterns, and models must be monitored and refitted. Observed historical volumes reflect constrained supply: recorded admissions understate true demand when patients were diverted or left without being seen. Small units have noisy counts that are inherently hard to predict. Forecasts can also be self-defeating, because acting on a predicted surge changes the outcome and complicates evaluation.

## Research directions

Current work addresses hierarchical forecasts that are consistent across unit, hospital and region; integration with epidemic models for [outbreak prediction](/domains/public-health-intelligence/outbreak-prediction); decision-focused methods that optimise the downstream staffing or scheduling outcome rather than forecast error alone; and rapid adaptation after structural change.

## Practical example

Hypothetical example: a fictional hospital produces a daily 6 am forecast of midnight census for each unit. For the medical floor it reports a median of 52 occupied beds out of 56 and a one-in-five chance of exceeding 56. Because the probability of overflow crosses the hospital's agreed trigger, the staffing office arranges an additional nurse for the evening and case managers review the six patients with the highest predicted likelihood of discharge. A weekly report compares forecasts with outcomes and shows that intervals have been well calibrated over the past quarter. All figures are invented.
