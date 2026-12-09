---
id: d26-s1
summary: Epidemiological modeling uses mathematical and computational models, from SIR and SEIR compartments to agent-based simulations, to explain how infections spread and to compare the likely effects of interventions.
technologyIds: [tech-system-dynamics, tech-agent-based-modeling, tech-bayesian-modeling, tech-network-science, tech-uncertainty-quantification]
relatedSubdomainIds: [d26-s2, d26-s3, d26-s5, d04-s4, d21-s4, d15-s3, d20-s4]
keyTerms:
  - term: Basic reproduction number (R0)
    definition: The average number of secondary infections produced by one infectious individual in a completely susceptible population; an epidemic can grow only when it exceeds 1.
  - term: Compartmental model
    definition: A model that divides a population into states such as susceptible, exposed, infectious and recovered and describes flows between them with differential or difference equations.
  - term: Force of infection
    definition: The per-capita rate at which susceptible individuals acquire infection, equal to β·I/N in the basic SIR model.
  - term: Herd immunity threshold
    definition: The proportion of a population that must be immune for each infection to cause fewer than one new infection on average, equal to 1 − 1/R0 under homogeneous mixing.
  - term: Generation interval
    definition: The time between infection of a primary case and infection of the secondary cases it causes, which links the epidemic growth rate to the reproduction number.
referenceIds: [ref-d25-d27-kermack-mckendrick-1927, ref-d25-d27-cori-2013-reproduction-number, ref-d25-d27-cdc-cfa]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Transmission models translate assumptions about biology and contact into quantitative predictions. Unlike purely statistical curve-fitting, they are mechanistic: because infection requires contact between a susceptible and an infectious person, incidence depends on the current state of the population, producing the non-linear rise and fall of epidemics. Models are used to estimate quantities that cannot be observed directly (such as R0), to explore "what if" scenarios and to plan capacity.

## Plain-language explanation

Sort everyone into boxes: people who can catch the disease, people who have it and can spread it, and people who are over it. Each day some people move from the first box to the second, and from the second to the third. The more infectious people there are, the faster others catch it, until so few susceptible people are left that each sick person infects fewer than one other and the outbreak fades. Try changing the numbers in the [disease transmission simulation](/simulations/disease-transmission).

## How it works

The SIR model of Kermack and McKendrick [[ref-d25-d27-kermack-mckendrick-1927]] and its SEIR extension are:

{{diagram:sir-compartments}}

```
SIR:   dS/dt = -β·S·I/N       dI/dt = β·S·I/N - γ·I       dR/dt = γ·I
SEIR:  dS/dt = -β·S·I/N       dE/dt = β·S·I/N - σ·E
       dI/dt =  σ·E - γ·I     dR/dt = γ·I

R0 = β/γ       early growth rate (SIR) r = γ·(R0 - 1)
final size z of an unmitigated SIR epidemic solves  z = 1 - exp(-R0·z)
```

β is the transmission rate (contacts per unit time × probability of transmission per contact), 1/σ the mean latent period and 1/γ the mean infectious period. Extensions add age structure with contact matrices, vaccination, waning immunity (SIRS), asymptomatic infection, hospital compartments and vital dynamics. Stochastic versions represent chance events, which matter when case numbers are small. [Agent-based models](/technologies/agent-based-modeling) simulate individuals in households, schools and workplaces; network models replace homogeneous mixing with explicit contact structure, capturing superspreading.

Calibration fits parameters to data: least squares or maximum likelihood for simple models, and [Bayesian](/technologies/bayesian-modeling) methods such as Markov chain Monte Carlo or particle filtering when observation processes (reporting delay, under-ascertainment) must be modelled. The effective reproduction number can be estimated directly from incidence and the serial interval using renewal-equation methods [[ref-d25-d27-cori-2013-reproduction-number]].

## Workflow and stakeholders

Modelers in [health agencies](/stakeholders/national-and-regional-healthcare-authorities) such as the [CDC](/stakeholders/cdc) and in [academic institutions](/stakeholders/academic-research-institutions) work with epidemiologists who supply data and with decision-makers who pose the policy questions. Outputs feed [capacity forecasting](/domains/hospital-operations-intelligence/capacity-forecasting) in hospitals and vaccine allocation in health departments. Good practice separates forecasts (what will probably happen) from scenario projections (what would happen under stated assumptions).

## Data, algorithms and AI

Inputs are case, hospitalization and death series, serological surveys, contact surveys, mobility data and genomic sequences. Numerical integration (Runge–Kutta), stochastic simulation (Gillespie algorithm, tau-leaping) and ensemble methods are standard. [Uncertainty quantification](/technologies/uncertainty-quantification) through sensitivity analysis and posterior intervals is essential, because parameters are often weakly identifiable: different combinations of β, reporting fraction and initial conditions can fit early data equally well. Neural-network emulators and [scientific machine learning](/technologies/scientific-machine-learning) can speed up calibration of expensive simulations; these are research methods rather than routine practice.

## Standards and infrastructure

There is no single interchange standard for models; forecast hubs define common output formats so that models can be compared and combined. Reproducibility depends on open code and versioned data. Large agent-based runs use [high-performance computing](/domains/healthcare-cloud-and-computing/high-performance-computing).

## Regulation, privacy and risk

Models are not regulated products, but their outputs influence consequential decisions, so transparency about assumptions is an ethical requirement. Mobility and contact data need aggregation to protect privacy.

## Limitations and challenges

Homogeneous mixing is unrealistic; behaviour changes in response to the epidemic and to the forecasts themselves; early data are sparse and biased; long-range forecasts are unreliable. A model is a tool for structured reasoning, not an oracle.

## Economics and adoption

Modeling capacity is mostly publicly funded and historically surged during emergencies; standing forecasting centres aim to make it continuous [[ref-d25-d27-cdc-cfa]].

## Research directions

Coupled behaviour–transmission models, integration of genomic and wastewater data, multi-model ensembles, and linking transmission models to [hospital simulation](/domains/healthcare-digital-twins/hospital-simulation).

## Practical example

Hypothetical example: for an invented respiratory infection with a 5-day infectious period (γ = 0.2 per day) and β = 0.5 per day, R0 = 2.5, the herd immunity threshold is 1 − 1/2.5 = 60%, and the final-size equation gives about 89% infected if nothing changes. Halving contacts gives R0 = 1.25 and a final size near 37%, with a far lower and later peak.
