---
id: d21
referenceIds:
  - ref-d19-d21-asplin-2003-ed-crowding
  - ref-d19-d21-hoot-2008-ed-crowding-review
  - ref-d19-d21-bagust-1999-bed-dynamics
  - ref-d19-d21-litvak-2005-variability
  - ref-d19-d21-litvak-2011-hospital-efficiency
  - ref-d19-d21-aiken-2002-nurse-staffing
  - ref-d19-d21-needleman-2011-nurse-staffing
  - ref-d19-d21-jones-2008-ed-forecasting
  - ref-d19-d21-hall-2006-patient-flow
  - ref-d19-d21-iom-2006-emergency-care
  - ref-d19-d21-ahrq-patient-flow-guide
  - ref-d19-d21-cms-emtala
---
## Executive summary

A hospital is a complex service organisation in which patients move through a chain of interdependent resources: the emergency department (ED), operating rooms, intensive care, inpatient wards, diagnostics and discharge services. Hospital operations intelligence is the use of data, [operations research](/technologies/operations-research), simulation and machine learning to understand and manage that movement. Its central concerns are capacity (beds, staff, rooms, equipment), demand (scheduled and unscheduled arrivals) and the variability that makes matching the two difficult.

The field's key insight is that delays are a system property. A crowded ED is usually a symptom of blocked inpatient beds, which may in turn result from late discharges, uneven surgical scheduling or a shortage of post-acute placements. Intervening where the queue is visible rather than where the constraint lies rarely works. The Atlas [hospital patient flow simulation](/simulations/hospital-patient-flow) lets readers experiment with these dynamics.

## Plain-language explanation

Think of a hospital as a series of rooms connected by doors. Patients enter through the emergency department or a scheduled admission, move to a ward or operating room, and eventually leave. If the exit is slow, because patients are waiting for a ride, a prescription or a place in a nursing home, the wards stay full. If the wards are full, new patients cannot leave the emergency department, and its waiting room backs up. The queue appears at the front door, but the cause is at the back.

Hospitals also cannot simply run full all the time. A motorway at 95% of its capacity does not carry 95% of its traffic smoothly; it jams, because cars do not arrive evenly spaced. Patients do not arrive evenly either. A hospital needs some empty beds as a buffer, and deciding how many is one of the main questions in this field.

## Historical development

Hospital management borrowed from industrial engineering throughout the twentieth century, and queueing theory, developed originally for telephone exchanges, was applied to bed planning and clinic appointments from the mid-century onward [[ref-d19-d21-hall-2006-patient-flow]]. The introduction of prospective payment for inpatient stays in the US in the 1980s rewarded shorter lengths of stay and sharpened attention to throughput. By the 2000s, ED crowding was recognised as a system-wide problem, described in a widely used conceptual model [[ref-d19-d21-asplin-2003-ed-crowding]] and in a national report on emergency care in the US [[ref-d19-d21-iom-2006-emergency-care]]. Lean and Six Sigma methods spread from manufacturing in the same period. Electronic health records then made near-real-time operational data available, enabling capacity command centres and predictive tools.

## Scientific and technical foundations

**Queueing theory** relates arrivals, service times, the number of servers and waiting. The essential quantity is utilisation, the fraction of capacity in use. For the simplest model, a single server with random arrivals and random service times, the average wait in the queue equals the average service time multiplied by ρ / (1 − ρ), where ρ is utilisation.

| Utilisation (ρ) | Average wait, in multiples of one service time |
|---|---|
| 50% | 1 |
| 80% | 4 |
| 90% | 9 |
| 95% | 19 |

Waiting does not rise in proportion to utilisation; it accelerates as utilisation approaches 100%. Two refinements matter. First, waiting grows with variability in both arrivals and service times, so a unit with unpredictable demand needs more slack than one with a steady schedule. Second, pooling helps: a large unit can operate at higher utilisation than a small one for the same risk of turning a patient away, because random peaks average out over more beds [[ref-d19-d21-hall-2006-patient-flow]]. A simulation study of emergency admissions found that risks of bed shortage became discernible at average occupancy above roughly 85% in the modelled hospital [[ref-d19-d21-bagust-1999-bed-dynamics]]. That figure is a result for one modelled configuration, not a universal threshold.

**Variability** comes in two kinds. Natural variability arises from illness itself, such as when patients fall ill and how long they take to recover. Artificial variability is created by the organisation, for example when elective surgery is concentrated on certain weekdays, producing predictable surges in demand for post-operative beds [[ref-d19-d21-litvak-2005-variability]].

**Networks of queues** describe the hospital as a whole. Blocking occurs when a patient who has finished service at one stage cannot move on because the next stage is full, so upstream capacity is consumed by waiting. The theory of constraints adds that overall throughput is set by the tightest resource, the bottleneck.

## Problems addressed

- **ED congestion and boarding**, where admitted patients wait in the ED for an inpatient bed.
- **Admission and bed assignment** delays.
- **Discharge planning** failures that extend length of stay.
- **Operating room scheduling**: underused blocks, overruns and cancellations.
- **Staffing** mismatches between workload and available nurses, physicians and support staff.
- **Patient transfers** within and between facilities.
- **Throughput and occupancy** management across the system.
- **Operational bottlenecks** in imaging, laboratory turnaround, transport and bed cleaning.

## How it works

The ED crowding model divides causes into input, throughput and output [[ref-d19-d21-asplin-2003-ed-crowding]]. Input is the demand for emergency care. Throughput is the ED's internal process of triage, assessment, testing and treatment. Output is the ability to move patients onward, by discharge or by admission. A systematic review identified inpatient boarding and hospital bed shortages among commonly studied causes of crowding, and treatment delays and ambulance diversion among its effects [[ref-d19-d21-hoot-2008-ed-crowding-review]].

{{diagram:patient-flow-capacity}}

Inpatient capacity is managed through a daily cycle. Teams estimate an expected discharge date at admission, review barriers in multidisciplinary rounds and arrange post-acute services early. A central bed management function matches pending admissions to beds as discharges occur. Because admissions tend to arrive through the day while discharges cluster in the afternoon, there is a daily mismatch that produces midday peaks in occupancy.

Surgical flow is shaped by the block schedule, which allocates operating room time to services or surgeons. Scheduling decisions determine not only room utilisation but also downstream demand for recovery, intensive care and ward beds. Smoothing elective admissions across the week is advocated as a way to reduce peaks in bed demand without adding capacity [[ref-d19-d21-litvak-2011-hospital-efficiency]].

## Healthcare workflow

Operational events map onto the [patient care journey](/workflows/patient-care-journey). A patient arrives and is triaged; a decision to admit generates a bed request; bed management assigns a unit; transport moves the patient; the inpatient team treats and plans discharge; on discharge, environmental services clean the room and release the bed. Each handoff is a potential delay. Many hospitals run scheduled huddles, sometimes several per day, to review census, pending admissions and anticipated discharges, and activate surge plans when thresholds are crossed. Related detail appears under [emergency triage](/domains/emergency-and-critical-care-technology/emergency-triage) and [hospital simulation](/domains/healthcare-digital-twins/hospital-simulation).

## Stakeholders

[Hospitals](/stakeholders/hospitals) and [academic medical centers](/stakeholders/academic-medical-centers) employ nursing supervisors, bed managers, case managers, perioperative directors and operations analysts. [Nurses](/stakeholders/nurses) and [physicians](/stakeholders/physicians) make the clinical decisions that open and close capacity. [Patients and caregivers](/stakeholders/patients-and-caregivers) experience the waits. [Skilled nursing facilities](/stakeholders/skilled-nursing-facilities), [rehabilitation centers](/stakeholders/rehabilitation-centers) and [home health agencies](/stakeholders/home-health-agencies) determine how quickly patients can leave, and payers influence discharge through authorisation requirements.

## Data inputs and outputs

The backbone is the admit-discharge-transfer (ADT) event stream, usually carried as [HL7 v2](/standards/hl7-v2) messages, which records every change in a patient's location and status. Other inputs include ED tracking timestamps, surgical schedules, orders, staffing rosters, bed-cleaning status and transport requests. Outputs are operational metrics such as length of stay, occupancy, boarding hours, patients who left without being seen, on-time first-case starts and room turnover time, together with forecasts, schedules and alerts.

## Algorithms and AI applications

[Time-series forecasting](/technologies/time-series-forecasting) predicts arrivals and census; ED volumes show strong weekly and seasonal patterns, and regression on calendar variables is a reasonable baseline [[ref-d19-d21-jones-2008-ed-forecasting]]. [Machine learning](/technologies/machine-learning) models estimate individual length of stay, probability of admission from the ED and likelihood of discharge within a day. [Optimization algorithms](/technologies/optimization-algorithms), especially integer programming, build surgical and staff schedules. Discrete-event simulation and [agent-based modeling](/technologies/agent-based-modeling) test proposed changes before implementation, and [system dynamics](/technologies/system-dynamics) captures feedback effects. Most published models are retrospective; prospective evidence that predictive tools improve flow is more limited.

## Software architecture

A typical platform ingests ADT and scheduling feeds into an operational data store, computes current state and predictions, and presents them on dashboards or within the [electronic health record](/domains/electronic-health-records). Design priorities are timeliness, a shared definition of each metric and delivery of information to the person able to act on it.

## Hardware and physical infrastructure

Physical layout constrains flow: the number and type of beds, single versus shared rooms, isolation capability, distances between units and lift capacity. Real-time location systems track equipment and sometimes patients. Capacity command centres are staffed rooms where bed, transfer and staffing coordinators work from shared displays.

## Interoperability standards

HL7 v2 ADT and scheduling messages remain the main integration mechanism, with [HL7 FHIR](/standards/hl7-fhir) resources such as Encounter, Location and Appointment used by newer applications. Details are in [healthcare interoperability](/domains/healthcare-interoperability).

## Representative companies and institutions

EHR vendors including [Epic Systems](/companies/epic-systems) and [Oracle Health](/companies/oracle-health) provide bed management and capacity modules. Specialist analytics companies such as [Qventus](/companies/qventus) and [LeanTaaS](/companies/leantaas) focus on operational optimisation. Some large provider organisations, [Mayo Clinic](/companies/mayo-clinic) among them, maintain internal systems engineering and operations research groups. These are examples, not endorsements.

## Public datasets

Patient-level operational data are rarely public. AHRQ's Healthcare Cost and Utilization Project and CMS public files, listed under [data sources](/data-sources), support aggregate analysis of utilisation and length of stay. MIMIC-IV includes de-identified admission, transfer and ED records from one US medical centre under controlled access. Synthea can generate synthetic encounters for testing.

## Regulatory considerations

In the US, the Emergency Medical Treatment and Labor Act (EMTALA) requires Medicare-participating hospitals with emergency departments to provide a medical screening examination and stabilising treatment regardless of ability to pay, and regulates transfers of unstable patients [[ref-d19-d21-cms-emtala]]. Medicare conditions of participation include discharge planning requirements. Some jurisdictions set minimum nurse staffing levels by law. Operational software that only schedules or reports is generally not regulated as a medical device, but tools that influence individual clinical decisions may be; see [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance).

## Privacy and cybersecurity risks

Operational systems process identifiable patient location and status data and fall under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) and [HIPAA Security Rule](/regulations/hipaa-security-rule) in the US. Large wall displays must limit visible identifiers. Because flow tools depend on live feeds, an outage or cyberattack degrades situational awareness precisely when coordination is hardest, as explored in the [hospital cybersecurity incident workflow](/workflows/hospital-cybersecurity-incident).

## Limitations

Models simplify. Beds are not interchangeable, since sex, isolation status, specialty and acuity restrict placement, so headline occupancy understates effective constraint. Timestamps are often recorded late or inconsistently. Metrics can be gamed, and optimising one unit may shift delay to another. Efficiency can conflict with resilience: a hospital tuned to run near capacity has little margin for a surge.

## Implementation challenges

Flow problems cross departmental boundaries, while budgets and authority are departmental. Changing discharge timing or surgical block allocation affects clinicians' routines and incomes and requires executive sponsorship. Predictive tools fail when nobody is accountable for acting on their output. Constraints outside the hospital, particularly post-acute capacity, limit what internal improvement can achieve.

## Economic and business considerations

Hospitals have high fixed costs, so revenue depends on using capacity; under case-based payment, each avoidable day in hospital adds cost without revenue, while cancelled operations forgo it. Unstaffed beds are not usable capacity, and reliance on temporary staff raises cost. Building beds is capital-intensive, which is why improving flow within existing capacity is attractive [[ref-d19-d21-litvak-2011-hospital-efficiency]]. See [economics](/economics) for payment models.

## Research opportunities and future developments

Open areas include prospective and randomised evaluations of flow interventions, integration of prediction with optimisation under uncertainty, regional coordination of capacity across hospitals, operational [digital twins](/technologies/digital-twins), and methods that account for staff well-being and equity alongside throughput.

## Practical example

Hypothetical example: "Northgate Synthetic Hospital", a fictional 300-bed facility, notices that ED boarding peaks on Tuesday and Wednesday afternoons. Analysis of ADT data shows surgical admissions concentrated early in the week and most discharges occurring after 3 pm. The hospital redistributes two elective blocks to Thursday and Friday and sets a target for identifying next-day discharges at the afternoon huddle. A simulation built on the previous year's data suggests lower peak occupancy; the hospital then monitors boarding hours for three months to see whether the predicted effect appears. All figures and names are invented.
