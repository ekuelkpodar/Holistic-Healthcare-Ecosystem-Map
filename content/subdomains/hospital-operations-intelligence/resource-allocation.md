---
id: d21-s5
summary: Resource allocation decides how limited hospital assets such as operating room time, intensive care beds, imaging slots, equipment and budget are divided among competing services and patients.
technologyIds: [tech-optimization-algorithms, tech-operations-research, tech-reinforcement-learning, tech-uncertainty-quantification]
relatedSubdomainIds: [d21-s1, d21-s2, d21-s3, d21-s4, d22-s3, d12-s1, d14-s1, d15-s3]
keyTerms:
  - term: Block scheduling
    definition: The practice of reserving recurring periods of operating room time for a particular surgeon or surgical service, within which that service books its own cases.
  - term: Master surgical schedule
    definition: A cyclic timetable that specifies which surgical service uses which operating room on which day, shaping downstream demand for recovery and ward beds.
  - term: Objective function
    definition: The quantity an optimisation model seeks to maximise or minimise, such as total waiting time or overtime, which encodes what the decision-maker values.
  - term: Stochastic optimisation
    definition: Optimisation that explicitly represents uncertainty in inputs, such as procedure durations or arrivals, and seeks decisions that perform well across possible outcomes.
  - term: Overbooking
    definition: Scheduling more appointments than nominal capacity in anticipation that some patients will not attend, trading idle time against the risk of overtime and waiting.
referenceIds:
  - ref-d19-d21-litvak-2011-hospital-efficiency
  - ref-d19-d21-litvak-2005-variability
  - ref-d19-d21-hall-2006-patient-flow
  - ref-d19-d21-ahrq-patient-flow-guide
reviewStatus: ai-drafted-unreviewed
---
## Overview

Hospitals hold a portfolio of expensive, limited resources. Operating rooms, intensive care unit (ICU) beds, scanners, procedure suites, infusion chairs, specialised equipment and skilled staff time must be shared among services with competing claims. Resource allocation is the set of methods and governance processes for making those divisions deliberately. It ranges from strategic choices, such as how many ICU beds to operate, through tactical ones, such as the weekly allocation of theatre time, to operational ones, such as which patient receives the next available slot. The mathematical tools come from [operations research](/technologies/operations-research) and [optimization algorithms](/technologies/optimization-algorithms).

## Plain-language explanation

A hospital has only so many operating rooms, scanners and specialist beds, and every department would like more time on them. Sharing them out is like timetabling a school with too few classrooms: give one subject more room time and another gets less. A good timetable keeps rooms in use, avoids running late and makes sure urgent needs can always be fitted in. Because nobody knows exactly how long each operation will take or who will turn up as an emergency, the timetable must also leave sensible slack.

## How it works

Allocation problems share a structure: decisions, constraints, uncertainty and an objective.

**Operating rooms.** At the strategic level a hospital decides total theatre capacity and its division among services. At the tactical level it builds a master surgical schedule assigning blocks to services by day. At the operational level it books and sequences individual cases. Poorly estimated case durations produce overruns or idle time, so duration prediction from procedure, surgeon and patient factors is a standard input. Blocks that are consistently underused are released or reallocated under agreed rules. The schedule should be judged by its downstream effects as well as by room utilisation, because the pattern of surgery drives demand for ICU and ward beds [[ref-d19-d21-litvak-2005-variability]]. Reserving capacity for urgent cases is a commonly recommended way to protect the elective schedule from disruption [[ref-d19-d21-litvak-2011-hospital-efficiency]].

**Critical care.** ICU beds are few, and a full ICU blocks surgery and ED admissions. Decisions concern admission and discharge criteria, step-down capacity and how many beds to keep available for emergencies. Queueing analysis shows that small units need proportionally more reserve to achieve the same availability [[ref-d19-d21-hall-2006-patient-flow]].

**Diagnostics and outpatient services.** Scanner and clinic capacity is allocated through appointment templates. Design choices include slot length, the share held for urgent and inpatient requests, and overbooking to offset non-attendance.

**Equipment.** Mobile assets such as infusion pumps, ventilators and beds are distributed across units; tracking and pooling reduce both shortages and excess purchasing, linking to [inventory forecasting](/domains/healthcare-supply-chain/inventory-forecasting).

Formally, many of these are integer programmes. Because durations and arrivals are uncertain, deterministic optimisation can produce brittle schedules; stochastic or robust formulations, or simulation of candidate schedules, give plans that tolerate variation. The Atlas [hospital patient flow simulation](/simulations/hospital-patient-flow) shows how capacity choices at one stage affect others.

## Workflow and stakeholders

Allocation is as much governance as mathematics. A perioperative committee of surgeons, anaesthetists, nurses and administrators typically owns block allocation and its release rules. ICU triage follows clinical policy. Capital committees decide equipment purchases. [Physicians](/stakeholders/physicians), [nurses](/stakeholders/nurses), service-line leaders and finance staff at [hospitals](/stakeholders/hospitals) and [ambulatory surgical centers](/stakeholders/ambulatory-surgical-centers) negotiate using shared data; analysts supply utilisation reports and scenario models.

## Data, algorithms and AI

Inputs include historical case durations, schedules, cancellations, attendance records, census and equipment logs. [Machine learning](/technologies/machine-learning) improves duration and no-show predictions. Optimisation generates schedules; [uncertainty quantification](/technologies/uncertainty-quantification) characterises the spread of inputs. [Reinforcement learning](/technologies/reinforcement-learning) has been studied for sequential decisions such as dynamic appointment booking, mostly in simulation; it is a research approach, not established practice. In [robotic surgery](/domains/medical-robotics/robotic-surgery), the availability of a costly robotic system adds a further shared resource to the scheduling problem.

## Regulation, privacy and risk

Allocation raises ethical as well as efficiency questions. The objective function encodes values: minimising total waiting, prioritising the sickest and treating groups equitably can conflict. Rules for allocating scarce life-sustaining resources during emergencies are matters of institutional and public policy, not optimisation alone. Algorithms trained on historical data can reproduce past inequities in access, so their outputs warrant auditing. This article describes methods and is not guidance on clinical prioritisation.

## Limitations and challenges

High utilisation is not the same as good performance: a theatre run at very high utilisation will have frequent overruns and cancellations. Models omit preferences and politics, and a mathematically superior schedule that surgeons will not accept has no value. Data on true demand, including patients who were never scheduled, are often missing. Local optimisation of one resource can worsen system performance.

## Economics and adoption

Operating rooms are among the highest-revenue and highest-cost areas of a hospital, which makes theatre time allocation financially significant. Idle time wastes fixed cost, and overtime carries premium pay and staff dissatisfaction. AHRQ guidance encourages hospitals to measure and manage flow using shared data [[ref-d19-d21-ahrq-patient-flow-guide]]. Uptake of formal optimisation is uneven; many organisations rely on utilisation reports and negotiated rules.

## Practical example

Hypothetical example: a fictional hospital reviews its master surgical schedule. Data show that one service uses about two thirds of its allocated blocks while another regularly runs late and has a growing waiting list. An optimisation model proposes transferring one weekly block and introduces a rule releasing unbooked time five days ahead. Simulation of the new schedule against last year's case mix predicts less overtime and a flatter demand for post-operative beds. The perioperative committee adopts the change for a trial period and reviews utilisation, overruns and cancellations after three months.
