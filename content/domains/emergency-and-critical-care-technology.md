---
id: d14
referenceIds:
  - ref-d13-d15-drew-2014-alarm-fatigue
  - ref-d13-d15-wong-2021-epic-sepsis
  - ref-d13-d15-adams-2022-trews
  - ref-d13-d15-singer-2016-sepsis-3
  - ref-d13-d15-escobar-2020-deterioration
  - ref-d13-d15-smith-2013-news
  - ref-d13-d15-johnson-2023-mimic-iv
  - ref-d13-d15-joint-commission-npsg
  - ref-d13-d15-ahrq-esi
  - ref-d13-d15-nemsis
  - ref-d13-d15-ieee-11073
---
## Executive summary

Emergency and critical care is where healthcare operates under the tightest time constraints and with the sickest patients. The technology of this domain supports three linked settings: emergency medical services (EMS), which reach and transport patients; emergency departments (EDs), which sort undifferentiated patients by urgency and stabilise them; and intensive care units (ICUs), which sustain failing organs with life-support equipment under continuous monitoring. Across all three, the recurring technical themes are measuring patient acuity, monitoring physiology continuously, generating alarms that are worth responding to, and escalating reliably to the right clinician. The domain has rich data and many predictive models, but the evidence that algorithms improve outcomes is mixed, and alarm fatigue remains an unsolved safety problem.

## Plain-language explanation

When someone is seriously ill or injured, minutes matter. An ambulance crew starts treatment and tells the hospital what is coming. In the emergency department a triage nurse quickly decides who needs to be seen first, because patients do not arrive in order of how sick they are. The sickest patients go to intensive care, where machines can breathe for them, support their blood pressure or do the work of their kidneys while the underlying illness is treated.

Throughout, monitors track heartbeat, blood pressure, breathing and oxygen levels and sound alarms when something looks wrong. The trouble is that monitors alarm very often, and most alarms do not need action; staff can become desensitised, and a real emergency can be missed. Much of the technology in this field tries to spot real deterioration earlier while cutting down the noise.

## Historical development

Modern intensive care traces to the 1952 Copenhagen polio epidemic, when patients were ventilated by hand through tracheostomies and gathered in one ward, and to the coronary care units of the 1960s that introduced continuous ECG monitoring and defibrillation. Organised EMS systems and formal ED triage developed from the 1960s and 1970s. Severity scoring systems such as APACHE and the Sequential Organ Failure Assessment (SOFA) appeared in the 1980s and 1990s, rapid response teams and early warning scores in the 2000s, and electronic health record (EHR)-embedded prediction models and tele-ICU services in the 2010s. Sepsis was redefined by international consensus in 2016 as life-threatening organ dysfunction caused by a dysregulated host response to infection [[ref-d13-d15-singer-2016-sepsis-3]].

## Scientific and technical foundations

**Physiology of critical illness.** Critical care is organised around organ support: oxygenation and ventilation (lungs), perfusion (heart and circulation), filtration (kidneys) and consciousness (brain). Monitoring targets the variables that reveal failure of each: oxygen saturation, end-tidal carbon dioxide, arterial pressure, cardiac rhythm, urine output, lactate.

**Patient acuity.** Acuity is how sick a patient is and how urgently they need care. It is quantified by triage scales (the five-level Emergency Severity Index, ESI, in the US; the Manchester and Canadian systems elsewhere) [[ref-d13-d15-ahrq-esi]], by early warning scores that sum points for abnormal vital signs, and by ICU severity scores that predict mortality for benchmarking.

**Queueing and flow.** EDs and ICUs are capacity-constrained systems with random arrivals. Small increases in occupancy near full capacity produce disproportionate waits, which is why crowding and "boarding" (admitted patients waiting in the ED for a bed) are system problems, modelled with the methods described in [hospital simulation](/domains/healthcare-digital-twins/hospital-simulation).

**Control and alarm theory.** Life-support devices are feedback systems; alarms are detectors with a sensitivity/false-alarm trade-off governed by thresholds, delays and signal quality.

## Problems addressed

- Recognising time-critical conditions (cardiac arrest, stroke, major trauma, [sepsis](/domains/emergency-and-critical-care-technology/sepsis-prediction), respiratory failure) early enough to intervene.
- Allocating scarce attention, beds and equipment by need rather than arrival order.
- Detecting deterioration on general wards before cardiac arrest or unplanned ICU transfer.
- Maintaining organ function safely for days to weeks.
- Coordinating handoffs between EMS, ED, ICU and wards without losing information.

## How it works

**Emergency medical services.** A call reaches a public safety answering point, a dispatcher uses structured protocols and computer-aided dispatch (CAD) software to prioritise and send a unit, and crews document care in an electronic patient care record. Prehospital 12-lead ECGs and stroke assessments can be transmitted ahead so the hospital activates specialist teams before arrival. See [ambulance systems](/domains/emergency-and-critical-care-technology/ambulance-systems).

**Emergency department.** Patients are registered, [triaged](/domains/emergency-and-critical-care-technology/emergency-triage), assessed, investigated through the [laboratory](/workflows/laboratory-testing-lifecycle) and [imaging](/workflows/medical-imaging-lifecycle) workflows, treated, and then discharged, admitted or transferred. An ED tracking board shows location, acuity, pending results and waiting time.

**Intensive care.** Each bed has a multi-parameter monitor, infusion pumps and often a ventilator.

{{diagram:patient-monitor}}

**Life-support equipment** includes mechanical ventilators (which deliver controlled pressure or volume breaths and monitor airway pressures and flows), vasoactive drug infusions through [smart infusion systems](/domains/medical-devices/smart-infusion-systems), continuous renal replacement therapy (see [dialysis technology](/domains/medical-devices/dialysis-technology)), extracorporeal membrane oxygenation, defibrillators and temporary pacing.

**Alarm systems.** Monitors and devices raise alarms when a parameter crosses a limit, an arrhythmia is detected or a technical fault occurs (for example, a detached lead). Alarms are prioritised as high, medium or low with distinct sounds and colours under the alarm standard in the [IEC 60601](/regulations/iec-60601) series, and may be routed through middleware to phones or central stations.

**Escalation workflows.** Track-and-trigger systems define what happens at each score level: increased observation frequency, review by the nurse in charge, urgent medical review, or a rapid response team call. The "afferent limb" detects deterioration; the "efferent limb" responds. Both must work for patients to benefit.

## Healthcare workflow

A critically ill patient's path crosses the [patient care journey](/workflows/patient-care-journey) at its most compressed: prehospital care and pre-notification; triage and resuscitation; diagnostic work-up; a disposition decision; ICU admission with daily multidisciplinary rounds, goals and checklists; step-down to a ward with continued monitoring; and discharge planning. At every transition, structured handoff tools and shared records reduce information loss. Bed availability, managed through [bed management](/domains/hospital-operations-intelligence/bed-management) and [patient flow optimization](/domains/hospital-operations-intelligence/patient-flow-optimization), determines how quickly patients move.

## Stakeholders

[Hospitals](/stakeholders/hospitals) and [academic medical centers](/stakeholders/academic-medical-centers) operate EDs and ICUs; emergency physicians, intensivists ([physicians](/stakeholders/physicians)), critical care and triage [nurses](/stakeholders/nurses), respiratory therapists, paramedics and [pharmacists](/stakeholders/pharmacists) deliver care. [Medical device manufacturers](/stakeholders/medical-device-manufacturers) supply monitors and life-support equipment, [EHR vendors](/stakeholders/ehr-vendors) supply documentation and embedded scores, and biomedical engineering departments maintain equipment. [Patients and caregivers](/stakeholders/patients-and-caregivers) experience the consequences of delays and are central to goals-of-care decisions. Regulators and accreditors include the [FDA](/stakeholders/fda) and [CMS](/stakeholders/cms) in the US.

## Data inputs and outputs

Inputs: high-frequency waveforms (ECG, arterial pressure, plethysmography, capnography), numeric vital signs at intervals of seconds to hours, ventilator settings and measurements, infusion rates, laboratory results, nursing assessments, triage notes, and EMS records. Outputs: alarms, acuity and risk scores, tracking-board status, orders, and documentation. ICU data are among the densest in medicine, which is why de-identified ICU databases such as MIMIC-IV are foundational for clinical machine learning research [[ref-d13-d15-johnson-2023-mimic-iv]].

## Algorithms and AI applications

Rule-based scores remain the workhorses. The National Early Warning Score (NEWS) discriminated patients at risk of cardiac arrest, unanticipated ICU admission or death within 24 hours with an area under the ROC curve of 0.873 in its original validation [[ref-d13-d15-smith-2013-news]]. [Machine learning](/technologies/machine-learning) models add laboratory values and trends for [clinical risk prediction](/domains/clinical-decision-support/clinical-risk-prediction), triage support, waveform-based [anomaly detection](/technologies/anomaly-detection) and [continuous vital-sign analytics](/domains/emergency-and-critical-care-technology/continuous-vital-sign-analytics).

The evidence is uneven. In a staggered deployment across 19 hospitals, an automated deterioration model coupled to remote nurse review and rapid response was associated with lower 30-day mortality after an alert (adjusted relative risk 0.84), though the study was not randomised [[ref-d13-d15-escobar-2020-deterioration]]. Conversely, an external validation of a widely deployed proprietary sepsis model found an area under the curve of 0.63, with 67% of sepsis patients not identified despite alerts on 18% of hospitalisations [[ref-d13-d15-wong-2021-epic-sepsis]]. A prospective multi-site study of a different sepsis system found that patients whose alerts were confirmed by a clinician within three hours had lower mortality than those whose alerts were not, an observational association rather than a randomised effect [[ref-d13-d15-adams-2022-trews]]. The lesson is that performance is local, depends on workflow, and must be validated where the tool is used.

## Software architecture

Bedside devices connect through device integration middleware that normalises vendor protocols and forwards data to the EHR, central monitoring stations, alarm management systems and research data stores. Prediction services subscribe to EHR events or streaming feeds, compute scores and write back alerts or worklists. Tele-ICU centres overlay remote clinicians with audio-video links and population dashboards. Time synchronisation, patient-device association (knowing which monitor is on which patient) and downtime procedures are essential design elements.

## Hardware and physical infrastructure

ICUs depend on medical gas pipelines, uninterruptible and emergency power, isolation rooms with controlled airflow, and dense networking; ambulances are mobile treatment spaces with portable monitors, ventilators and radio or cellular communications. Dependence on power, oxygen and networks makes critical care especially vulnerable to the failures described in [infrastructure](/infrastructure) and [infrastructure resilience](/domains/healthcare-cybersecurity/infrastructure-resilience).

## Interoperability standards

Device data typically reach the EHR as [HL7 v2](/standards/hl7-v2) observation messages using profiles from the Integrating the Healthcare Enterprise devices domain, with nomenclature from the ISO/IEEE 11073 family [[ref-d13-d15-ieee-11073]]. [HL7 FHIR](/standards/hl7-fhir) is used for scores, decision-support integration and app launch via [SMART on FHIR](/standards/smart-on-fhir). In the US, EMS records follow the NEMSIS data standard, which defines the national EMS dataset and its exchange format [[ref-d13-d15-nemsis]]. Terminologies include [LOINC](/standards/loinc) for observations and [SNOMED CT](/standards/snomed-ct) for findings.

## Representative companies and institutions

Representative examples (not endorsements): patient monitoring and ventilation from [Philips](/companies/philips), [GE HealthCare](/companies/ge-healthcare), [Masimo](/companies/masimo) and [Medtronic](/companies/medtronic); haemodynamic monitoring from [Edwards Lifesciences](/companies/edwards-lifesciences); infusion and renal support from [BD](/companies/bd) and [Baxter International](/companies/baxter-international); defibrillation and emergency care equipment from [Stryker](/companies/stryker); EHR-embedded acuity tools from [Epic Systems](/companies/epic-systems) and [Oracle Health](/companies/oracle-health); sepsis decision support from [Bayesian Health](/companies/bayesian-health); and imaging-based stroke and emergency triage from [Viz.ai](/companies/viz-ai) and [Aidoc](/companies/aidoc).

## Public datasets

[MIMIC-IV](/data-sources#ds-mimic-iv) provides de-identified EHR data from ICU and ED stays at one US academic centre under credentialed access [[ref-d13-d15-johnson-2023-mimic-iv]]; [PhysioNet](/data-sources#ds-physionet) hosts it alongside waveform databases and challenge datasets. Single-centre origin limits generalisability, and models trained on such data need external validation.

## Regulatory considerations

Monitors, ventilators, pumps and defibrillators are regulated medical devices ([FDA medical device oversight](/regulations/fda-medical-device-oversight); [EU MDR](/regulations/eu-mdr)) built under quality systems ([ISO 13485](/regulations/iso-13485)) and risk management ([ISO 14971](/regulations/iso-14971)). Predictive software may be a device depending on function; the FDA's [clinical decision support guidance](/regulations/fda-cds-guidance) treats software that provides time-critical alerts or that clinicians cannot independently review differently from transparent reference tools. In the US, The Joint Commission's National Patient Safety Goals require accredited hospitals to manage clinical alarm systems as an organisational priority [[ref-d13-d15-joint-commission-npsg]], and federal law (EMTALA) obliges Medicare-participating hospitals with EDs to screen and stabilise emergency patients regardless of ability to pay.

## Privacy and cybersecurity risks

Networked bedside devices often run long-lived embedded software and cannot be patched quickly, so [clinical network security](/domains/healthcare-cybersecurity/clinical-network-security) relies on segmentation and monitoring. Ransomware that disables EHRs or dispatch systems forces diversion of ambulances and reversion to paper, a scenario explored in the [hospital cybersecurity incident](/workflows/hospital-cybersecurity-incident) workflow. Privacy issues include video monitoring, tele-ICU links and the secondary use of dense ICU data.

## Limitations

- **Alarm fatigue.** In one study of 461 adult intensive care patients over 31 days, monitors generated 2,558,760 alarms, and 88.8% of 12,671 annotated arrhythmia alarms were false positives [[ref-d13-d15-drew-2014-alarm-fatigue]].
- **Prediction without benefit.** Accurate scores do not help unless they change decisions in time; many models predict what clinicians already suspect.
- **Label ambiguity.** Conditions such as sepsis lack a gold-standard onset time, complicating training and evaluation.
- **Generalisability.** Scores calibrated in one population or hospital can mislead in another.
- **Triage subjectivity.** Triage scales show variable inter-rater agreement and risk under-triage of some groups.

## Implementation challenges

Successful deployment requires agreed response protocols, staffing for the efferent limb, integration into existing screens instead of separate portals, alarm-setting policies with default and patient-specific limits, ongoing monitoring of alert volume and positive predictive value, and governance to retire tools that do not perform (see [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance)).

## Economic and business considerations

ICU care is labour- and capital-intensive, and ED crowding has system-wide costs. In the US, hospital payment for inpatient stays is largely bundled by diagnosis group, so shortening ICU stays and avoiding complications are financially as well as clinically important; EMS is commonly paid per transport, which has historically discouraged treat-in-place models. Vendors sell capital equipment with service contracts and consumables, while software is licensed by subscription. See [economics](/economics).

## Research opportunities and future developments

Directions include smarter multi-parameter alarms, wearable continuous monitoring on general wards ([wearables and remote monitoring](/domains/wearables-and-remote-monitoring)), physiological closed-loop control of ventilation and vasopressors, [causal inference](/technologies/causal-inference) and [reinforcement learning](/technologies/reinforcement-learning) for treatment strategies (currently research-stage), randomised evaluation of prediction tools, and [patient digital twins](/domains/healthcare-digital-twins/patient-digital-twins) of cardiopulmonary physiology.

## Practical example

Hypothetical example: At the fictional Lakeshore General Hospital, a synthetic 71-year-old ward patient, "Ms. F", has a rising respiratory rate and falling blood pressure over four hours. Her early warning score crosses the escalation threshold; the charge nurse reviews her within the protocol's time limit and calls the rapid response team. The team orders cultures, a lactate and fluids under the hospital's protocol and transfers her to the ICU, where a monitor, an arterial line and two infusion pumps are associated with her record. Overnight, a detached ECG lead triggers repeated technical alarms until a nurse replaces the electrode. The scenario is invented and illustrates workflow, not treatment advice.
