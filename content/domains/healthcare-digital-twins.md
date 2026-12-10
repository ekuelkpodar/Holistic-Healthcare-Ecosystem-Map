---
id: d15
referenceIds:
  - ref-d13-d15-nasem-2024-digital-twins
  - ref-d13-d15-asme-vv40
  - ref-d13-d15-fda-cms-credibility-guidance
  - ref-d13-d15-viceconti-2021-in-silico-trials
  - ref-d13-d15-corral-acero-2020-digital-twin
  - ref-d13-d15-niederer-2019-cardiac-models
  - ref-d13-d15-katsoulakis-2024-dt-scoping
  - ref-d13-d15-kovatchev-2009-in-silico
  - ref-d13-d15-karnon-2012-des
  - ref-d13-d15-seymour-2002-vr-training
---
## Executive summary

A healthcare digital twin is a computational representation of a specific physical or biological system (a patient, an organ, a medical device, a hospital) that is kept in correspondence with its real counterpart through data and is used to predict behaviour and inform decisions. The term is applied loosely, and this article draws a firm line between three things: general computational models, which represent a class of systems; personalised models, which are fitted once to an individual; and digital twins in the strict sense, which are updated as new data arrive and feed decisions back to the physical system. A small number of patient-specific simulations are in authorised clinical use, and simulation is well established in device engineering and hospital planning. Most patient "digital twins" described in the literature, however, are research prototypes or conceptual proposals. What separates a credible twin from an attractive visualisation is calibration, uncertainty quantification and validation against the real system for a defined context of use.

## Plain-language explanation

Engineers test a bridge design in a computer before building it. A digital twin applies the same idea to one particular real thing and keeps the computer copy up to date. A digital twin of a hospital might mirror how many patients are in each ward right now and let managers ask "what if we open ten more beds?" A digital twin of a patient's heart might be built from their scans so that doctors could try a treatment on the model first.

The honest picture is that some narrow versions of this already work, for example software that calculates blood flow in a patient's heart arteries from a CT scan, while the grand vision of a complete virtual copy of a person does not exist. A model is only as trustworthy as the evidence that it matches reality. Good practice asks: what question is the model answering, how was it tuned to this patient or hospital, how sure is it, and has anyone checked its predictions against what actually happened?

## Historical development

Mathematical physiology long predates the term: quantitative models of nerve excitation and cardiac cells date from the 1950s and 1960s, pharmacokinetic compartment models matured in the following decades, and [discrete-event simulation](/domains/healthcare-digital-twins/hospital-simulation) has been applied to clinics and hospitals since the mid-twentieth century. The "digital twin" concept arose in manufacturing and aerospace product-lifecycle engineering in the early 2000s and was adopted in medicine in the 2010s, building on programmes such as the Virtual Physiological Human. Milestones for clinical and regulatory use include FDA acceptance of a type 1 diabetes simulator as a substitute for animal testing of closed-loop insulin algorithms [[ref-d13-d15-kovatchev-2009-in-silico]], regulatory authorisation of CT-derived coronary flow simulation, publication of the ASME V&V 40 standard in 2018 [[ref-d13-d15-asme-vv40]], and a 2024 US National Academies report that set out a rigorous definition and research agenda [[ref-d13-d15-nasem-2024-digital-twins]].

## Scientific and technical foundations

**Definition.** The National Academies report characterises a digital twin as a set of virtual information constructs that mimics the structure, context and behaviour of a system, is dynamically updated with data from its physical counterpart, has predictive capability, and informs decisions; bidirectional interaction between virtual and physical is central [[ref-d13-d15-nasem-2024-digital-twins]].

**Model families.**

| Family | Mathematical form | Typical healthcare use |
|---|---|---|
| Lumped-parameter / compartment | Ordinary differential equations | Pharmacokinetics, glucose–insulin dynamics, circulation models |
| Continuum mechanics | Partial differential equations solved by finite element or finite volume methods | Tissue stress, blood flow (computational fluid dynamics), cardiac electrophysiology |
| [Agent-based](/technologies/agent-based-modeling) | Rules for interacting individuals | Tumour growth, infection spread, patient and staff behaviour |
| Discrete-event and queueing | Stochastic events and resource queues | Patient flow, operating room schedules |
| [System dynamics](/technologies/system-dynamics) | Stocks, flows and feedback loops | Capacity and policy analysis |
| Statistical and machine-learned | Regression, neural networks, surrogates | Fast emulation, data-driven prediction |

Mechanistic models encode physical and physiological laws and extrapolate more defensibly; data-driven models are fast and flexible but tied to their training distribution. Hybrid approaches ([scientific machine learning](/technologies/scientific-machine-learning)) combine them [[ref-d13-d15-corral-acero-2020-digital-twin]].

**Calibration.** Personalisation means estimating model parameters (tissue stiffness, vascular resistance, insulin sensitivity, service-time distributions) from the individual's data by optimisation or [Bayesian inference](/technologies/bayesian-modeling). A parameter is identifiable only if the available data constrain it; many physiological parameters are not, so different parameter sets fit equally well yet predict differently.

**Uncertainty.** [Uncertainty quantification](/technologies/uncertainty-quantification) propagates measurement noise, parameter uncertainty and model-form error to the outputs, and sensitivity analysis shows which inputs drive predictions. A twin that reports a single number without an interval hides this.

**Verification and validation.** Verification asks whether the equations are solved correctly (code and numerical accuracy); validation asks whether the model matches reality, by comparing predictions with independent experimental or clinical data. Together with uncertainty quantification these are abbreviated VVUQ.

## Problems addressed

- Choosing among treatments for an individual when trial averages are a poor guide ([personalized treatment selection](/domains/genomics-and-precision-medicine/personalized-treatment-selection)).
- Deriving quantities that are invasive or impossible to measure directly, such as pressure gradients or tissue stresses.
- Testing device designs across anatomical variation before, or partly instead of, bench, animal and human studies.
- Evaluating operational changes without disrupting care ([hospital operations intelligence](/domains/hospital-operations-intelligence)).
- Training and rehearsal without patient risk ([surgical simulation](/domains/healthcare-digital-twins/surgical-simulation)).

## How it works

A twin is built and operated in a loop:

{{diagram:digital-twin-loop}}

1. **Define the question and context of use.** What decision will the model inform, and how much will it be relied on?
2. **Acquire data.** Imaging, physiological signals, laboratory values, device telemetry or operational event logs.
3. **Construct the model.** Segment anatomy and mesh it, or define compartments, agents or process maps; select governing equations.
4. **Calibrate** to the individual system.
5. **Simulate** scenarios: an intervention, a design change, a demand surge.
6. **Quantify uncertainty** and present results with it.
7. **Decide and act**, by a clinician, engineer or manager, or automatically in closed-loop control.
8. **Update** as new observations arrive (data assimilation), and compare predictions with outcomes.

Steps 7 and 8 distinguish a twin from a one-off simulation. For a simple, transparent illustration of step 5 in an operational setting, the Atlas includes an interactive [hospital patient flow simulation](/simulations/hospital-patient-flow).

## Healthcare workflow

Usage differs by twin type. A patient-specific simulation is typically ordered like a diagnostic test: images are sent from the [imaging workflow](/workflows/medical-imaging-lifecycle), processed (often with analyst oversight), and a report returns to the clinician. Device simulations are produced during design and submitted as evidence within the [medical device lifecycle](/workflows/medical-device-lifecycle). Hospital models are built by operations teams from EHR event data and used in planning meetings or command centres. In each case someone must own model maintenance, since anatomy, physiology, device versions and hospital processes all change.

## Stakeholders

[Academic research institutions](/stakeholders/academic-research-institutions) and [academic medical centers](/stakeholders/academic-medical-centers) develop most patient models. [Medical device manufacturers](/stakeholders/medical-device-manufacturers) and [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) use modelling in development. [Hospitals](/stakeholders/hospitals) use operational simulation. [Physicians](/stakeholders/physicians) interpret patient-specific outputs, and [patients](/stakeholders/patients-and-caregivers) supply the data and bear the consequences. The [FDA](/stakeholders/fda), the [European Medicines Agency](/stakeholders/european-medicines-agency) and standards bodies define how credibility is judged. [Healthcare cloud providers](/stakeholders/healthcare-cloud-providers) supply compute.

## Data inputs and outputs

Inputs: CT and MRI volumes in [DICOM](/standards/dicom); ECG, pressure and wearable signals (see [wearables and remote monitoring](/domains/wearables-and-remote-monitoring)); laboratory and genomic data; device geometries and material properties; admission, transfer and discharge timestamps. Outputs: predicted quantities with uncertainty bounds, scenario comparisons, risk estimates, visualisations and, for training simulators, performance metrics.

## Algorithms and AI applications

Core numerical methods are finite element and finite volume solvers, ODE integrators, Monte Carlo sampling and optimisation. [Deep learning](/technologies/deep-learning) automates image segmentation and provides surrogate models that approximate expensive simulations in seconds. Data assimilation methods such as Kalman filtering update model states from streaming measurements. [Digital twin](/technologies/digital-twins) frameworks may also use [causal inference](/technologies/causal-inference) to reason about interventions. Purely data-driven "twins" that generate predicted patient trajectories are forecasting models; calling them twins does not confer mechanistic validity, and they need the same external validation as any [clinical risk prediction](/domains/clinical-decision-support/clinical-risk-prediction) model.

## Software architecture

Typical components are a data ingestion layer, a model repository with version control, a simulation engine, a calibration and uncertainty service, a results store and a user-facing application. Three-dimensional multiphysics models may take hours on [high-performance computing](/domains/healthcare-cloud-and-computing/high-performance-computing) clusters, which pushes time-critical uses toward reduced-order or surrogate models. Provenance, meaning which data, model version and parameters produced which prediction, must be recorded for auditability.

## Interoperability standards

There is no dominant standard for exchanging healthcare digital twins. Building blocks include DICOM for imaging, [HL7 FHIR](/standards/hl7-fhir) for clinical data, and community formats for model exchange such as SBML and CellML (see [biological pathway modeling](/domains/systems-biology-and-network-medicine/biological-pathway-modeling)). For credibility, the relevant standards are procedural: ASME V&V 40 for device models [[ref-d13-d15-asme-vv40]].

## Representative companies and institutions

Representative examples (not endorsements): [HeartFlow](/companies/heartflow) provides CT-derived coronary flow analysis; [Siemens Healthineers](/companies/siemens-healthineers), [Philips](/companies/philips) and [GE HealthCare](/companies/ge-healthcare) have described digital twin research and operational offerings; [NVIDIA](/companies/nvidia) supplies simulation and computing platforms; [Medtronic](/companies/medtronic) and other device makers use computational modelling in design; [LeanTaaS](/companies/leantaas) and [Qventus](/companies/qventus) offer analytics for hospital operations; [Intuitive Surgical](/companies/intuitive-surgical) provides simulation-based training for its robotic platform. Inclusion does not imply that a given product meets the strict definition of a digital twin.

## Regulatory considerations

Software that produces patient-specific output for diagnosis or treatment is generally a medical device ([software as a medical device](/regulations/samd); [FDA medical device oversight](/regulations/fda-medical-device-oversight); [EU MDR](/regulations/eu-mdr)). When simulation is used as evidence in a device submission, the FDA's 2023 guidance on assessing the credibility of computational modelling and simulation describes a risk-informed framework [[ref-d13-d15-fda-cms-credibility-guidance]] that builds on ASME V&V 40. In V&V 40, the developer states the question of interest and the model's context of use; assesses model risk as a combination of model influence (how much the decision rests on the model compared with other evidence) and decision consequence (the severity of harm if the decision is wrong); sets credibility goals commensurate with that risk for a list of verification, validation and applicability factors; and then judges whether the evidence gathered meets those goals [[ref-d13-d15-asme-vv40]]. The same logic has been extended to in silico trials [[ref-d13-d15-viceconti-2021-in-silico-trials]]. Both documents are voluntary or non-binding instruments, and both are specific about scope: credibility is established for a context of use, not for a model in general.

## Privacy and cybersecurity risks

A detailed patient model is built from identifiable imaging and physiological data and is subject to the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) in the US and the [GDPR](/regulations/gdpr) in the EU. Anatomical models can be re-identifying in themselves. Integrity matters as much as confidentiality: a twin that drives decisions is a target for data tampering, so input validation and access control are safety measures (see [patient data protection](/domains/healthcare-cybersecurity/patient-data-protection)).

## Limitations

- **Conceptual versus validated.** A scoping review of digital twins for health concluded that, despite many initiatives, digital twins for health are still in their early stages [[ref-d13-d15-katsoulakis-2024-dt-scoping]]; much published work describes frameworks and prototypes, not deployed systems with clinical validation.
- **Incomplete biology.** Many mechanisms are unknown or unmeasurable in a living person; models simplify heavily.
- **Non-identifiability.** Sparse clinical data cannot uniquely determine the parameters of complex models.
- **Validation burden.** Predicting an individual's response to an intervention can only be validated by observing that intervention, which is slow and ethically constrained.
- **False precision.** Compelling three-dimensional graphics can suggest more certainty than exists.
- **Cost and latency** of high-fidelity simulation.

## Implementation challenges

Clinical deployment requires automated, robust pipelines from routine-quality data; turnaround compatible with decisions; integration into clinical systems; clear accountability when model and clinician disagree; maintenance as patients and systems change; and staff who can interpret uncertainty. Operational twins need clean event data and sustained engagement from managers.

## Economic and business considerations

Value depends on the decision improved: avoiding an invasive test, reducing device development cost and time, or deferring capital expenditure through better capacity use. Patient-specific analyses are typically sold per case and need reimbursement pathways; engineering simulation is sold as software licences and services; operational analytics by subscription. Because the term is fashionable, buyers should ask for validation evidence specific to their intended use. Economic evaluation of health technologies itself uses simulation models, with published good-practice guidance [[ref-d13-d15-karnon-2012-des]].

## Research opportunities and future developments

Key directions are multiscale models linking molecular, cellular, organ and whole-body levels ([multiscale](/multiscale); [mechanistic biological simulations](/domains/systems-biology-and-network-medicine/mechanistic-biological-simulations)), cardiac twins for arrhythmia and device therapy planning [[ref-d13-d15-niederer-2019-cardiac-models]], oncology twins for adaptive therapy, virtual populations and in silico trials ([synthetic control arms](/domains/clinical-trials-and-research-intelligence/synthetic-control-arms)), fast surrogates with quantified error, and standards for VVUQ of continually updated models, which the National Academies report identifies as a foundational gap [[ref-d13-d15-nasem-2024-digital-twins]].

## Practical example

Hypothetical example: A fictional device company, Calder Medical, wants to use a finite element model to support the fatigue safety of a new synthetic stent design. Following a V&V 40-style process, the team states the question of interest (will the stent survive a specified number of loading cycles?), defines the context of use (the model supplements, not replaces, bench fatigue tests), rates model influence as medium and decision consequence as high, and therefore sets demanding validation goals: mesh-convergence studies for verification, comparison of predicted strains against bench measurements on physical samples, and sensitivity analysis over vessel properties. The scenario and company are invented.

## Sections not applicable

- **Hardware and physical infrastructure:** digital twins are software artefacts; their compute needs are covered under Software architecture and in [healthcare cloud and computing](/domains/healthcare-cloud-and-computing).
- **Public datasets:** no widely adopted public datasets specific to healthcare digital twins exist; relevant imaging, signal and synthetic-data resources are described in the [data sources](/data-sources) catalogue.
