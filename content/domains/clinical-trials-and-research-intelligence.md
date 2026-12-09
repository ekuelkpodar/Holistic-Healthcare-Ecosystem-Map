---
id: d05
referenceIds: [ref-d04-d06-ohrp-common-rule, ref-d04-d06-ich-efficacy, ref-d04-d06-schulz-2010-consort, ref-d04-d06-clinicaltrials-gov, ref-d04-d06-fda-clinical-research, ref-d04-d06-cdisc, ref-d04-d06-ohdsi]
---
## Executive summary

A clinical trial is a prospective experiment in people that tests whether a medical intervention is safe and whether it works. Its defining tools — a pre-specified protocol, eligibility criteria, randomization, control groups, blinding, pre-defined endpoints and a statistical analysis plan — exist to separate the effect of the intervention from chance, bias and confounding. Trials proceed through phases of increasing size, are overseen by ethics committees and regulators, and culminate in a regulatory submission. "Research intelligence" refers to the data and software layer around this process: finding eligible patients, designing efficient protocols, monitoring conduct, and complementing trials with real-world evidence. Trials are how the causal hypotheses generated in [drug discovery](/domains/ai-drug-discovery-and-development) and [systems biology](/domains/systems-biology-and-network-medicine) are confirmed or refuted in humans.

## Plain-language explanation

To find out whether a new medicine works, it is not enough to give it to people and see if they improve; many people improve anyway, and hopeful doctors and patients tend to see benefit. So researchers split volunteers into groups by chance — like tossing a coin. One group gets the new treatment; the other gets a comparison, such as the usual treatment or an inactive look-alike called a placebo. When possible, nobody involved knows who got which until the end. Because chance decided the groups, they are alike in every other way on average, so a difference in results can fairly be credited to the treatment. Independent ethics committees check that volunteers are protected and properly informed before anything starts.

## Historical development

Controlled comparison has old roots — James Lind's 1747 scurvy experiment is the usual example — but the modern randomized controlled trial dates from the UK Medical Research Council's 1948 streptomycin trial in tuberculosis. Ethical codes followed research abuses: the Nuremberg Code (1947), the Declaration of Helsinki (1964) and, in the US, the Belmont Report (1979), which underlies the [Common Rule](/regulations/common-rule) [[ref-d04-d06-ohrp-common-rule]]. The 1962 Kefauver–Harris Amendments required US drug sponsors to demonstrate effectiveness, not only safety. International harmonisation produced the ICH Good Clinical Practice guideline (E6) in 1996, since revised [[ref-d04-d06-ich-efficacy]]. Reporting standards such as CONSORT [[ref-d04-d06-schulz-2010-consort]] and mandatory public registration on registries such as ClinicalTrials.gov [[ref-d04-d06-clinicaltrials-gov]] addressed selective publication.

## Scientific and technical foundations

**Randomization** assigns participants to arms by a chance mechanism, so that known and unknown prognostic factors are balanced in expectation. Variants include block randomization (balance in numbers), stratified randomization (balance within key subgroups) and cluster randomization (sites or communities are randomized). **Allocation concealment** prevents those enrolling participants from foreseeing the next assignment.

**Controls.** A placebo control isolates the pharmacological effect from expectation and natural history. An active control compares against standard therapy when withholding treatment would be unethical; such trials often test non-inferiority. ICH E10 discusses the choice of control group [[ref-d04-d06-ich-efficacy]].

**Blinding** (single, double, or with blinded outcome assessment) limits performance and detection bias.

**Eligibility.** Inclusion criteria define the target population (diagnosis, stage, age); exclusion criteria remove people for whom participation is unsafe or whose data would be uninterpretable (organ dysfunction, interacting drugs). Narrow criteria raise internal validity but reduce generalisability and slow enrolment.

**Endpoints.** The primary endpoint is the pre-specified outcome on which the trial's conclusion rests. Clinical endpoints measure how patients feel, function or survive; surrogate endpoints (a laboratory value, tumour shrinkage) stand in for them and are only as good as the evidence linking them to clinical benefit. Composite and patient-reported outcomes are common.

**Statistical power** is the probability of detecting a true effect of a specified size. Sample size follows from the significance level (commonly two-sided 0.05), the desired power (commonly 80–90%), outcome variability and the smallest effect worth detecting. For comparing two means:

```
n per arm ≈ 2 · (z₁₋α/₂ + z₁₋β)² · σ² / δ²
α = 0.05, power = 0.80  →  (1.96 + 0.84)² ≈ 7.84
effect δ = 0.5σ          →  n ≈ 63 per arm
```

Halving the detectable effect quadruples the sample size. ICH E9 sets out these statistical principles, and its addendum E9(R1) introduced the **estimand** framework for stating precisely what treatment effect is being estimated when events such as treatment discontinuation occur [[ref-d04-d06-ich-efficacy]].

## Problems addressed

Trials answer whether an intervention causes benefit or harm, at what dose, and in whom. The research-intelligence layer addresses the practical failures of trials: slow recruitment, protocol complexity and amendments, unrepresentative participants, data-quality problems, and the cost and duration of evidence generation.

## How it works

{{diagram:drug-development-pipeline}}

The FDA describes the phases of drug trials as follows [[ref-d04-d06-fda-clinical-research]]:

| Phase | Typical size | Main purpose |
|---|---|---|
| 1 | 20–100 healthy volunteers or patients | Safety, tolerability, dose range, pharmacokinetics |
| 2 | Up to several hundred patients | Preliminary efficacy, side effects, dose selection |
| 3 | 300–3,000 patients | Confirmatory efficacy and monitoring of adverse reactions |
| 4 | Several thousand, after approval | Long-term safety and effectiveness in practice |

Device trials follow a different pattern (feasibility then pivotal studies; see [medical devices](/domains/medical-devices)). The full sequence of activities is laid out in the Atlas [clinical trial lifecycle](/workflows/clinical-trial-lifecycle).

## Healthcare workflow

1. **Protocol and design**: objectives, estimands, endpoints, eligibility, schedule of assessments, statistical analysis plan ([clinical trial design](/domains/clinical-trials-and-research-intelligence/clinical-trial-design)).
2. **Authorisation and ethics**: in the US, an Investigational New Drug (IND) application to the FDA and institutional review board (IRB) approval; elsewhere, national authorities and ethics committees.
3. **Site selection and start-up**: feasibility, contracts, training.
4. **Recruitment, consent and enrolment** ([patient recruitment and matching](/domains/clinical-trials-and-research-intelligence/patient-recruitment-and-matching)).
5. **Treatment and data collection** in electronic case report forms, with safety reporting.
6. **Monitoring**: sponsor monitors verify consent, protocol adherence and data against source records; risk-based and centralised statistical monitoring focus effort on critical data. An independent data monitoring committee reviews unblinded interim data and can recommend stopping for harm, futility or overwhelming benefit using pre-specified boundaries.
7. **Database lock, analysis and reporting**.
8. **Regulatory submission**: in the US a New Drug Application or Biologics License Application, organised in the ICH Common Technical Document format, followed by post-marketing commitments and [pharmacovigilance](/domains/pharmaceutical-and-pharmacy-technology/pharmacovigilance).

## Stakeholders

- **Sponsor** — the [pharmaceutical manufacturer](/stakeholders/pharmaceutical-manufacturers), [biotechnology company](/stakeholders/biotechnology-companies), device firm, academic group or public funder such as the [NIH](/stakeholders/nih) that initiates, finances and bears regulatory responsibility for the trial.
- **Investigator** — the [physician](/stakeholders/physicians) responsible for conduct at a site and for participants' welfare; the principal investigator leads each site.
- **[Contract research organizations](/stakeholders/contract-research-organizations) (CROs)** — firms to which sponsors delegate operations such as monitoring, data management and biostatistics; the sponsor retains ultimate responsibility.
- **[Clinical research sites](/stakeholders/clinical-research-sites)** — hospitals, [academic medical centers](/stakeholders/academic-medical-centers) and dedicated research clinics where participants are seen.
- **[Institutional review boards](/stakeholders/institutional-review-boards)** — independent committees that review protocols and consent forms to protect participants' rights and welfare.
- **Regulators** — the [FDA](/stakeholders/fda), [European Medicines Agency](/stakeholders/european-medicines-agency) and national authorities.
- **[Patients and caregivers](/stakeholders/patients-and-caregivers)** — participants, and increasingly advisers on design.

## Data inputs and outputs

Inputs: protocol, eligibility data from [electronic health records](/domains/electronic-health-records), case report forms, laboratory and imaging results, patient-reported outcomes, device and wearable streams, adverse event reports. Outputs: analysis datasets, tables and listings, the clinical study report, registry results postings and publications.

## Algorithms and AI applications

[Natural language processing](/technologies/natural-language-processing) and [large language models](/technologies/large-language-models) parse eligibility criteria and match them to patient records; [machine learning](/technologies/machine-learning) forecasts enrolment and flags anomalous site data; [Bayesian modeling](/technologies/bayesian-modeling) supports adaptive designs; [survival analysis](/technologies/survival-analysis) handles time-to-event endpoints; [causal inference](/technologies/causal-inference) underlies [real-world evidence](/domains/clinical-trials-and-research-intelligence/real-world-evidence-analytics) and [synthetic control arms](/domains/clinical-trials-and-research-intelligence/synthetic-control-arms). Most AI uses here are operational aids; their effect on trial success is not yet well quantified in peer-reviewed evidence.

## Software architecture

Core systems are electronic data capture (EDC), randomization and trial supply management, the clinical trial management system, the electronic trial master file, electronic clinical outcome assessment and consent tools, safety databases and a statistical computing environment. Regulated systems need audit trails, access control and validation.

## Interoperability standards

[CDISC](/standards/cdisc) standards structure trial data from collection to submission [[ref-d04-d06-cdisc]], and the FDA specifies supported study-data standards for submissions. [HL7 FHIR](/standards/hl7-fhir) is increasingly used to draw data from health records, and the [OMOP CDM](/standards/omop-cdm) supports observational analyses. Terminologies include [LOINC](/standards/loinc) and [SNOMED CT](/standards/snomed-ct).

## Representative companies and institutions

Registry examples (not endorsements): CROs such as [IQVIA](/companies/iqvia), [ICON plc](/companies/icon-plc), [Parexel](/companies/parexel), [Syneos Health](/companies/syneos-health) and [Fortrea](/companies/fortrea); trial software from [Medidata](/companies/medidata) and [Veeva Systems](/companies/veeva-systems); real-world data organisations such as [Flatiron Health](/companies/flatiron-health), [TriNetX](/companies/trinetx) and [Tempus](/companies/tempus).

## Public datasets

ClinicalTrials.gov provides registrations and summary results [[ref-d04-d06-clinicaltrials-gov]]; PubMed indexes publications; OHDSI publishes open tools and methods for observational research [[ref-d04-d06-ohdsi]]. See [data sources](/data-sources).

## Regulatory considerations

In the US, [FDA clinical trial requirements](/regulations/fda-clinical-trial-requirements) cover INDs, informed consent and IRBs; the [Common Rule](/regulations/common-rule) governs federally funded human research. [ICH E6 Good Clinical Practice](/regulations/ich-e6-gcp) is an international guideline adopted by regulators in ICH regions. The EU has its own Clinical Trials Regulation. Requirements differ by jurisdiction and product type.

## Privacy and cybersecurity risks

Trial data are sensitive health data. Coded (pseudonymised) records, role-based access and audit trails are standard; in the US the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) governs research use of records by covered entities, and [GDPR](/regulations/gdpr) applies in the EU. Unblinding through system access and integrity of the randomization system are trial-specific security concerns.

## Limitations

Trials are slow and costly; participants often differ from the patients who will ultimately be treated; rare harms and long-term effects may be missed; surrogate endpoints can mislead; and results apply to the conditions tested.

## Implementation challenges

Recruitment shortfalls, site burden, protocol amendments, duplicate data entry between health records and EDC, and fragmented vendor systems are persistent obstacles.

## Economic and business considerations

Clinical development is the most expensive stage of bringing a product to market, and late-phase failure is the dominant cost driver; this motivates investment in better design, enrichment and operational analytics. See [pharmaceutical economics](/economics).

## Research opportunities and future developments

Adaptive and platform designs, pragmatic trials embedded in routine care, [decentralized trials](/domains/clinical-trials-and-research-intelligence/decentralized-clinical-trials), digital endpoints from [wearables](/domains/wearables-and-remote-monitoring), target trial emulation and improving participant diversity are active areas.

## Practical example

Hypothetical example: A fictional sponsor tests invented drug "AX-17" for a synthetic condition. The Phase 3 protocol randomizes 600 adults 1:1 to AX-17 or matching placebo, stratified by disease severity, double-blind, with a primary endpoint of symptom score at week 24 and 90% power for a pre-specified difference. An IRB approves the protocol and consent form. A CRO monitors 40 sites; a data monitoring committee reviews one interim analysis and recommends continuing. After database lock the pre-specified analysis is run and results are posted to a registry regardless of outcome.

## Sections not applicable

- **Hardware and physical infrastructure**: trials rely on general clinical, laboratory and IT infrastructure described in other domains rather than domain-specific hardware.
