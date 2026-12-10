---
id: d15-s3
summary: Hospital simulation models patient flow, beds, staff and equipment as a system of random arrivals, queues and constrained resources so that planners can test operational changes on a computer before trying them on a live hospital.
technologyIds: [tech-operations-research, tech-agent-based-modeling, tech-system-dynamics, tech-digital-twins, tech-time-series-forecasting, tech-optimization-algorithms]
relatedSubdomainIds: [d21-s1, d21-s2, d21-s4, d21-s3, d21-s5, d14-s2, d14-s1, d15-s1, d18-s5, d26-s1]
keyTerms:
  - term: Discrete-event simulation (DES)
    definition: A modelling method that represents a system as a sequence of events occurring at discrete times, with entities such as patients queueing for limited resources such as beds and staff.
  - term: Queueing theory
    definition: The mathematical study of waiting lines, relating arrival rates, service times and the number of servers to waiting times and occupancy.
  - term: Utilisation
    definition: The fraction of a resource's available capacity that is in use; as utilisation approaches 100% in a system with random demand, waiting times rise steeply.
  - term: Warm-up period
    definition: The initial portion of a simulation run that is discarded because the model starts empty and has not yet reached conditions representative of normal operation.
  - term: Operational validation
    definition: Checking that a simulation reproduces observed performance of the real system, such as historical waiting times and occupancy, before it is used to predict the effect of changes.
referenceIds:
  - ref-d13-d15-karnon-2012-des
  - ref-d13-d15-nasem-2024-digital-twins
reviewStatus: ai-drafted-unreviewed
---
## Overview

A hospital is a network of queues: patients arrive unpredictably, wait for triage, beds, scans, theatres and discharge, and compete for finite staff and equipment. Hospital simulation represents this system in software to answer "what if?" questions about capacity, scheduling and layout. It is among the oldest and most practical forms of simulation in healthcare. A hospital "digital twin" extends a simulation by connecting it to live operational data so that it mirrors the current state and forecasts the next hours or days.

## Plain-language explanation

Imagine a busy supermarket with a few checkouts. If customers arrive faster than cashiers can serve them, queues grow, and they grow much faster than you might expect once the tills are nearly always busy. Hospitals behave the same way, with beds and staff in place of tills. A hospital simulation is a computer model in which thousands of pretend patients arrive, wait and are treated according to realistic timings. Managers can then try changes, such as adding beds, changing shift patterns or discharging earlier in the day, and see the likely effect without risking real patients. You can experiment with a simple version in the Atlas's [hospital patient flow simulation](/simulations/hospital-patient-flow).

## How it works

**Queueing foundations.** For a simple queue, average waiting depends on the arrival rate, the service rate, the number of servers and the variability of each. The key insight is nonlinearity: a ward running at 95% average occupancy has far less ability to absorb random surges than one at 85%, so small changes in demand or length of stay cause large changes in waits and in the chance that no bed is free.

**Discrete-event simulation.** Real hospitals are too complex for formulas, so discrete-event simulation (DES) is used. The modeller defines entities (patients with attributes such as acuity), resources (beds, nurses, scanners), pathways (the sequence of activities) and probability distributions for arrivals and durations fitted to historical data. The simulation advances from event to event, sampling random numbers, and is replicated many times to estimate averages and ranges. Good-practice guidance covers structural development, parameter estimation, implementation, analysis and reporting of DES in healthcare [[ref-d13-d15-karnon-2012-des]].

**Other methods.** [Agent-based models](/technologies/agent-based-modeling) give patients and staff individual behaviour, useful for infection spread within a hospital; [system dynamics](/technologies/system-dynamics) models aggregate flows and feedback at the level of a region; [optimisation](/technologies/optimization-algorithms) searches for the best schedule within a simulated system.

**From simulation to twin.** Connecting the model to admission, transfer and discharge feeds initialises it with today's census; forecasting models supply expected arrivals; the simulation projects bed states forward and is re-run as conditions change.

## Workflow and stakeholders

Operations analysts, industrial engineers and clinical leaders at [hospitals](/stakeholders/hospitals) frame the question, map processes with frontline [nurses](/stakeholders/nurses) and [physicians](/stakeholders/physicians), extract event data from the [EHR](/domains/electronic-health-records) via [clinical data warehouses](/domains/healthcare-data-engineering/clinical-data-warehouses), build and validate the model, and present scenarios to decision-makers. Results inform [bed management](/domains/hospital-operations-intelligence/bed-management), [patient flow optimization](/domains/hospital-operations-intelligence/patient-flow-optimization), [workforce scheduling](/domains/hospital-operations-intelligence/workforce-scheduling) and [capacity forecasting](/domains/hospital-operations-intelligence/capacity-forecasting). Engagement of clinical staff in building the model strongly affects whether findings are trusted and implemented.

## Data, algorithms and AI

Inputs are timestamps for arrival, triage, bed request, bed assignment, procedure start and end, and discharge; staffing rosters; and bed and equipment inventories. Length-of-stay distributions are typically right-skewed, so averages mislead and full distributions are needed. [Time-series forecasting](/technologies/time-series-forecasting) predicts arrivals by hour and day; [machine learning](/technologies/machine-learning) predicts individual length of stay or discharge readiness to feed short-horizon twins. Validation compares simulated with historical waiting times, occupancy and throughput (operational validation), followed by sensitivity analysis on uncertain inputs.

## Standards and infrastructure

There is no dedicated interoperability standard for hospital simulation models. Live feeds use [HL7 v2](/standards/hl7-v2) admission-discharge-transfer messages or [HL7 FHIR](/standards/hl7-fhir) Encounter resources. Models run on desktop simulation packages, open-source libraries or cloud platforms; privacy-preserving development can use [synthetic healthcare data](/domains/healthcare-data-engineering/synthetic-healthcare-data).

## Regulation, privacy and risk

Operational simulations are not medical devices because they inform management decisions, not individual diagnosis or treatment. They do use patient-level event data, so the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) (US) or [GDPR](/regulations/gdpr) (EU) governs access, with de-identification where possible. The main risk is decisional: an unvalidated model can justify closing beds or cutting staff on false premises.

## Limitations and challenges

- Human behaviour adapts: staff speed up, bend rules or prioritise differently under pressure in ways a model rarely captures.
- Data record when events were documented, not always when they happened.
- Models are built for one question and age quickly as processes change.
- Rare extreme events (mass-casualty incidents, pandemics) lie outside historical distributions.
- Many hospital simulation studies report model results without evidence that recommendations were implemented or outcomes improved.

Under the strict definition, a system qualifies as a digital twin only if it is continually updated from its physical counterpart and informs decisions about it [[ref-d13-d15-nasem-2024-digital-twins]]; many offerings marketed as hospital twins are dashboards or periodic simulations.

## Economics and adoption

Simulation is inexpensive compared with capital projects and is routinely used in planning new buildings and service reconfigurations. Ongoing operational twins require sustained data engineering. Analytics companies such as [LeanTaaS](/companies/leantaas) and [Qventus](/companies/qventus), and imaging and equipment vendors including [GE HealthCare](/companies/ge-healthcare), offer hospital operations products that use prediction, optimisation or simulation.

## Research directions

Hybrid simulation combining DES, agent-based and system dynamics methods; integration of real-time location data; simulation-based optimisation with [reinforcement learning](/technologies/reinforcement-learning) (research-stage); regional models linking ambulance, hospital and social care capacity; and methods for validating continually updated models.

## Practical example

Hypothetical example: The fictional Meadowbrook Hospital has long emergency department waits for beds. Analysts build a DES from a year of synthetic-style, de-identified event data and reproduce historical occupancy within a few percentage points. Scenario runs suggest that moving a share of discharges from late afternoon to before noon reduces peak boarding more than adding six beds. The hospital pilots earlier discharge rounds on two wards and compares the result with the model's prediction.
