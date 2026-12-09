---
id: d28-s1
summary: Senior care technology is the set of sensing, communication, mobility and safety tools designed to help older adults stay safe, independent and connected, whether at home or in a care community.
technologyIds: [tech-anomaly-detection, tech-medical-signal-processing, tech-edge-ai, tech-computer-vision, tech-robotics, tech-machine-learning]
relatedSubdomainIds: [d28-s2, d28-s3, d28-s5, d13-s5, d13-s1, d12-s5, d10-s1, d25-s3, d27-s4]
keyTerms:
  - term: Aging in place
    definition: Remaining in one's own home and community safely and independently as one grows older, rather than moving to an institution.
  - term: Personal emergency response system (PERS)
    definition: A wearable button or automatic detector linked to a call centre or family contact so that an older person can summon help after a fall or other emergency.
  - term: Passive monitoring
    definition: Sensing of activity, movement or physiology that needs no action from the monitored person, for example motion sensors or a bed sensor.
  - term: Geriatric syndrome
    definition: A common health problem of older age, such as falls, delirium or incontinence, that has several interacting causes rather than a single disease.
  - term: Assistive technology
    definition: Any device or software that maintains or improves the functioning of a person with a disability or age-related limitation, from grab bars to screen readers.
referenceIds:
  - ref-d28-d30-who-ageing-health
  - ref-d28-d30-katz-1963-adl
  - ref-d28-d30-lawton-1969-iadl
  - ref-d28-d30-fried-2001-frailty
  - ref-d28-d30-cdc-steadi
  - ref-d28-d30-who-icf
reviewStatus: ai-drafted-unreviewed
---
## Overview

Senior care technology, sometimes called "agetech" or gerontechnology, spans products that compensate for age-related loss of function, detect emergencies, track gradual change and reduce isolation. It overlaps with [wearables and remote monitoring](/domains/wearables-and-remote-monitoring) and [consumer health](/domains/consumer-and-preventive-health), but is distinguished by its users: people who may have impaired vision, hearing, dexterity, memory or mobility, and the relatives and professionals who support them. The WHO expects the share of the world's population aged 60 and over to keep rising for decades, which enlarges both the need and the shortage of people available to give care [[ref-d28-d30-who-ageing-health]].

## Plain-language explanation

Think of the things that make living alone risky at 85: falling with nobody around, forgetting medicines, not eating properly, getting lost, becoming lonely. Senior care technology tries to reduce each risk without taking away independence. A pendant or watch can call for help after a fall. A pill dispenser can beep and unlock the right dose. Sensors can notice that the kettle has not been used today. A simplified tablet can make video calls with one touch. Walkers, stairlifts and powered wheelchairs keep people moving.

## How it works

Most systems follow a sense, interpret, act loop:

1. **Sense.** Wearable accelerometers, pressure mats, door contacts, passive infrared motion sensors, radar, or depth cameras capture movement and routine.
2. **Interpret.** [Signal processing](/technologies/medical-signal-processing) and classifiers distinguish a fall from sitting down hard, or learn a person's usual daily rhythm and flag departures from it using [anomaly detection](/technologies/anomaly-detection).
3. **Act.** An alert is routed to a call centre, relative or nurse, who checks on the person and escalates if needed.

Function is described using two long-standing scales: basic activities of daily living [[ref-d28-d30-katz-1963-adl]] and instrumental activities such as managing medications and money [[ref-d28-d30-lawton-1969-iadl]]. Many products aim to infer these indirectly, for example estimating toileting frequency or gait speed, because slow gait and low activity are components of the frailty phenotype [[ref-d28-d30-fried-2001-frailty]].

## Workflow and stakeholders

A family or care provider selects and installs the equipment; an older adult consents (or a surrogate does); a monitoring service or [caregiver](/stakeholders/patients-and-caregivers) receives alerts; and, where the product is part of a clinical programme, a [nurse](/stakeholders/nurses) reviews trends and adjusts the care plan. Fall-risk screening and intervention in clinics follows structured approaches such as the CDC's STEADI initiative, which technology can support but not replace [[ref-d28-d30-cdc-steadi]].

## Data, algorithms and AI

[Fall detection](/domains/wearables-and-remote-monitoring/fall-detection) models are trained mostly on simulated falls by younger volunteers, because real falls by older people are rare and hard to capture; this limits how well reported accuracy transfers to real use. Behavioural baselining uses unsupervised or semi-supervised models on per-person [time series](/technologies/time-series-forecasting). [Computer vision](/technologies/computer-vision) and radar approaches often process data on the device ([edge AI](/technologies/edge-ai)) and transmit only events or stick-figure representations to limit privacy exposure. Voice assistants and conversational agents are being studied for reminders and companionship; evidence of sustained benefit is still emerging.

## Standards and infrastructure

Device data may reach clinical systems through [HL7 FHIR](/standards/hl7-fhir) Observation resources, but many consumer products use proprietary cloud interfaces. Reliability depends on home broadband or cellular coverage, battery life and power; see [/infrastructure](/infrastructure). Accessibility guidelines for larger text, high contrast and hearing-aid compatibility matter as much as data standards.

## Regulation, privacy and risk

Whether a product is a regulated medical device depends on its intended use: a pendant that calls for help is treated differently from software that claims to diagnose a condition (see [FDA medical device oversight](/regulations/fda-medical-device-oversight)). Products sold directly to consumers may not be covered by the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule). Ethical concerns include surveillance without meaningful consent, loss of dignity, and families using monitoring to override an older person's choices.

## Limitations and challenges

- False alarms cause alert fatigue; missed events cause false reassurance.
- Wearables only work when worn and charged; many falls happen at night or in the bathroom.
- Detection is not prevention, and help may still be far away.
- Abandonment is common when devices are stigmatizing or hard to use.

## Economics and adoption

Many products are bought out of pocket by families. Coverage by public and private insurers varies by country and plan; in the US some remote monitoring services are billable under Medicare when clinical criteria are met, while most safety devices are not. Senior-living operators buy systems as part of their service offering.

## Research directions

Priorities include real-world fall datasets, gait and activity markers of early cognitive or functional decline, [assistive robotics](/domains/medical-robotics/assistive-robotics) for lifting and mobility, and trials that measure outcomes people care about, such as time spent at home, rather than detection accuracy alone. The ICF's emphasis on environment suggests evaluating home modification and technology together [[ref-d28-d30-who-icf]].

## Practical example

Hypothetical example: "Mr. B", an invented 79-year-old living alone, has motion sensors in four rooms and wears a fall-detecting watch. Over two weeks the system notes shorter kitchen visits and more night-time bathroom trips than his baseline and sends a non-urgent summary to his niece and his clinic nurse. The nurse phones, learns he has been feeling dizzy, and books a medication review. No emergency occurred; the value lay in noticing a slow change. All details are synthetic.
