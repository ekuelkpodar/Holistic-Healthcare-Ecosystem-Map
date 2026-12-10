# Flagged claims: what was checked on 2026-12-10

`docs/IMPLEMENTATION_STATUS.md` lists claims the first build flagged for human review. On 2026-12-10 each was
compared with primary sources by an AI model (Claude). **This is not human or expert review**, and no article's
review status changed. It records what a source says, so a human reviewer can start from evidence.

Rules followed: where a claim was confirmed, a citation was added; where it was not, or only partly, the text was
left exactly as it was and the finding is recorded here. Nothing was deleted or softened.

How to read "confirmed": the bibliographic or regulatory record was retrieved in the session (PubMed, the Federal
Register API, the EU Publications Office, FDA databases and pages), and the passage that supports the claim was read,
usually an abstract, a rule preamble or a database record. Full texts of journal articles were not read.

## Confirmed, citation added

| Claim | Where | Source added |
|---|---|---|
| Trials of electronic AKI alerts have produced mixed results | `content/subdomains/specialty-medicine/nephrology-ai.md` | Wilson 2015 (Lancet), Wilson 2021 (BMJ), Selby 2019 (JASN). The abstracts show no improvement in primary patient outcomes and some process gains, so "generally not improved patient outcomes" would be more precise than "mixed". Text unchanged. |
| Randomized trials report higher adenoma detection with computer-aided detection | `content/domains/specialty-medicine.md` | Repici 2020 (Gastroenterology), Hassan 2023 (Ann Intern Med, meta-analysis) |
| CT-derived FFR received FDA De Novo authorisation in 2014 | `content/subdomains/healthcare-digital-twins/organ-simulation.md` | FDA record DEN130045, granted 26 November 2014 |
| FDA cleared the first over-the-counter CGM in 2024 | `content/subdomains/wearables-and-remote-monitoring/continuous-glucose-monitoring.md` | FDA press announcement, 5 March 2024 |
| FDA had authorised over-the-counter sleep apnea notification features on smartwatches by 2024 | `content/subdomains/wearables-and-remote-monitoring/sleep-analytics.md` | FDA records DEN230041 (6 February 2024) and K240929 (13 September 2024) |
| The vendor has revised its sepsis model | `content/subdomains/emergency-and-critical-care-technology/sepsis-prediction.md` | Wong 2026 (JAMA Netw Open), which validates version 2 against the original. The abstract does not say what changed. The word "reportedly" was left in place. |
| Gene Ontology is published under a Creative Commons Attribution licence | `content/subdomains/biomedical-knowledge-engineering/medical-ontologies.md` | GO citation policy page (CC BY 4.0) |
| ChEBI is under open Creative Commons terms | same file, and `content/domains/biomedical-knowledge-engineering.md` | ChEBI repository LICENSE (CC BY 4.0). The previously cited paper says only "freely available". |
| MONDO is openly licensed (CC BY) | same files | Already cited to the Mondo site, which states CC BY 4.0. No change needed. |
| Aiken 2002: higher patient-to-nurse ratios associated with surgical mortality and burnout | `content/subdomains/hospital-operations-intelligence/workforce-scheduling.md` | Already cited; the PubMed abstract matches. No change needed. |

## Regulation entries: confirmed, source attached, `lastChecked` set

Each of these entries in `data/regulations.json` now has `lastChecked: 2026-12-10`, a note saying what was compared,
and the primary source in its reference list.

| Entry | Finding |
|---|---|
| `reg-onc-hti-1` | Confirmed: final rule FR Doc. 2026-21943 (91 FR 67916), published 28 October 2026, effective 28 December 2026, 14 criteria removed and seven revised. Three points the entry does not state: the intervention risk management requirement at 170.315(b)(11)(vi) is also removed; the Insights Condition is reduced in scope, not removed; 45 CFR Part 171 is not amended. |
| `reg-hipaa-privacy-rule` | Confirmed: final rule FR Doc. 2026-23429 (91 FR 74848), published 19 November 2026, effective 19 January 2027, compliance by 19 July 2027, access response period cut to 15 calendar days. |
| `reg-eu-ai-act` | Confirmed: Regulation (EU) 2026/1744 sets 2 December 2027 (Annex III) and 2 August 2028 (Annex I). |
| `reg-fda-device-cybersecurity` | Confirmed: FDA page shows February 2026, Final, superseding the June 2025 version. The title now reads "Quality Management System Considerations". PDF body not read. |
| `reg-cms-interoperability-rules` | Confirmed: CMS-0057-F dates (2026 process requirements, 2027 APIs); proposed rule CMS-0062-P of 14 April 2026. No final rule for the proposal was found, which is a negative search only. |
| `reg-eu-mdr`, `reg-eu-ivdr` | Confirmed: transition dates in Regulations (EU) 2023/607 and 2024/1860. |
| `reg-ehds` | Confirmed: application dates of 26 March 2027, 2029 and 2031 in Regulation (EU) 2025/327. |
| `reg-ich-e6-gcp` | Confirmed: ICH adoption on 6 January 2025; EU effective date 23 July 2025 for Principles and Annex 1. New: the EMA page lists Annex 2 with a legal effective date of 15 January 2027, which the entry marks as unverified. |
| `reg-hipaa-security-rule` | Confirmed: proposed rule FR Doc. 2024-30983 of 6 January 2025. No final rule found, which is a negative search only. |

## Not confirmed, or only partly: text left as it is

| Claim | Where | What was found |
|---|---|---|
| FDA CDS guidance of January 2026 "replaced the September 2022 version" | `reg-fda-cds-guidance` | The FDA page shows January 2026, Final. The current PDF says it was issued 29 January 2026 and supersedes a version issued 6 January 2026, so the supersession chain in the entry is not what the source states. The 2026 text also adds enforcement discretion where only one recommendation is clinically appropriate, which may affect the entry's examples. `lastChecked` is set and the note records the discrepancy. |
| HTI-1 "requires" source attributes for predictive decision support | `content/domains/clinical-decision-support.md`, `content/subdomains/clinical-decision-support/clinical-risk-prediction.md`, `content/subdomains/healthcare-regulatory-intelligence/clinical-ai-governance.md`, and in the past tense `content/domains/electronic-health-records.md` | Out of date from 28 December 2026: the October 2026 final rule removes these requirements. The sentences describe HTI-1 as adopted and do not mention the removal. |
| Stroke triage software "spread quickly", "helped" by a Medicare add-on payment from 2020 | `content/subdomains/specialty-medicine/neurological-ai.md` | The payment is confirmed (FY 2021 IPPS final rule, 85 FR 58432). "Spread quickly" and "helped" are not in the rule. |
| Autonomous retinopathy screening is "one of the few" AI services with its own procedure code | `content/subdomains/specialty-medicine/ophthalmology-ai.md`, `content/domains/specialty-medicine.md` | The code is confirmed (CPT 92229, CY 2021 and CY 2022 physician fee schedule rules). "One of the few", "a small number" and "most have no direct reimbursement" are not quantified by any source read. |
| E/M changes "removed some incentive for padded notes" | `content/domains/clinical-documentation.md` | The 2021 rule change is confirmed by a CMS fact sheet of 11 January 2021. The effect on notes is not in the source. The existing citation points to a CMS landing page that links to the fact sheet. |
| The 2024 AI sepsis De Novo was "reported as the first such authorisation" | `content/subdomains/emergency-and-critical-care-technology/sepsis-prediction.md` | The grant is confirmed (DEN230036, 2 April 2024). "First" appears in none of the FDA documents read. |
| Bagust 1999: bed shortage risk "rising steeply" above 85% occupancy | `content/subdomains/hospital-operations-intelligence/bed-management.md` | The abstract says risks are "discernible" above about 85% and that regular shortages occur at 90% or more. "Steeply" could not be checked without the full text. The domain article's wording matches the abstract. |
| Imatinib case study | `data/multiscale.json` (`cs-bcr-abl-imatinib`) | Dates and milestones confirmed (1960, 1973, 1980s fusion, STI571, 2001 phase 1 results, FDA approval 10 May 2001, IRIS 2003, resistance mutations). Not confirmed: "subsequently part of Novartis", the statements about laboratories adopting molecular monitoring and care shifting to outpatient management, and the interpretive closing sentences. Rowley's 1973 abstract says "suggesting", where the case study says "showed". The cited O'Brien reference title had "(IRIS trial)" appended; it was corrected to the PubMed title. |
| HPO licence: "conditions on modified versions" | `content/domains/biomedical-knowledge-engineering.md`, `medical-ontologies.md`, `data/data-sources.json` | A research agent read the licence and reports that it is stricter than the text suggests: content may not be altered. The licence file could not be retrieved a second time for an independent check, so no citation was added. Calling HPO "open" elsewhere is loose. |
| Philips recall entry | `data/companies/part-a.json` (`co-philips`) | Confirmed: recall began June 2021; consent decree entered 9 April 2024. The entry is out of date on one point: Philips reports completing US remediation steps for sleep devices on 6 July 2026 and ventilators on 16 October 2026. Whether US sales of new devices have resumed could not be settled. Company entries have no inline citations, so nothing was added. |
| Maturity labels in the technology matrix | `data/technologies` | Editorial judgements, not facts with a source. Nothing to confirm. |

## Not checked

- The hypertension notification mentioned in the Apple profile.
- The AMA's own CPT publication (the code descriptor was read as CMS reproduces it).
- Any claim outside the flagged list. `reports/uncited-claims.md` lists every other sentence that states a number, date or regulatory fact without a citation.
