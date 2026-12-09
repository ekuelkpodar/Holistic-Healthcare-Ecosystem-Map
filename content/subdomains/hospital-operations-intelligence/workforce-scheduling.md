---
id: d21-s3
summary: Workforce scheduling determines how many clinicians and support staff of each skill are needed and assigns individuals to shifts, balancing patient demand, safety, labour rules, cost and staff preferences.
technologyIds: [tech-optimization-algorithms, tech-operations-research, tech-time-series-forecasting, tech-machine-learning]
relatedSubdomainIds: [d21-s1, d21-s4, d21-s5, d10-s2, d08-s1, d12-s3, d30-s5]
keyTerms:
  - term: Nurse rostering
    definition: The assignment of individual nurses to shifts over a planning period, subject to coverage requirements, contractual rules and personal preferences.
  - term: Patient acuity
    definition: A measure of how much nursing care a patient requires, used to adjust staffing beyond a simple count of patients.
  - term: Float pool
    definition: A group of staff not permanently assigned to one unit who are deployed each shift to wherever demand exceeds the scheduled staffing.
  - term: Integer programming
    definition: A mathematical optimisation method in which some or all decision variables must take whole-number values, well suited to assigning people to shifts.
  - term: Nursing hours per patient day
    definition: A staffing metric calculated as total nursing hours worked on a unit divided by the number of patient days, used for budgeting and benchmarking.
referenceIds:
  - ref-d19-d21-aiken-2002-nurse-staffing
  - ref-d19-d21-needleman-2011-nurse-staffing
  - ref-d19-d21-litvak-2005-variability
  - ref-d19-d21-hall-2006-patient-flow
reviewStatus: ai-drafted-unreviewed
---
## Overview

Labour is the largest component of hospital operating cost and the resource that most directly determines whether care is safe. Workforce scheduling covers the chain of decisions from long-range workforce planning, through building rosters weeks in advance, to adjusting staffing shift by shift. It applies to nurses, physicians, therapists, pharmacists, technicians and support staff, although nurse scheduling is the most studied. The topic is a core application of [operations research](/technologies/operations-research) within [hospital operations intelligence](/domains/hospital-operations-intelligence).

## Plain-language explanation

A hospital never closes, so someone must be on duty every hour of every day. Deciding who works when is a large puzzle. There must be enough staff with the right skills for the number and sickness of patients, but nobody should work unsafe hours, people have holidays and families, and the budget is limited. On top of that, nobody knows exactly how many patients will be there next Tuesday night. Scheduling is the craft of solving that puzzle fairly, and then adjusting it when the day turns out differently.

## How it works

Scheduling decisions are layered by time horizon.

1. **Workforce planning** (months to years): how many staff of each type to employ, given expected demand, turnover and leave.
2. **Staffing plans** (weeks to months): the number of staff required on each unit and shift, derived from budgeted census, acuity and target ratios or hours per patient day.
3. **Rostering** (weeks): assigning named individuals to shifts. This is a constraint satisfaction and optimisation problem. *Hard constraints* must hold, such as minimum coverage, required rest between shifts, maximum consecutive nights and skill mix. *Soft constraints* are preferences, such as requested days off and equitable distribution of weekends, which the solver satisfies as far as possible by minimising weighted penalties. Integer programming, constraint programming and metaheuristic search are the usual methods.
4. **Daily adjustment** (hours): reconciling the roster with actual census, acuity and absences by redeploying float pool staff, offering extra shifts, calling in temporary staff or, where permitted, sending staff home.

Demand for staff follows demand for care. If census varies widely from day to day, a fixed roster will be overstaffed on quiet days and understaffed on busy ones. Reducing avoidable variability, for instance by smoothing elective admissions, makes staffing more predictable and reduces stress on nurses [[ref-d19-d21-litvak-2005-variability]]. Staffing a service with random arrivals, such as an ED, is a queueing problem: the number of clinicians needed to keep waits acceptable rises faster than proportionally at high utilisation and changes by hour of day [[ref-d19-d21-hall-2006-patient-flow]].

## Workflow and stakeholders

Nurse managers and schedulers build rosters; many organisations use self-scheduling, in which staff choose shifts within rules before the manager balances the result. Staffing offices handle daily reallocation. Physician schedules are often built by departments, with residents' schedules subject to duty-hour limits. Unions and professional bodies negotiate rules. [Nurses](/stakeholders/nurses), [physicians](/stakeholders/physicians) and [pharmacists](/stakeholders/pharmacists) live with the outcomes, and [hospitals](/stakeholders/hospitals) bear the cost and the safety risk.

## Data, algorithms and AI

Inputs are census forecasts from [capacity forecasting](/domains/hospital-operations-intelligence/capacity-forecasting), acuity scores, staff qualifications, contracts, leave and preferences. [Time-series forecasting](/technologies/time-series-forecasting) estimates demand by unit and shift; [machine learning](/technologies/machine-learning) models have been applied to predicting absence and turnover, with the usual caveats about generalisation and fairness. [Optimization algorithms](/technologies/optimization-algorithms) produce the roster. Technology can also change the work itself: [virtual nursing](/domains/virtual-healthcare/virtual-nursing), [ambient AI scribes](/domains/clinical-documentation/ambient-ai-scribes) and [hospital delivery robots](/domains/medical-robotics/hospital-delivery-robots) aim to remove tasks from bedside staff, though their effect on staffing requirements is not well established.

## Regulation, privacy and risk

Staffing rules vary by jurisdiction. Some places mandate minimum nurse-to-patient ratios by law; others require staffing committees or public reporting; working-time laws and collective agreements limit shift length and rest. Observational research has linked staffing to outcomes. A study of hospitals in one US state found that higher patient-to-nurse ratios were associated with higher surgical patient mortality and with nurse burnout [[ref-d19-d21-aiken-2002-nurse-staffing]], and a study at a single academic medical centre associated exposure to below-target staffing shifts with increased mortality [[ref-d19-d21-needleman-2011-nurse-staffing]]. These are associations from observational designs and do not by themselves define an optimal ratio. Scheduling data are personnel data and need corresponding protection.

## Limitations and challenges

Acuity tools are imperfect and can be gamed. Optimised rosters that ignore fatigue, team continuity or perceived fairness are rejected by staff or contribute to turnover. Labour shortages make some constraints infeasible, so the question becomes which shortfall is least harmful. Schedules are disrupted daily by sickness and surges, and frequent last-minute changes erode morale.

## Economics and adoption

Understaffing raises overtime, temporary staffing costs and turnover; overstaffing raises cost without benefit. Temporary agency staff are typically more expensive per hour than employed staff. Flexible resources such as float pools trade a standing cost for reduced premium pay and safer coverage. Scheduling software is widely used; the degree of mathematical optimisation inside it varies.

## Practical example

Hypothetical example: a fictional 28-bed medical unit needs five nurses on day shifts and four at night. The scheduling system collects preferences from thirty-four nurses, then solves a six-week roster that meets coverage, gives every nurse at least eleven hours between shifts and no more than three consecutive nights, and satisfies most requested days off. Two days before a predicted high-census weekend, the staffing office adds a float pool nurse to Saturday days. On the day, one nurse is ill and a part-time colleague accepts an extra shift through the system's notification.
