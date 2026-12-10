---
id: d12-s2
summary: Rehabilitation robotics uses exoskeletons and end-effector devices to deliver intensive, measurable movement therapy after stroke, spinal cord injury and other conditions, with control strategies that assist only as much as the patient needs.
technologyIds: [tech-robotics, tech-medical-signal-processing, tech-machine-learning, tech-reinforcement-learning]
relatedSubdomainIds: [d12-s5, d09-s3, d13-s1, d13-s5, d28-s1, d28-s2, d15-s1, d27-s2, d11-s2]
keyTerms:
  - term: Exoskeleton
    definition: A wearable robotic structure whose joints align with the wearer's joints and apply torques to assist, resist or guide limb movement.
  - term: End-effector device
    definition: A rehabilitation robot that contacts the patient at a single distal point, such as a hand grip or footplate, and moves the limb from there without controlling each joint individually.
  - term: Assist-as-needed control
    definition: A control strategy in which a rehabilitation robot provides only the minimum assistance required to complete a movement, so that the patient contributes as much effort as possible.
  - term: Impedance control
    definition: A robot control approach that regulates the dynamic relationship between force and motion, making the robot behave like a programmable spring and damper rather than rigidly tracking position.
  - term: Body-weight support
    definition: Partial unloading of a patient's weight by a harness or device during gait training, allowing stepping practice before the patient can bear full weight.
referenceIds:
  - ref-d10-d12-mehrholz-2020-gait-training
  - ref-d10-d12-lo-2010-robot-stroke
  - ref-d10-d12-fda-classify-device
  - ref-d10-d12-iso-13482
reviewStatus: ai-drafted-unreviewed
---
## Overview

Recovery of movement after neurological injury depends on repeated, task-specific practice that drives neural plasticity. Delivering enough repetitions by hand is physically demanding for therapists. Rehabilitation robots are *therapy* devices: they are used for a period to help restore the patient's own function, in contrast to [assistive robotics](/domains/medical-robotics/assistive-robotics), which substitutes for lost function in daily life. The boundary blurs for personal exoskeletons used both in clinic and at home.

## Plain-language explanation

After a stroke, relearning to walk or reach takes thousands of practice movements. A rehabilitation robot is a machine that helps the patient make those movements — supporting a leg through each step on a treadmill, or guiding an arm toward a target in a video game — while measuring how much the patient does unaided. As the patient improves, the robot helps less.

## How it works

Devices fall into two mechanical families. *Exoskeletons* attach along the limb and drive individual joints; treadmill-based gait trainers and overground wearable exoskeletons are examples. *End-effector devices* hold the hand or foot and move it along a path, leaving joints free.

Control is the heart of the therapy:

- **Passive mode** moves the limb along a trajectory regardless of patient effort — useful early on, but it risks the patient "slacking".
- **Assist-as-needed** uses impedance control: the robot creates a compliant tunnel around the desired path, intervening only when the limb deviates or stalls.
- **Resistive and perturbation modes** challenge more capable patients.
- **Intent detection** uses force sensors, joint motion, surface electromyography or, experimentally, brain signals to trigger assistance when the patient tries to move.

Safety relies on torque and range-of-motion limits, backdrivable or compliant actuators, emergency stops and, for overground walking, therapist supervision or fall-protection systems.

## Workflow and stakeholders

Physical and occupational therapists in [rehabilitation centers](/stakeholders/rehabilitation-centers), [hospitals](/stakeholders/hospitals) and [skilled nursing facilities](/stakeholders/skilled-nursing-facilities) select patients, fit the device, set parameters and progress the programme; robot sessions supplement rather than replace conventional therapy. [Physicians](/stakeholders/physicians) prescribe; [patients and caregivers](/stakeholders/patients-and-caregivers) continue with home programmes. Set-up time is a practical constraint on throughput.

## Data, algorithms and AI

Robots are also measurement instruments: they record range of motion, smoothness, force, speed and the proportion of work done by the patient at every repetition, providing finer-grained progress measures than periodic clinical scales. [Machine learning](/technologies/machine-learning) is studied for intent decoding, automatic difficulty adaptation and predicting who will respond; these applications are mostly at the research stage. Wearable [biosensors](/domains/wearables-and-remote-monitoring/biosensors) extend measurement outside the clinic.

## Standards and infrastructure

Particular standards within the [IEC 60601](/regulations/iec-60601) family address medical robots for rehabilitation, assessment, compensation or alleviation; non-medical personal care robots are covered separately [[ref-d10-d12-iso-13482]]. Session data rarely flow automatically into the EHR; therapists usually transcribe summaries, though [HL7 FHIR](/standards/hl7-fhir) Observation resources could represent them.

## Regulation, privacy and risk

Rehabilitation robots are medical devices; in the United States, powered exercise equipment and powered lower-extremity exoskeletons are regulated in lower-to-moderate risk classes, the latter with special controls [[ref-d10-d12-fda-classify-device]]. Risks include falls, skin injury at attachment points, joint misalignment, and fractures in people with low bone density.

## Limitations and challenges

Evidence is mixed and depends on the comparison. A Cochrane review of 62 trials found that electromechanical-assisted gait training combined with physiotherapy increased the odds of independent walking after stroke, particularly in people who could not walk at the start and within three months of stroke (published 2020) [[ref-d10-d12-mehrholz-2020-gait-training]]. For the upper limb, a multicentre randomized trial found robot-assisted therapy did not significantly improve motor function at 12 weeks compared with usual care or with equally intensive conventional therapy [[ref-d10-d12-lo-2010-robot-stroke]]. The emerging interpretation is that robots are a way to deliver dose and intensity, not a superior therapy in themselves. Devices are costly, bulky and not suited to every body size or impairment.

## Economics and adoption

Therapy is usually paid per session or within bundled rehabilitation payments regardless of whether a robot is used, so providers justify devices through therapist productivity and programme differentiation. Coverage of personal exoskeletons varies by payer and country and has been evolving. [Ekso Bionics](/companies/ekso-bionics) is a representative exoskeleton manufacturer.

## Research directions

Soft wearable "exosuits", home-based and tele-supervised robotic therapy, combining robots with electrical or brain stimulation, and personalized dosing informed by recovery models.

## Practical example

Hypothetical example: a synthetic patient six weeks after stroke begins treadmill training with body-weight support in a gait exoskeleton. The therapist reduces robotic guidance from 80% to 40% over three weeks as the device's logs show the patient generating more of each step herself.
