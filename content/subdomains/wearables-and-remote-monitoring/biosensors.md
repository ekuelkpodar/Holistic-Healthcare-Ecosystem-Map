---
id: d13-s1
summary: Biosensors convert physiological quantities such as blood-volume pulses, cardiac potentials, motion and analyte concentrations into electrical signals; their transduction physics, placement and error sources determine what a wearable can and cannot measure reliably.
technologyIds: [tech-medical-signal-processing, tech-edge-ai, tech-machine-learning, tech-anomaly-detection]
relatedSubdomainIds: [d13-s2, d13-s3, d13-s4, d13-s5, d11-s2, d11-s3, d14-s5, d06-s3, d29-s1]
keyTerms:
  - term: Transducer
    definition: A component that converts one form of energy or a chemical concentration into an electrical signal, such as a photodiode converting light into current.
  - term: Analog front end
    definition: The amplification, filtering and analog-to-digital conversion circuitry between a sensor element and the digital processor of a device.
  - term: Ratio-of-ratios
    definition: The pulse oximetry calculation that compares the pulsatile-to-steady absorption ratio at red and infrared wavelengths and maps it to oxygen saturation through an empirical calibration curve.
  - term: Perfusion
    definition: The flow of blood through tissue; low perfusion at the sensor site weakens optical pulse signals and reduces measurement reliability.
  - term: Biofouling
    definition: The accumulation of proteins and cells on an implanted or skin-penetrating sensor surface, which alters its response over time and limits wear duration.
referenceIds:
  - ref-d13-d15-sjoding-2020-pulse-oximetry
  - ref-d13-d15-ieee-11073
  - ref-d13-d15-physionet
  - ref-d13-d15-hl7-fhir-observation
reviewStatus: ai-drafted-unreviewed
---
## Overview

In the context of wearables, a biosensor is any body-worn or implanted element that turns a physiological quantity into a measurable electrical signal. (In analytical chemistry the term is narrower, meaning a sensor with a biological recognition element such as an enzyme; both senses apply in this domain.) Biosensors are the first stage of every [remote monitoring](/domains/wearables-and-remote-monitoring) pipeline, and their physical limits propagate to everything downstream: no algorithm can recover information the sensor never captured.

## Plain-language explanation

Your body gives off clues all the time. Blood pulsing through your wrist changes how much light passes through the skin. Each heartbeat sends a tiny electrical wave across your chest. Moving your arm produces acceleration. Sugar in the fluid under your skin can drive a small chemical reaction. A biosensor is a part that notices one of these clues and turns it into a number a computer can read. The catch is that the clues are faint and easily drowned out, for example when the watch slides around during a run, so devices need clever ways to tell a real signal from noise.

## How it works

**Optical sensors.** Photoplethysmography (PPG) uses LEDs and a photodiode. Wrist devices typically use green light for pulse detection because it is strongly absorbed by blood and less affected by motion at shallow depth; pulse oximeters use red and infrared light, exploiting the different absorption of oxygenated and deoxygenated haemoglobin, and convert the ratio-of-ratios to oxygen saturation with an empirically derived calibration curve.

**Biopotential sensors.** Electrodes pick up millivolt-scale cardiac potentials (ECG), and microvolt-scale brain (EEG) or muscle (EMG) potentials. Wet gel electrodes give the best contact; dry electrodes on watches and patches trade signal quality for convenience.

**Inertial sensors.** MEMS accelerometers measure acceleration along three axes using a microscopic proof mass; gyroscopes measure rotation; barometers detect altitude changes. Together they characterise activity, posture and [falls](/domains/wearables-and-remote-monitoring/fall-detection).

**Electrochemical sensors.** An enzyme or other recognition layer on an electrode produces a current proportional to analyte concentration, as in [continuous glucose monitoring](/domains/wearables-and-remote-monitoring/continuous-glucose-monitoring).

**Other modalities.** Thermistors for skin temperature, bioimpedance for respiration and fluid status, pressure sensors in implants, and microphones in digital stethoscopes.

The analog front end amplifies, filters and digitises each signal. Sampling rate, bit depth and LED drive current are tuned against battery life.

## Workflow and stakeholders

[Medical device manufacturers](/stakeholders/medical-device-manufacturers) select and characterise sensors, run bench and clinical accuracy studies and manage sensor lots. Clinicians choose a device whose sensor fits the clinical question: a chest patch for rhythm, a finger probe for saturation. [Patients](/stakeholders/patients-and-caregivers) determine real-world signal quality through placement, strap tightness and wear time, so instructions and human-factors design ([IEC 62366-1](/regulations/iec-62366-1)) matter.

## Data, algorithms and AI

Raw sensor output passes through [medical signal processing](/technologies/medical-signal-processing): filtering, motion-artefact reduction using the accelerometer as a noise reference, and signal-quality scoring. Sensor fusion combines modalities, for example confirming a PPG-detected irregular rhythm with an on-demand ECG as in [cardiac monitoring](/domains/wearables-and-remote-monitoring/cardiac-monitoring). Small neural networks run on the device itself ([edge AI](/technologies/edge-ai)) to classify segments before transmission. Open signal collections on PhysioNet support algorithm benchmarking [[ref-d13-d15-physionet]].

## Standards and infrastructure

The ISO/IEEE 11073 family defines nomenclature and device specialisations for personal health sensors such as pulse oximeters, blood pressure monitors and weighing scales [[ref-d13-d15-ieee-11073]]. Measurements are commonly exchanged as [HL7 FHIR](/standards/hl7-fhir) Observations with [LOINC](/standards/loinc) codes and device references [[ref-d13-d15-hl7-fhir-observation]]. Electrical safety and essential performance follow the [IEC 60601](/regulations/iec-60601) series.

## Regulation, privacy and risk

Sensors intended for diagnosis or monitoring of disease are regulated as medical devices ([FDA medical device oversight](/regulations/fda-medical-device-oversight); [EU MDR](/regulations/eu-mdr)), with [risk management](/regulations/iso-14971) covering hazards such as skin irritation, inaccurate readings and battery failure. Wireless sensors also raise the security concerns discussed in [medical device security](/domains/healthcare-cybersecurity/medical-device-security).

## Limitations and challenges

Optical measurements degrade with motion, low perfusion, ambient light and poor fit. Pulse oximetry accuracy differs by skin pigmentation: a study of paired measurements found occult hypoxaemia not detected by pulse oximetry nearly three times as often in Black patients as in White patients [[ref-d13-d15-sjoding-2020-pulse-oximetry]]. Skin-penetrating sensors drift as tissue reacts to them, and adhesives limit wear time. Calibration curves derived from healthy volunteers may not hold in sick patients.

## Economics and adoption

Commodity optical and inertial components have made multi-sensor wearables inexpensive to build; the cost and time lie in clinical validation, regulatory submissions and manufacturing quality systems. Disposable sensors create recurring-revenue models.

## Research directions

Research targets include cuffless blood pressure, multi-wavelength optics that are less sensitive to skin tone, sweat and interstitial-fluid chemical sensing, flexible "electronic skin" substrates, and energy harvesting. Most remain at prototype or early-validation stages rather than established clinical use.

## Practical example

Hypothetical example: A fictional start-up tests a wrist oximeter on 40 synthetic "study volunteers" during controlled desaturation. Bench results look good, but error rises in participants with darker skin and during hand movement. The team adds a signal-quality gate that withholds readings during motion and broadens its calibration cohort before any regulatory submission.
