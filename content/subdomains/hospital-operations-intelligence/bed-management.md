---
id: d21-s1
summary: Bed management is the continuous matching of patients who need an inpatient bed to beds that are staffed, clean and clinically suitable, coordinated across admissions, transfers and discharges.
technologyIds: [tech-operations-research, tech-optimization-algorithms, tech-machine-learning, tech-time-series-forecasting]
relatedSubdomainIds: [d21-s2, d21-s4, d21-s5, d14-s2, d15-s3, d16-s1, d17-s2]
keyTerms:
  - term: Census
    definition: The number of patients occupying inpatient beds in a unit or hospital at a given moment, traditionally counted at midnight but increasingly tracked continuously.
  - term: Boarding
    definition: The holding of a patient in the emergency department or recovery area after the decision to admit has been made, because no suitable inpatient bed is available.
  - term: Staffed bed
    definition: A bed for which nursing and support staff are actually available, as distinct from a licensed or physical bed that cannot be used without staff.
  - term: Bed turnaround time
    definition: The interval between one patient vacating a bed and the bed being cleaned, prepared and available for assignment to the next patient.
  - term: Admit-discharge-transfer message
    definition: An electronic notification, commonly in HL7 v2 format, that records a patient's admission, movement between locations or discharge and keeps hospital systems synchronised.
referenceIds:
  - ref-d19-d21-bagust-1999-bed-dynamics
  - ref-d19-d21-hoot-2008-ed-crowding-review
  - ref-d19-d21-hall-2006-patient-flow
  - ref-d19-d21-ahrq-patient-flow-guide
reviewStatus: ai-drafted-unreviewed
---
## Overview

Beds are the hospital's most visible unit of capacity, and bed management is the operational function that decides which patient goes where and when. It sits at the junction of the emergency department (ED), operating rooms, intensive care, direct admissions from clinics and transfers from other facilities. The function has a real-time side, placing today's patients, and a planning side, setting how many beds of each type the hospital should operate. It is one component of [hospital operations intelligence](/domains/hospital-operations-intelligence) and closely tied to [patient flow optimization](/domains/hospital-operations-intelligence/patient-flow-optimization).

## Plain-language explanation

Managing hospital beds resembles running a hotel where nobody books ahead, guests cannot be turned away, nobody knows the checkout date in advance, and each guest needs a particular kind of room. A bed manager keeps a running picture of who is in every bed, who is likely to leave today and who is waiting to come in. When a patient goes home, the room has to be cleaned before the next person can use it. The job is to keep that cycle turning so that sick people are not left waiting on trolleys.

## How it works

A "bed" in operational terms is a bundle: a physical space, the nursing staff to care for its occupant, and the equipment the patient requires. Placement must respect constraints, including level of care, specialty, infection isolation, shared-room compatibility, and whether a nurse with the right skills is available. These constraints mean that a hospital can have empty beds and waiting patients at the same time.

The real-time process runs as follows. A bed request is created when a clinician decides to admit. A bed manager or patient placement nurse reviews the request against current and expected vacancies. When a suitable bed's occupant is discharged, an admit-discharge-transfer event triggers a cleaning task for environmental services; when cleaning is confirmed, the bed is assigned and transport is arranged. Electronic bed boards display each bed's status, and scheduled bed meetings reconcile demand with supply and decide on escalation, for instance opening a surge area or expediting discharges.

Planning questions are answered with queueing and simulation models. Because arrivals are random, a unit needs spare capacity, and small or highly specialised units need proportionally more of it than large pooled ones [[ref-d19-d21-hall-2006-patient-flow]]. A stochastic simulation of emergency admissions showed the risk of running out of beds rising steeply once average occupancy passed roughly 85% in the modelled hospital [[ref-d19-d21-bagust-1999-bed-dynamics]]. The appropriate target for any real unit depends on its size, variability and the consequences of being full. The [hospital patient flow simulation](/simulations/hospital-patient-flow) illustrates this relationship.

## Workflow and stakeholders

Participants include bed managers and nursing supervisors, charge [nurses](/stakeholders/nurses) on each unit, admitting [physicians](/stakeholders/physicians), ED staff, case managers, environmental services and transport teams. In multi-hospital systems, a transfer centre coordinates incoming and outgoing inter-facility transfers and may balance load between sites. [Patients and caregivers](/stakeholders/patients-and-caregivers) are affected through waiting, placement on a unit outside the relevant specialty and moves between rooms.

## Data, algorithms and AI

Inputs are the ADT stream, bed requests, cleaning and transport status, staffing rosters and surgical schedules. [Time-series forecasting](/technologies/time-series-forecasting) projects census by unit hours to days ahead, as described under [capacity forecasting](/domains/hospital-operations-intelligence/capacity-forecasting). [Machine learning](/technologies/machine-learning) models estimate which current inpatients are likely to be discharged within a day and which ED patients are likely to be admitted, so that beds can be requested earlier. Assignment itself can be framed as an optimisation problem that scores candidate patient-bed pairings against constraints and preferences; in practice such tools usually recommend and a human decides.

## Standards and infrastructure

[HL7 v2](/standards/hl7-v2) ADT messages synchronise the bed management module with the [EHR platform](/domains/electronic-health-records/ehr-platforms), laboratory, pharmacy and other systems. Timely and accurate entry of discharge and transfer events is essential, because a bed recorded as occupied cannot be assigned.

## Limitations and challenges

Midnight census understates daytime peaks. Recorded timestamps often lag real events. Patients placed outside their specialty's home unit, sometimes called outliers, may have longer stays, which consumes the capacity the placement was meant to free. Boarding in the ED is associated in the literature with treatment delays and other adverse effects, though the studies are largely observational [[ref-d19-d21-hoot-2008-ed-crowding-review]]. Constraints beyond the hospital, such as availability of post-acute care, cap what internal bed management can deliver.

## Economics and adoption

Because physical expansion is costly and slow, hospitals typically look first to use existing beds better. Staff availability, not physical space, is frequently the binding limit. AHRQ has published practical guidance for hospitals on measuring and improving flow [[ref-d19-d21-ahrq-patient-flow-guide]].

## Practical example

Hypothetical example: at 10 am the bed board of a fictional hospital shows fourteen admitted patients waiting in the ED and nine confirmed discharges, with a prediction model listing eleven more inpatients as likely to leave today. The bed meeting agrees that case managers will prioritise those eleven, that two patients awaiting only transport will move to a discharge lounge, and that cleaning staff will be redeployed to the medical floors from noon. By mid-afternoon the waiting list has fallen to five. The numbers are invented for illustration.
