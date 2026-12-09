---
id: d11
referenceIds:
  - ref-d10-d12-fda-classify-device
  - ref-d10-d12-iec-62304
  - ref-d10-d12-iso-14971
  - ref-d10-d12-fda-software-validation
  - ref-d10-d12-fda-human-factors
  - ref-d10-d12-leveson-1993-therac25
  - ref-d10-d12-fda-infusion-pumps
  - ref-d10-d12-niddk-hemodialysis
  - ref-d10-d12-drew-2014-alarm-fatigue
  - ref-d10-d12-sjoding-2020-pulse-oximetry
  - ref-d10-d12-fda-cybersecurity
  - ref-d10-d12-fda-mdr-reporting
  - ref-d10-d12-fda-udi
  - ref-d10-d12-ihe-devices
  - ref-d10-d12-fda-ai-enabled-devices
---
## Executive summary

Medical devices are the instruments, machines, implants and software through which medicine physically measures and acts on the body. The category runs from tongue depressors to pacemakers; this article concentrates on electromechanical and software-driven devices, where engineering disciplines — sensors, actuators, embedded computing, firmware, human factors and safety engineering — meet a regulatory system that scales scrutiny to risk. It explains the engineering life cycle, the main regulatory pathways, and, at a conceptual level, how three workhorse systems operate: the haemodialysis machine, the infusion pump and the physiological monitor. The descriptions are educational; they are not operating, servicing or clinical-use instructions.

## Plain-language explanation

Most powered medical devices do three things in a loop: they *sense* something (pressure, light passing through a fingertip, an electrical signal from the heart), they *decide* using a small built-in computer, and they *act* (turn a pump, sound an alarm, show a number). What makes them different from consumer electronics is the consequence of failure. So they are designed to fail safely — to stop and alarm rather than continue wrongly — and they must be shown to be safe and effective before sale, then tracked and maintained throughout their working lives.

## Historical development

Electrocardiography, X-ray imaging and the first practical dialysis machines emerged in the first half of the twentieth century; implantable pacemakers followed in the late 1950s. In the United States, the Medical Device Amendments of 1976 created the risk-based classification and premarket review system still in use. As microprocessors entered devices, software became a safety-critical component: the Therac-25 radiation therapy accidents of the mid-1980s, in which software and system-design flaws contributed to massive overdoses, became a foundational case study in safety engineering [[ref-d10-d12-leveson-1993-therac25]]. Subsequent decades brought software life-cycle standards, human factors requirements, connectivity, cybersecurity obligations and, most recently, [AI-enabled medical devices](/domains/medical-devices/ai-enabled-medical-devices).

## Scientific and technical foundations

- **Sensors (transducers)** convert physiological quantities into electrical signals: electrodes for biopotentials, strain-gauge pressure transducers, photodiodes, thermistors, ultrasonic and optical detectors, flow and conductivity cells.
- **Signal conditioning** amplifies microvolt-to-millivolt signals, rejects interference, filters and digitizes them (see [medical signal processing](/technologies/medical-signal-processing)).
- **Actuators** act on the world: stepper and brushless motors, peristaltic pump heads, solenoid valves and clamps, heaters, stimulation output stages.
- **Embedded systems** — microcontrollers running firmware, often on a real-time operating system — close the loop with deterministic timing. The governing theory is that of feedback [control](/disciplines#disc-control-theory).
- **Safety engineering** identifies hazards, estimates risk and adds controls in a fixed priority: inherently safe design, then protective measures such as independent monitors and alarms, then information for safety [[ref-d10-d12-iso-14971]].
- **Human factors engineering** treats use error as a design problem rather than a user failing [[ref-d10-d12-fda-human-factors]].

## Problems addressed

Devices replace or support failing organ function (dialysis, ventilation, pacing), deliver therapy with precision beyond manual capability (infusion, radiotherapy), and make physiology visible continuously (monitoring, imaging). They also carry the burden of doing so reliably for years in demanding environments.

## How it works

### The engineering life cycle

Development follows *design controls*: user needs become design inputs (requirements), which become design outputs (specifications, code, drawings); *verification* shows outputs meet inputs, and *validation* shows the finished device meets user needs in its intended environment. Risk management runs throughout. The [medical device lifecycle](/workflows/medical-device-lifecycle) continues through manufacturing, distribution, clinical use, maintenance, post-market surveillance and retirement.

### How a haemodialysis machine operates (conceptual)

{{diagram:dialysis-circuit}}

Haemodialysis cleans the blood of a person whose kidneys have failed by passing it through an external filter. The machine manages two separate fluid circuits that meet only across a membrane [[ref-d10-d12-niddk-hemodialysis]].

- **Blood circuit.** A peristaltic pump draws blood from the patient's vascular access through sterile tubing, pushes it through the *dialyzer* — a cartridge of thousands of hollow fibres made of semipermeable membrane — and returns it. Pressure sensors before and after the pump detect kinks, clots or disconnection. Before the blood returns, it passes a chamber that traps bubbles and an air detector that, on sensing air, closes a clamp and stops the pump.
- **Dialysate circuit.** The machine mixes purified water with concentrates to make dialysate, warms it, and checks its conductivity (a proxy for electrolyte concentration) and temperature. If either is out of range, dialysate is diverted away from the dialyzer. Dialysate flows around the fibres in the opposite direction to blood. A detector on the outflow looks for blood, which would indicate a membrane leak.
- **Physical principles.** Waste solutes such as urea move from blood to dialysate down their concentration gradient (*diffusion*). Excess water is removed by applying a pressure difference across the membrane (*ultrafiltration*); the machine balances fluid volumes going in and out of the dialyzer so that the amount removed matches the prescribed target.

Every monitored quantity has an independent protective response, illustrating single-fault-safe design. See [dialysis technology](/domains/medical-devices/dialysis-technology).

### How an infusion pump operates (conceptual)

{{diagram:infusion-pump}}

An infusion pump delivers fluid or medication at a controlled rate. In a large-volume pump, a motor drives a mechanism that squeezes the tubing progressively (peristalsis) or cycles a cassette, so each motor step moves a known volume; a syringe pump instead advances a plunger with a leadscrew. The controller converts the programmed rate into motor steps and checks delivery with sensors: pressure sensors detect occlusion upstream or downstream, an ultrasonic sensor detects air in the line, and mechanisms prevent uncontrolled free flow when the set is removed. "Smart" pumps add a drug library with dose limits and network connectivity. Regulators have identified software defects, user-interface problems and mechanical or electrical failures as recurring causes of infusion pump adverse events [[ref-d10-d12-fda-infusion-pumps]]. See [smart infusion systems](/domains/medical-devices/smart-infusion-systems).

### How a physiological monitor operates (conceptual)

{{diagram:patient-monitor}}

A bedside monitor is a set of measurement channels sharing a processor, display and alarm system:

- **Electrocardiogram (ECG):** skin electrodes pick up millivolt-level cardiac potentials; a differential amplifier rejects common interference; software detects each heartbeat to compute rate and classify rhythm (see [ECG interpretation](/domains/medical-diagnostics/ecg-interpretation)).
- **Pulse oximetry (SpO2):** red and infrared light shine through tissue; because oxygenated and deoxygenated haemoglobin absorb the two wavelengths differently, the ratio of the pulsatile signals maps, via an empirical calibration curve, to oxygen saturation.
- **Non-invasive blood pressure:** a cuff inflates and slowly deflates while a pressure sensor records small oscillations from the artery; the pattern of oscillation amplitudes yields mean, systolic and diastolic estimates.
- **Other channels:** invasive pressure via a fluid-coupled transducer, respiration via changes in chest impedance, exhaled carbon dioxide via infrared absorption, temperature via thermistor.

Each parameter is compared against limits, and alarms are prioritized. Because artefacts are common, false and non-actionable alarms are frequent: one intensive care study found 88.8% of 12,671 annotated arrhythmia alarms were false positives (published 2014) [[ref-d10-d12-drew-2014-alarm-fatigue]]. Calibration populations matter too: a 2020 analysis reported that occult hypoxaemia undetected by pulse oximetry was more frequent in Black than in White patients [[ref-d10-d12-sjoding-2020-pulse-oximetry]].

## Healthcare workflow

Hospitals select devices through [medical equipment procurement](/domains/healthcare-supply-chain/medical-equipment-procurement), commission and network them, train users, and maintain them through clinical (biomedical) engineering departments that perform scheduled inspection, calibration checks, repairs, software updates and recall management. Device problems are reported internally and, where required, to regulators and manufacturers [[ref-d10-d12-fda-mdr-reporting]].

## Stakeholders

[Medical device manufacturers](/stakeholders/medical-device-manufacturers) design and support devices; the [FDA](/stakeholders/fda) and counterpart authorities regulate them; [hospitals](/stakeholders/hospitals), [dialysis centers](/stakeholders/dialysis-centers) and [home health agencies](/stakeholders/home-health-agencies) operate them; [nurses](/stakeholders/nurses) and [physicians](/stakeholders/physicians) use them; [group purchasing organizations](/stakeholders/group-purchasing-organizations) negotiate contracts; and [patients and caregivers](/stakeholders/patients-and-caregivers) increasingly operate devices at home.

## Data inputs and outputs

Inputs are raw sensor signals, user settings, orders and drug libraries. Outputs are measurements, waveforms, alarms, therapy logs and device status. Device data increasingly feed the [EHR](/domains/electronic-health-records), [ICU analytics](/domains/emergency-and-critical-care-technology/icu-intelligence) and manufacturer service platforms.

## Algorithms and AI applications

Classical algorithms — filtering, beat detection, feedback control, alarm logic — remain the core. Machine learning is used for arrhythmia and image analysis, artefact rejection, closed-loop therapy and [anomaly detection](/technologies/anomaly-detection) for predictive maintenance. FDA publishes a list of marketed AI-enabled devices [[ref-d10-d12-fda-ai-enabled-devices]]; inference increasingly runs on the device itself ([edge AI](/technologies/edge-ai)).

## Software architecture

Device software is typically layered: hardware abstraction, a real-time operating system or scheduler, device drivers, control and safety tasks, an application and user-interface layer, and communications. Safety-critical functions are separated from non-critical ones, often on an independent supervisory processor with a watchdog timer. [IEC 62304](/regulations/iec-62304) scales required life-cycle rigor to a software safety class based on the harm a failure could cause [[ref-d10-d12-iec-62304]]; FDA guidance describes validation expectations [[ref-d10-d12-fda-software-validation]]. See [embedded medical software](/domains/medical-devices/embedded-medical-software).

## Hardware and physical infrastructure

Devices depend on electrical isolation of patient-connected parts, battery backup, electromagnetic compatibility, biocompatible materials, sterilization compatibility and, for dialysis, water treatment systems. Facilities provide emergency power, medical gases and segmented networks (see [infrastructure](/infrastructure) and [medical device simulation](/domains/healthcare-digital-twins/medical-device-simulation)).

## Interoperability standards

Bedside devices commonly send data to hospital systems as [HL7 v2](/standards/hl7-v2) messages using Integrating the Healthcare Enterprise (IHE) device profiles and IEEE 11073 nomenclature [[ref-d10-d12-ihe-devices]]; [HL7 FHIR](/standards/hl7-fhir) Device and Observation resources are used for newer integrations, and imaging devices use [DICOM](/standards/dicom). Unique Device Identification (UDI) labels link a physical device to a public database record [[ref-d10-d12-fda-udi]].

## Representative companies and institutions

Representative manufacturers (not endorsements) include [Medtronic](/companies/medtronic), [Abbott](/companies/abbott), [Boston Scientific](/companies/boston-scientific), [GE HealthCare](/companies/ge-healthcare), [Philips](/companies/philips), [Siemens Healthineers](/companies/siemens-healthineers), [BD](/companies/bd), [Baxter International](/companies/baxter-international), [Fresenius Medical Care](/companies/fresenius-medical-care), [Masimo](/companies/masimo) and [Edwards Lifesciences](/companies/edwards-lifesciences).

## Public datasets

[FDA device databases](/data-sources#ds-fda-device-databases) (510(k), PMA, MAUDE adverse events, GUDID) and [openFDA](/data-sources#ds-openfda) support regulatory and safety research; the [FDA AI-enabled device list](/data-sources#ds-fda-ai-device-list) tracks AI devices; [PhysioNet](/data-sources#ds-physionet) and [MIMIC-IV](/data-sources#ds-mimic-iv) provide physiological waveforms for algorithm development. Adverse event reports are unverified and cannot by themselves establish incidence or causation.

## Regulatory considerations

In the United States, devices are assigned to Class I, II or III by risk [[ref-d10-d12-fda-classify-device]]. Most Class II devices reach the market through *510(k) clearance*, by showing substantial equivalence to a legally marketed predicate; novel low-to-moderate-risk devices use the *De Novo* classification pathway; high-risk Class III devices require *premarket approval (PMA)* with clinical evidence. "Cleared", "granted" and "approved" are therefore distinct terms. Manufacturers must operate a quality system (see [QMSR](/regulations/fda-qmsr) and [ISO 13485](/regulations/iso-13485)). The EU's [Medical Device Regulation](/regulations/eu-mdr) uses conformity assessment by notified bodies. Voluntary consensus standards — [ISO 14971](/regulations/iso-14971), [IEC 60601](/regulations/iec-60601), [IEC 62366-1](/regulations/iec-62366-1) — are the usual means of demonstrating conformity. See [FDA medical device oversight](/regulations/fda-medical-device-oversight).

## Privacy and cybersecurity risks

Networked devices can expose patient data and, more seriously, therapy functions. Long service lives mean devices often outlast the operating systems they were built on. US law now requires premarket cybersecurity information, including a software bill of materials, for "cyber devices" (see [FDA premarket cybersecurity requirements](/regulations/fda-device-cybersecurity)) [[ref-d10-d12-fda-cybersecurity]]. Defensive practice is covered in [medical device security](/domains/healthcare-cybersecurity/medical-device-security).

## Limitations

Sensors measure proxies and are vulnerable to artefact; calibration may not generalize across patient populations; alarms trade sensitivity against fatigue; premarket testing cannot anticipate every use condition; and the 510(k) pathway establishes equivalence to a predicate rather than independent proof of clinical benefit.

## Implementation challenges

Integrating heterogeneous devices with the EHR, maintaining inventories and patch levels, managing recalls, training rotating staff, standardizing models across a hospital, and supporting devices in the home.

## Economic and business considerations

Manufacturers earn revenue from capital equipment, single-use consumables (tubing sets, dialyzers, sensors), service contracts and software. Hospitals weigh total cost of ownership rather than purchase price. Payment for devices is usually bundled into procedure or episode payments (US-specific examples include diagnosis-related groups and the bundled payment for dialysis), which shapes adoption of costlier innovations; see [economics](/economics).

## Research opportunities and future developments

Closed-loop physiological control, wearable and home versions of hospital therapies, equitable sensor design, alarm intelligence, cybersecurity by design, in-silico evidence, and regulatory approaches for adaptive AI such as [predetermined change control plans](/regulations/fda-pccp).

## Practical example

Hypothetical example: a synthetic hospital's clinical engineering team receives a manufacturer notice that a firmware version in one infusion pump model can mis-handle a rare alarm condition. Using the device inventory keyed by UDI, they identify affected pumps on each unit, schedule the validated update during low-use hours, verify each pump afterwards and document completion — the post-market end of the device life cycle in action.
