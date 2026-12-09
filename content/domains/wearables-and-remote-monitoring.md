---
id: d13
referenceIds:
  - ref-d13-d15-perez-2019-apple-heart
  - ref-d13-d15-battelino-2019-time-in-range
  - ref-d13-d15-brown-2019-closed-loop
  - ref-d13-d15-sjoding-2020-pulse-oximetry
  - ref-d13-d15-abraham-2011-champion
  - ref-d13-d15-de-zambotti-2019-sleep-wearables
  - ref-d13-d15-bagala-2012-fall-detection
  - ref-d13-d15-fda-icgm-special-controls
  - ref-d13-d15-cms-physician-fee-schedule
  - ref-d13-d15-hl7-fhir-observation
  - ref-d13-d15-ieee-11073
  - ref-d13-d15-physionet
---
## Executive summary

Wearables and remote monitoring move physiological measurement out of the clinic and into daily life. A sensor on or in the body converts a physical or chemical quantity (light absorption, electrical potential, acceleration, glucose concentration) into a digital signal; a radio link carries it to a phone or hub; software cleans the signal, extracts features and decides whether anything deserves attention; and, in a clinical programme, a care team reviews the result and acts. The domain spans regulated medical devices such as [continuous glucose monitors](/domains/wearables-and-remote-monitoring/continuous-glucose-monitoring) and ambulatory [cardiac monitors](/domains/wearables-and-remote-monitoring/cardiac-monitoring), consumer products such as smartwatches and rings, and the remote patient monitoring (RPM) services built around them. Its central engineering problem is extracting trustworthy information from noisy signals collected in uncontrolled conditions; its central clinical problem is turning that information into action without overwhelming patients and clinicians with false alerts.

## Plain-language explanation

A clinic visit gives a snapshot: one blood pressure reading, one heart tracing, one glucose value. But bodies change minute by minute, and many problems (an irregular heartbeat that comes and goes, blood sugar that dips at 3 a.m., a fall when nobody is home) happen between visits. Wearable devices are small sensors worn on the wrist, chest, arm or finger that keep measuring in the background. They send their readings wirelessly to a phone, which passes them on to an app and sometimes to a nurse or doctor.

Not all wearables are equal. Some are medical devices that regulators have reviewed for a specific purpose, such as measuring glucose to guide insulin dosing. Others are wellness products that estimate things like sleep or fitness and are not meant for diagnosis. The measurements are also imperfect: movement, skin tone, a loose strap or a cold hand can all distort a reading. Good systems are designed with those weaknesses in mind, and good programmes make it clear who is watching the data and what happens when something looks wrong.

## Historical development

Ambulatory monitoring began with the Holter monitor, a portable electrocardiogram (ECG) recorder introduced into practice around the 1960s, and with home blood pressure cuffs and finger-stick glucose meters. Pulse oximetry became routine in operating rooms and hospitals in the 1980s. Implanted pacemakers and defibrillators gained wireless telemetry and remote follow-up in the 2000s. Three later shifts widened the field: low-power micro-electro-mechanical (MEMS) accelerometers and Bluetooth Low Energy radios made small, long-lived consumer devices practical; factory-calibrated continuous glucose sensors removed the need for routine finger-stick calibration; and smartwatches added optical heart-rate sensing and single-lead ECG, bringing arrhythmia screening features to very large populations [[ref-d13-d15-perez-2019-apple-heart]]. In the United States, Medicare began paying separately for remote physiologic monitoring services in the late 2010s, and the COVID-19 pandemic accelerated adoption of home monitoring alongside [telemedicine](/domains/virtual-healthcare/telemedicine).

## Scientific and technical foundations

**Physiological sensing.** Each sensor exploits a transduction principle (see [biosensors](/domains/wearables-and-remote-monitoring/biosensors)):

| Modality | Principle | Typical outputs |
|---|---|---|
| Photoplethysmography (PPG) | Light from an LED is absorbed by pulsing blood; a photodiode measures the variation | Pulse rate, rhythm irregularity, oxygen saturation (SpO2) using red and infrared light |
| Electrocardiography (ECG) | Electrodes measure the skin-surface potential produced by cardiac depolarisation | Heart rate, rhythm, intervals |
| Inertial sensing | MEMS accelerometers and gyroscopes measure acceleration and rotation | Steps, activity, posture, falls, sleep/wake |
| Electrochemical sensing | An enzyme reaction generates a current proportional to analyte concentration | Interstitial glucose |
| Oscillometry | A cuff detects pressure oscillations during deflation | Blood pressure |
| Temperature, bioimpedance, acoustic | Thermistors; small injected currents; microphones | Skin temperature, respiration, body composition, heart and lung sounds |

**Signal processing.** Raw signals are contaminated by motion artefact, ambient light, electrode noise and baseline drift. [Medical signal processing](/technologies/medical-signal-processing) applies band-pass filtering, adaptive noise cancellation using the accelerometer as a motion reference, peak detection, and signal-quality indices that mark segments as unusable rather than guessing.

**Time-series analytics.** Clean signals become features (beat-to-beat intervals, heart-rate variability, glucose rate of change, activity counts), which feed threshold rules, [time-series forecasting](/technologies/time-series-forecasting), [anomaly detection](/technologies/anomaly-detection) and [deep learning](/technologies/deep-learning) classifiers.

**Device accuracy.** Accuracy is always relative to a reference method: laboratory glucose analysers, arterial blood gas co-oximetry, 12-lead ECG, polysomnography. Agreement is reported with measures such as mean absolute relative difference (MARD) for glucose, root-mean-square error for SpO2, Bland–Altman limits of agreement, and sensitivity, specificity and positive predictive value for event detection.

## Problems addressed

- **Intermittent conditions** missed by snapshots, such as paroxysmal atrial fibrillation or nocturnal hypoglycaemia.
- **Chronic disease titration**, where frequent data (glucose, blood pressure, weight, pulmonary artery pressure) lets clinicians adjust therapy before deterioration leads to admission [[ref-d13-d15-abraham-2011-champion]].
- **Safety at home**, including [fall detection](/domains/wearables-and-remote-monitoring/fall-detection) for older adults and post-discharge surveillance.
- **Access**, by reducing travel for people in rural areas or with limited mobility, in concert with [virtual healthcare](/domains/virtual-healthcare).
- **Research measurement**, providing continuous digital endpoints for [decentralized clinical trials](/domains/clinical-trials-and-research-intelligence/decentralized-clinical-trials).

## How it works

A remote monitoring system is a pipeline with five stages.

1. **Sense.** An analog front end amplifies and digitises the transducer output at a sampling rate matched to the signal: hundreds of samples per second for ECG, tens for wrist PPG and motion, one reading every few minutes for glucose.
2. **Process on device.** A microcontroller filters the signal, rejects artefact, and often runs compact models ([edge AI](/technologies/edge-ai)) so that only summaries or flagged episodes are transmitted, saving battery.
3. **Communicate.** Bluetooth Low Energy links the wearable to a phone or home hub; cellular-enabled devices and hubs transmit directly. Because radio links drop, devices buffer data and back-fill when the connection returns.
4. **Aggregate and analyse.** A cloud platform stores the stream, computes trends and applies alert logic: simple thresholds (glucose below a set value), rate-of-change rules, persistence requirements ("above limit for 15 minutes") or learned risk scores.
5. **Respond.** Alerts go to the patient, a caregiver or a clinical monitoring team, who triage and act.

For closed-loop systems the response is automatic. The continuous glucose monitoring loop illustrates this.

{{diagram:cgm-loop}}

**Alert generation** is a trade-off between sensitivity and alarm burden. Lowering a threshold catches more true events but produces more false alarms; because serious events are rare in a monitored population, even a specific detector can generate mostly false positives. Designers respond with confirmation steps, signal-quality gating, personalised baselines and tiered escalation.

## Healthcare workflow

A typical RPM programme proceeds as follows. A clinician identifies an eligible patient (for example, uncontrolled hypertension or heart failure) and orders monitoring. The device is shipped or issued, paired, and the patient is taught to use it. Readings flow to a monitoring dashboard, often integrated with the [electronic health record](/domains/electronic-health-records). Nurses or medical assistants review out-of-range values under a protocol, contact the patient, and escalate to a physician for medication changes or a visit. Time spent and days of data are documented for billing, and the episode ends when goals are met or the patient disengages. This workflow sits inside the broader [patient care journey](/workflows/patient-care-journey), and device supply, cleaning and return follow the [medical device lifecycle](/workflows/medical-device-lifecycle). Programmes that skip the "who reviews, how fast, and what do they do" design step tend to produce data nobody acts on.

## Stakeholders

[Patients and caregivers](/stakeholders/patients-and-caregivers) wear, charge and respond to the devices. [Physicians](/stakeholders/physicians) and [nurses](/stakeholders/nurses) order monitoring and manage alerts. [Medical device manufacturers](/stakeholders/medical-device-manufacturers) and [digital health companies](/stakeholders/digital-health-companies) build sensors and platforms. [Home health agencies](/stakeholders/home-health-agencies) and [primary care clinics](/stakeholders/primary-care-clinics) operate programmes. [Government insurance programs](/stakeholders/government-insurance-programs) and [commercial insurers](/stakeholders/commercial-insurers) set coverage. The [FDA](/stakeholders/fda) and its international counterparts regulate medical-grade products.

## Data inputs and outputs

Inputs are raw waveforms (PPG, ECG, tri-axial acceleration), sampled values (glucose, blood pressure, weight, temperature), device metadata (firmware version, sensor lot, signal quality, battery, wear time) and patient-entered context (symptoms, meals, medication). Outputs are derived measurements, episode reports (for example, an annotated ECG strip), summary metrics such as time in range for glucose [[ref-d13-d15-battelino-2019-time-in-range]], alerts, and structured records sent to the chart. Volume is a design constraint: a single patch ECG worn for two weeks yields more than a million heartbeats, so systems store summaries in the clinical record and keep waveforms in device-vendor or [data lake](/domains/healthcare-data-engineering/healthcare-data-lakes) storage.

## Algorithms and AI applications

Established algorithms include QRS detection for ECG, irregularity detection on pulse intervals, Kalman-type filtering of glucose sensor current, and threshold-plus-inactivity logic for falls. [Machine learning](/technologies/machine-learning) is now common for rhythm classification, sleep staging from motion and heart rate, glucose prediction 30–60 minutes ahead, and deterioration risk scores. Evidence quality varies by use. In the Apple Heart Study of 419,297 participants, 0.52% received an irregular-pulse notification, and atrial fibrillation was found on a subsequent ECG patch in 34% of notified participants who returned one; this shows feasibility at scale, not an outcome benefit from screening [[ref-d13-d15-perez-2019-apple-heart]]. Automated insulin delivery, by contrast, has randomised trial evidence for improved time in range [[ref-d13-d15-brown-2019-closed-loop]]. Many published models are validated only on small or laboratory datasets, and real-world performance is typically lower [[ref-d13-d15-bagala-2012-fall-detection]].

## Software architecture

The common pattern is device firmware, a mobile application acting as gateway and user interface, a cloud ingestion service, a time-series store, an analytics and rules layer, a clinician dashboard and integration interfaces. Design concerns include offline buffering and idempotent back-fill, clock synchronisation across devices, firmware update management, and separation of safety-critical functions (for example, an urgent low-glucose alarm that must work without internet access) from convenience features. Embedded software in medical-grade devices follows lifecycle processes described under [embedded medical software](/domains/medical-devices/embedded-medical-software).

## Hardware and physical infrastructure

Wearables are constrained by battery capacity, size, skin contact and biocompatibility. Design choices such as LED wavelength, optical geometry, electrode material, adhesive and enclosure sealing determine signal quality and wear duration. The surrounding infrastructure includes smartphones, home hubs, cellular and home broadband networks, and cloud data centres ([healthcare cloud platforms](/domains/healthcare-cloud-and-computing/healthcare-cloud-platforms)); gaps in connectivity or smartphone ownership translate directly into gaps in monitoring.

## Interoperability standards

Device-to-gateway communication commonly uses Bluetooth Low Energy health profiles and the ISO/IEEE 11073 personal health device family, which define nomenclature and data models for vital-sign devices [[ref-d13-d15-ieee-11073]]. Upstream, readings are represented as [HL7 FHIR](/standards/hl7-fhir) Observation resources, usually coded with [LOINC](/standards/loinc), and exchanged through APIs described in [healthcare API infrastructure](/domains/healthcare-interoperability/healthcare-api-infrastructure) [[ref-d13-d15-hl7-fhir-observation]]. Older hospital integrations use [HL7 v2](/standards/hl7-v2) result messages. In practice much data still moves through proprietary vendor clouds and consumer platform APIs, so standards coverage is partial.

## Representative companies and institutions

Representative examples (not endorsements) include [Dexcom](/companies/dexcom) and [Abbott](/companies/abbott) in glucose sensing; [Medtronic](/companies/medtronic), [Tandem Diabetes Care](/companies/tandem-diabetes-care) and [Insulet](/companies/insulet) in automated insulin delivery; [iRhythm Technologies](/companies/irhythm-technologies) and [AliveCor](/companies/alivecor) in ambulatory ECG; [Masimo](/companies/masimo) in pulse oximetry; [BioIntelliSense](/companies/biointellisense) in multi-parameter patches; [ResMed](/companies/resmed) in connected sleep therapy; and [Apple](/companies/apple), [Oura](/companies/oura), [WHOOP](/companies/whoop) and [Withings](/companies/withings) in consumer wearables.

## Public datasets

[PhysioNet](/data-sources#ds-physionet) hosts open physiological signal collections, including annotated ECG and PPG databases widely used to benchmark algorithms [[ref-d13-d15-physionet]]. The FDA's public list of AI-enabled devices and its device databases document which monitoring products have been authorised. Open datasets of real-world wearable data linked to clinical outcomes remain scarce, which limits independent validation.

## Regulatory considerations

Whether a product is a medical device depends on its intended use. In the United States, the FDA regulates wearables that diagnose, treat or monitor disease ([FDA medical device oversight](/regulations/fda-medical-device-oversight)), while low-risk general wellness products fall outside active oversight under FDA policy. Integrated continuous glucose monitors are Class II devices subject to special controls that set accuracy performance requirements [[ref-d13-d15-fda-icgm-special-controls]]. Software-only analysis functions are considered under [software as a medical device](/regulations/samd) principles, and algorithms that change after release can use a [predetermined change control plan](/regulations/fda-pccp). In the European Union the [Medical Device Regulation](/regulations/eu-mdr) applies. Electrical safety and usability follow the [IEC 60601](/regulations/iec-60601) and [IEC 62366-1](/regulations/iec-62366-1) standards. Authorisation of a feature for one purpose (for example, notifying of possible atrial fibrillation) does not validate it for others.

## Privacy and cybersecurity risks

Continuous data reveals location patterns, sleep, activity and health status. In the US, the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) covers data held by providers, plans and their business associates, but data held solely by a consumer wearable company generally falls outside HIPAA and under consumer-protection law; in the EU, the [GDPR](/regulations/gdpr) treats health data as a special category. Security concerns include unauthenticated wireless pairing, unencrypted storage, insecure update mechanisms and cloud account compromise; for devices that deliver therapy, integrity and availability matter as much as confidentiality. Defensive practice is described under [medical device security](/domains/healthcare-cybersecurity/medical-device-security) and the FDA's [device cybersecurity](/regulations/fda-device-cybersecurity) expectations.

## Limitations

- **Accuracy varies with conditions and people.** Pulse oximeters have been shown to overestimate oxygen saturation more often in Black patients than in White patients, so occult hypoxaemia can be missed [[ref-d13-d15-sjoding-2020-pulse-oximetry]]. Motion, poor perfusion, tattoos and fit all degrade optical signals.
- **Consumer metrics are estimates.** Wearable sleep staging and energy expenditure agree only moderately with reference methods [[ref-d13-d15-de-zambotti-2019-sleep-wearables]].
- **False positives and overdiagnosis.** Screening low-risk populations yields many notifications that lead to testing without proven benefit.
- **Adherence decays.** Devices that are uncomfortable, need frequent charging or produce nuisance alerts get abandoned.
- **Evidence gaps.** Detecting an event earlier does not by itself improve outcomes; benefits depend on an effective response.

## Implementation challenges

Programmes must solve device logistics, patient onboarding and digital literacy, integration of readings into clinician workflow rather than a separate portal, clear responsibility for after-hours alerts, staffing for review, and equity of access for patients without smartphones or broadband. Clinicians are wary of unfiltered data dumps, so summarisation and thresholds agreed in advance are essential.

## Economic and business considerations

Business models include device sales with recurring consumables (glucose sensors, ECG patches), subscription analytics, and service models in which a vendor supplies devices, monitoring staff and billing support to a practice. In the United States, Medicare's Physician Fee Schedule pays for remote physiologic monitoring through CPT codes covering device set-up, monthly device supply with data transmission, and clinical staff treatment-management time; requirements such as minimum days of data are revised through annual rulemaking and should be checked against the current rule [[ref-d13-d15-cms-physician-fee-schedule]]. The economic case for payers rests on avoided admissions and complications, which is supported for some conditions and uncertain for others. See [economics](/economics) for payment-model background.

## Research opportunities and future developments

Active areas include cuffless blood pressure estimation (still difficult to validate), non-invasive glucose sensing (long pursued, not yet established), multi-analyte sweat and interstitial sensors, [federated learning](/technologies/federated-learning) across device fleets, personalised baselines that detect deviation from an individual's norm, integration of wearable streams into [patient digital twins](/domains/healthcare-digital-twins/patient-digital-twins), and hospital-at-home models that pair wearables with [continuous vital-sign analytics](/domains/emergency-and-critical-care-technology/continuous-vital-sign-analytics). Outcome trials, not just accuracy studies, are the main evidence need.

## Practical example

Hypothetical example: A fictional clinic, Riverbend Family Practice, enrols "Mr. A", a synthetic 67-year-old with heart failure, in a monitoring programme. He receives a cellular-connected scale and blood pressure cuff. The protocol flags a weight gain of more than a set amount over three days. On day 12 the dashboard shows a flagged gain; a nurse calls, confirms increased ankle swelling and that readings were taken correctly, and messages the physician, who adjusts a diuretic dose under the clinic's protocol and schedules a follow-up call. The scale readings are stored as FHIR Observations in the chart. Two weeks later, three alerts fire on consecutive mornings because a family member used the scale; the nurse recognises the implausible jump and the programme adds a confirmation prompt. The scenario is invented and illustrates workflow, not treatment advice.
