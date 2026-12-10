---
id: d12
referenceIds:
  - ref-d10-d12-yang-2017-autonomy-levels
  - ref-d10-d12-shademan-2016-star
  - ref-d10-d12-saeidi-2022-autonomous-anastomosis
  - ref-d10-d12-sheetz-2020-robotic-adoption
  - ref-d10-d12-jayne-2017-rolarr
  - ref-d10-d12-fda-computer-assisted-surgery
  - ref-d10-d12-mehrholz-2020-gait-training
  - ref-d10-d12-lo-2010-robot-stroke
  - ref-d10-d12-hochberg-2012-neural-arm
  - ref-d10-d12-iso-13482
  - ref-d10-d12-fda-classify-device
---
## Executive summary

Medical robotics applies programmable, sensor-guided mechanical systems to healthcare tasks: manipulating instruments inside the body ([robotic surgery](/domains/medical-robotics/robotic-surgery)), retraining or augmenting movement ([rehabilitation](/domains/medical-robotics/rehabilitation-robotics) and [assistive robotics](/domains/medical-robotics/assistive-robotics)), moving goods through hospitals ([delivery robots](/domains/medical-robotics/hospital-delivery-robots)) and processing specimens ([laboratory automation](/domains/medical-robotics/laboratory-automation)). The enabling disciplines are control systems, computer vision, motion planning, human–machine interfaces, sensor fusion and autonomous navigation.

The most important conceptual distinction in the field is between *robot-assisted* procedures, in which a clinician directly commands every therapeutic motion, and *autonomous* procedures, in which the robot plans and executes some or all of a task itself. Nearly all clinical surgical robotics today is robot-assisted.

## Plain-language explanation

A "surgical robot" in an operating theatre is usually not acting on its own. The surgeon sits at a console, and the machine copies the surgeon's hand movements with small instruments inside the patient — more like a very sophisticated tool than an independent agent. Other medical robots are more independent in low-risk settings: a cart that drives itself down a corridor to deliver supplies, or a laboratory machine that pipettes samples all night. The closer a robot works to living tissue, the more firmly a human stays in charge.

## Historical development

In 1985 an industrial robot arm was used to hold a guide for a computed tomography-directed brain biopsy, generally cited as the first robotic surgical procedure. Early 1990s systems for prostate resection and for milling bone in hip replacement executed surgeon-approved plans on tissue that could be fixed rigidly in place. Voice-controlled endoscope holders followed, and in 2000 the US Food and Drug Administration (FDA) cleared the first widely adopted teleoperated system for general laparoscopic surgery. A transatlantic remote cholecystectomy in 2001 demonstrated long-distance telesurgery. Since then robot-assisted surgery has diffused well beyond its initial urological and gynaecological uses: in a Michigan registry, robotic approaches rose from 1.8% to 15.1% of studied general surgery procedures between 2012 and 2018 [[ref-d10-d12-sheetz-2020-robotic-adoption]].

## Scientific and technical foundations

- **Kinematics and dynamics.** Forward kinematics maps joint angles to tool position; inverse kinematics finds joint angles for a desired tool pose; the Jacobian relates joint and tool velocities.
- **Control systems.** Servo loops running at high rates track commanded positions; impedance and admittance control regulate the relationship between force and motion so that a robot can be compliant when touching people (see [control theory](/disciplines#disc-control-theory)).
- **Computer vision and perception.** Stereo endoscopes, depth cameras, lidar and tracking systems localize tools, tissue and obstacles ([computer vision](/technologies/computer-vision)).
- **Sensor fusion.** Estimators such as Kalman filters combine encoders, inertial sensors, cameras and force sensors into one state estimate.
- **Motion planning.** Algorithms compute collision-free paths subject to joint limits and anatomical constraints.
- **Autonomous navigation.** Mobile robots build maps and localize within them (simultaneous localization and mapping, SLAM) and replan around people.
- **Human–machine interfaces.** Hand controllers, haptic feedback, shared-control schemes, voice and, experimentally, neural interfaces.

## Problems addressed

Robots extend dexterity and precision in confined anatomy, filter tremor, improve surgeon ergonomics, deliver high-repetition therapy without exhausting therapists, restore function to people with disabilities, and take over repetitive transport and specimen-handling work so staff can focus on patients.

## How it works

### Teleoperation

{{diagram:robotic-teleoperation}}

In a teleoperated surgical system the surgeon's console is the *leader* and the patient-side arms are the *follower*. Hand-controller motions are sampled, scaled down (several centimetres of hand travel may become millimetres at the tool), filtered to remove tremor, and transformed so that instrument tips move in the direction the surgeon sees on the stereoscopic display. Each arm pivots about a fixed point at the body-wall incision — the remote centre of motion — to avoid stressing tissue. Wristed instruments restore degrees of freedom lost with rigid laparoscopic tools. The control loop is continuous: no surgeon input, no therapeutic motion.

### Robot-assisted versus autonomous procedures

A widely used framework describes six levels of autonomy for medical robots [[ref-d10-d12-yang-2017-autonomy-levels]]:

| Level | Name | Who does what |
|---|---|---|
| 0 | No autonomy | Robot follows the operator's commands (teleoperation, including motion scaling and tremor filtering) |
| 1 | Robot assistance | Robot provides guidance or constraints, such as virtual fixtures, while the human controls continuously |
| 2 | Task autonomy | Robot performs a specific, operator-initiated task |
| 3 | Conditional autonomy | Robot generates task strategies; a human selects or approves one |
| 4 | High autonomy | Robot makes medical decisions under the supervision of a qualified clinician |
| 5 | Full autonomy | Robot performs an entire procedure with no human needed |

**Robot-assisted** procedures occupy levels 0–1. The surgeon perceives, decides and acts; the robot is an instrument whose output is the surgeon's skill, mediated. Responsibility, training and consent resemble those for other surgical tools.

**Autonomous** functions begin at level 2. Clinically established examples are narrow and plan-driven: radiosurgery systems that track and irradiate a target, orthopaedic systems that actively mill or cut bone along a planned path (as distinct from level 1 systems that merely confine a surgeon-held tool within a haptic boundary), and image-guided robotic waterjet resection of prostate tissue within surgeon-defined boundaries. These work because the tissue is rigid or well characterized and the plan is approved by a clinician beforehand. Autonomy on deformable soft tissue remains research: a supervised autonomous system completed intestinal anastomosis in pigs with more consistent suturing than surgeons in 2016 [[ref-d10-d12-shademan-2016-star]], and a later version did so laparoscopically in 2022 [[ref-d10-d12-saeidi-2022-autonomous-anastomosis]]. These are preclinical demonstrations, not clinical products. Levels 4 and 5 are not in clinical use; a system that makes medical decisions would, in effect, be practising medicine, raising unresolved regulatory and liability questions [[ref-d10-d12-yang-2017-autonomy-levels]].

Marketing language often blurs this line: "robotic surgery" in a hospital brochure almost always means robot-assisted surgery.

## Healthcare workflow

A robot-assisted operation adds steps to the surgical pathway: case selection and scheduling of a robot-equipped room, instrument preparation and sterile draping, port placement and docking, the console phase, undocking, and reprocessing of reusable instruments with tracked use counts. Staff need defined roles for emergency undocking and conversion to open surgery. Delivery and laboratory robots integrate with logistics and the [laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle) rather than the clinical encounter.

## Stakeholders

[Medical robotics companies](/stakeholders/medical-robotics-companies) and [medical device manufacturers](/stakeholders/medical-device-manufacturers) build systems; [hospitals](/stakeholders/hospitals) and [ambulatory surgical centers](/stakeholders/ambulatory-surgical-centers) buy and credential their use; [physicians](/stakeholders/physicians) and [nurses](/stakeholders/nurses) operate them; [rehabilitation centers](/stakeholders/rehabilitation-centers) and [diagnostic laboratories](/stakeholders/diagnostic-laboratories) run therapy and automation platforms; the [FDA](/stakeholders/fda) regulates; [patients and caregivers](/stakeholders/patients-and-caregivers) consent to and live with the results.

## Data inputs and outputs

Inputs include endoscopic video, preoperative imaging, tracking data, joint encoder and force readings, maps and task orders. Outputs include tool motion, kinematic logs, event and energy-use records, and video — raw material for skill assessment, [surgical simulation](/domains/healthcare-digital-twins/surgical-simulation) and research.

## Algorithms and AI applications

[Deep learning](/technologies/deep-learning) is applied to surgical-phase and instrument recognition, tissue segmentation, registration of preoperative images to the live scene, and objective skill metrics. [Reinforcement learning](/technologies/reinforcement-learning) and imitation learning are studied for automating subtasks such as suturing or camera control, mostly in simulation and bench models. Navigation stacks on mobile robots use probabilistic localization and learned perception. Mature, validated uses are perception and analytics; learned control of therapeutic motion is investigational.

## Software architecture

Surgical systems use a layered real-time architecture: hard real-time joint servo loops, a supervisory layer enforcing workspace and force limits, a teleoperation or planning layer, and non-real-time vision, user-interface and logging services. Redundant sensing and independent safety processors bring the arms to a safe stop on fault (see [embedded medical software](/domains/medical-devices/embedded-medical-software)). Research platforms commonly build on open robotics middleware; fleet managers coordinate mobile robots.

## Hardware and physical infrastructure

Components include cable-driven manipulators, sterile adapters, limited-use wristed instruments, stereo endoscopes, surgeon consoles, optical or electromagnetic trackers, exoskeleton actuators and batteries, and autonomous mobile bases. Facilities need larger operating rooms, reprocessing capacity, robust wireless coverage, and — for mobile robots — elevator and door integration. Telesurgery over distance depends on low-latency, reliable networks.

## Interoperability standards

Preoperative images arrive as [DICOM](/standards/dicom); laboratory automation exchanges orders and results with information systems using [HL7 v2](/standards/hl7-v2); device and procedure records can be represented in [HL7 FHIR](/standards/hl7-fhir). Robot-to-robot and robot-to-building interfaces are largely proprietary, a recognized gap.

## Representative companies and institutions

Representative examples (not endorsements): [Intuitive Surgical](/companies/intuitive-surgical), [Medtronic](/companies/medtronic), [CMR Surgical](/companies/cmr-surgical) and [Johnson & Johnson](/companies/johnson-and-johnson) in soft-tissue surgery; [Stryker](/companies/stryker), [Zimmer Biomet](/companies/zimmer-biomet) and [Globus Medical](/companies/globus-medical) in orthopaedics and spine; [PROCEPT BioRobotics](/companies/procept-biorobotics) in urology; [Ekso Bionics](/companies/ekso-bionics) in exoskeletons; [Diligent Robotics](/companies/diligent-robotics), [Swisslog Healthcare](/companies/swisslog-healthcare) and [Omnicell](/companies/omnicell) in hospital logistics and pharmacy automation.

## Regulatory considerations

Surgical robots are medical devices; FDA refers to them as robotically-assisted surgical devices or computer-assisted surgical systems and has generally cleared them through the 510(k) or De Novo pathways for specified procedure types [[ref-d10-d12-fda-computer-assisted-surgery]] [[ref-d10-d12-fda-classify-device]]. Clearance addresses the device, not surgeon training or credentialing, which hospitals and professional bodies govern. Particular safety standards exist for robotically assisted surgical equipment and rehabilitation robots within the [IEC 60601](/regulations/iec-60601) family, and for personal care robots [[ref-d10-d12-iso-13482]]. Delivery and laboratory robots may or may not be medical devices depending on intended use. See [FDA medical device oversight](/regulations/fda-medical-device-oversight) and [EU MDR](/regulations/eu-mdr).

## Privacy and cybersecurity risks

Surgical video and kinematic logs are patient data and potentially performance data about clinicians. Networked robots are cyber-physical systems: compromise could affect availability or motion, so segmentation, authenticated updates and fail-safe behaviour matter (see [medical device security](/domains/healthcare-cybersecurity/medical-device-security)). Mobile robots carry cameras through clinical areas, raising incidental-capture concerns.

## Limitations

Evidence of clinical superiority over conventional minimally invasive surgery is mixed. A randomized trial in rectal cancer found no significant reduction in conversion to open surgery with robotic-assisted versus conventional laparoscopy [[ref-d10-d12-jayne-2017-rolarr]]. Rehabilitation results are similarly nuanced: electromechanical gait training added to physiotherapy increases the odds of independent walking after stroke [[ref-d10-d12-mehrholz-2020-gait-training]], whereas upper-limb robot therapy did not outperform intensive conventional therapy in a multicentre trial [[ref-d10-d12-lo-2010-robot-stroke]]. Haptic feedback has historically been limited, set-up adds time, and autonomy is constrained by tissue deformation and perception uncertainty.

## Implementation challenges

Capital planning, room and staff scheduling, team training and credentialing, learning curves, instrument logistics, service contracts, and integrating mobile robots with building systems and human traffic.

## Economic and business considerations

Surgical robotics commonly follows a capital-plus-consumables model: a system purchase or lease, per-procedure instruments with limited uses, and service contracts. Payers generally do not pay more for a robotic approach than for a laparoscopic one, so hospitals justify programmes through volume, length of stay, surgeon recruitment or market positioning. Logistics robots are evaluated against labour substitution; see [economics](/economics).

## Research opportunities and future developments

Supervised autonomy for well-defined subtasks, force sensing and haptics, miniaturized and flexible continuum robots, surgical data science, telesurgery, soft wearable robots, and brain–computer interfaces — which have allowed people with tetraplegia to control robotic arms in studies [[ref-d10-d12-hochberg-2012-neural-arm]]. Regulatory science for higher autonomy levels is itself an open research area.

## Practical example

Hypothetical example: at a synthetic hospital, a surgeon performs a robot-assisted prostatectomy. She controls every instrument movement from the console (level 0–1). In the next theatre, an orthopaedic system mills bone within a plan the surgeon approved, stopping at the planned boundary (level 2, task autonomy). In the corridor, a delivery robot navigates on its own to bring supplies. All three are "medical robots", but only the first is teleoperated, and none makes clinical decisions.

## Sections not applicable

- Public datasets: no registry-listed open dataset is specific to this domain; academic surgical video and kinematic datasets exist but are outside the Atlas registry (see [data sources](/data-sources)).
