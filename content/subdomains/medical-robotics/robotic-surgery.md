---
id: d12-s1
summary: Robotic surgery uses computer-controlled manipulators to hold and move surgical instruments; in clinical practice it is overwhelmingly robot-assisted teleoperation under continuous surgeon control, with narrow plan-driven autonomy in some specialties.
technologyIds: [tech-robotics, tech-computer-vision, tech-deep-learning, tech-reinforcement-learning, tech-digital-twins]
relatedSubdomainIds: [d15-s4, d09-s1, d06-s1, d11-s2, d11-s1, d12-s2, d29-s1, d21-s5, d30-s2]
keyTerms:
  - term: Surgeon console
    definition: The workstation of a teleoperated surgical system where the surgeon views a magnified stereoscopic image and manipulates hand controllers and pedals that command the patient-side instruments.
  - term: Motion scaling
    definition: Reduction of the operator's hand movement by a fixed ratio before it is reproduced at the instrument tip, allowing finer movements than the unaided hand.
  - term: Haptic boundary
    definition: A software-enforced limit that resists or stops a robot-held tool when it reaches the edge of a planned region, used for example to confine bone cutting to a preoperative plan.
  - term: Registration
    definition: The process of aligning the coordinate system of preoperative images or plans with the patient's actual anatomy and the robot's coordinate frame in the operating room.
  - term: Conversion
    definition: An unplanned change during an operation from a minimally invasive approach, whether robotic or laparoscopic, to open surgery.
referenceIds:
  - ref-d10-d12-fda-computer-assisted-surgery
  - ref-d10-d12-yang-2017-autonomy-levels
  - ref-d10-d12-sheetz-2020-robotic-adoption
  - ref-d10-d12-jayne-2017-rolarr
  - ref-d10-d12-shademan-2016-star
  - ref-d10-d12-saeidi-2022-autonomous-anastomosis
reviewStatus: ai-drafted-unreviewed
---
## Overview

Robotic surgery is the most visible branch of [medical robotics](/domains/medical-robotics). The dominant form is the teleoperated soft-tissue system used for laparoscopic operations in urology, gynaecology, general, thoracic and other surgery. Other forms include image-guided orthopaedic and spine robots, flexible robotic endoscopes and catheters, and stereotactic neurosurgical systems. The US Food and Drug Administration (FDA) emphasizes that these devices are tools used by surgeons and are not robots that operate independently [[ref-d10-d12-fda-computer-assisted-surgery]].

{{diagram:robotic-teleoperation}}

## Plain-language explanation

Picture keyhole surgery in which the long instruments are held by mechanical arms instead of the surgeon's hands. The surgeon sits nearby at a console, looks into a three-dimensional view from a camera inside the patient, and moves hand grips; the arms copy those movements precisely, with smaller, steadier motions. The robot does nothing on its own. In a few specialties — shaping bone for a joint replacement, for example — the robot can carry out a pre-agreed plan, or prevent the surgeon's tool from straying outside it.

## How it works

**Teleoperated systems** have three parts: the surgeon console, a patient-side cart with several arms, and a vision system. The control software reads the hand controllers many times per second, applies motion scaling and tremor filtering, solves the inverse kinematics for each arm, and commands joint motors while keeping every instrument pivoting about its incision (the remote centre of motion). Wristed instrument tips add articulation that rigid laparoscopic tools lack. The surgeon clutches to reposition hands without moving instruments, and switches control between arms and camera.

**Image-guided systems** start from a plan built on imaging. After registration, the robot positions a guide (for a screw or needle), enforces a haptic boundary around a cutting volume, or executes a planned resection.

**Levels of autonomy.** Teleoperation and haptic guidance sit at levels 0–1 of the standard six-level scale; plan execution is level 2 task autonomy [[ref-d10-d12-yang-2017-autonomy-levels]]. Supervised autonomous suturing of bowel has been shown in animal models [[ref-d10-d12-shademan-2016-star]] [[ref-d10-d12-saeidi-2022-autonomous-anastomosis]] but is not in clinical use.

## Workflow and stakeholders

The pathway includes case selection, room set-up and draping, port placement, docking, console time, undocking and instrument reprocessing. A bedside assistant exchanges instruments and manages emergencies. [Hospitals](/stakeholders/hospitals) and [ambulatory surgical centers](/stakeholders/ambulatory-surgical-centers) credential surgeons, typically requiring simulation, proctored cases and volume maintenance (see [surgical simulation](/domains/healthcare-digital-twins/surgical-simulation)). [Medical robotics companies](/stakeholders/medical-robotics-companies) supply training and on-site technical support.

## Data, algorithms and AI

Systems log kinematics, events, energy activation and video. [Computer vision](/technologies/computer-vision) research uses this for phase recognition, instrument tracking, anatomy highlighting and automated skill assessment; some overlays and analytics are commercially available, while AI that controls instrument motion remains investigational. Fusing preoperative imaging ([radiology AI](/domains/medical-diagnostics/radiology-ai)) with the live view is an active area, limited by tissue deformation.

## Standards and infrastructure

Planning images use [DICOM](/standards/dicom). Particular safety requirements for robotically assisted surgical equipment exist within the [IEC 60601](/regulations/iec-60601) family, alongside [IEC 62304](/regulations/iec-62304) for software and [IEC 62366-1](/regulations/iec-62366-1) for usability. Rooms need space, power, video routing and sterile processing capacity; data platforms rely on hospital networks.

## Regulation, privacy and risk

In the United States these systems have generally been cleared via 510(k) or granted De Novo classification for specified uses; FDA has cautioned that clearance for a category of procedures does not establish benefit for specific outcomes such as cancer survival [[ref-d10-d12-fda-computer-assisted-surgery]]. Risks include instrument malfunction, unintended energy injury, collisions, prolonged operative time and delayed conversion. Video and performance data raise privacy and medico-legal questions; connectivity raises [medical device security](/domains/healthcare-cybersecurity/medical-device-security) concerns.

## Limitations and challenges

Outcome evidence is procedure-specific. The ROLARR randomized trial found no statistically significant difference in conversion to open surgery between robotic-assisted and conventional laparoscopic rectal cancer resection [[ref-d10-d12-jayne-2017-rolarr]]. Tactile feedback is limited on most platforms, learning curves are real, and benefits to surgeon ergonomics are easier to show than benefits to patients.

## Economics and adoption

Use has expanded rapidly into common general surgery procedures; a Michigan registry study reported growth from 1.8% to 15.1% of studied procedures between 2012 and 2018, accompanied by a decline in conventional laparoscopy [[ref-d10-d12-sheetz-2020-robotic-adoption]]. Costs comprise capital, limited-use instruments and service, usually without additional payment per case, so programmes depend on volume. Representative suppliers include [Intuitive Surgical](/companies/intuitive-surgical), [Medtronic](/companies/medtronic), [CMR Surgical](/companies/cmr-surgical), [Stryker](/companies/stryker) and [Zimmer Biomet](/companies/zimmer-biomet).

## Research directions

Force sensing and haptics, single-port and flexible robots, supervised autonomy for subtasks, telesurgery, and surgical data science linking intraoperative behaviour to outcomes.

## Practical example

Hypothetical example: in a synthetic robot-assisted hernia repair, the surgeon docks three arms, operates from the console for 50 minutes, and the system logs instrument use. Afterwards the video is reviewed in a teaching conference — the robot was an instrument throughout, never a decision-maker.
