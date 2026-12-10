---
id: d15-s4
summary: Surgical simulation reproduces operative tasks and patient anatomy in physical, virtual-reality or hybrid form so that surgeons can train, be assessed and rehearse specific procedures without risk to patients; evidence supports skills transfer for basic tasks, while patient-specific outcome prediction remains largely research-stage.
technologyIds: [tech-digital-twins, tech-computer-vision, tech-robotics, tech-deep-learning, tech-scientific-machine-learning, tech-machine-learning]
relatedSubdomainIds: [d15-s2, d15-s5, d15-s1, d12-s1, d12-s2, d06-s1, d11-s1, d20-s4]
keyTerms:
  - term: Haptic feedback
    definition: Force and touch sensations delivered to a user's hands by a simulator or robotic interface so that virtual or remote tissue feels resistant and deformable.
  - term: Box trainer
    definition: A physical enclosure with ports, a camera and real laparoscopic instruments in which trainees practise tasks such as peg transfer and suturing on inanimate models.
  - term: Proficiency-based training
    definition: A training approach in which learners practise until they reach a predefined performance benchmark, instead of training for a fixed number of hours or cases.
  - term: Construct validity (simulation)
    definition: Evidence that a simulator's performance scores distinguish between users of different real-world skill levels, such as novices and experienced surgeons.
  - term: Patient-specific rehearsal
    definition: Practising a planned operation on a virtual or 3D-printed model built from the individual patient's own imaging before performing it on the patient.
referenceIds:
  - ref-d13-d15-seymour-2002-vr-training
  - ref-d13-d15-fls-program
  - ref-d13-d15-asme-vv40
reviewStatus: ai-drafted-unreviewed
---
## Overview

Surgical simulation covers the tools used to practise and plan operations away from the patient. It has two purposes that are often conflated. **Training and assessment** simulators teach generic skills and procedures on standardised cases. **Planning and rehearsal** tools build a model of one patient's anatomy so that a specific operation can be planned or practised beforehand. Only the second is close to a [digital twin](/domains/healthcare-digital-twins), and even then usually as a static, image-derived model that is not updated during the operation.

## Plain-language explanation

Pilots learn in flight simulators before flying passengers. Surgeons can do something similar. A simple trainer is a box with a camera where trainees practise keyhole-surgery movements on foam and thread. More advanced simulators use virtual reality: the trainee holds real-feeling instruments and sees computer-generated organs that move and bleed. For a difficult operation, a surgeon can also load the patient's own scan to see the anatomy in 3D, plan where to cut, or practise on a 3D-printed copy. These tools build skill and help planning, but a simulated organ still does not behave exactly like a living one.

## How it works

**Physical simulators.** Box trainers, synthetic organs, animal tissue and cadavers provide real instrument handling and true tactile feedback.

**Virtual-reality simulators.** Software renders anatomy and computes how tissue deforms, tears and bleeds when instruments touch it. The central engineering tension is fidelity against speed: visual rendering needs tens of frames per second, and stable haptic feedback requires force updates on the order of a thousand times per second, far faster than accurate finite element tissue models normally run. Simulators therefore use simplified or precomputed mechanics, a trade-off that links this field to the surrogate models used in [organ simulation](/domains/healthcare-digital-twins/organ-simulation).

**Robotic surgery simulators.** Because a surgical robot is operated from a console, the same console can drive a virtual patient, and the system can log instrument motion precisely (see [robotic surgery](/domains/medical-robotics/robotic-surgery)).

**Patient-specific planning.** CT or MRI images are segmented into structures (tumour, vessels, bone), then displayed as 3D models, used to compute resection volumes or implant positions, 3D-printed, or loaded into a simulator. Augmented reality can overlay the plan on the surgical view, although registration to deforming soft tissue is difficult.

## Workflow and stakeholders

Surgical residency programmes at [academic medical centers](/stakeholders/academic-medical-centers) schedule simulation in skills laboratories, with faculty setting proficiency benchmarks. Certification bodies use simulation-based examinations: the Fundamentals of Laparoscopic Surgery (FLS) programme combines a knowledge test with timed manual tasks in a box trainer [[ref-d13-d15-fls-program]]. For planning, radiologists and engineers prepare models from the [imaging workflow](/workflows/medical-imaging-lifecycle) and [physicians](/stakeholders/physicians) review them before the case; [ambulatory surgical centers](/stakeholders/ambulatory-surgical-centers) and hospitals also run team simulations for crisis management. [Medical robotics companies](/stakeholders/medical-robotics-companies) supply platform-specific simulators.

## Data, algorithms and AI

Simulators record metrics such as task time, path length, economy of motion, errors and forces. The landmark evidence for transfer of skills is a randomised, double-blinded study of 16 surgical residents in which those trained to a proficiency criterion on a virtual-reality simulator performed gallbladder dissection 29% faster in the operating room than controls, with fewer scored errors [[ref-d13-d15-seymour-2002-vr-training]]. The study was small and concerned one basic task; later evidence broadly supports transfer for fundamental laparoscopic and endoscopic skills, while evidence that simulation training improves patient outcomes is much thinner.

[Computer vision](/technologies/computer-vision) and [deep learning](/technologies/deep-learning) are used to segment anatomy for planning, to recognise surgical phases and instruments in video, and to score skill automatically from motion or video data. Automated skill assessment is an active research area; using it for high-stakes credentialing would require strong validity evidence and fairness checks.

## Standards and infrastructure

Imaging inputs are [DICOM](/standards/dicom); printable and viewable models use general 3D mesh formats. There is no common format for exchanging simulation scenarios or performance records between vendors. High-fidelity simulation needs graphics processors and, for haptics, specialised hardware.

## Regulation, privacy and risk

Purely educational simulators are generally not medical devices. Software that produces a patient-specific surgical plan, guide or implant design is typically regulated as a device ([SaMD](/regulations/samd); [FDA medical device oversight](/regulations/fda-medical-device-oversight)), as are patient-matched 3D-printed guides. Where a simulation predicts a physical outcome for a specific patient, the credibility logic of ASME V&V 40, matching validation rigour to the consequence of error, is the relevant framework [[ref-d13-d15-asme-vv40]]. Surgical video and patient-specific models are health data requiring protection, and performance data about trainees raise employment-privacy questions.

## Limitations and challenges

- Tissue behaviour, bleeding and anatomical variation are simplified; negative training (learning habits that do not transfer) is possible.
- Validity evidence varies widely between simulators and tasks.
- Preoperative models do not capture intraoperative deformation, so they can mislead if trusted too literally.
- Simulators are costly, and protected training time is scarce.

## Economics and adoption

Buyers are teaching hospitals, simulation centres and device companies that train customers on their platforms. The economic argument rests on shorter learning curves, less operating-room time spent on basic teaching and fewer errors, benefits that are plausible but hard to quantify. Representative companies include [Intuitive Surgical](/companies/intuitive-surgical), [CMR Surgical](/companies/cmr-surgical), [Johnson & Johnson](/companies/johnson-and-johnson) and [Stryker](/companies/stryker), which pair training or planning software with surgical platforms.

## Research directions

Real-time biomechanical models accurate enough for prediction, intraoperative updating of the model from live imaging (a step toward a true surgical twin), automated objective skill assessment, generative models for synthetic surgical scenes, and trials linking simulation curricula to patient outcomes.

## Practical example

Hypothetical example: A fictional teaching hospital requires first-year residents to reach a set benchmark on box-trainer suturing before assisting in theatre. Separately, for a synthetic patient with a kidney tumour near major vessels, the surgical team reviews a 3D model built from the CT scan and agrees the approach in advance. Both uses are invented illustrations.
