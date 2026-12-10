---
id: d12-s5
summary: Assistive robotics provides ongoing functional support to people with disabilities or age-related limitations through powered prostheses, personal exoskeletons, wheelchair-mounted arms, feeding devices and socially assistive robots, with shared control between user and machine.
technologyIds: [tech-robotics, tech-medical-signal-processing, tech-computer-vision, tech-machine-learning, tech-edge-ai]
relatedSubdomainIds: [d12-s2, d28-s1, d28-s3, d28-s5, d11-s3, d13-s5, d09-s3, d27-s3, d28-s2]
keyTerms:
  - term: Myoelectric control
    definition: Control of a powered prosthesis or orthosis using electrical signals recorded from the user's remaining muscles, typically through electrodes on the skin.
  - term: Shared control
    definition: A control scheme in which the user provides high-level intent and the robot's software contributes part of the motion, such as aligning a gripper or avoiding obstacles.
  - term: Brain-computer interface
    definition: A system that records neural activity and decodes it into commands for an external device such as a cursor, speech synthesizer or robotic arm, bypassing damaged motor pathways.
  - term: Socially assistive robot
    definition: A robot that helps users through social interaction, such as prompting, coaching or companionship, rather than through physical contact or manipulation.
  - term: Activities of daily living
    definition: Basic self-care tasks such as eating, dressing, bathing, toileting and transferring, used to assess functional independence and to define goals for assistive technology.
referenceIds:
  - ref-d10-d12-hochberg-2012-neural-arm
  - ref-d10-d12-iso-13482
  - ref-d10-d12-fda-implants
  - ref-d10-d12-fda-classify-device
reviewStatus: ai-drafted-unreviewed
---
## Overview

Assistive robots *compensate* for lost or limited function over the long term, whereas [rehabilitation robotics](/domains/medical-robotics/rehabilitation-robotics) aims to restore the user's own abilities. The category includes powered upper- and lower-limb prostheses, personal exoskeletons for people with spinal cord injury, robotic arms mounted on wheelchairs, feeding and hygiene aids, smart wheelchairs, telepresence robots and socially assistive robots for older adults. The user is not a patient in a clinic but a person at home, at work and in public — which makes reliability, wearability and dignity as important as technical performance.

## Plain-language explanation

These are robots that help someone do everyday things they otherwise could not: a motorized hand that opens when its wearer tenses a forearm muscle, an arm on a wheelchair that brings a cup to the lips, a wearable frame that lets a person with paralysis stand and step. The person is always in charge; the robot's job is to turn a small, possibly effortful signal from the user into a useful action.

## How it works

The central engineering problem is the *interface*: capturing the user's intent through whatever channel remains available.

- **Myoelectric signals** from residual muscles drive prosthetic hands and elbows; pattern-recognition controllers map multi-electrode signals to several grip types.
- **Mechanical inputs** — joysticks, chin or head controls, sip-and-puff switches, eye tracking — command wheelchairs and robotic arms.
- **Inertial and force sensing** lets microprocessor-controlled prosthetic knees and ankles adapt damping or power to the phase of gait.
- **Neural interfaces** record brain activity; in a landmark study, two people with long-standing tetraplegia used an implanted sensor to control a robotic arm for reaching and grasping, one drinking from a bottle unaided [[ref-d10-d12-hochberg-2012-neural-arm]]. Such systems remain investigational.

Because these inputs are low-bandwidth and noisy, *shared control* fills the gap: the user indicates a goal and onboard perception handles fine alignment, grasp planning or obstacle avoidance. Physical safety comes from limited forces, compliant actuators and conservative speeds.

## Workflow and stakeholders

Prosthetists, orthotists, occupational therapists and rehabilitation engineers assess needs, fit and tune devices, and train users. [Patients and caregivers](/stakeholders/patients-and-caregivers) are the daily operators; [home health agencies](/stakeholders/home-health-agencies) and [skilled nursing facilities](/stakeholders/skilled-nursing-facilities) encounter devices in care settings; payers including [government insurance programs](/stakeholders/government-insurance-programs) determine access. Long-term maintenance and repair are a recurring burden. See [senior care technology](/domains/aging-disability-and-long-term-care/senior-care-technology) and [caregiver coordination](/domains/aging-disability-and-long-term-care/caregiver-coordination).

## Data, algorithms and AI

Controllers use [medical signal processing](/technologies/medical-signal-processing) to extract features from electromyography or neural recordings and [machine learning](/technologies/machine-learning) classifiers or regressors to decode intent; signals drift with electrode shift, sweat and fatigue, so recalibration and adaptive decoders matter. [Computer vision](/technologies/computer-vision) supports object recognition for robotic arms and navigation aids for wheelchairs. Conversational AI is being explored for socially assistive robots; evidence for durable benefit on loneliness or cognition is preliminary.

## Standards and infrastructure

Safety requirements for personal care robots — mobile servant, physical assistant and person-carrier robots — are set out in an international standard [[ref-d10-d12-iso-13482]], while devices with medical intended uses follow medical electrical equipment standards such as [IEC 60601](/regulations/iec-60601). Home use depends on charging, connectivity, accessible buildings and service networks.

## Regulation, privacy and risk

Whether a device is regulated as medical depends on intended use: prostheses, powered exoskeletons and implanted neural interfaces are medical devices with risk-based classification [[ref-d10-d12-fda-classify-device]] [[ref-d10-d12-fda-implants]], while a companion robot marketed for general wellbeing may not be. Risks include falls, pinch and skin injuries, battery failure away from help, and over-reliance. Robots in the home collect intimate audio, video and behavioural data, raising consent and data-protection questions, particularly for people with cognitive impairment.

## Limitations and challenges

Abandonment is a persistent problem: devices that are heavy, slow, unreliable or stigmatizing go unused. Dexterity and sensory feedback remain far short of natural limbs. Personal exoskeletons generally require upper-body strength and supervision and do not replace wheelchairs. Trials are small and outcomes heterogeneous.

## Economics and adoption

High unit costs, limited volumes and variable coverage restrict access; funding often comes from a mix of insurance, disability programmes, veterans' services and charities. Ageing populations and caregiver shortages motivate investment, but evidence that robots reduce care costs is not established. [Ekso Bionics](/companies/ekso-bionics) is a representative exoskeleton supplier.

## Research directions

Sensory feedback and bidirectional neural interfaces, soft wearable robots, learning-based shared autonomy, affordable designs, and outcome measures centred on participation and quality of life.

## Practical example

Hypothetical example: "Sam", a synthetic wheelchair user with limited arm function, selects "drink" on a tablet. The wheelchair-mounted arm's camera locates the cup, plans a grasp and brings it within reach, while Sam uses a joystick to make the final adjustment — a division of labour typical of shared control.
