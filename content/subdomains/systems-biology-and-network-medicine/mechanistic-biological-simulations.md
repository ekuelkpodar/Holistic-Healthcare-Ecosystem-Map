---
id: d04-s5
summary: Mechanistic biological simulations numerically solve models built from physical and biochemical laws, using deterministic, stochastic, spatial and agent-based methods, to predict the dynamic behaviour of cells, tissues and organs.
technologyIds: [tech-systems-biology, tech-scientific-machine-learning, tech-agent-based-modeling, tech-system-dynamics, tech-uncertainty-quantification, tech-digital-twins]
relatedSubdomainIds: [d04-s3, d04-s4, d15-s2, d15-s5, d20-s4, d01-s5]
keyTerms:
  - term: Mechanistic model
    definition: A model whose equations represent the physical or biochemical processes believed to generate the behaviour of a system, as opposed to a purely statistical fit to observed data.
  - term: Stochastic simulation
    definition: A simulation that treats reaction events as random, tracking discrete molecule counts, which matters when copy numbers are small and chance fluctuations influence cell behaviour.
  - term: Sensitivity analysis
    definition: A systematic assessment of how much a model's outputs change when its parameters or inputs are varied, used to identify which quantities control behaviour and need accurate measurement.
  - term: Model verification and validation
    definition: Verification checks that the equations are solved correctly by the software; validation checks that the model's predictions agree with independent real-world observations for the intended use.
  - term: Stiff system
    definition: A set of differential equations containing processes on very different timescales, which forces specialised implicit numerical solvers to remain stable and efficient.
referenceIds: [ref-d04-d06-kitano-2002-systems-biology, ref-d04-d06-hodgkin-huxley-1952, ref-d04-d06-hucka-2003-sbml, ref-d04-d06-biomodels, ref-d04-d06-fda-cms-credibility]
reviewStatus: ai-drafted-unreviewed
---
## Overview

A mechanistic simulation starts from stated laws — conservation of mass, reaction kinetics, diffusion, electrical circuit equations for membranes — and computes what follows. Because its structure mirrors mechanism, it can in principle answer "what if" questions outside the range of existing data, which purely statistical models cannot do safely. This capability comes at the price of many assumptions and parameters, each of which needs evidence. Mechanistic simulation is the executable end of [systems biology](/domains/systems-biology-and-network-medicine) [[ref-d04-d06-kitano-2002-systems-biology]] and supplies the physiological core of [organ simulation](/domains/healthcare-digital-twins/organ-simulation).

## Plain-language explanation

Engineers test a bridge design in a computer before building it, using the known laws of physics. Mechanistic biological simulation tries to do the same for living systems: write down how molecules react, how cells signal, how electrical waves cross the heart, and let the computer play events forward. If the rules are right, the simulation can show what would happen under conditions nobody has tried yet. If a rule is missing or wrong, the simulation can be confidently mistaken — which is why checking against experiments is essential.

## How it works

- **Deterministic ODE simulation.** Concentrations change continuously according to rate laws. The Hodgkin–Huxley equations — membrane voltage coupled to gating variables for sodium and potassium conductances — are the canonical example and reproduced the shape and propagation of the action potential from measured ionic currents [[ref-d04-d06-hodgkin-huxley-1952]]. Biochemical systems are often stiff and need implicit solvers.
- **Stochastic simulation.** When molecule numbers are small, as in gene expression, reaction events are sampled randomly, producing cell-to-cell variability that deterministic models average away.
- **Spatial simulation.** Reaction–diffusion partial differential equations and finite-element methods capture gradients, tissue geometry and mechanics.
- **Agent-based simulation.** Individual cells follow rules for division, movement, death and signalling; tissue-level patterns emerge from their interaction ([agent-based modeling](/technologies/agent-based-modeling)).
- **Multiscale coupling.** Outputs at one scale (ion-channel currents) become inputs at another (tissue conduction), as described on the Atlas [multiscale](/multiscale) page.

A credible simulation study adds verification of the numerical solution, sensitivity analysis, [uncertainty quantification](/technologies/uncertainty-quantification), and validation against independent data.

## Workflow and stakeholders

Researchers at [academic research institutions](/stakeholders/academic-research-institutions) build and publish models; [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) use them in [computational disease modeling](/domains/systems-biology-and-network-medicine/computational-disease-modeling) and safety assessment; [medical device manufacturers](/stakeholders/medical-device-manufacturers) use physiological simulation in design and testing ([medical device simulation](/domains/healthcare-digital-twins/medical-device-simulation)). The [FDA](/stakeholders/fda) reviews simulation evidence in submissions.

## Data, algorithms and AI

Inputs are kinetic constants, initial concentrations, geometry from imaging, and time-course measurements for calibration. [Scientific machine learning](/technologies/scientific-machine-learning) is used to build fast surrogates of expensive simulations, to infer parameters, and to embed unknown terms inside differential equations. Learned components should be flagged, since they weaken the claim that the model is mechanistic outside the training range.

## Standards and infrastructure

Models are shared in the Systems Biology Markup Language (SBML) [[ref-d04-d06-hucka-2003-sbml]] and archived in repositories such as BioModels [[ref-d04-d06-biomodels]], which enables independent re-execution. Large spatial and multiscale simulations rely on [high-performance computing](/domains/healthcare-cloud-and-computing/high-performance-computing).

## Regulation, privacy and risk

In the US, FDA guidance on computational modelling and simulation in device submissions asks sponsors to define the question of interest and context of use, assess model risk, and present verification, validation and uncertainty evidence proportionate to that risk [[ref-d04-d06-fda-cms-credibility]]. This is guidance, not statute, and applies to regulatory submissions rather than research. Simulations of reference physiology involve no personal data; patient-specific simulations do.

## Limitations and challenges

- A mechanistic *form* does not guarantee mechanistic *truth*: unvalidated assumptions are hypotheses.
- Parameters are frequently unmeasured in humans and borrowed across species or conditions.
- Computational cost limits exploration of parameter space for spatial models.
- Validation data under intervention are limited, and published models may not reproduce.

## Research directions

Whole-cell models, cardiac and other organ-scale simulations personalised from imaging, in silico trials using virtual cohorts, and rigorous hybridisation with machine learning are active topics, alongside community efforts on credibility and reproducibility.

## Practical example

Hypothetical example: A synthetic device team wants to know whether an invented drug-eluting implant keeps local drug concentration within a target window. They build a reaction–diffusion model of release, tissue binding and clearance, verify the solver against an analytical solution for a simplified geometry, run a sensitivity analysis showing that tissue binding rate dominates the result, and validate against fictional bench measurements. They report the prediction with uncertainty bounds and state that it applies only to the modelled tissue type.
