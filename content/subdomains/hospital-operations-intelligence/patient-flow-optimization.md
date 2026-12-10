---
id: d21-s2
summary: Patient flow optimization analyses how patients move through the emergency department, operating rooms, wards and discharge, and redesigns schedules and processes to remove bottlenecks and reduce waiting.
technologyIds: [tech-operations-research, tech-agent-based-modeling, tech-system-dynamics, tech-optimization-algorithms, tech-digital-twins]
relatedSubdomainIds: [d21-s1, d21-s4, d21-s5, d14-s2, d15-s3, d28-s5, d10-s2]
keyTerms:
  - term: Utilisation
    definition: The fraction of a resource's capacity that is in use, calculated as the arrival rate divided by the rate at which the resource can serve; waiting grows sharply as it approaches one.
  - term: Bottleneck
    definition: The resource in a process whose capacity is lowest relative to demand and which therefore limits the throughput of the whole system.
  - term: Discrete-event simulation
    definition: A modelling method that represents a system as a sequence of events in time, such as arrivals and departures, with entities queuing for limited resources.
  - term: Exit block
    definition: The inability to move patients out of one stage of care, for example from the emergency department to a ward, because the next stage has no available capacity.
  - term: Length of stay
    definition: The time a patient spends in a hospital or unit from admission to discharge, a principal determinant of how many patients a fixed number of beds can serve.
referenceIds:
  - ref-d19-d21-asplin-2003-ed-crowding
  - ref-d19-d21-hoot-2008-ed-crowding-review
  - ref-d19-d21-litvak-2005-variability
  - ref-d19-d21-litvak-2011-hospital-efficiency
  - ref-d19-d21-hall-2006-patient-flow
  - ref-d19-d21-cms-emtala
reviewStatus: ai-drafted-unreviewed
---
## Overview

Patient flow is the movement of patients through the stages of care. Optimising it means reducing time spent waiting, as opposed to time spent receiving care, without compromising safety. The discipline treats the hospital as a network of queues in which each stage's output is the next stage's input. It draws on [operations research](/technologies/operations-research) and simulation, and it is the system-level counterpart to the moment-to-moment work described under [bed management](/domains/hospital-operations-intelligence/bed-management).

## Plain-language explanation

Anyone who has queued at a supermarket knows that lines form even when the tills could, on average, keep up. Customers arrive in bunches, and one slow transaction holds up everyone behind. Now imagine the tills are linked in a chain, so that a customer cannot leave the first till until the second is free. A delay at the end backs up the whole chain. Hospitals work like that chain. Improving flow means finding which link is really holding things up and smoothing out the bunches.

## How it works

**Queueing intuition.** Waiting depends on utilisation, the ratio of demand to capacity. In the basic single-server model the average queueing delay is proportional to ρ / (1 − ρ), where ρ is utilisation: at 50% utilisation the average wait equals one service time, at 80% four, at 90% nine and at 95% nineteen. The curve is flat at low utilisation and nearly vertical close to 100%, so a unit that is "only" a few points busier can have far longer waits. Variability in arrivals or in service times raises the curve further, and pooling capacity lowers it [[ref-d19-d21-hall-2006-patient-flow]]. Readers can test these effects in the [hospital patient flow simulation](/simulations/hospital-patient-flow).

**The emergency department.** A conceptual model divides ED crowding into input, throughput and output components [[ref-d19-d21-asplin-2003-ed-crowding]]. Throughput interventions include having a senior clinician at triage, separate streams for minor conditions and faster diagnostic turnaround. Output, the ability to admit patients to inpatient beds, is often the dominant constraint; inpatient boarding is among the most frequently studied causes of crowding [[ref-d19-d21-hoot-2008-ed-crowding-review]]. This is exit block, and adding ED staff or space does not resolve it.

**Surgery.** Operating room scheduling allocates blocks of time to surgical services, sequences cases within the day and reserves capacity for urgent cases. Concentrating elective cases on particular days creates artificial variability in downstream bed demand; spreading them more evenly reduces peak census [[ref-d19-d21-litvak-2005-variability]]. Separating scheduled from unscheduled surgical flows, for example with a dedicated urgent-case room, is a commonly recommended way to streamline flow and limit cancellations [[ref-d19-d21-litvak-2011-hospital-efficiency]].

**Discharge.** Planning begins at admission with an expected discharge date and early identification of needs such as rehabilitation, equipment or a [skilled nursing facility](/stakeholders/skilled-nursing-facilities) place. Daily multidisciplinary rounds track barriers. Discharges earlier in the day better align bed supply with the timing of admissions.

**Transfers.** Movements between units and between hospitals introduce handoffs and delays, and each internal move consumes transport, cleaning and nursing time.

## Workflow and stakeholders

Improvement work typically follows a cycle: map the process, measure intervals between timestamps, identify the constraint, test a change on a small scale and monitor. Participants include operations analysts, nursing and medical leaders, case managers, perioperative managers and frontline staff at [hospitals](/stakeholders/hospitals). Post-acute providers and [home health agencies](/stakeholders/home-health-agencies) are essential partners, as covered under [caregiver coordination](/domains/aging-disability-and-long-term-care/caregiver-coordination).

## Data, algorithms and AI

Discrete-event simulation is the principal modelling tool because it handles variability, priorities and blocking that formulas cannot. [Agent-based modeling](/technologies/agent-based-modeling) represents individual staff and patient behaviour, and [system dynamics](/technologies/system-dynamics) captures feedback, for example how crowding lengthens stays, which worsens crowding. Process mining reconstructs actual pathways from event logs. [Optimization algorithms](/technologies/optimization-algorithms) generate surgical schedules that balance room use against downstream bed load. A validated simulation maintained with live data is one form of the hospital [digital twin](/technologies/digital-twins) described under [hospital simulation](/domains/healthcare-digital-twins/hospital-simulation).

## Regulation, privacy and risk

In the US, EMTALA obliges hospitals with emergency departments to screen and stabilise patients who present, which limits the options for controlling input [[ref-d19-d21-cms-emtala]]. Flow initiatives carry clinical risk if speed targets displace judgement; premature discharge can lead to readmission. Balancing measures, such as readmission rates and patient-reported experience, should accompany throughput metrics.

## Limitations and challenges

Simulation models are only as good as their input data and assumptions, and validating them is laborious. Improvements at one stage may move the queue elsewhere. Evidence for many interventions comes from single-site before-and-after studies, which cannot exclude other explanations. Sustaining change requires alignment among departments with different incentives.

## Research directions

Active topics include combining real-time prediction with optimisation, modelling whole regional systems including ambulance services and post-acute care, quantifying the safety effects of flow interventions with stronger study designs, and incorporating equity so that efficiency gains do not disadvantage particular patient groups.

## Practical example

Hypothetical example: a fictional hospital's analysts build a discrete-event model of its surgical pathway using one year of its scheduling data. The model reproduces the observed pattern of recovery-unit holds on Mondays. Testing alternatives, they find that moving one orthopaedic block from Monday to Thursday lowers the modelled peak ward census by several beds, whereas adding a recovery bay has little effect because the ward, not recovery, is the bottleneck. Leadership pilots the schedule change for a quarter and tracks holds and cancellations.
