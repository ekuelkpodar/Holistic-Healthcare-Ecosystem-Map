---
id: d15-s2
summary: Organ simulation builds physics- and physiology-based computational models of organs such as the heart, vasculature, lungs and musculoskeletal system, often from a patient's imaging, to compute quantities and predict responses that cannot be measured directly.
technologyIds: [tech-digital-twins, tech-scientific-machine-learning, tech-uncertainty-quantification, tech-computer-vision, tech-systems-biology, tech-deep-learning]
relatedSubdomainIds: [d15-s1, d15-s4, d15-s5, d04-s5, d04-s4, d09-s2, d06-s1, d11-s3, d20-s4, d01-s5]
keyTerms:
  - term: Finite element method
    definition: A numerical technique that divides a geometry into small elements and solves governing equations approximately on each, widely used for tissue mechanics and electrophysiology.
  - term: Computational fluid dynamics (CFD)
    definition: Numerical solution of the equations governing fluid motion, used in medicine to compute blood flow, pressure and wall shear stress in vessels and devices.
  - term: Segmentation
    definition: The delineation of anatomical structures in medical images to produce the geometry from which a patient-specific model is built.
  - term: Boundary conditions
    definition: The values or relationships imposed at the edges of a simulated region, such as inflow rates or downstream resistances, which strongly influence the solution.
  - term: Fractional flow reserve (FFR)
    definition: The ratio of pressure beyond a coronary narrowing to pressure before it during maximal flow, used to judge whether the narrowing limits blood supply; it can be measured invasively or estimated by simulation from CT images.
referenceIds:
  - ref-chk-fda-den130045-ffrct
  - ref-d13-d15-niederer-2019-cardiac-models
  - ref-d13-d15-corral-acero-2020-digital-twin
  - ref-d13-d15-asme-vv40
  - ref-d13-d15-viceconti-2021-in-silico-trials
reviewStatus: ai-drafted-unreviewed
---
## Overview

Organ simulation applies the laws of mechanics, fluid dynamics, electrophysiology and transport to anatomical models of organs. It is the most physically grounded part of the [digital twin](/domains/healthcare-digital-twins) field and the source of its clearest clinical successes, particularly in cardiovascular medicine. Models range from generic "reference" organs used for research and device testing to patient-specific models built from an individual's CT or MRI scan.

## Plain-language explanation

Organs obey physics. Blood flows through arteries the way fluid flows through pipes; the heart is an electrically triggered pump made of elastic muscle; bones bend under load. If you know the shape of someone's artery from a scan and apply the equations of fluid flow, a computer can estimate the pressure drop across a narrowing without threading a wire into the vessel. Organ simulation is this idea applied carefully: build the shape, apply the physics, and check the answer against real measurements.

## How it works

1. **Geometry.** Images are segmented, increasingly by [deep learning](/technologies/deep-learning), and converted into a computational mesh.
2. **Physics.** Governing equations are selected: Navier–Stokes equations for blood flow; nonlinear elasticity for tissue deformation; reaction–diffusion equations for electrical activation in the heart; coupled systems for fluid–structure interaction.
3. **Material properties and boundary conditions.** Tissue stiffness, conductivity, and inflow and outflow conditions are taken from literature, population data or patient measurements. Because a model usually covers only part of the body, the rest is represented by simplified lumped-parameter models at the boundaries.
4. **Calibration.** Uncertain parameters are tuned so that outputs match the patient's measured pressures, ECG or motion.
5. **Solution.** Finite element or finite volume solvers compute the fields, often on [high-performance computing](/domains/healthcare-cloud-and-computing/high-performance-computing) systems.
6. **Post-processing.** Clinically meaningful indices are extracted, with sensitivity and [uncertainty](/technologies/uncertainty-quantification) analysis.

Cellular models can be embedded within organ models, linking to [mechanistic biological simulations](/domains/systems-biology-and-network-medicine/mechanistic-biological-simulations); for example, ion-channel models determine the electrical behaviour of each point in a heart model.

## Workflow and stakeholders

For authorised clinical services, a [physician](/stakeholders/physicians) orders the analysis, the scan travels from the [imaging workflow](/workflows/medical-imaging-lifecycle) to the vendor or in-house platform, trained analysts check segmentation, and a report with computed indices returns to the cardiologist or surgeon. In research, biomedical engineers and clinicians at [academic medical centers](/stakeholders/academic-medical-centers) collaborate on model building and validation studies. [Medical device manufacturers](/stakeholders/medical-device-manufacturers) use organ models as virtual test beds ([medical device simulation](/domains/healthcare-digital-twins/medical-device-simulation)).

## Data, algorithms and AI

**Established clinical use.** CT-derived fractional flow reserve applies computational fluid dynamics to coronary anatomy from CT angiography to estimate the haemodynamic significance of narrowings; it received FDA De Novo authorisation in 2014 [[ref-chk-fda-den130045-ffrct]] and is a regulated service from [HeartFlow](/companies/heartflow). Image-based planning tools for structural heart and orthopaedic procedures use patient-specific geometry, with varying degrees of physics.

**Research and early clinical evaluation.** Reviews of computational cardiology describe patient-specific electrophysiology models for predicting arrhythmia risk and guiding ablation, mechanics models for cardiac resynchronisation therapy, and models of heart failure [[ref-d13-d15-niederer-2019-cardiac-models]]. These are physics-based models that can reveal information otherwise concealed, but most are supported by small studies and are not yet routine care [[ref-d13-d15-corral-acero-2020-digital-twin]]. Comparable work exists for aneurysm rupture risk, airway flow, liver surgery planning and bone fracture risk.

**AI roles.** Machine learning automates segmentation, estimates parameters, and provides surrogate models that return near-instant approximations of full simulations ([scientific machine learning](/technologies/scientific-machine-learning)). A surrogate inherits the validity limits of the simulations it was trained on.

## Standards and infrastructure

Imaging inputs use [DICOM](/standards/dicom). Model exchange formats such as CellML and SBML exist for cellular models, but there is no widely adopted standard for patient-specific organ models. Credibility assessment follows ASME V&V 40 where models support device decisions [[ref-d13-d15-asme-vv40]].

## Regulation, privacy and risk

Software producing patient-specific diagnostic indices is regulated as a medical device ([SaMD](/regulations/samd); [FDA medical device oversight](/regulations/fda-medical-device-oversight)), and developers follow software lifecycle ([IEC 62304](/regulations/iec-62304)) and risk management ([ISO 14971](/regulations/iso-14971)) standards. Verification, validation and uncertainty quantification frameworks for predictive biophysical models have been set out for regulatory evaluation [[ref-d13-d15-viceconti-2021-in-silico-trials]]. Three-dimensional anatomy reconstructed from head imaging can be identifying, so data handling requires care.

## Limitations and challenges

- Results are sensitive to image quality, segmentation and boundary conditions; small geometric errors can change computed pressure and stress substantially.
- Material properties of living tissue are rarely measurable in the individual.
- Validation data are scarce because the quantities of interest are often those that cannot be measured.
- Turnaround times of hours limit acute use.
- Biological remodelling, the way tissue adapts over weeks to months, is much harder to predict than immediate physics.

## Economics and adoption

Commercial success has come where a simulation replaces or avoids an invasive, expensive test and where payers reimburse it. High-fidelity research models require specialised staff and compute that few hospitals have, which favours centralised analysis services. Imaging companies such as [Siemens Healthineers](/companies/siemens-healthineers) and [Philips](/companies/philips) and computing suppliers such as [NVIDIA](/companies/nvidia) are active in the area.

## Research directions

Whole-heart multiphysics models, long-term growth and remodelling prediction, real-time surrogates for use during procedures, population-scale virtual cohorts for in silico trials, and integration with [cardiovascular AI](/domains/specialty-medicine/cardiovascular-ai) are active fronts.

## Practical example

Hypothetical example: A synthetic 59-year-old with chest pain, "Mr. J", has a CT angiogram showing a moderate narrowing. A fictional hospital sends the images for flow simulation; the report estimates that pressure beyond the narrowing is only mildly reduced, with a stated uncertainty range. The cardiologist weighs this alongside symptoms and other tests. The case is invented and is not treatment guidance.
