---
id: d18-s4
summary: Patient identity resolution determines which records across registration systems, organizations and datasets refer to the same person, using deterministic, probabilistic and referential matching, and manages the duplicates and overlays that result from errors.
technologyIds: [tech-machine-learning, tech-bayesian-modeling, tech-privacy-preserving-computation, tech-distributed-systems]
relatedSubdomainIds: [d17-s3, d17-s5, d16-s5, d18-s1, d18-s3, d18-s5, d29-s4, d24-s1, d05-s4]
keyTerms:
  - term: Record linkage
    definition: The task of identifying records in one or more datasets that refer to the same real-world entity when no reliable shared unique identifier is available.
  - term: Blocking
    definition: A technique that limits comparisons in record linkage to pairs of records sharing some key, such as the same birth year and name initial, so that not every record is compared with every other.
  - term: Overlay
    definition: A patient identity error in which information about two different people is recorded under one identifier, mixing their clinical data in a single chart.
  - term: Duplicate record
    definition: A patient identity error in which one person has two or more separate records in the same system, so that their clinical history is split and may be incomplete in each.
  - term: Privacy-preserving record linkage
    definition: Methods that link records across organizations using irreversibly transformed identifiers, such as keyed hashes or tokens, so that datasets can be joined without exchanging names or other direct identifiers.
referenceIds:
  - ref-d16-d18-fellegi-sunter-1969
  - ref-d16-d18-ihe-profiles
  - ref-d16-d18-onc-tefca
  - ref-d16-d18-hhs-deidentification
  - ref-d16-d18-nist-800-63
reviewStatus: ai-drafted-unreviewed
---
## Overview

Every clinical data flow assumes that data are attached to the right person. In countries or systems with a universal health identifier, that assumption is supported by a number. In the United States there is no national patient identifier, and federal appropriations language has for many years barred the Department of Health and Human Services from spending funds to adopt one, so identity is inferred from demographic attributes. Identity resolution, also called patient matching, is the process and technology for doing that. It underlies the master patient index (MPI) inside an organization and patient discovery across [health information exchanges](/domains/healthcare-interoperability/health-information-exchanges).

## Plain-language explanation

Suppose one clinic has "Alex Q. Testpatient, born 1 January 1980, 12 Elm Street" and another has "Alexander Testpatient, 01/01/1980, 12 Elm St Apt 2". A person can see that these are probably the same individual. Identity resolution teaches a computer to make that judgement, millions of times, and to know when it is not sure enough and should ask a human.

## How it works

1. **Standardize.** Names are parsed and case-folded, addresses are normalized, dates and phone numbers are put in one format, and placeholder values (such as a default birth date or "Baby Boy") are detected.
2. **Block.** Candidate pairs are restricted to records that share a blocking key, since comparing every pair is infeasible at scale.
3. **Compare.** Each field pair is scored, exactly or with approximate string measures such as edit distance, Jaro–Winkler similarity or phonetic codes that tolerate spelling variation.
4. **Decide.**
   - *Deterministic* matching declares a match when specified fields agree exactly. It is transparent but brittle to typing errors.
   - *Probabilistic* matching follows the Fellegi–Sunter model. For each field, an m-probability (agreement given a true match) and a u-probability (agreement given a non-match) yield an agreement weight of log(m/u) and a disagreement weight of log((1−m)/(1−u)). Summed weights are compared with two thresholds: above the upper, link; below the lower, do not link; in between, send to clerical review [[ref-d16-d18-fellegi-sunter-1969]]. Agreement on a rare surname therefore counts for more than agreement on sex.
   - *Referential* matching compares each record with an external reference database of identities and address histories, which can connect records that share no current demographics.
   - *Machine-learning* classifiers trained on labelled pairs are also used.
5. **Link and survive.** Matched records receive a common enterprise identifier; source identifiers are retained as cross-references. Links should be reversible, because some will prove wrong.

## Workflow and stakeholders

Identity quality starts at registration, where staff search before creating a record and capture demographics consistently. Health information management teams work queues of potential duplicates, merge confirmed ones and investigate overlays. Interface and [API infrastructure](/domains/healthcare-interoperability/healthcare-api-infrastructure) teams run the MPI. Patients are affected directly: a duplicate can hide an allergy, and an overlay can expose another person's information.

## Data, algorithms and AI

Evaluation uses a manually adjudicated sample to estimate precision (the fraction of declared links that are correct) and recall (the fraction of true links found). The two trade off through the thresholds, and their clinical costs differ: false links are generally treated as more dangerous than missed ones, so thresholds are set conservatively. [Machine learning](/technologies/machine-learning) and [Bayesian modeling](/technologies/bayesian-modeling) extend the classical model, for example by estimating m and u from the data without labels.

## Standards and infrastructure

IHE profiles define transactions for patient identifier cross-referencing, demographics query and cross-community patient discovery [[ref-d16-d18-ihe-profiles]], and [HL7 FHIR](/domains/healthcare-interoperability/hl7-fhir) defines a Patient `$match` operation. In [HL7 v2](/domains/healthcare-interoperability/hl7-v2), merges are communicated by ADT merge events so that downstream systems stay consistent. Nationwide exchange under TEFCA relies on demographic matching between networks [[ref-d16-d18-onc-tefca]]. For patient-facing access, identity proofing and authentication assurance levels are described in NIST's Digital Identity Guidelines [[ref-d16-d18-nist-800-63]].

## Regulation, privacy and risk

Linking de-identified datasets across organizations is done with tokens derived from identifiers by keyed hashing, an approach offered commercially by firms such as [Datavant](/companies/datavant) (a representative example). Linkage increases the information held about each individual and therefore can raise re-identification risk, which must be assessed under the applicable standard, such as HIPAA Expert Determination in the US [[ref-d16-d18-hhs-deidentification]].

## Limitations and challenges

Demographics change (names, addresses, phone numbers) and are recorded with errors. Twins, family members sharing names and addresses, and newborns are hard cases. Matching performance can differ between population groups, for example where naming conventions do not fit first-middle-last fields or where addresses change frequently, which creates an equity concern. There is no perfect threshold, and organizations seldom know their true error rates without deliberate measurement.

## Practical example

Hypothetical example: A synthetic health system merges two hospitals' registries. Probabilistic matching links most records automatically and sends a small band of uncertain pairs to review. One pair agrees on name, birth date and address but differs in sex and has different middle initials; a reviewer finds they are twins and marks the pair as a confirmed non-match so that it is never auto-linked later.
