---
id: d26-s4
summary: Environmental health studies how physical, chemical and biological factors in air, water, soil, climate and the built environment affect population health, linking exposure measurements to health outcomes.
technologyIds: [tech-machine-learning, tech-causal-inference, tech-time-series-forecasting, tech-bayesian-modeling, tech-edge-ai]
relatedSubdomainIds: [d26-s2, d26-s3, d26-s5, d13-s1, d03-s4, d03-s3, d18-s2, d27-s2]
keyTerms:
  - term: Exposure assessment
    definition: Estimation of the magnitude, frequency and duration of contact between people and an environmental agent, using monitors, models, biomarkers or questionnaires.
  - term: PM2.5
    definition: Airborne particulate matter with an aerodynamic diameter of 2.5 micrometres or less, small enough to penetrate deep into the lungs and a major focus of air-quality regulation.
  - term: Exposome
    definition: The totality of environmental exposures a person experiences over the life course, proposed as a complement to the genome in explaining disease.
  - term: Case-crossover design
    definition: A study design in which each case serves as their own control by comparing exposure just before the event with exposure at other times, controlling for stable personal characteristics.
  - term: Exposure–response function
    definition: A quantitative relationship describing how the risk of a health outcome changes per unit change in exposure, used to estimate the health burden attributable to a pollutant.
referenceIds: [ref-d25-d27-who-2021-air-quality, ref-d25-d27-epa-airnow, ref-d25-d27-cdc-env-tracking, ref-d25-d27-ihme-gbd]
reviewStatus: ai-drafted-unreviewed
---
## Overview

Environmental health sits where public health meets earth and engineering sciences. Its central chain of reasoning runs from source (a power plant, a lead service line) to environmental concentration, to human exposure, to internal dose, to health effect. Classic concerns are air pollution, drinking-water contamination, lead, extreme heat and cold, occupational hazards, radiation and vector habitats; climate change intensifies several of these. Air pollution is consistently ranked among the leading environmental risk factors in global burden-of-disease assessments [[ref-d25-d27-ihme-gbd]].

## Plain-language explanation

The air you breathe, the water you drink and the temperature outside all affect health, usually in small ways that add up across a whole city. Scientists measure pollution with monitoring stations, satellites and personal sensors, then check whether hospital visits or deaths rise on days or in places where levels are higher. The findings are used to set limits and to issue warnings such as air-quality alerts and heat advisories.

## How it works

**Exposure estimation.** Regulatory monitors give accurate measurements at fixed points; public indices such as the US Air Quality Index translate concentrations into health-based categories [[ref-d25-d27-epa-airnow]]. Because monitors are sparse, concentrations between them are estimated with land-use regression, chemical transport models, satellite aerosol measurements and, increasingly, [machine learning](/technologies/machine-learning) models that blend these sources. Biomonitoring (for example, blood lead) measures internal dose directly.

**Health linkage.** Time-series and case-crossover studies relate day-to-day changes in exposure to counts of deaths or admissions, controlling for temperature, season and day of week, often with distributed-lag models that capture delayed effects. Cohort studies assess long-term exposure. The resulting exposure–response functions underpin guidelines such as the World Health Organization's 2021 global air quality guidelines [[ref-d25-d27-who-2021-air-quality]].

**Health impact assessment.** Exposure distributions, exposure–response functions and baseline rates are combined to estimate attributable cases, as in [population risk assessment](/domains/public-health-intelligence/population-risk-assessment).

## Workflow and stakeholders

Environmental agencies measure and regulate; [health authorities](/stakeholders/national-and-regional-healthcare-authorities) and the [CDC](/stakeholders/cdc) link environmental and health data, as in the US National Environmental Public Health Tracking Network [[ref-d25-d27-cdc-env-tracking]]; the [World Health Organization](/stakeholders/world-health-organization) issues guidelines; [academic researchers](/stakeholders/academic-research-institutions) produce the evidence; [hospitals](/stakeholders/hospitals) and [primary care clinics](/stakeholders/primary-care-clinics) see the consequences and are themselves vulnerable to heat, flood and smoke events.

## Data, algorithms and AI

Data include monitor readings, satellite products, meteorology, emissions inventories, water-system test results, land use and health records geocoded to residence. Spatial statistics (kriging, [Bayesian](/technologies/bayesian-modeling) hierarchical models) interpolate exposure and propagate its uncertainty. [Causal inference](/technologies/causal-inference) methods, including natural experiments around regulations or plant closures, address confounding by socioeconomic factors. Low-cost sensor networks use on-device calibration, an application of [edge AI](/technologies/edge-ai), but need correction against reference instruments. Exposome research connects to [metabolomics](/domains/multi-omics-and-computational-biology/metabolomics) and [epigenomics](/domains/multi-omics-and-computational-biology/epigenomics), where molecular signatures of exposure are sought; this remains largely a research field.

## Standards and infrastructure

Environmental data use geospatial and sensor standards from outside healthcare, while health outcomes use clinical code sets such as [ICD-10-CM](/standards/icd-10-cm). Linking the two requires geocoding and careful handling of spatial and temporal misalignment, usually in a [data lake](/domains/healthcare-data-engineering/healthcare-data-lakes) or geospatial warehouse.

## Regulation, privacy and risk

Environmental limits are set under environmental rather than health-care law (in the US, statutes such as the Clean Air Act and Safe Drinking Water Act administered by the Environmental Protection Agency); WHO guidelines are advisory, not binding. Residential addresses are identifying, so linked datasets need geographic masking or controlled access.

## Limitations and challenges

Exposure misclassification is pervasive: outdoor concentration at a home address is not personal exposure. Pollutants occur as correlated mixtures, making single-agent effects hard to isolate. Effects are small per person, so large populations and careful confounding control are needed. Environmental burdens fall unequally, and sparse monitoring in disadvantaged areas can hide this.

## Economics and adoption

Benefits of pollution control accrue to health systems and society while costs fall on emitters, a classic externality that makes regulation, not markets, the main mechanism. See [economics](/economics).

## Research directions

High-resolution exposure mapping, climate-and-health early-warning systems, wildfire-smoke epidemiology, and integrating environmental context into clinical records and [risk prediction](/domains/clinical-decision-support/clinical-risk-prediction).

## Practical example

Hypothetical example: during an invented wildfire-smoke episode, a fictional health department observes that synthetic emergency visits for asthma rise on the two days after daily PM2.5 peaks. It issues a targeted alert to clinics and schools in the most affected neighbourhoods and opens clean-air shelters.
