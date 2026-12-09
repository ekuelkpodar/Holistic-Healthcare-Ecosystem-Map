---
id: d13-s5
summary: Fall detection uses wearable inertial sensors or ambient sensors to recognise that a person has fallen and to summon help automatically, with performance in real life that is consistently lower than in laboratory tests on simulated falls.
technologyIds: [tech-medical-signal-processing, tech-machine-learning, tech-anomaly-detection, tech-edge-ai, tech-computer-vision]
relatedSubdomainIds: [d13-s1, d28-s1, d28-s3, d28-s2, d28-s5, d12-s5, d14-s3, d30-s5]
keyTerms:
  - term: Long lie
    definition: Remaining on the floor for a prolonged period after a fall because of inability to get up or call for help, associated with complications such as dehydration, pressure injury and hypothermia.
  - term: Personal emergency response system (PERS)
    definition: A pendant or wrist device with a help button, and often automatic fall detection, connected to a call centre that can dispatch assistance.
  - term: Inertial measurement unit (IMU)
    definition: A sensor package combining accelerometers and gyroscopes, sometimes with a magnetometer, that measures linear acceleration and rotation of the body segment it is attached to.
  - term: Activities of daily living (ADL)
    definition: Routine movements such as sitting down, walking, climbing stairs and lying down, which a fall detector must distinguish from actual falls.
referenceIds:
  - ref-d13-d15-bagala-2012-fall-detection
  - ref-d13-d15-who-falls
reviewStatus: ai-drafted-unreviewed
---
## Overview

Falls are a major cause of injury, loss of independence and death in older adults; the World Health Organization identifies falls as the second leading cause of unintentional injury deaths worldwide [[ref-d13-d15-who-falls]]. Fall detection systems aim to shorten the time between a fall and help arriving. They do not prevent the fall itself, which distinguishes them from fall-risk assessment and prevention programmes. Detection is deployed at home through wearables and ambient sensors, and in hospitals and [assisted living](/domains/aging-disability-and-long-term-care/assisted-living-systems) through bed-exit alarms and room sensors.

## Plain-language explanation

When an older person falls at home alone, the danger is not only the injury but lying on the floor for hours unable to reach a phone. A fall detector is a watch, pendant or room sensor that recognises the sudden drop and impact of a fall and then calls for help, usually after asking "Did you fall?" and waiting briefly for a reply. The difficulty is telling a real fall from everyday actions that look similar to a sensor, like flopping onto a sofa or dropping the device on a table.

## How it works

**Wearable detection.** An inertial measurement unit sampled at tens to hundreds of times per second captures the signature phases of a fall: a brief period of near free-fall (acceleration magnitude dropping toward zero), an impact spike of several times gravity, a change in body orientation from upright to horizontal, and subsequent stillness. Threshold algorithms test for these phases in sequence; [machine learning](/technologies/machine-learning) classifiers learn the pattern from labelled recordings. A barometric pressure sensor can add evidence of a drop in height. Wrist placement is convenient but noisier than trunk placement because arms move freely.

**Ambient detection.** Ceiling or wall-mounted radar, depth cameras analysed with [computer vision](/technologies/computer-vision), floor pressure mats and acoustic sensors detect falls without requiring the person to wear anything, which matters at night and in the bathroom, where wearables are often removed.

**Response.** On detection, the device prompts the user; if there is no response within a timeout, it contacts a call centre, a caregiver or emergency services with location information, connecting to the [ambulance systems](/domains/emergency-and-critical-care-technology/ambulance-systems) described elsewhere in the Atlas.

## Workflow and stakeholders

Families, [home health agencies](/stakeholders/home-health-agencies) and senior-living operators choose and install systems. Call-centre operators verify alerts by voice and dispatch help according to a stored care plan. [Nurses](/stakeholders/nurses) in facilities respond to room alerts and document incidents for [patient safety monitoring](/domains/healthcare-regulatory-intelligence/patient-safety-monitoring). Repeated falls should trigger clinical review of medications, vision, strength and home hazards, tying detection back to prevention and [caregiver coordination](/domains/aging-disability-and-long-term-care/caregiver-coordination).

## Data, algorithms and AI

The central data problem is that real falls are rare, unplanned and hard to record, so most algorithms have been developed on falls simulated by young, healthy volunteers onto mats. These differ from real falls in older adults, which are often slower, involve attempts to grab furniture, and may be slides or collapses rather than abrupt drops. When thirteen published accelerometer-based algorithms were tested on a database of 29 real-world falls, average sensitivity was 57% and average specificity 83%, well below the figures reported from simulations, and the number of false alarms over a day of monitoring in three fallers ranged from 3 to 85 [[ref-d13-d15-bagala-2012-fall-detection]]. This gap between laboratory and field performance is the key evidence caveat in the field. Models run on the device ([edge AI](/technologies/edge-ai)) so that detection works without connectivity and with minimal battery drain.

## Standards and infrastructure

Systems depend on reliable connectivity (cellular, home broadband or landline), location services and call-centre infrastructure. There is no single dominant data standard; alerts are usually proprietary messages, with integration into nurse-call systems in facilities and occasionally into the health record as [HL7 FHIR](/standards/hl7-fhir) observations or incident notes.

## Regulation, privacy and risk

Many personal emergency response devices and smartwatch fall features are marketed as consumer safety products rather than as diagnostic medical devices, though classification depends on intended use and jurisdiction. Camera-based monitoring in bedrooms and bathrooms raises serious privacy and dignity concerns; designs that process video on the device and transmit only events or silhouettes reduce exposure. Consent is complex for people with cognitive impairment.

## Limitations and challenges

- Missed falls, especially slow descents and slides from chairs.
- False alarms from vigorous activity or dropped devices, which erode trust and can lead users to disable the feature.
- Non-wear: devices left on the charger or removed for bathing.
- Detection does not reduce fall incidence, and evidence that automatic detection improves health outcomes, as opposed to reassurance, is limited.

## Economics and adoption

Personal emergency response services are typically sold by monthly subscription, and are paid for privately or through some long-term care and insurance programmes depending on country and plan. Smartwatches have brought fall detection to users who would not wear a stigmatising pendant. Representative companies include [Apple](/companies/apple) and senior-care technology firms such as [CarePredict](/companies/carepredict).

## Research directions

Priorities include shared databases of real-world falls, pre-impact detection fast enough to trigger protective devices, gait-based prediction of fall risk from everyday walking, and privacy-preserving radar sensing. See also [senior care technology](/domains/aging-disability-and-long-term-care/senior-care-technology) and [assistive robotics](/domains/medical-robotics/assistive-robotics).

## Practical example

Hypothetical example: "Mrs. E", a synthetic 82-year-old living alone, wears a wrist device with fall detection. One evening it registers an impact followed by a minute of stillness and asks whether she is all right. She does not respond; the fictional call centre speaks through the device, hears a faint reply, and dispatches help using her stored address. The same week the device also fired when she clapped at a concert, and she cancelled that alert with one tap.
