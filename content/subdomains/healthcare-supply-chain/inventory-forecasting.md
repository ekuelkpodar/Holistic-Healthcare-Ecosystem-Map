---
id: d22-s3
summary: Methods for predicting consumption of drugs and supplies and converting those predictions into stock levels and replenishment orders that balance availability against cost and expiry waste.
technologyIds: [tech-time-series-forecasting, tech-optimization-algorithms, tech-operations-research, tech-machine-learning, tech-bayesian-modeling, tech-uncertainty-quantification]
relatedSubdomainIds: [d22-s1, d22-s4, d22-s5, d21-s4, d21-s5, d26-s3, d25-s2]
keyTerms:
  - term: Intermittent demand
    definition: A usage pattern with many zero-demand periods and occasional non-zero spikes, common for specialty supplies and rarely used drugs, which standard smoothing methods forecast poorly.
  - term: Service level
    definition: The target probability of not running out during a replenishment cycle, or the target fraction of demand filled from stock; it determines how much safety stock is held.
  - term: Reorder point
    definition: The inventory position (on hand plus on order) at which a replenishment order is triggered, equal to expected lead-time demand plus safety stock.
  - term: Two-bin kanban
    definition: A replenishment method in which each item is stored in two bins; emptying the first triggers a reorder while the second covers demand until the refill arrives.
  - term: Forecast bias
    definition: A systematic tendency of forecasts to run above or below actual demand, measured as the mean signed error, as distinct from random forecast scatter.
referenceIds: [ref-d22-d24-lee-1997-bullwhip, ref-d22-d24-nasem-2022-supply-chains, ref-d22-d24-fda-drug-shortages]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Inventory forecasting turns historical consumption and knowledge of upcoming activity into estimates of future demand for each item at each stocking location, and then into inventory policy: how much to hold and when to reorder. In healthcare the problem has unusual features: very large item counts, many slow-moving but clinically critical items, expiry dates, substitution between products, and demand driven by patient mix rather than price. It is a subdomain of the [healthcare supply chain](/domains/healthcare-supply-chain) and shares methods with [capacity forecasting](/domains/hospital-operations-intelligence/capacity-forecasting).

## Plain-language explanation

A supply room that holds too little runs out; one that holds too much wastes money and throws away expired product. Forecasting is how a hospital estimates what it will need next week or next month. The estimate is never exactly right, so the hospital also keeps a cushion. The less predictable the usage and the slower the resupply, the bigger the cushion has to be.

## How it works

1. **Clean the history.** Remove returns, transfers and bulk moves so the series reflects true consumption; flag periods when the item was out of stock, because recorded usage then understates demand.
2. **Classify items.** ABC analysis ranks items by spend; a criticality rating ranks them by clinical consequence of a stock-out; demand-pattern classification separates smooth, erratic and intermittent items.
3. **Forecast.** Smooth items suit exponential smoothing or ARIMA-family models with weekly seasonality. Intermittent items use Croston-type methods that forecast demand size and interval separately. Procedure-driven items can be forecast from the surgical schedule and preference cards rather than from history.
4. **Quantify uncertainty.** A point forecast is not enough; the policy needs the distribution of demand over the lead time.
5. **Set policy.** Reorder point = mean lead-time demand + z × standard deviation of lead-time demand. Order quantities follow economic-order-quantity logic or fixed delivery cycles. On nursing units this becomes PAR levels or two-bin kanban.
6. **Monitor.** Track forecast error (for example mean absolute scaled error), bias, fill rate, stock-outs, turns and expired value, and re-tune.

## Workflow and stakeholders

Supply chain analysts and pharmacy buyers own the models; [nurses](/stakeholders/nurses) and operating-room staff generate the consumption signals and feel the consequences; distributors run their own forecasts from hospital orders. When each tier forecasts from the orders of the tier below instead of from true consumption, variability is amplified upstream, the bullwhip effect [[ref-d22-d24-lee-1997-bullwhip]]. Sharing point-of-use data with distributors dampens it.

## Data, algorithms and AI

Inputs include issue transactions, cabinet withdrawals, census and case-mix from the [electronic health record](/domains/electronic-health-records), the surgical schedule, seasonal illness indicators from [infectious disease surveillance](/domains/public-health-intelligence/infectious-disease-surveillance), and supplier lead-time history. Beyond classical [time-series forecasting](/technologies/time-series-forecasting), gradient-boosted trees and neural sequence models can pool information across thousands of items; hierarchical reconciliation keeps unit-level and hospital-level forecasts consistent; [Bayesian models](/technologies/bayesian-modeling) help for new items with little history. In forecasting research generally, simple methods are often hard to beat for individual sparse series, so gains from complex models should be demonstrated on held-out data rather than assumed. [Optimization](/technologies/optimization-algorithms) then allocates limited storage space or constrained supply.

## Standards and infrastructure

Forecasts run in enterprise resource planning or specialized planning software fed by [ETL pipelines](/domains/healthcare-data-engineering/etl-pipelines). Reliable item identity (GTIN, NDC, UDI) and consistent units of measure (each, box, case) are prerequisites; unit-of-measure errors are a classic cause of absurd forecasts.

## Regulation, privacy and risk

Inventory forecasting is an operational function and is not generally regulated as a medical device. Risks are indirect: an under-forecast of a critical drug becomes a patient-safety event. Patient-level inputs fall under privacy law (in the US, the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule)); most models need only aggregated counts.

## Limitations and challenges

History does not contain events that have not happened: a pandemic surge or a supplier failure is outside the training data. Shortages distort history through substitution, so demand for one item appears in another. Hoarding during perceived scarcity inflates signals. FDA's shortage list is informative but lags the first signs of trouble [[ref-d22-d24-fda-drug-shortages]].

## Economics and adoption

Benefits come from lower expired waste, fewer expedited shipments and less nursing time spent hunting for supplies. Just-in-time targets that minimize inventory reduce cost but also buffers; national reviews have recommended explicit buffer strategies for critical products [[ref-d22-d24-nasem-2022-supply-chains]].

## Research directions

Probabilistic forecasting for intermittent demand, joint forecasting of substitutable items, scenario-based planning for low-probability shocks, and decision-focused learning that trains models on inventory cost rather than forecast error. The [supply chain disruption simulation](/simulations/supply-chain-disruption) illustrates how policy parameters behave under shocks.

## Practical example

Hypothetical example: At an invented community hospital, a specialty chest-drain kit is used 0, 0, 3, 0, 1, 0, 0, 2 times over eight weeks. A moving average predicts 0.75 per week and suggests holding two. A Croston-style analysis shows non-zero demand about every 2.7 weeks with average size 2 and a supplier lead time of three weeks. Because the item is rated clinically critical, the analyst sets the reorder point at 6 rather than 2, accepting higher holding cost for a low-cost, life-saving item. All numbers are synthetic.
