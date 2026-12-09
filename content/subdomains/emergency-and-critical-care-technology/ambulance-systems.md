---
id: d14-s3
summary: Ambulance systems combine emergency call handling, computer-aided dispatch, vehicle location, portable monitoring and electronic patient care records to get the right crew to a patient quickly and hand off usable information to the receiving hospital.
technologyIds: [tech-operations-research, tech-optimization-algorithms, tech-time-series-forecasting, tech-medical-signal-processing, tech-machine-learning]
relatedSubdomainIds: [d14-s2, d14-s1, d14-s5, d10-s1, d13-s5, d13-s3, d21-s5, d17-s3, d29-s5, d26-s2]
keyTerms:
  - term: Computer-aided dispatch (CAD)
    definition: Software used in emergency communication centres to record incidents, prioritise calls, recommend and assign response units, and track their status and location.
  - term: Public safety answering point (PSAP)
    definition: A call centre that receives emergency calls and routes them to police, fire or emergency medical dispatch.
  - term: Electronic patient care record (ePCR)
    definition: The digital record created by ambulance crews documenting assessment, vital signs, treatments, times and handoff for each patient encounter.
  - term: Prehospital notification
    definition: Advance warning from an ambulance crew to a receiving hospital about an incoming time-critical patient, allowing specialist teams and resources to be prepared before arrival.
  - term: System status management
    definition: Dynamic positioning of available ambulances across a service area according to predicted demand, in order to minimise response times.
referenceIds:
  - ref-d13-d15-nemsis
reviewStatus: ai-drafted-unreviewed
---
## Overview

Emergency medical services (EMS) are the mobile front end of emergency care. An ambulance system is both a logistics network, positioning vehicles and crews to reach unpredictable incidents quickly, and a clinical service that begins assessment and treatment in the field. Its technology spans emergency call handling, dispatch software, vehicle telematics, portable clinical devices, electronic documentation and data exchange with hospitals. Organisation varies widely: services may be run by fire departments, hospitals, municipalities, private companies or national health systems, with crews ranging from basic technicians to paramedics and, in some countries, physicians.

## Plain-language explanation

When someone calls an emergency number, a trained call-taker asks a scripted set of questions to work out how serious the problem is and gives instructions, such as how to do chest compressions, while help is on the way. Software shows where every ambulance is and suggests which to send. In the ambulance, the crew uses a portable monitor that can record a heart tracing and send it to the hospital, so that, for a heart attack or stroke, the specialist team is ready before the patient arrives. Everything the crew does is recorded on a tablet and passed to the emergency department.

## How it works

1. **Call handling.** The call arrives at a public safety answering point with location information. Emergency medical dispatchers follow structured interrogation protocols that yield a determinant code reflecting urgency and guide pre-arrival instructions.
2. **Dispatch.** Computer-aided dispatch (CAD) software logs the incident, uses automatic vehicle location to recommend the nearest appropriate unit, and timestamps each status change (dispatched, en route, on scene, transporting, at hospital, available).
3. **On-scene care.** Crews use monitor-defibrillators providing ECG, pulse oximetry, capnography and non-invasive blood pressure; glucometers; and, in some systems, point-of-care ultrasound or video links to a supervising physician ([telemedicine](/domains/virtual-healthcare/telemedicine)).
4. **Destination decision.** Field triage criteria and regional protocols direct trauma, stroke and heart-attack patients to designated centres, which may mean bypassing the nearest hospital.
5. **Notification and handoff.** The crew alerts the receiving [emergency department](/domains/emergency-and-critical-care-technology/emergency-triage) and gives a structured verbal handoff; the electronic patient care record is transmitted or printed.

## Workflow and stakeholders

Call-takers, dispatchers, emergency medical technicians, paramedics, medical directors who author protocols, receiving ED [nurses](/stakeholders/nurses) and [physicians](/stakeholders/physicians), and [hospitals](/stakeholders/hospitals) all participate. Hospital crowding feeds back into EMS: when ED staff cannot accept patients promptly, crews wait with their patients and ambulances are unavailable for new calls. Regional coordination centres balance load between hospitals and manage diversions.

## Data, algorithms and AI

EMS generates incident, time-interval, clinical and outcome data. [Operations research](/technologies/operations-research) underpins ambulance location and relocation models, which choose station sites and dynamic standby points to maximise the population reachable within target times, and [time-series forecasting](/technologies/time-series-forecasting) predicts call volume by hour and area. Automated ECG interpretation on monitor-defibrillators supports recognition of heart attacks, with known false-positive and false-negative rates that make clinician over-read important. [Machine learning](/technologies/machine-learning) applied to emergency call audio to recognise cardiac arrest has been studied, with results in real-world trials less clear-cut than in retrospective analyses. A persistent analytic gap is that EMS records are often not linked to hospital outcomes, so crews and systems rarely learn whether field impressions were correct.

## Standards and infrastructure

In the United States, the National EMS Information System (NEMSIS) defines a standard dataset and exchange format for patient care reports; agencies submit data through state repositories to a national database used for research and quality improvement [[ref-d13-d15-nemsis]]. Hospital exchange can use [HL7 v2](/standards/hl7-v2), [C-CDA](/standards/c-cda) documents or [HL7 FHIR](/standards/hl7-fhir), sometimes through [health information exchanges](/domains/healthcare-interoperability/health-information-exchanges). Infrastructure includes radio networks, cellular data, emergency-number location services and vehicle telematics; resilience of these systems is part of [infrastructure resilience](/domains/healthcare-cybersecurity/infrastructure-resilience).

## Regulation, privacy and risk

EMS is regulated mainly at state or regional level for licensing, scope of practice and protocols. Monitor-defibrillators and ventilators are regulated medical devices ([FDA medical device oversight](/regulations/fda-medical-device-oversight)). In the US, EMS agencies that bill electronically are covered entities under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule). Dispatch centres are critical infrastructure; cyber incidents affecting CAD systems force manual dispatch and slow response, so continuity planning under frameworks such as the [NIST Cybersecurity Framework](/regulations/nist-csf) is essential.

## Limitations and challenges

Telephone triage has limited accuracy because callers are distressed and information is incomplete, leading to both over- and under-response. Rural areas face long distances and volunteer staffing. Documentation competes with patient care in a moving vehicle. Handoffs to busy EDs lose information, and interoperability between ePCR and hospital records is inconsistent. Response-time targets are easy to measure but only loosely tied to outcomes for most conditions.

## Economics and adoption

Funding mixes taxation, subscription and fee-for-service billing. In the US, payment has traditionally been tied to transport, limiting incentives for treat-in-place, community paramedicine or transport to alternative destinations; pilot payment models have explored these. Capital costs include vehicles, monitor-defibrillators from manufacturers such as [Stryker](/companies/stryker) and [Philips](/companies/philips), and dispatch and records software.

## Research directions

Active areas include drone delivery of defibrillators, mobile stroke units carrying CT scanners, video-assisted dispatch using callers' smartphones, automatic crash and [fall](/domains/wearables-and-remote-monitoring/fall-detection) notifications from consumer devices, and real-time simulation of fleet deployment.

## Practical example

Hypothetical example: A caller in the fictional town of Eastvale reports that her husband has sudden facial droop and slurred speech. The dispatcher's protocol classifies a suspected stroke and CAD assigns the nearest paramedic unit. On scene the crew performs a stroke scale, notes the time he was last known well, checks glucose and pre-notifies the designated stroke centre, where the CT scanner is held ready. All details are synthetic.
