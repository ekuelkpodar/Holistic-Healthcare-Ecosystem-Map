---
id: d30
referenceIds:
  - ref-d28-d30-hhs-hipaa
  - ref-d28-d30-ecfr-45-cfr-164
  - ref-d28-d30-fda-device-regulation-overview
  - ref-d28-d30-fda-mdr
  - ref-d28-d30-fda-ai-samd
  - ref-d28-d30-fda-sentinel
  - ref-d28-d30-federal-register
  - ref-d28-d30-nist-ai-rmf
  - ref-d28-d30-astp-hti-1
  - ref-d28-d30-eu-ai-act
  - ref-d28-d30-iom-2000-to-err-is-human
  - ref-d28-d30-classen-2011-trigger-tool
  - ref-d28-d30-ohrp-common-rule
  - ref-d28-d30-oig-compliance-guidance
  - ref-d28-d30-cms-quality-measures
  - ref-d28-d30-imdrf-samd
---
## Executive summary

Healthcare is among the most heavily regulated sectors, and the rules come from many sources with different legal force. Healthcare regulatory intelligence is the discipline of knowing which requirements apply to an organization or product, tracking how they change, translating them into concrete controls and evidence, and closing the loop through auditing, reporting and surveillance. This article maps the main areas (privacy, medical device and drug oversight, research ethics, clinical quality, AI transparency, risk management, regulatory reporting and post-market surveillance) and, above all, distinguishes statutes, regulations, guidance, standards, voluntary frameworks and institutional policies. Detailed entries for individual instruments are on the [regulations](/regulations) pages. **The Atlas is an educational resource and is not legal advice;** rules differ by jurisdiction and change over time, and decisions should rest on primary sources and qualified counsel.

## Plain-language explanation

Rules in healthcare exist because mistakes can hurt people and because patients cannot easily judge for themselves whether a drug, a device or a hospital is safe. But "the rules" are not one book. Some are laws passed by a parliament or congress. Some are detailed regulations written by government agencies to carry out those laws. Some are advice from an agency on how it reads the law. Some are technical standards written by expert committees. Some are checklists an organization chooses to follow, and some are simply a hospital's own policies.

Knowing which kind of rule you are looking at tells you how much weight it carries, who enforces it and what happens if you ignore it. Regulatory intelligence is the job of keeping track of all of this, noticing when something changes, and making sure the organization actually does what is required and can prove it.

## Historical development

Modern health regulation grew largely in response to harm. In the United States, drug safety and efficacy requirements were strengthened after mid-twentieth-century tragedies, and the Medical Device Amendments of 1976 created today's risk-based device classes. Research ethics rules followed revelations of abusive studies, leading to the Belmont Report and the [Common Rule](/regulations/common-rule) [[ref-d28-d30-ohrp-common-rule]]. Privacy and transaction standards came with HIPAA in 1996 and the [HITECH Act](/regulations/hitech-act) in 2009. The Institute of Medicine's report *To Err Is Human* brought patient safety into policy at the turn of the century [[ref-d28-d30-iom-2000-to-err-is-human]]. The [21st Century Cures Act](/regulations/21st-century-cures-act) of 2016 addressed software, interoperability and [information blocking](/regulations/information-blocking). In the EU, the [GDPR](/regulations/gdpr), [MDR](/regulations/eu-mdr) and [IVDR](/regulations/eu-ivdr) replaced older directives, and the [AI Act](/regulations/eu-ai-act) was adopted in 2024 [[ref-d28-d30-eu-ai-act]]. International forums such as the [IMDRF](/regulations/imdrf) and ICH work to align national approaches [[ref-d28-d30-imdrf-samd]].

## Scientific and technical foundations

The central concept is the hierarchy of instruments:

| Instrument | Who issues it | Legal force | Examples |
|---|---|---|---|
| Statute | Legislature | Binding | HIPAA, HITECH Act, Cures Act; EU regulations such as the MDR and GDPR are directly applicable legislation |
| Regulation (rule) | Government agency under statutory authority | Binding | [HIPAA Privacy](/regulations/hipaa-privacy-rule) and [Security](/regulations/hipaa-security-rule) Rules, [QMSR](/regulations/fda-qmsr), [HTI-1](/regulations/onc-hti-1) |
| Guidance | Agency | Generally non-binding; shows current thinking | [FDA CDS guidance](/regulations/fda-cds-guidance), [PCCP guidance](/regulations/fda-pccp) |
| Consensus standard | Standards body | Voluntary unless incorporated, recognized or contracted | [ISO 13485](/regulations/iso-13485), [ISO 14971](/regulations/iso-14971), [IEC 62304](/regulations/iec-62304), [IEC 62366-1](/regulations/iec-62366-1), [IEC 60601](/regulations/iec-60601) |
| Voluntary framework | Agency or other body | Voluntary | [NIST CSF](/regulations/nist-csf), [NIST AI RMF](/regulations/nist-ai-rmf) |
| International forum output | Regulator groups | Not binding until adopted nationally | [IMDRF](/regulations/imdrf), [ICH E6](/regulations/ich-e6-gcp), [WHO guidance](/regulations/who-digital-health) |
| Accreditation or certification requirement | Private or public accreditor | Binding on those who seek the status | Hospital accreditation, health IT certification |
| Institutional policy | The organization | Binding internally | Access policies, AI use policy |

Boundaries blur: a regulation can incorporate a standard by reference, accreditation can be a route to meeting public payment conditions, and contracts can make a voluntary framework obligatory between parties. Other foundations are **risk-based regulation** (scrutiny proportional to potential harm), the **total product life cycle**, **quality management systems**, and **risk management** as a documented loop of hazard identification, estimation, control and monitoring.

## Problems addressed

Regulation responds to information asymmetry, safety externalities, privacy harms and financial conflicts of interest. Regulatory intelligence addresses the resulting practical problems: knowing which of thousands of requirements apply; overlapping federal, state and international rules; frequent change; ambiguous text; and the need to demonstrate compliance with evidence.

## How it works

{{diagram:regulatory-intelligence-cycle}}

1. **Scope.** Determine what the organization is (provider, payer, manufacturer, software developer, business associate) and what its products are intended to do, since intended use drives classification.
2. **Monitor.** Track official sources such as the Federal Register, agency guidance pages, standards revisions, enforcement actions and court decisions [[ref-d28-d30-federal-register]].
3. **Interpret and assess impact.** Identify the affected processes, products and deadlines.
4. **Map obligations to controls.** Record each requirement, its owner, the control that satisfies it and the evidence produced.
5. **Implement and train.**
6. **Verify.** Internal audit, monitoring and management review.
7. **Report.** Submit required notifications and data.
8. **Learn.** Feed incidents and surveillance findings back into risk management.

## Healthcare workflow

- **Privacy.** Covered entities and business associates apply the HIPAA rules through risk analysis, policies, training, access management and breach response [[ref-d28-d30-hhs-hipaa]] [[ref-d28-d30-ecfr-45-cfr-164]]; see [HIPAA compliance](/domains/healthcare-regulatory-intelligence/hipaa-compliance).
- **Medical devices.** Manufacturers classify the device, follow design controls under a quality system, seek marketing authorization where required, and maintain post-market surveillance [[ref-d28-d30-fda-device-regulation-overview]]; see the [medical device lifecycle](/workflows/medical-device-lifecycle) and [FDA regulatory intelligence](/domains/healthcare-regulatory-intelligence/fda-regulatory-intelligence).
- **Research ethics.** Human-subjects research is reviewed by [institutional review boards](/stakeholders/institutional-review-boards) under the Common Rule and, for regulated products, [FDA clinical trial requirements](/regulations/fda-clinical-trial-requirements) and good clinical practice; see the [clinical trial lifecycle](/workflows/clinical-trial-lifecycle).
- **Clinical quality.** Providers meet conditions for participating in public programmes, maintain accreditation and report quality measures [[ref-d28-d30-cms-quality-measures]].
- **AI transparency.** Developers and deployers document intended use, data, performance and limitations; see [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance).
- **Regulatory reporting and post-market surveillance.** Device manufacturers, importers and user facilities report certain adverse events [[ref-d28-d30-fda-mdr]]; drug safety is monitored through spontaneous reports and active surveillance of electronic data such as FDA's Sentinel system [[ref-d28-d30-fda-sentinel]]; see [pharmacovigilance](/domains/pharmaceutical-and-pharmacy-technology/pharmacovigilance) and [patient safety monitoring](/domains/healthcare-regulatory-intelligence/patient-safety-monitoring).

## Stakeholders

Regulators and policy bodies include [FDA](/stakeholders/fda), [HHS](/stakeholders/hhs) and its Office for Civil Rights and Office of Inspector General, [CMS](/stakeholders/cms), [ASTP/ONC](/stakeholders/astp-onc), [AHRQ](/stakeholders/ahrq), the [European Medicines Agency](/stakeholders/european-medicines-agency), [national and regional authorities](/stakeholders/national-and-regional-healthcare-authorities) and the [WHO](/stakeholders/world-health-organization). Regulated parties include [hospitals](/stakeholders/hospitals), [device](/stakeholders/medical-device-manufacturers) and [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) and [AI developers](/stakeholders/healthcare-ai-startups). Within organizations, compliance officers, regulatory affairs, quality, privacy, legal, internal audit and clinical leaders share the work.

## Data inputs and outputs

Inputs: legal and guidance texts, standards, enforcement records, product and process documentation, audit logs, incident and complaint data, adverse-event databases. Outputs: obligation registers, gap assessments, policies, technical files and submissions, audit reports, regulatory reports and corrective-action records.

## Algorithms and AI applications

[Natural language processing](/technologies/natural-language-processing) classifies and compares regulatory texts and detects changes between versions. [Retrieval-augmented generation](/technologies/retrieval-augmented-generation) with [large language models](/technologies/large-language-models) is being explored for question answering over regulations and for drafting impact assessments; outputs can be wrong or outdated and need expert verification with citations to primary sources. [Knowledge graphs](/technologies/knowledge-graphs) link obligations, controls, systems and evidence. In surveillance, disproportionality statistics and [Bayesian models](/technologies/bayesian-modeling) screen adverse-event reports for signals, and [causal inference](/technologies/causal-inference) methods are applied to real-world data; a statistical signal is a hypothesis, not proof of causation.

## Software architecture

Governance, risk and compliance platforms hold the obligation-control-evidence model; quality management systems manage documents, training, complaints and corrective actions; regulatory information management systems track product registrations and submissions; audit-log pipelines and safety-event reporting systems supply monitoring data.

## Interoperability standards

Regulations often name standards: US health IT certification references [HL7 FHIR](/standards/hl7-fhir), [SMART on FHIR](/standards/smart-on-fhir) and [USCDI](/standards/uscdi); HIPAA administrative simplification adopts transaction and code-set standards such as [X12 837](/standards/x12-837) and [ICD-10-CM](/standards/icd-10-cm) (see [CMS administrative simplification](/regulations/cms-administrative-simplification)); regulatory submissions for trials use [CDISC](/standards/cdisc) formats. Whether a given version is mandated depends on the specific rule.

## Representative companies and institutions

Representative, non-exhaustive examples: [Veeva Systems](/companies/veeva-systems) and [IQVIA](/companies/iqvia) provide regulatory and safety software or services to life-sciences companies; [Censinet](/companies/censinet) addresses healthcare third-party risk; [Cotiviti](/companies/cotiviti) works in payment accuracy. Standards bodies such as ISO, IEC and HL7, and agencies listed above, are the primary institutional sources.

## Public datasets

Public regulatory data include [openFDA](/data-sources) adverse-event, recall and labelling data, FDA device databases and its list of AI-enabled devices, ClinicalTrials.gov, AHRQ quality data and CMS open data. The Federal Register and the electronic Code of Federal Regulations are freely accessible.

## Regulatory considerations

Jurisdiction matters. US federal law coexists with state law, which may be stricter. EU regulations apply across member states alongside national rules, with the [European Health Data Space](/regulations/ehds) adding health-data-specific provisions. Many rules have staged compliance dates, and proposals may differ from final rules, so statements here are "as of" the mid-2020s and should be checked against current sources.

## Privacy and cybersecurity risks

Compliance evidence, audit logs and safety reports contain sensitive information. Security obligations appear in privacy law, device law ([FDA device cybersecurity](/regulations/fda-device-cybersecurity)) and standards ([IEC 81001-5-1](/regulations/iec-81001-5-1), [ISO/IEC 27001](/regulations/iso-27001)); see [healthcare cybersecurity](/domains/healthcare-cybersecurity).

## Limitations

Compliance is a floor, not proof of safety or quality. Rules lag technology. Guidance can change. Automated tools cannot settle questions of legal interpretation. This article simplifies and omits many instruments, including most state and national laws.

## Implementation challenges

Fragmented ownership across departments, conflicting requirements across jurisdictions, documentation burden on clinicians, small organizations without specialist staff, and difficulty measuring whether controls work rather than merely exist.

## Economic and business considerations

Compliance is a significant fixed cost that favours scale, and regulatory pathways shape product strategy and time to market. Non-compliance risks penalties, exclusion from public programmes, litigation and reputational damage; the HHS Office of Inspector General describes the elements of an effective compliance programme in voluntary guidance [[ref-d28-d30-oig-compliance-guidance]]. Regulatory clarity can also enable markets by giving buyers confidence.

## Research opportunities and future developments

Machine-readable regulation; rigorous evaluation of AI tools for regulatory text; governance for adaptive and generative AI, where FDA, health IT rules and frameworks such as the NIST AI RMF are evolving [[ref-d28-d30-fda-ai-samd]] [[ref-d28-d30-astp-hti-1]] [[ref-d28-d30-nist-ai-rmf]]; better harm detection, given evidence that common methods miss most adverse events [[ref-d28-d30-classen-2011-trigger-tool]]; and international regulatory reliance.

## Practical example

Hypothetical example: the fictional start-up "Auralis Health" builds software that analyses heart-rhythm recordings and plans to sell it to US hospitals. Its regulatory lead works through the layers. Statute and regulation: the intended use makes the software a medical device, so FDA requirements apply, and because it will handle patient data for hospitals it will be a business associate under HIPAA. Guidance: the team reads FDA guidance on software and on predetermined change control plans. Standards: it adopts ISO 13485, ISO 14971 and IEC 62304 to structure its quality system. Voluntary framework: it uses the NIST AI RMF to organize bias and monitoring work. Institutional policy: each customer hospital's AI committee has its own review form. The lead records every obligation, owner and evidence item in a register and sets alerts for changes to the relevant rules. All details are synthetic, and nothing here is legal advice.

## Sections not applicable

- **Hardware and physical infrastructure**: regulatory intelligence is an information and governance discipline with no distinctive hardware; device hardware rules are covered under [medical devices](/domains/medical-devices).
