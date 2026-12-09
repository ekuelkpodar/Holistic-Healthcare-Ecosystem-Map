---
id: d30-s5
summary: Patient safety monitoring is the detection, reporting, analysis and learning from harm and near misses in care delivery, together with post-market surveillance of drugs, devices and software in real-world use.
technologyIds: [tech-anomaly-detection, tech-natural-language-processing, tech-bayesian-modeling, tech-causal-inference, tech-machine-learning, tech-time-series-forecasting]
relatedSubdomainIds: [d30-s2, d30-s3, d30-s4, d25-s4, d07-s3, d11-s4, d14-s4, d26-s2, d16-s3, d06-s4]
keyTerms:
  - term: Adverse event
    definition: Harm to a patient that results from medical care or a medical product rather than from the underlying disease.
  - term: Near miss
    definition: An error or unsafe condition that was caught or by chance did not reach or harm the patient, valuable for learning because it reveals system weaknesses.
  - term: Root cause analysis (RCA)
    definition: A structured retrospective investigation of a serious event that seeks the underlying system factors rather than individual blame.
  - term: Trigger tool
    definition: A record-review method that searches for defined clues, such as an antidote order or abrupt lab change, which prompt closer review for possible harm.
  - term: Safety signal
    definition: Information suggesting a new or changed potential causal association between a product or process and an adverse outcome that warrants further investigation.
referenceIds:
  - ref-d28-d30-iom-2000-to-err-is-human
  - ref-d28-d30-brennan-1991-hmps
  - ref-d28-d30-classen-2011-trigger-tool
  - ref-d28-d30-ahrq-pso
  - ref-d28-d30-ahrq-quality-indicators
  - ref-d28-d30-fda-mdr
  - ref-d28-d30-fda-medwatch
  - ref-d28-d30-fda-sentinel
reviewStatus: ai-drafted-unreviewed
---
## Overview

Healthcare can injure the people it is meant to help. The Harvard Medical Practice Study, reviewing more than 30,000 hospital records from New York State in 1984, found adverse events in 3.7 percent of hospitalizations [[ref-d28-d30-brennan-1991-hmps]], and the Institute of Medicine's report *To Err Is Human* argued that most such harm arises from faulty systems rather than careless individuals [[ref-d28-d30-iom-2000-to-err-is-human]]. Patient safety monitoring is the surveillance apparatus built in response. It has two linked arenas: monitoring of care delivery inside provider organizations, and post-market surveillance of medical products by manufacturers and regulators. Both rely on detecting events, analysing causes and feeding lessons back into practice and design.

## Plain-language explanation

No hospital can fix problems it does not know about. Safety monitoring is how problems come to light: a nurse reports that two medicines with similar names were nearly mixed up; a computer scan notices that a patient suddenly needed an antidote; a manufacturer hears that a device alarm failed. Each report is a clue. Specialists look for patterns, work out why the problem happened, and change the system (a label, a checklist, a software setting, a device design) so that it is less likely to happen again.

## How it works

**Detection methods are complementary.**

- *Voluntary incident reporting* by staff captures context and near misses but only a minority of events.
- *Trigger tools and record review* search charts for clues to harm. In a study at three US hospitals, a trigger-tool method found roughly ten times more confirmed serious events than voluntary reporting and administrative-data indicators [[ref-d28-d30-classen-2011-trigger-tool]].
- *Administrative-data indicators* such as the AHRQ Patient Safety Indicators screen coded discharge data [[ref-d28-d30-ahrq-quality-indicators]].
- *Automated surveillance* applies rules or models to electronic record data in near real time.
- *Patient and family reports* and complaints.
- *Mandatory reporting* of defined serious events to states or regulators, which varies by jurisdiction.

**Analysis and response.** Events are triaged by severity; serious ones receive root cause analysis; recurring hazards may be studied prospectively with failure mode and effects analysis. Actions are ranked by strength: forcing functions and automation generally outperform training and reminders. A "just culture" distinguishes human error and at-risk behaviour from reckless conduct so that staff are willing to report.

**Product surveillance.** Device manufacturers, importers and user facilities must report certain deaths, serious injuries and malfunctions to FDA [[ref-d28-d30-fda-mdr]]; anyone may report voluntarily through MedWatch [[ref-d28-d30-fda-medwatch]]; and FDA's Sentinel system queries distributed electronic healthcare data for active drug-safety surveillance [[ref-d28-d30-fda-sentinel]]. Signals can lead to labelling changes, safety communications, corrections or recalls. See [pharmacovigilance](/domains/pharmaceutical-and-pharmacy-technology/pharmacovigilance) and [FDA regulatory intelligence](/domains/healthcare-regulatory-intelligence/fda-regulatory-intelligence).

## Workflow and stakeholders

Front-line [nurses](/stakeholders/nurses), [physicians](/stakeholders/physicians) and [pharmacists](/stakeholders/pharmacists) report and act; patient safety officers, risk managers and quality committees analyse; boards oversee. In the US, organizations can share data confidentially with federally listed Patient Safety Organizations under a 2005 statute that provides privilege and confidentiality protections for defined patient safety work product [[ref-d28-d30-ahrq-pso]]. [AHRQ](/stakeholders/ahrq), [FDA](/stakeholders/fda), [CMS](/stakeholders/cms), the [CDC](/stakeholders/cdc) (for healthcare-associated infections), accreditors and [manufacturers](/stakeholders/medical-device-manufacturers) complete the loop.

## Data, algorithms and AI

Sources are incident reports (largely free text), electronic record data, device logs, claims and spontaneous product reports. [Natural language processing](/technologies/natural-language-processing) classifies and clusters report narratives. Electronic triggers and [anomaly detection](/technologies/anomaly-detection) flag possible harm. Disproportionality analysis and [Bayesian](/technologies/bayesian-modeling) data-mining methods screen report databases for product signals, and [causal inference](/technologies/causal-inference) designs test signals in observational data. Every detector trades sensitivity against false alarms, the same balance that governs diagnostic tests:

{{diagram:diagnostic-test-matrix}}

Because harm is rare relative to the number of patients screened, even specific detectors produce many false positives, so human review capacity must be planned. AI tools deployed in care also need safety monitoring of their own (see [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance)).

## Standards and infrastructure

AHRQ's Common Formats give standard definitions and data elements for reporting events to Patient Safety Organizations. Medication and device identifiers, such as [RxNorm](/standards/rxnorm) and unique device identifiers, make aggregation possible. Infrastructure includes incident reporting systems, surveillance rules engines within the record (see [medication safety](/domains/clinical-decision-support/medication-safety)) and links between biomedical engineering, pharmacy and risk management databases.

## Regulation, privacy and risk

Reporting obligations mix instrument types: statutes and regulations (device reporting, state mandatory reporting laws), accreditation standards (review of sentinel events), voluntary programmes (Patient Safety Organizations) and institutional policy (internal reporting expectations). Reports contain identifiable patient and staff information and can be relevant to litigation, which is why legal protections and careful handling matter. Fear of blame remains a principal barrier to reporting. This is educational, not legal advice.

## Limitations and challenges

- Under-reporting makes report counts unsuitable as rates; more reports may indicate a healthier culture.
- Hindsight bias distorts retrospective review.
- Diagnostic errors and outpatient harm are poorly captured.
- Analyses often end in weak actions such as re-education.
- Spontaneous product reports lack denominators and are affected by publicity.

## Economics and adoption

Harm is costly to patients first, and to organizations through longer stays, litigation and payment policies that reduce reimbursement for certain hospital-acquired conditions. Safety monitoring competes for staff time; automation helps detection but not the labour of investigation and redesign.

## Research directions

Reliable electronic measures of harm, detection of diagnostic error, learning from what goes right as well as wrong, real-world performance monitoring of AI and connected devices, and linking provider incident data with product surveillance.

## Practical example

Hypothetical example: at the fictional "Eastbrook Hospital", an electronic trigger notices three patients in one week who received a reversal agent after an opioid infusion. Review finds that a recent pump drug-library update changed a default concentration. The safety officer convenes pharmacy and biomedical engineering, the library is corrected, the manufacturer is informed, and a pre-release checking step is added for future library changes. All details are synthetic.
