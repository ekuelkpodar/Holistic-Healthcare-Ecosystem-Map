---
id: d07
referenceIds:
  - ref-d07-d09-sackett-1996-ebm
  - ref-d07-d09-bates-2003-ten-commandments
  - ref-d07-d09-kawamoto-2005-cds-features
  - ref-d07-d09-sutton-2020-cds-overview
  - ref-d07-d09-shortliffe-2018-cds-ai
  - ref-d07-d09-van-der-sijs-2006-overrides
  - ref-d07-d09-wong-2021-sepsis-model
  - ref-d07-d09-van-calster-2019-calibration
  - ref-d07-d09-collins-2024-tripod-ai
  - ref-d07-d09-obermeyer-2019-bias
  - ref-d07-d09-fda-cds-guidance
  - ref-d07-d09-onc-hti-1
  - ref-d07-d09-hl7-cds-hooks
  - ref-d07-d09-hl7-cql
  - ref-d07-d09-guyatt-2008-grade
  - ref-d07-d09-ahrq-cds-connect
---
## Executive summary

Clinical decision support (CDS) is any tool that gives clinicians, patients or care teams knowledge and patient-specific information, filtered and presented at the right moment, to improve a health decision. It ranges from a drug-allergy alert in an order-entry screen to a risk calculator, an order set, a guideline-driven reminder, a machine-learning early-warning score or a literature-retrieval assistant built on a large language model. What unites these tools is their position in the workflow: they inform a decision that a licensed human still makes and is accountable for. CDS is therefore distinct from autonomous medical practice, and much of the field's engineering, regulation and governance exists to keep that distinction real rather than nominal [[ref-d07-d09-shortliffe-2018-cds-ai]].

## Plain-language explanation

A clinician seeing a patient has to hold a great deal in mind: the person's history, dozens of lab values, the medicines they take, and a medical literature far too large for anyone to read. Decision support is the set of digital helpers that reduce that load. Some are simple, like a warning that a newly ordered antibiotic could trigger a documented allergy. Some are calculators that turn a few facts (age, blood pressure, a lab value) into an estimated chance of a future event. Some look things up, pulling the relevant paragraph of a guideline.

A useful comparison is a car's dashboard and navigation system. It shows speed, warns about a lane departure and suggests a route, but the driver decides where to go and remains responsible. Decision support that cannot be questioned, checked or overridden has stopped being support.

## Historical development

Decision support predates the electronic record. Statistical scoring of abdominal pain and rule-based expert systems for infection therapy were research projects in the 1970s; they performed well in controlled tests but were rarely used, largely because they sat outside clinical workflow. The practical turn came with [computerized physician order entry](/domains/electronic-health-records/computerized-physician-order-entry), which put the computer at the exact point where orders are written and made interruptive and passive checks feasible.

In parallel, evidence-based medicine (EBM) was formalized in the 1990s as the conscientious, explicit and judicious use of current best evidence, integrated with clinical expertise and patient values, in decisions about individual patients [[ref-d07-d09-sackett-1996-ebm]]. That definition matters for CDS: evidence was never meant to replace clinical judgment, only to inform it. Reviews in the 2000s identified what separated effective systems from ignored ones, notably automatic delivery inside the workflow, at the time and place of decision-making, with an actionable recommendation rather than a bare assessment [[ref-d07-d09-kawamoto-2005-cds-features]] [[ref-d07-d09-bates-2003-ten-commandments]]. The 2010s added data-driven predictive models, and the 2020s added generative tools for knowledge retrieval and summarization.

## Scientific and technical foundations

CDS rests on four bodies of knowledge:

- **Evidence appraisal.** Randomized trials, observational studies and systematic reviews are graded for certainty, and recommendations are graded for strength; the GRADE approach separates the two explicitly [[ref-d07-d09-guyatt-2008-grade]].
- **Probabilistic reasoning.** Bayes' theorem links a pre-test probability, a test's sensitivity and specificity, and the post-test probability. The same alert has very different positive predictive value in a high-prevalence intensive care unit and a low-prevalence clinic.

{{diagram:diagnostic-test-matrix}}

- **Prediction modeling.** Regression, [survival analysis](/technologies/survival-analysis) and [machine learning](/technologies/machine-learning) estimate individual risk. Models are judged on discrimination (ranking), calibration (whether a predicted 20% risk occurs about 20% of the time) and clinical utility at a decision threshold [[ref-d07-d09-van-calster-2019-calibration]].
- **Knowledge representation.** Rules, decision trees, ontologies and [knowledge graphs](/technologies/knowledge-graphs) encode clinical knowledge so that software can execute it against coded patient data.

## Problems addressed

CDS targets predictable gaps between what is known and what is done: missed drug interactions and dosing errors, overdue preventive care, unrecognized deterioration, diagnostic oversights, unwarranted variation from guidelines, and the sheer time needed to find relevant evidence.

## How it works

Every CDS intervention has the same anatomy: a **trigger** (an order being signed, a chart opening, a new result arriving), **input data** (coded problems, medications, labs, vitals), a **knowledge or inference component**, and an **output** delivered through a channel. The classic design heuristic is the "five rights": the right information, to the right person, in the right format, through the right channel, at the right time in the workflow.

The inference component takes several forms:

| Form | Mechanism | Typical use |
|---|---|---|
| Clinical rule | IF–THEN logic over coded data | Allergy, interaction and duplicate-order checks |
| Decision tree or pathway | Ordered branching questions | Triage protocols, imaging appropriateness |
| Risk score | Points or regression equation | Cardiovascular, bleeding, deterioration risk |
| Predictive model | Statistical or machine-learned function of many variables | Sepsis, readmission, kidney injury |
| Knowledge retrieval | Search or retrieval-augmented generation over curated sources | Point-of-care evidence lookup |

Outputs may be interruptive (a modal alert that must be acknowledged) or passive (a banner, a sorted worklist, a pre-populated order set). Because interruptions carry a cost, good design reserves them for high-severity, high-specificity situations.

## Healthcare workflow

Decision support appears throughout the [patient care journey](/workflows/patient-care-journey): symptom-based triage at intake, [differential diagnosis](/domains/clinical-decision-support/differential-diagnosis) aids during assessment, order sets and [medication safety](/domains/clinical-decision-support/medication-safety) checks at ordering, deterioration scores during the stay, and gap-in-care reminders afterwards. The loop is closed by clinician oversight: the clinician accepts, modifies or overrides the suggestion, ideally recording why, and a governance committee reviews firing rates, acceptance rates and outcomes. An override is not a failure of the system; it is the system working as designed, and override reasons are among the most valuable feedback a CDS team receives.

## Stakeholders

[Physicians](/stakeholders/physicians), [nurses](/stakeholders/nurses) and [pharmacists](/stakeholders/pharmacists) are the primary users. [Hospitals](/stakeholders/hospitals) own local configuration and governance. [EHR vendors](/stakeholders/ehr-vendors) supply the rules engines and integration points; drug-knowledge publishers and guideline societies supply content; [healthcare AI startups](/stakeholders/healthcare-ai-startups) supply models. [FDA](/stakeholders/fda) and [ASTP/ONC](/stakeholders/astp-onc) set US rules, and [AHRQ](/stakeholders/ahrq) funds shareable CDS artifacts [[ref-d07-d09-ahrq-cds-connect]]. Patients are affected by every recommendation and increasingly use decision aids themselves.

## Data inputs and outputs

Inputs are structured record data: problems coded in [SNOMED CT](/standards/snomed-ct) or [ICD-10-CM](/standards/icd-10-cm), medications in [RxNorm](/standards/rxnorm), laboratory results in [LOINC](/standards/loinc), plus vitals, demographics and sometimes free text. Outputs are alerts, suggested orders, risk estimates with thresholds, ranked lists, and cited evidence passages. Every output is only as reliable as the input: a missing allergy entry or an outdated problem list silently disables the logic that depends on it.

## Algorithms and AI applications

Rule engines remain the most widely deployed technology. Predictive CDS uses logistic regression, gradient-boosted trees and [deep learning](/technologies/deep-learning) over longitudinal data; see [clinical risk prediction](/domains/clinical-decision-support/clinical-risk-prediction). [Bayesian modeling](/technologies/bayesian-modeling) underlies diagnostic reasoning tools, [causal inference](/technologies/causal-inference) is needed whenever a model is used to choose between treatments rather than to forecast, and [uncertainty quantification](/technologies/uncertainty-quantification) helps systems abstain. [Large language models](/technologies/large-language-models) with [retrieval-augmented generation](/technologies/retrieval-augmented-generation) are used for evidence lookup; their clinical validation is still limited compared with their fluency. Reporting standards such as TRIPOD+AI describe what a credible prediction-model publication must disclose [[ref-d07-d09-collins-2024-tripod-ai]].

## Software architecture

Three integration patterns dominate. Native CDS runs inside the EHR's own rules engine. Service-based CDS follows the CDS Hooks pattern: at a defined workflow event the EHR calls an external service with context and prefetched [FHIR](/standards/hl7-fhir) resources, and the service returns "cards" containing information, suggestions or links [[ref-d07-d09-hl7-cds-hooks]]. App-based CDS launches a [SMART on FHIR](/standards/smart-on-fhir) application within the clinician's session. Around the inference layer sit a knowledge-management layer (versioned rules, value sets, model registry), a terminology service, and monitoring that logs every firing and response.

## Interoperability standards

Beyond FHIR and SMART, Clinical Quality Language (CQL) is an HL7 standard for expressing clinical logic in a form that is both human-readable and executable [[ref-d07-d09-hl7-cql]]. FHIR Clinical Reasoning resources (PlanDefinition, ActivityDefinition, Library) package computable guidelines. Standard terminologies are what make a rule portable; in practice, local code mappings remain the main obstacle to sharing CDS between institutions. See [healthcare interoperability](/domains/healthcare-interoperability) and [biomedical knowledge engineering](/domains/biomedical-knowledge-engineering).

## Representative companies and institutions

Representative, not exhaustive: EHR platforms with built-in CDS such as [Epic Systems](/companies/epic-systems), [Oracle Health](/companies/oracle-health) and [MEDITECH](/companies/meditech); evidence-retrieval tools such as [OpenEvidence](/companies/openevidence); predictive CDS developers such as [Bayesian Health](/companies/bayesian-health); and academic centers such as [Mayo Clinic](/companies/mayo-clinic) that build and evaluate their own models.

## Public datasets

Predictive CDS research commonly uses [MIMIC-IV](/data-sources) and other [PhysioNet](/data-sources) collections, synthetic records from Synthea for integration testing, and drug labeling from DailyMed and openFDA for medication knowledge. Models trained on a single institution's public data frequently fail to transport, so these datasets are for method development, not proof of clinical readiness.

## Regulatory considerations

In the United States, the 21st Century Cures Act excluded certain CDS software from the statutory definition of a medical device. FDA's [CDS guidance](/regulations/fda-cds-guidance) explains the four criteria, all of which must be met: the software (1) does not acquire, process or analyze a medical image, a signal from an in vitro diagnostic device, or a pattern or signal from a signal acquisition system; (2) displays, analyzes or prints medical information about a patient or other medical information such as guidelines; (3) supports or provides recommendations to a health care professional about prevention, diagnosis or treatment; and (4) enables that professional to independently review the basis for the recommendations, so that they need not rely primarily on the software for a decision about an individual patient [[ref-d07-d09-fda-cds-guidance]]. Software failing any criterion may be a device subject to [FDA oversight](/regulations/fda-medical-device-oversight) as [software as a medical device](/regulations/samd). FDA finalized this guidance in 2022 and issued a revised final version in January 2026; readers should consult the current text, because the agency's interpretation of the criteria has changed between versions.

Separately, ONC's [HTI-1 rule](/regulations/onc-hti-1) requires certified health IT to expose "source attributes" for predictive decision support interventions, such as intended use, training data description and validation and fairness information, so that users can judge them [[ref-d07-d09-onc-hti-1]]. This is a US certification requirement on health IT developers, not an approval of any model. In the European Union, the [Medical Device Regulation](/regulations/eu-mdr) and the [AI Act](/regulations/eu-ai-act) apply different tests.

### Why decision support is not autonomous medical practice

The fourth FDA criterion captures the principle in regulatory language, but the reasons are broader. A CDS tool sees only the data the record contains; it does not examine the patient, hear what they value or notice what was never coded. Its knowledge is fixed at the time the rule was written or the model trained. Legal and professional accountability for diagnosis and treatment rests with licensed clinicians, and a recommendation that cannot be inspected cannot be responsibly adopted. Systems that do act without clinician interpretation, such as autonomous screening devices discussed under [ophthalmology AI](/domains/specialty-medicine/ophthalmology-ai), are regulated as medical devices with prospective clinical evidence, which is exactly the point: autonomy is a different product category with a different evidentiary burden.

## Privacy and cybersecurity risks

CDS services receive protected health information, so external services need appropriate agreements and safeguards under the US [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) and [Security Rule](/regulations/hipaa-security-rule). Integrity matters as much as confidentiality: a tampered rule or corrupted drug database could generate harmful advice at scale, so knowledge updates need change control and audit trails. See [healthcare cybersecurity](/domains/healthcare-cybersecurity).

## Limitations

- **Alert fatigue.** A 2006 review found that drug safety alerts were overridden in 49% to 96% of cases [[ref-d07-d09-van-der-sijs-2006-overrides]]. Low-value alerts train users to dismiss all alerts.
- **Automation bias.** Clinicians may accept an incorrect suggestion, or be falsely reassured by the absence of an alert.
- **Poor transportability.** An external validation of a widely implemented proprietary sepsis model found discrimination and calibration well below what local users had been led to expect, with many missed cases and a heavy alert burden [[ref-d07-d09-wong-2021-sepsis-model]].
- **Bias.** A widely used population-health algorithm that predicted cost as a proxy for need systematically under-identified Black patients with equal illness burden [[ref-d07-d09-obermeyer-2019-bias]].
- **Knowledge decay.** Guidelines change; unmaintained rules become wrong.

Evidence that CDS changes process measures is much stronger than evidence that it improves patient outcomes [[ref-d07-d09-sutton-2020-cds-overview]].

## Implementation challenges

Successful programs treat CDS as a clinical service, not an IT feature: a multidisciplinary governance committee, an inventory of every active intervention with a named owner and review date, silent-mode testing before go-live, local validation of predictive models, and dashboards of firing and override rates. [Clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance) extends this to model drift and subgroup performance.

## Economic and business considerations

Basic CDS is bundled into EHR licenses; drug-knowledge content and third-party models are typically subscription-priced. The return is indirect (avoided adverse events, quality-program performance, reduced low-value testing) and is hard to attribute, which makes procurement decisions dependent on local evaluation. Costs that are routinely underestimated include content maintenance, terminology mapping and the clinician time consumed by alerts.

## Research opportunities and future developments

Active areas include computable guidelines that update as evidence changes, prospective and randomized evaluation of predictive CDS, calibrated abstention, treatment-effect estimation from observational data, and language-model assistants grounded in cited, curated sources (see [GraphRAG](/domains/biomedical-knowledge-engineering/graphrag)). The open question for generative CDS is whether clinicians can realistically verify fluent outputs under time pressure.

## Practical example

Hypothetical example: At the fictional Lakemont Community Hospital, a physician orders an antibiotic for a synthetic patient, "Patient A", aged 81. On signing, the EHR calls a dosing service with the patient's latest creatinine and weight. The service returns a card stating that estimated kidney function is reduced, showing the calculation and the labeling passage it relied on, and suggesting an adjusted dose. The physician, who knows the creatinine was drawn during a brief dehydration episode that has since resolved, reviews the basis, orders a repeat lab and keeps the original dose for one administration, recording an override reason. The pharmacist sees the same card and the reason during verification. The tool supplied information and a reviewable rationale; the decision, and the responsibility for it, stayed with the clinicians.

## Sections not applicable

- **Hardware and physical infrastructure**: CDS is software that runs on general EHR and cloud infrastructure, covered under [healthcare cloud and computing](/domains/healthcare-cloud-and-computing); it has no domain-specific hardware.
