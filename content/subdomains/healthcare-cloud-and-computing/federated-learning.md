---
id: d20-s5
summary: Federated learning trains a shared machine learning model across multiple institutions or devices by exchanging model updates instead of patient data, often combined with further privacy-preserving techniques.
technologyIds: [tech-federated-learning, tech-privacy-preserving-computation, tech-deep-learning, tech-machine-learning]
relatedSubdomainIds: [d20-s2, d20-s4, d18-s5, d06-s1, d05-s4, d29-s4, d30-s3]
keyTerms:
  - term: Federated averaging
    definition: An algorithm in which participating sites train a model locally for several steps and a coordinator combines their parameters by weighted average to form the next global model.
  - term: Differential privacy
    definition: A mathematical guarantee that the output of a computation changes very little whether or not any one individual's data are included, achieved by adding calibrated noise.
  - term: Secure aggregation
    definition: A cryptographic protocol that lets a coordinator compute the sum of participants' model updates without being able to see any individual participant's update.
  - term: Non-IID data
    definition: Data that are not independent and identically distributed across participants, for example because hospitals differ in patient mix, equipment and coding practice.
  - term: Homomorphic encryption
    definition: A form of encryption that permits certain computations to be carried out directly on encrypted data, producing an encrypted result that only the key holder can read.
referenceIds:
  - ref-d19-d21-mcmahan-2017-fedavg
  - ref-d19-d21-rieke-2020-federated-learning
  - ref-d19-d21-sheller-2020-federated-medicine
  - ref-d19-d21-dayan-2021-exam-federated
reviewStatus: ai-drafted-unreviewed
---
## Overview

Clinical machine learning models generalise better when trained on data from many institutions, but pooling patient data is constrained by privacy law, contracts, institutional policy and the practical difficulty of moving large datasets. Federated learning addresses this by moving the model to the data. Each participant trains locally, and only model parameters or updates leave the site [[ref-d19-d21-rieke-2020-federated-learning]]. It is one of several approaches grouped under [privacy-preserving computation](/technologies/privacy-preserving-computation); see also the technology entry on [federated learning](/technologies/federated-learning).

## Plain-language explanation

Imagine several hospitals want to write a shared guide to recognising a disease, but none may show its patient files to the others. Instead, each hospital studies its own files and writes down what it learned as a set of adjustments to a draft guide. A coordinator blends everyone's adjustments into an improved draft and sends it back. After many rounds, the guide reflects the experience of all the hospitals, although no patient file ever left its home.

## How it works

The standard algorithm is federated averaging [[ref-d19-d21-mcmahan-2017-fedavg]].

1. A coordinating server sends the current global model to the participating sites.
2. Each site trains the model on its local data for a number of steps.
3. Each site returns its updated parameters, or the difference from the starting point.
4. The server averages the updates, usually weighted by the number of local examples, to form a new global model.
5. The cycle repeats until performance stabilises.

Healthcare deployments are usually *cross-silo*: a modest number of institutions, each with substantial data and reliable servers. This contrasts with *cross-device* settings involving very large numbers of phones or wearables, which connect to the topics in [edge computing](/domains/healthcare-cloud-and-computing/edge-computing). Variants remove the central server by having sites exchange models directly.

Sharing updates instead of records lowers exposure but is not a privacy guarantee, because parameters can reveal information about training examples. Additional protections are layered on. Differential privacy clips and adds noise to updates, bounding what can be inferred about any individual at some cost in accuracy. Secure aggregation hides individual updates from the server. Homomorphic encryption and trusted execution environments protect computation itself.

## Workflow and stakeholders

A federation is as much an organisational project as a technical one. Participants, typically [academic medical centers](/stakeholders/academic-medical-centers) and [hospitals](/stakeholders/hospitals), sometimes with [medical device manufacturers](/stakeholders/medical-device-manufacturers) or [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers), agree on a governance framework covering purpose, ownership of the resulting model, publication and liability. Each site obtains ethical and privacy approval, extracts and harmonises data to a common definition, installs the federation software on local hardware and designates staff to monitor training. A coordinating organisation operates the server and evaluates the model.

## Data, algorithms and AI

The main technical obstacle is heterogeneity. Hospitals differ in patient populations, scanners, laboratory methods, documentation habits and label quality, so local datasets are non-IID. Local training then pulls the model in different directions, and simple averaging converges slowly or to a poorer solution. Mitigations include limiting local steps, adding terms that keep local models close to the global one, normalising site-specific statistics separately, and personalising the final model for each site. Harmonising inputs to shared standards such as [DICOM](/standards/dicom), [HL7 FHIR](/standards/hl7-fhir) or the [OMOP Common Data Model](/standards/omop-cdm) reduces avoidable differences.

Published studies indicate what is feasible. A study of brain tumour segmentation reported that a federated model across ten institutions reached nearly the quality of one trained on pooled data [[ref-d19-d21-sheller-2020-federated-medicine]]. A consortium of twenty institutes trained a model from chest radiographs and clinical variables to predict oxygen needs in patients with COVID-19 [[ref-d19-d21-dayan-2021-exam-federated]]. These are research demonstrations; they do not establish that federated models improve patient outcomes in routine care.

## Regulation, privacy and risk

Whether model updates count as personal data depends on jurisdiction and circumstances, and remains unsettled in places. Under [GDPR](/regulations/gdpr) and the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule), each site continues to process patient data locally and needs a lawful basis for doing so. Security risks include a participant submitting manipulated updates to degrade or backdoor the model, and attempts to reconstruct training data from updates. A model intended for clinical use is evaluated under the same device and governance expectations as any other, discussed under [clinical AI governance](/domains/healthcare-regulatory-intelligence/clinical-ai-governance).

## Limitations and challenges

Federated learning does not fix poor or inconsistent data; it makes such problems harder to see because no one can inspect all the data together. Debugging and bias auditing are constrained. Every site needs adequate compute, often GPUs, and local engineering effort. Sites with little data may contribute and benefit unequally, raising questions about incentives. Alternatives such as centralised de-identified datasets, [synthetic healthcare data](/domains/healthcare-data-engineering/synthetic-healthcare-data) or trusted research environments may be simpler for some purposes.

## Research directions

Open problems include robust aggregation under heterogeneity, meaningful privacy accounting, fair attribution of each participant's contribution, federated evaluation and monitoring after deployment, and federated fine-tuning of large foundation models.

## Practical example

Hypothetical example: five fictional hospitals collaborate on a model that flags a finding on chest radiographs. Each installs a training node behind its firewall and maps its images and labels to an agreed format. Over forty rounds the coordinator averages updates protected by secure aggregation. The global model is then tested at each site on held-out local data and at a sixth hospital that did not participate. Performance is lower at the hospital using a different scanner type, prompting a review of pre-processing before any further use.
