---
id: d12-s3
summary: Hospital delivery robots are autonomous mobile robots that transport medications, specimens, linens, meals and supplies through clinical buildings, navigating corridors and elevators among people while integrating with hospital logistics systems.
technologyIds: [tech-robotics, tech-computer-vision, tech-optimization-algorithms, tech-operations-research, tech-edge-ai, tech-multi-agent-systems]
relatedSubdomainIds: [d12-s4, d21-s5, d21-s2, d22-s3, d22-s1, d25-s2, d15-s3, d29-s3, d20-s2]
keyTerms:
  - term: Autonomous mobile robot
    definition: A wheeled robot that plans its own routes using onboard sensors and a map and can detour around obstacles, in contrast to an automated guided vehicle that follows fixed paths.
  - term: Automated guided vehicle
    definition: A transport vehicle that follows predefined routes marked by wires, tape, reflectors or virtual lines, typically used for heavy carts in service corridors.
  - term: Lidar
    definition: A sensor that measures distance by timing reflected laser pulses, producing a scan of surrounding surfaces that mobile robots use for mapping, localization and obstacle detection.
  - term: Fleet management system
    definition: Software that assigns transport tasks to robots, coordinates their routes and charging, and interfaces with elevators, doors and hospital information systems.
  - term: Chain of custody
    definition: A documented, unbroken record of who had possession of an item such as a specimen or controlled medication at each point in its handling and transport.
referenceIds:
  - ref-d10-d12-iso-13482
  - ref-d10-d12-fda-classify-device
  - ref-d10-d12-yang-2017-autonomy-levels
reviewStatus: ai-drafted-unreviewed
---
## Overview

Hospitals are logistics-intensive: medications, laboratory specimens, blood products, sterile instruments, meals, linens and waste move continuously between departments. Much of this is done by nurses, technicians and porters walking. Delivery robots automate point-to-point transport. They complement fixed systems such as pneumatic tubes, which are fast for small items but limited in payload and routes. Unlike surgical robots, delivery robots operate with high autonomy because the task is structured and the direct risk to patients is low.

## Plain-language explanation

A hospital delivery robot is a self-driving cart. A staff member loads it — say, with medications from the pharmacy — and selects a destination. The robot finds its own way through the corridors, calls the elevator over the wireless network, slows down or stops for people, and announces its arrival. A locked compartment opens only for an authorized person.

## How it works

- **Mapping and localization.** During installation the robot is driven through the building to create a map. In operation it compares lidar and camera readings with that map to estimate its position, fusing wheel odometry and inertial data.
- **Path planning.** A global planner chooses a route across the map; a local planner continuously adjusts for people, beds and carts, obeying speed limits and keep-out zones.
- **Safety.** Certified safety scanners define protective fields that slow and stop the robot; bumpers and emergency stop buttons add layers. Behaviour in crowded corridors is deliberately conservative.
- **Building integration.** The fleet manager communicates with elevator controllers and automatic doors, and may be notified of fire alarms so robots clear evacuation routes.
- **Payload handling.** Options range from locked drawers with badge or code access to tugging standard carts; mobile manipulators add an arm for opening doors or picking items.

## Workflow and stakeholders

Requests originate from pharmacy, laboratory, supply chain or nursing units, either manually or triggered from information systems. [Nurses](/stakeholders/nurses) and [pharmacists](/stakeholders/pharmacists) load and receive items; facilities and clinical engineering teams maintain the fleet; [hospitals](/stakeholders/hospitals) set rules for what may travel by robot. Deployment succeeds when the hand-off at each end is designed carefully — a robot waiting unattended outside a busy unit saves no one time. See [resource allocation](/domains/hospital-operations-intelligence/resource-allocation) and the [healthcare supply chain](/workflows/healthcare-supply-chain) workflow.

## Data, algorithms and AI

Fleet systems log trips, wait times, blocked routes and battery state. Task assignment and routing are [operations research](/technologies/operations-research) problems closely related to vehicle routing; perception uses [computer vision](/technologies/computer-vision) for obstacle classification. Demand forecasts from [inventory forecasting](/domains/healthcare-supply-chain/inventory-forecasting) can schedule replenishment runs. [Hospital simulation](/domains/healthcare-digital-twins/hospital-simulation) models help size fleets before purchase; the Atlas [hospital patient flow simulation](/simulations/hospital-patient-flow) illustrates the kind of queueing dynamics involved.

## Standards and infrastructure

Robots need dependable wireless coverage, elevator interfaces, charging stations, and corridors and thresholds they can traverse. Transport orders can be linked to pharmacy and laboratory systems through [HL7 v2](/standards/hl7-v2) messages or vendor interfaces. Safety engineering draws on industrial mobile-robot and personal care robot standards [[ref-d10-d12-iso-13482]]; interfaces between robots, elevators and fleet managers remain largely proprietary.

## Regulation, privacy and risk

A robot that only transports goods is generally not a medical device, because device status depends on intended medical use [[ref-d10-d12-fda-classify-device]]; autonomy frameworks developed for medical robots are concerned with clinical tasks rather than logistics [[ref-d10-d12-yang-2017-autonomy-levels]]. Other obligations still apply: secure handling of medications (including controlled substances), specimen integrity and chain of custody, infection control for surfaces, and fire-safety codes for corridors. Onboard cameras may capture patients and staff, and networked robots should be segmented like other connected equipment (see [clinical network security](/domains/healthcare-cybersecurity/clinical-network-security)).

## Limitations and challenges

Older buildings with narrow corridors, slow elevators or poor wireless coverage limit performance. Robots can obstruct traffic or be obstructed. Staff acceptance depends on reliability. Published evidence on staff time saved is limited and largely observational or vendor-reported.

## Economics and adoption

Robots are purchased or, increasingly, provided as a subscription service. The business case rests on redeploying staff time, extending delivery hours and reducing lost items; it is sensitive to building layout and utilization. Representative suppliers include [Diligent Robotics](/companies/diligent-robotics) and [Swisslog Healthcare](/companies/swisslog-healthcare), with [Omnicell](/companies/omnicell) representative of adjacent pharmacy automation.

## Research directions

Socially aware navigation, mobile manipulation in cluttered clinical spaces, multi-vendor fleet interoperability, and rigorous evaluation of effects on nursing workload.

## Practical example

Hypothetical example: at 02:00 in a synthetic hospital, the pharmacy loads a first dose of an antibiotic into a robot's locked drawer. The robot rides the elevator to the fourth floor, messages the unit, and a nurse badges in to retrieve the dose — without anyone leaving the unit.
