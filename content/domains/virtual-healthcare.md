---
id: d10
referenceIds:
  - ref-d10-d12-dorsey-2016-telehealth
  - ref-d10-d12-hhs-telehealth
  - ref-d10-d12-hhs-telehealth-licensure
  - ref-d10-d12-cms-telehealth
  - ref-d10-d12-cms-hospital-at-home
  - ref-d10-d12-fda-general-wellness
  - ref-d10-d12-fda-device-software-functions
  - ref-d10-d12-imdrf-samd-risk-framework
  - ref-d10-d12-semigran-2015-symptom-checkers
  - ref-d10-d12-fda-reset-de-novo-2017
  - ref-d10-d12-who-digital-interventions-2019
---
## Executive summary

Virtual healthcare is the delivery of clinical services when patient and clinician are not in the same room. It spans live video and telephone visits ([telemedicine](/domains/virtual-healthcare/telemedicine)), clinician-to-clinician [remote consultations](/domains/virtual-healthcare/remote-consultations), asynchronous "store-and-forward" care, [virtual nursing](/domains/virtual-healthcare/virtual-nursing) inside hospitals, hospital-level treatment at home, software-based [symptom assessment](/domains/virtual-healthcare/symptom-assessment) and remote triage, and [digital therapeutics](/domains/virtual-healthcare/digital-therapeutics). The domain is defined less by a technology than by a change of *place* and *timing*: care is decoupled from the clinic and, in asynchronous models, from the appointment slot.

A recurring source of confusion is that three legally and clinically different things all appear as "health apps": general wellness products, clinical services delivered through software, and regulated medical software. This article treats that distinction as central.

## Plain-language explanation

Virtual care offers three ways of getting help without travelling: talking to a clinician live by video or phone; sending information — a photo of a rash, a blood pressure log — and getting a reply later; or using software that itself does part of the job, such as asking about symptoms and suggesting how urgently to seek care.

Not everything on a phone that mentions health is medical care. A step counter or meditation app is a *wellness* product: it encourages healthy habits and makes no promise about disease. A video visit is a *clinical service*: a licensed professional is responsible for the advice, and the app is just the room where it happens. An app that analyses your data to diagnose or treat a condition is *medical software*, and in most countries it must meet medical device rules before it is sold.

## Historical development

Telephone advice is as old as the telephone, and closed-circuit television links for psychiatry and remote clinics were trialled from the 1950s and 1960s. For decades adoption stayed modest, held back by equipment cost, payment rules and licensing; a 2016 review described a shift from hospital-based links toward the home and mobile devices [[ref-d10-d12-dorsey-2016-telehealth]].

The COVID-19 pandemic was the inflection point. In the United States, emergency waivers in 2020 relaxed Medicare's geographic and originating-site restrictions, permitted audio-only visits and eased enforcement of some privacy requirements; several of those flexibilities were later extended on a temporary basis and their long-term status has been repeatedly revisited by Congress [[ref-d10-d12-cms-telehealth]]. In the same period the Centers for Medicare & Medicaid Services (CMS) created the Acute Hospital Care at Home waiver, allowing approved hospitals to deliver inpatient-level care in patients' homes [[ref-d10-d12-cms-hospital-at-home]].

## Scientific and technical foundations

Virtual care rests on four technical pillars:

1. **Real-time media transport.** Video visits typically use WebRTC, which negotiates a peer or relayed connection, encrypts media in transit and adapts bitrate to network conditions.
2. **Structured data capture.** Asynchronous care depends on adaptive questionnaires, image capture with quality checks, and device readings from [wearables and remote monitoring](/domains/wearables-and-remote-monitoring).
3. **Clinical reasoning software.** Triage protocols, probabilistic models and, increasingly, [large language models](/technologies/large-language-models) convert patient-reported information into an urgency level or a draft assessment (see [clinical decision support](/domains/clinical-decision-support)).
4. **Behavioural science.** Digital therapeutics encode interventions such as cognitive behavioural therapy into software, with engagement design standing in for the therapist's schedule.

## Problems addressed

- **Access** — rural patients, people with limited mobility, and specialties in short supply.
- **Time-critical expertise** — one stroke neurologist or intensivist can support several hospitals (see [emergency and critical care technology](/domains/emergency-and-critical-care-technology)).
- **Capacity** — moving low-acuity demand out of emergency departments and documentation tasks off bedside nurses.
- **Continuity** — frequent, short contacts for chronic disease and mental health.

## How it works

Virtual care is usually described by modality:

| Modality | Timing | Typical use |
|---|---|---|
| Synchronous video or audio visit | Live | Primary care, behavioural health, follow-up |
| Asynchronous (store-and-forward) | Delayed | Dermatology images, retinal photos, e-visits, e-consults |
| Remote patient monitoring | Continuous or daily | Hypertension, heart failure, diabetes |
| Remote triage and symptom assessment | On demand | Deciding self-care, routine visit or emergency |
| Home-based acute care | Continuous | Hospital-level care at home with daily clinician contact |
| Software as treatment | Self-paced | Digital therapeutics for insomnia, substance use, chronic pain |

### Wellness apps, clinical services and regulated medical software

These three categories differ in who is accountable and which rules apply.

- **General wellness applications** are intended only to maintain or encourage general health (activity, sleep, stress, weight management) and pose low risk. Under US Food and Drug Administration (FDA) policy, the agency does not intend to examine low-risk general wellness products for compliance with device requirements [[ref-d10-d12-fda-general-wellness]]. Wellness products are still subject to consumer-protection and privacy law. See [consumer and preventive health](/domains/consumer-and-preventive-health).
- **Clinical services** are the practice of medicine or nursing delivered at a distance. The regulated party is the *professional and the organization*: licensure, standard of care, prescribing rules, documentation and payer requirements apply. The video platform is a communication tool, not a medical device.
- **Regulated medical software** is software whose intended use is to diagnose, treat, mitigate or prevent disease. When it runs independently of a hardware device it is called [Software as a Medical Device (SaMD)](/regulations/samd). The International Medical Device Regulators Forum (IMDRF) grades SaMD by the significance of the information it provides (inform, drive, or treat/diagnose) and the seriousness of the healthcare situation [[ref-d10-d12-imdrf-samd-risk-framework]]. FDA focuses oversight on software functions that are devices and whose malfunction could pose a risk to patients, and exercises enforcement discretion for some lower-risk functions [[ref-d10-d12-fda-device-software-functions]].

The category depends on *intended use and claims*, not on the code. The same heart-rate algorithm can sit in a wellness tracker ("see your resting heart rate") or a regulated device ("detects atrial fibrillation"). A single product can also combine all three: a wellness coaching feature, a telehealth visit, and a regulated dosing calculator.

## Healthcare workflow

A typical video visit mirrors the in-person [patient care journey](/workflows/patient-care-journey): scheduling and eligibility check, digital intake and consent, a virtual waiting room, the encounter, documentation in the [electronic health record](/domains/electronic-health-records), orders and [electronic prescriptions](/workflows/electronic-prescription-lifecycle), then coding and billing through the [revenue cycle](/domains/revenue-cycle-management). The distinctive steps are identity and location verification (location determines which license and emergency services apply), a technical check, and an escalation path when in-person examination is needed.

{{diagram:video-visit-workflow}}

## Stakeholders

[Patients and caregivers](/stakeholders/patients-and-caregivers) gain convenience but need connectivity and digital literacy. [Physicians](/stakeholders/physicians) and [nurses](/stakeholders/nurses) deliver the service; [hospitals](/stakeholders/hospitals) and [primary care clinics](/stakeholders/primary-care-clinics) run hybrid models; [digital health companies](/stakeholders/digital-health-companies) supply platforms and, sometimes, their own clinician networks. [Commercial insurers](/stakeholders/commercial-insurers), [employers](/stakeholders/employers) and [government insurance programs](/stakeholders/government-insurance-programs) decide what is paid for; the [FDA](/stakeholders/fda) regulates the device-software portion.

## Data inputs and outputs

Inputs include audio and video streams, patient-reported symptoms, photographs, home device readings and prior records. Outputs are encounter notes, orders, prescriptions, referrals, triage dispositions and claims.

## Algorithms and AI applications

- **Triage and symptom assessment** using rule-based protocols, Bayesian models or [natural language processing](/technologies/natural-language-processing). An audit of 23 online symptom checkers using standardized vignettes found the correct diagnosis listed first in about a third of evaluations and appropriate triage advice in 57% (published 2015), illustrating why such tools need independent evaluation [[ref-d10-d12-semigran-2015-symptom-checkers]].
- **Ambient documentation** of virtual visits (see [ambient AI scribes](/domains/clinical-documentation/ambient-ai-scribes)).
- **Image quality and pre-read** models for store-and-forward dermatology and ophthalmology (see [ophthalmology AI](/domains/specialty-medicine/ophthalmology-ai)).
- **Conversational agents** for intake, navigation and follow-up — not yet established as clinically validated for autonomous advice.

## Software architecture

A platform typically combines scheduling and queueing, signalling and media-relay servers for video, a clinical front end, and e-prescribing and payment connectors. Embedding the visit inside the clinician's EHR through [SMART on FHIR](/standards/smart-on-fhir) avoids a second login and a second record. Multi-tenant platforms rely on [healthcare cloud platforms](/domains/healthcare-cloud-and-computing/healthcare-cloud-platforms).

## Hardware and physical infrastructure

Consumer visits need only a smartphone and broadband, which makes connectivity a determinant of access (see [infrastructure](/infrastructure)). Institutional telemedicine adds camera carts, connected stethoscopes and otoscopes, in-room systems for virtual nursing, and home device kits for hospital-at-home.

## Interoperability standards

[HL7 FHIR](/standards/hl7-fhir) resources such as Appointment, Encounter, Observation and QuestionnaireResponse carry scheduling, visit and patient-reported data; [C-CDA](/standards/c-cda) documents and [health information exchanges](/domains/healthcare-interoperability/health-information-exchanges) share visit summaries with the patient's other clinicians; [NCPDP SCRIPT](/standards/ncpdp-script) carries prescriptions; [SNOMED CT](/standards/snomed-ct) and [ICD-10-CM](/standards/icd-10-cm) encode findings and diagnoses.

## Representative companies and institutions

Representative examples (not endorsements) include telehealth platform and service companies such as [Teladoc Health](/companies/teladoc-health), [Amwell](/companies/amwell) and [Included Health](/companies/included-health); behavioural health providers such as [Talkspace](/companies/talkspace) and [Lyra Health](/companies/lyra-health); digital chronic-condition and musculoskeletal programmes such as [Omada Health](/companies/omada-health), [Hinge Health](/companies/hinge-health) and [Sword Health](/companies/sword-health); and EHR vendors such as [Epic Systems](/companies/epic-systems) that embed video visits. Health systems including [Mayo Clinic](/companies/mayo-clinic) and [Kaiser Permanente](/companies/kaiser-permanente) operate large internal programmes.

## Regulatory considerations

Rules attach to the service, the software and the data, and differ by jurisdiction.

- **Service (US-specific):** clinicians generally must be licensed in the state where the patient is located; interstate compacts ease but do not remove this requirement [[ref-d10-d12-hhs-telehealth-licensure]]. Remote prescribing of controlled substances is governed by federal law and Drug Enforcement Administration rules whose telemedicine provisions have been under temporary flexibilities and revision since 2020. Payment rules vary by payer and state [[ref-d10-d12-hhs-telehealth]].
- **Software:** device-software functions fall under [FDA medical device oversight](/regulations/fda-medical-device-oversight); some decision-support functions are excluded by statute (see [FDA CDS guidance](/regulations/fda-cds-guidance)). In the European Union, the [Medical Device Regulation](/regulations/eu-mdr) classifies much diagnostic and therapeutic decision software as class IIa or higher.
- **Guidance:** the World Health Organization recommends telemedicine as a complement to, not a replacement for, in-person services, under specified conditions [[ref-d10-d12-who-digital-interventions-2019]].

## Privacy and cybersecurity risks

In the United States, telehealth delivered by covered entities falls under the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) and [Security Rule](/regulations/hipaa-security-rule); many consumer wellness apps are *not* covered by HIPAA at all, so their data handling depends on consumer-protection law and the app's own terms. In the EU, [GDPR](/regulations/gdpr) treats health data as a special category. Risks include third-party tracking code in health apps, recordings, shared home devices, impersonation and account takeover. Defensive measures are covered in [patient data protection](/domains/healthcare-cybersecurity/patient-data-protection).

## Limitations

The physical examination is reduced to what a camera, microphone, self-report and peripherals can convey. Evidence is strong for some uses (for example, telestroke and remote behavioural health) and thin for others. Access gains are uneven: people without broadband, private space, language-concordant services or digital skills may be left behind. One-off visits with stand-alone providers may never reach the patient's primary record, undermining continuity.

## Implementation challenges

Scheduling hybrid clinics, licensing and credentialing across sites, EHR integration, interpreter access, patient technical support, and clear criteria for converting a virtual visit to in-person.

## Economic and business considerations

Business models include fee-for-service visits, per-member-per-month contracts with employers and health plans, direct-to-consumer cash payment, platform licensing, and prescription or subscription digital therapeutics. Whether virtual care substitutes for in-person care or adds new utilization is the central economic question for payers. Capitated and value-based arrangements (see [economics](/economics)) give providers clearer incentives to use lower-cost virtual contacts.

## Research opportunities and future developments

Open questions include outcomes of virtual-first primary care, safe use of generative AI in patient-facing triage, validated remote examination tools, hospital-at-home patient selection, and equity-aware design. The first prescription digital therapeutic to receive FDA marketing authorization, for substance use disorder, was authorized through the De Novo pathway in 2017 [[ref-d10-d12-fda-reset-de-novo-2017]]; durable evidence and payment models are still developing.

## Practical example

Hypothetical example: "Maria", a synthetic 58-year-old in a rural county, wakes with a painful rash on one side of her torso. Her health plan's app first offers a symptom assessment; based on her answers it suggests a same-day virtual visit rather than emergency care. She uploads two photographs and joins a video visit. The nurse practitioner confirms Maria's location, reviews her medication list, examines the rash on camera, and sends an electronic prescription to her local pharmacy. The same app also contains a sleep-coaching module — a reminder that one product can mix wellness content, a clinical service and regulated software.

## Sections not applicable

- Public datasets: no widely used open dataset of virtual-care encounters exists; research relies on claims data and institutional records (see [data sources](/data-sources)).
