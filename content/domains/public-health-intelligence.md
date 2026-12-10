---
id: d26
referenceIds:
  - ref-d25-d27-cdc-principles-epidemiology
  - ref-d25-d27-kermack-mckendrick-1927
  - ref-d25-d27-cori-2013-reproduction-number
  - ref-d25-d27-cdc-nndss
  - ref-d25-d27-cdc-nssp
  - ref-d25-d27-cdc-nwss
  - ref-d25-d27-who-ihr
  - ref-d25-d27-ginsberg-2009-flu-search
  - ref-d25-d27-lazer-2014-google-flu
  - ref-d25-d27-rose-1985-sick-populations
  - ref-d25-d27-ihme-gbd
  - ref-d25-d27-cdc-cfa
---
## Executive summary

Public health intelligence is the collection, analysis and interpretation of data about the health of populations so that agencies can detect threats, understand causes and evaluate what works. Where clinical medicine asks "what is wrong with this patient?", public health asks "how much disease is there, in whom, where, when and why, and what would reduce it?". The domain's core tools are measures of disease frequency (incidence, prevalence, mortality), surveillance systems that produce those measures continuously, epidemiological study designs that identify causes, transmission models such as SIR and SEIR that describe how infections spread, and evaluation methods that estimate the effect of interventions. It draws its data from [electronic health records](/domains/electronic-health-records), [laboratories](/domains/medical-diagnostics/laboratory-diagnostics), vital registration and, increasingly, environmental and digital sources.

## Plain-language explanation

Imagine a town's health department. It cannot examine everyone, so it counts: how many new cases of flu this week, how many people are living with diabetes, how many died and of what. Unusual counts are a warning. To see the future, it uses simple maths: each infectious person passes the infection to some number of others, and as more people become immune the spread slows. To learn causes, it compares groups, such as people who ate at a restaurant and people who did not. To learn whether a programme worked, it compares what happened with what would probably have happened without it. You can experiment with the spread of an infection in the Atlas's [disease transmission simulation](/simulations/disease-transmission).

## Historical development

Systematic counting of deaths began with the London Bills of Mortality, analysed by John Graunt in the 1660s. In 1854 John Snow mapped cholera deaths around the Broad Street pump, an early use of spatial data to infer a mode of transmission. William Farr built national vital statistics in Victorian England. Ronald Ross's malaria work and the 1927 paper of Kermack and McKendrick established compartmental transmission models [[ref-d25-d27-kermack-mckendrick-1927]]. Mid-twentieth-century cohort and case-control studies, including work on smoking and lung cancer, formalized chronic disease epidemiology. Electronic laboratory reporting and syndromic surveillance expanded from the early 2000s; the International Health Regulations (2005) set global obligations for detecting and reporting events [[ref-d25-d27-who-ihr]]; and the COVID-19 pandemic exposed gaps in data flow while accelerating wastewater and genomic surveillance and forecasting.

## Scientific and technical foundations

### Measures of frequency

- **Incidence** counts new cases. Cumulative incidence (risk) is new cases divided by the population at risk at the start of a period; incidence rate divides new cases by person-time at risk.
- **Prevalence** is the proportion of a population that has the condition at a point in time. In a steady state, prevalence ≈ incidence rate × average duration, so a treatment that prolongs life without curing raises prevalence.
- **Mortality rate** is deaths divided by population over a period; cause-specific and age-specific rates refine it. **Case fatality** is the proportion of cases who die, and is not a rate in the strict sense. Rates are age-standardized before comparing populations with different age structures [[ref-d25-d27-cdc-principles-epidemiology]].

### Transmission models

The SIR model divides a population of size N into Susceptible, Infectious and Removed (recovered or dead) compartments:

{{diagram:sir-compartments}}

```
SIR
dS/dt = -β · S · I / N
dI/dt =  β · S · I / N  -  γ · I
dR/dt =  γ · I

SEIR (adds an Exposed, not-yet-infectious compartment)
dS/dt = -β · S · I / N
dE/dt =  β · S · I / N  -  σ · E
dI/dt =  σ · E  -  γ · I
dR/dt =  γ · I

β = transmission rate      1/σ = mean latent period
γ = recovery rate          1/γ = mean infectious period
R0 = β / γ                 Rt ≈ R0 · S / N
herd immunity threshold = 1 - 1/R0
```

**R0**, the basic reproduction number, is the average number of secondary infections caused by one infectious person in a fully susceptible population. An epidemic can grow only if R0 > 1. R0 is not a fixed property of a pathogen: it depends on contact patterns and setting. The effective reproduction number Rt tracks transmission as immunity and behaviour change and can be estimated from incidence time series and the serial interval distribution [[ref-d25-d27-cori-2013-reproduction-number]]. The simple herd-immunity formula assumes homogeneous mixing and lasting, complete immunity, which real populations violate. Details are in [epidemiological modeling](/domains/public-health-intelligence/epidemiological-modeling).

### Study designs

Cohort studies follow exposed and unexposed groups forward and yield relative risks; case-control studies sample by outcome and yield odds ratios; cross-sectional surveys measure prevalence; ecological studies compare groups rather than individuals; randomized trials assign exposure to remove confounding. Association is not causation: confounding, selection bias and measurement error must be addressed through design and [causal inference](/technologies/causal-inference).

## Problems addressed

- Detecting outbreaks and emerging threats early.
- Quantifying the burden of disease to set priorities.
- Identifying modifiable causes and high-risk groups.
- Forecasting demand on [hospital capacity](/domains/hospital-operations-intelligence/capacity-forecasting).
- Evaluating vaccines, screening programmes, regulations and other interventions.
- Monitoring inequities between populations.

## How it works

The surveillance cycle is: define a case; collect reports; clean, de-duplicate and classify them; analyse by person, place and time; interpret against a baseline; disseminate; and act. Passive surveillance relies on clinicians and laboratories reporting; active surveillance has health staff seek cases; sentinel surveillance samples selected sites; syndromic surveillance uses pre-diagnostic signals such as emergency department chief complaints [[ref-d25-d27-cdc-nssp]]. When a signal appears, field investigation confirms the outbreak, builds a line list and an epidemic curve, generates and tests hypotheses, and implements control measures. Models then project scenarios, and evaluation closes the loop.

## Healthcare workflow

The Atlas's [public health surveillance](/workflows/public-health-surveillance) workflow traces a case from a clinical encounter and laboratory result through electronic reporting to a health department, investigation and national aggregation. It intersects the [laboratory testing lifecycle](/workflows/laboratory-testing-lifecycle) and [healthcare data exchange](/workflows/healthcare-data-exchange).

## Stakeholders

Local, state and [national health authorities](/stakeholders/national-and-regional-healthcare-authorities); in the US the [CDC](/stakeholders/cdc) and [HHS](/stakeholders/hhs); the [World Health Organization](/stakeholders/world-health-organization); reporting [hospitals](/stakeholders/hospitals), [clinics](/stakeholders/primary-care-clinics) and [diagnostic laboratories](/stakeholders/diagnostic-laboratories); [academic research institutions](/stakeholders/academic-research-institutions) that build methods and models; and the public, whose data and cooperation the system needs.

## Data inputs and outputs

Inputs: notifiable disease case reports, laboratory results, emergency department visits, death certificates, immunization registries, population surveys, pathogen genomes, wastewater measurements [[ref-d25-d27-cdc-nwss]], environmental monitoring, census denominators and mobility data. Outputs: rates and trends, alerts, epidemic curves, maps, forecasts with uncertainty intervals, burden estimates such as disability-adjusted life years [[ref-d25-d27-ihme-gbd]], and evaluation reports.

## Algorithms and AI applications

Established statistical methods dominate: regression for rates, [time-series](/technologies/time-series-forecasting) aberration detection, spatial scan statistics, [Bayesian](/technologies/bayesian-modeling) hierarchical models for small-area estimation and nowcasting, and compartmental or [agent-based](/technologies/agent-based-modeling) simulation. [Network science](/technologies/network-science) describes contact structure and superspreading. [Natural language processing](/technologies/natural-language-processing) classifies free-text chief complaints and scans news for event-based surveillance. [Machine learning](/technologies/machine-learning) forecasts can be competitive with mechanistic models at short horizons, but the Google Flu Trends episode is a caution: a search-query model that initially tracked influenza-like illness well [[ref-d25-d27-ginsberg-2009-flu-search]] later overestimated it substantially, illustrating overfitting and drift when the data-generating process changes [[ref-d25-d27-lazer-2014-google-flu]].

## Software architecture

Health departments run case surveillance systems that ingest electronic laboratory reports and electronic case reports, match them to persons, and manage investigations. Syndromic platforms receive near-real-time visit feeds. Analytical environments sit on [data pipelines](/domains/healthcare-data-engineering/etl-pipelines) and warehouses, with dashboards for dissemination. Forecast hubs collect model outputs in a standard format and build ensembles.

## Hardware and physical infrastructure

Public health laboratories, sequencers, wastewater autosamplers, air and water monitors, and cloud or [high-performance computing](/domains/healthcare-cloud-and-computing/high-performance-computing) for genomics and simulation. Field epidemiology also depends on basic infrastructure: transport, cold chain and communications.

## Interoperability standards

Laboratory results are reported with [HL7 v2](/standards/hl7-v2) messages coded in [LOINC](/standards/loinc) and [SNOMED CT](/standards/snomed-ct); electronic case reports use HL7 clinical documents and, increasingly, [HL7 FHIR](/standards/hl7-fhir); diagnoses and causes of death use ICD codes (in the US, [ICD-10-CM](/standards/icd-10-cm) for morbidity). The [OMOP common data model](/standards/omop-cdm) supports distributed observational studies. Inconsistent adoption across jurisdictions is a larger obstacle than missing standards.

## Representative companies and institutions

Public agencies are the principal actors. Representative private and non-profit participants include [Palantir](/companies/palantir) (data integration platforms used by some agencies), [Epic Systems](/companies/epic-systems) and [Oracle Health](/companies/oracle-health) (EHR-side reporting), [Labcorp](/companies/labcorp) and [Quest Diagnostics](/companies/quest-diagnostics) (laboratory reporting), [Illumina](/companies/illumina) and [Oxford Nanopore Technologies](/companies/oxford-nanopore-technologies) (sequencing for genomic surveillance), and [Truveta](/companies/truveta) (aggregated EHR data).

## Public datasets

[CDC data](/data-sources) (data.cdc.gov and CDC WONDER), the [WHO Global Health Observatory](/data-sources), World Bank and OECD health indicators, the Global Burden of Disease results [[ref-d25-d27-ihme-gbd]], and [AHRQ](/data-sources) hospital utilization data. Most are aggregate; small cells are suppressed to protect privacy.

## Regulatory considerations

In the US, authority to require disease reporting rests mainly with states, so notifiable-condition lists and data-sharing rules vary; national notification to CDC is voluntary and coordinated through NNDSS [[ref-d25-d27-cdc-nndss]]. The [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) permits disclosures to public health authorities without individual authorization. Public health practice is generally distinguished from research under the [Common Rule](/regulations/common-rule). Internationally, the International Health Regulations bind WHO member states [[ref-d25-d27-who-ihr]], and the [GDPR](/regulations/gdpr) provides public-interest bases for processing in the EU.

## Privacy and cybersecurity risks

Line lists contain names, addresses and sensitive diagnoses. Small-area maps and rare conditions can re-identify individuals. Mobility and contact-tracing data raise proportionality concerns. Mitigations include data minimization, cell suppression, role-based access and [privacy-preserving computation](/technologies/privacy-preserving-computation). Trust is an operational asset: perceived misuse reduces reporting and participation.

## Limitations

Surveillance sees only people who seek care and are tested, so counts depend on testing volume and reporting delay. Denominators can be outdated. Models are sensitive to assumptions about behaviour, which itself responds to forecasts. Observational evaluations can be confounded. R0 estimates vary widely by method and setting.

## Implementation challenges

Fragmented jurisdictions, legacy systems, manual data entry, workforce shortages, episodic emergency funding and inconsistent data-use agreements. Sustaining capacity between crises is the central organizational problem.

## Economic and business considerations

Public health is financed mainly by governments, and its benefits are diffuse and often invisible (the outbreak that did not happen), which weakens budget cases relative to clinical services. Prevention can be cost-saving or merely cost-effective; the distinction matters and is addressed under [economics](/economics). Rose's observation that a small shift in a whole population's risk can prevent more disease than treating only the high-risk few underpins population-level policy [[ref-d25-d27-rose-1985-sick-populations]].

## Research opportunities and future developments

Routine pathogen genomics integrated with epidemiological data; wastewater surveillance for more pathogens; forecasting as a standing capability [[ref-d25-d27-cdc-cfa]]; models that couple transmission with behaviour; linkage of environmental and social determinants to health records; and evaluation frameworks for AI-assisted surveillance.

## Practical example

Hypothetical example: a fictional county health department notices that synthetic emergency department visits coded as gastrointestinal illness are above the expected range for three consecutive days. Epidemiologists build a line list of 42 invented cases, plot an epidemic curve suggesting a point source, and run a case-control study that finds a strong association with one catered event. Laboratory results confirm a single pathogen strain. The department issues guidance, and incidence returns to baseline within two incubation periods.

## Sections not applicable

None; all canonical sections apply to this domain.
