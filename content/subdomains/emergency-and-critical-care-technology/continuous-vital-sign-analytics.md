---
id: d14-s5
summary: Continuous vital-sign analytics processes streaming physiological waveforms and numeric trends from bedside monitors and wearable sensors to detect deterioration earlier and to reduce false alarms, complementing intermittent manual observations.
technologyIds: [tech-medical-signal-processing, tech-anomaly-detection, tech-time-series-forecasting, tech-deep-learning, tech-edge-ai, tech-machine-learning]
relatedSubdomainIds: [d14-s1, d14-s4, d13-s1, d13-s3, d07-s4, d11-s1, d11-s2, d06-s3, d20-s2]
keyTerms:
  - term: Capnography
    definition: Continuous measurement of carbon dioxide concentration in exhaled breath, displayed as a waveform, used to monitor ventilation and confirm airway placement.
  - term: Heart-rate variability
    definition: The variation in time between successive heartbeats, reflecting autonomic nervous system activity; reduced or abnormal variability can precede clinical deterioration.
  - term: Non-actionable alarm
    definition: An alarm that is technically correct or caused by artefact but requires no clinical intervention, contributing to alarm burden without benefiting the patient.
  - term: Alarm delay
    definition: A configured waiting period between a parameter crossing its limit and the alarm sounding, used to suppress brief self-correcting excursions.
  - term: Track-and-trigger system
    definition: A structured approach in which vital signs are periodically recorded and scored, and predefined score thresholds trigger specified escalation actions.
referenceIds:
  - ref-d13-d15-drew-2014-alarm-fatigue
  - ref-d13-d15-smith-2013-news
  - ref-d13-d15-escobar-2020-deterioration
  - ref-d13-d15-joint-commission-npsg
  - ref-d13-d15-ahrq-psnet-alert-fatigue
  - ref-d13-d15-sjoding-2020-pulse-oximetry
  - ref-d13-d15-physionet
reviewStatus: ai-drafted-unreviewed
---
## Overview

Vital signs (heart rate, blood pressure, respiratory rate, oxygen saturation, temperature and level of consciousness) are the earliest routinely available indicators of deterioration. In intensive care they are monitored continuously; on general wards they have traditionally been measured by hand every four to eight hours, leaving long unobserved intervals. Continuous vital-sign analytics is the set of methods that turn streaming physiological data into reliable alarms, trends and risk estimates. Its two goals pull in opposite directions: detect real deterioration earlier, and generate fewer alarms.

## Plain-language explanation

A bedside monitor draws wiggly lines for the heartbeat, breathing and blood oxygen, and beeps when a number goes outside a set limit. Simple limits cause trouble: a patient rolling over or scratching can make the numbers jump for a few seconds and set off an alarm that means nothing. When this happens hundreds of times a day, staff stop reacting. Smarter analysis looks at several signals together and at how they change over minutes and hours, so it can ignore the blips and notice the slow, real slide in a patient's condition, ideally before it becomes an emergency.

## How it works

**Acquisition.** Monitors sample ECG at hundreds of samples per second and pressure and plethysmography waveforms at somewhat lower rates, deriving numeric values every second or so. Ward-level continuous monitoring uses wireless patches or [wearable biosensors](/domains/wearables-and-remote-monitoring/biosensors) measuring heart rate, respiratory rate, oxygen saturation and temperature.

{{diagram:patient-monitor}}

**Signal conditioning.** [Medical signal processing](/technologies/medical-signal-processing) removes noise, detects beats and breaths, and computes signal-quality indices. Cross-checking between channels is powerful: an ECG "asystole" alarm is implausible if the arterial pressure waveform still shows regular pulses.

**Alarm logic.** Beyond fixed thresholds, systems apply alarm delays, averaging windows, multi-parameter fusion and patient-specific limits. Alarm middleware routes prioritised alarms to the responsible nurse's handset with escalation if unacknowledged.

**Trend analytics.** Early warning scores can be computed continuously; statistical and learned models estimate deterioration risk from trajectories, variability and cross-signal relationships, using [anomaly detection](/technologies/anomaly-detection) and [time-series forecasting](/technologies/time-series-forecasting).

## Workflow and stakeholders

[Nurses](/stakeholders/nurses) set alarm limits, respond to alarms and act on scores under escalation protocols; rapid response teams and intensivists form the response arm; some hospitals staff central monitoring units where technicians watch telemetry for many patients. Biomedical engineering and alarm committees set default limits, delays and routing policies. In the US, accredited [hospitals](/stakeholders/hospitals) must treat alarm system management as an organisational priority with defined policies under The Joint Commission's National Patient Safety Goals [[ref-d13-d15-joint-commission-npsg]].

## Data, algorithms and AI

The scale of the alarm problem is well documented. In a 31-day study of 461 intensive care patients, monitors produced more than 2.5 million alarm conditions and 381,560 audible alarms; of 12,671 arrhythmia alarms annotated by experts, 88.8% were false positives, with causes including inappropriate settings, persistent atrial fibrillation and non-actionable events [[ref-d13-d15-drew-2014-alarm-fatigue]]. Alert fatigue as a general safety phenomenon is described by AHRQ's Patient Safety Network [[ref-d13-d15-ahrq-psnet-alert-fatigue]].

For deterioration detection, aggregate scores perform reasonably: NEWS achieved an area under the ROC curve of 0.873 for a composite of cardiac arrest, unanticipated ICU admission or death within 24 hours in its original evaluation [[ref-d13-d15-smith-2013-news]]. [Machine learning](/technologies/machine-learning) models that add laboratory data and trends report higher discrimination, and one large non-randomised deployment that paired automated scores with remote nurse review reported lower mortality [[ref-d13-d15-escobar-2020-deterioration]]. For waveform-based prediction, a few products have regulatory authorisation (for example, software predicting hypotension from arterial pressure waveforms), but trial results on patient outcomes are inconsistent. For continuous wearable monitoring on general wards, studies show earlier detection of abnormal vital signs, while evidence for reduced mortality or ICU transfer is still limited and mixed. Public waveform databases on PhysioNet support method development [[ref-d13-d15-physionet]].

## Standards and infrastructure

Monitor data flow through device gateways as [HL7 v2](/standards/hl7-v2) observation messages using ISO/IEEE 11073 nomenclature, with Integrating the Healthcare Enterprise profiles for device observations and alarm communication. Alarm signal priorities, sounds and visual indicators follow the alarm-systems collateral standard in the [IEC 60601](/regulations/iec-60601) series. Waveform analytics may run at the bedside or on local servers ([edge computing](/domains/healthcare-cloud-and-computing/edge-computing)) to limit latency and network dependence.

## Regulation, privacy and risk

Physiological monitors and software that analyses their signals to drive alarms are regulated medical devices ([FDA medical device oversight](/regulations/fda-medical-device-oversight); [AI-enabled medical devices](/domains/medical-devices/ai-enabled-medical-devices)). Changing alarm defaults is a clinical safety decision requiring governance. Risks include missed events when alarms are suppressed too aggressively, and unequal sensor accuracy: pulse oximeters have been shown to miss hypoxaemia more often in Black patients than in White patients, which propagates into any analytics built on saturation [[ref-d13-d15-sjoding-2020-pulse-oximetry]].

## Limitations and challenges

Artefact is pervasive in awake, moving patients. Continuous monitoring on wards can increase alarm burden and nursing workload if deployed without filtering and clear response protocols. Patient-device association errors attach data to the wrong record. Models trained on ICU data may not transfer to ward patients. And detection is only half the chain: without a timely response, earlier warning changes nothing.

## Economics and adoption

Costs include sensors (often disposable), networks, middleware and staff time for monitoring and response; the economic case rests on preventing ICU transfers, cardiac arrests and prolonged stays. Representative suppliers include [Philips](/companies/philips), [GE HealthCare](/companies/ge-healthcare), [Masimo](/companies/masimo), [Medtronic](/companies/medtronic), [Edwards Lifesciences](/companies/edwards-lifesciences) and [BioIntelliSense](/companies/biointellisense).

## Research directions

Work continues on multimodal alarm algorithms validated on annotated real-world alarms, contact-free sensing by camera and radar, personalised baselines, integration with [sepsis prediction](/domains/emergency-and-critical-care-technology/sepsis-prediction), hospital-at-home monitoring ([remote monitoring](/domains/wearables-and-remote-monitoring)), and randomised trials linking monitoring strategies to outcomes.

## Practical example

Hypothetical example: A fictional surgical ward's alarm committee reviews a month of data and finds that low-saturation alarms resolving within ten seconds make up a large share of the total. It introduces a short alarm delay and daily electrode changes, and audits the effect on both alarm counts and missed events. A synthetic post-operative patient's patch later shows a steadily rising respiratory rate over six hours; the trend alert prompts a nurse review before any threshold alarm sounds.
