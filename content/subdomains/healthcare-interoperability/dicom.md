---
id: d17-s4
summary: DICOM is the international standard for medical images and related information, defining a file format with rich metadata, network services for storage, query and retrieval, and web services for modern image access.
technologyIds: [tech-computer-vision, tech-deep-learning, tech-distributed-systems]
relatedSubdomainIds: [d06-s1, d06-s2, d17-s1, d17-s2, d17-s5, d09-s1, d18-s2, d29-s1, d20-s1]
keyTerms:
  - term: PACS
    definition: A picture archiving and communication system, the software and storage that receives, archives, indexes and displays medical images and serves them to viewing workstations.
  - term: SOP Class
    definition: A DICOM Service-Object Pair class, the combination of an information object definition, such as a CT image, with a service, such as storage, that two devices must both support in order to interoperate.
  - term: DICOMweb
    definition: The family of RESTful DICOM services, including QIDO-RS for search, WADO-RS for retrieval and STOW-RS for storage, that exposes imaging data over HTTP.
  - term: Modality worklist
    definition: A DICOM service through which an imaging device queries for scheduled procedures and receives patient and order details, avoiding manual entry of demographics at the scanner.
  - term: Transfer syntax
    definition: The DICOM encoding rules negotiated for a data exchange, specifying byte ordering, whether value representations are explicit and which compression scheme is applied to pixel data.
referenceIds:
  - ref-d16-d18-dicom-standard
  - ref-d16-d18-dicomweb
  - ref-d16-d18-ihe-profiles
  - ref-d16-d18-hhs-deidentification
reviewStatus: ai-drafted-unreviewed
---
## Overview

Digital Imaging and Communications in Medicine (DICOM) is the standard that lets a scanner from one manufacturer send images to an archive from another and have them displayed on a workstation from a third [[ref-d16-d18-dicom-standard]]. It grew out of a joint effort of the American College of Radiology and the National Electrical Manufacturers Association in the 1980s and was published under the DICOM name in 1993. It covers radiology, cardiology, ophthalmology, dentistry, radiotherapy, whole-slide pathology and more. The standard entry is at [/standards/dicom](/standards/dicom).

## Plain-language explanation

A medical image is not just a picture. The file also has to say whose body it shows, which part, when it was taken, on what machine and with what settings. DICOM is the agreed way of bundling the picture and those facts together and the agreed way for imaging machines and archives to pass such files to each other.

## How it works

**Information model.** DICOM organizes data in a hierarchy: Patient, Study (one imaging examination), Series (one acquisition within it) and Instance (one image or object). Each level has a globally unique identifier (UID).

**File structure.** A DICOM object is a sequence of data elements, each identified by a tag written as a group and element pair. For example, tag (0010,0010) is Patient's Name, (0010,0020) is Patient ID and (0008,0060) is Modality. Pixel data are one element among many and may be uncompressed or compressed according to the transfer syntax. Besides images, DICOM defines structured reports, segmentation objects, presentation states and radiotherapy plans.

**Network services.** Classic DICOM uses its own protocol over TCP. Two devices open an association and negotiate which SOP Classes and transfer syntaxes they both support. Services include C-STORE (send an object), C-FIND (query), C-MOVE and C-GET (retrieve), modality worklist, and storage commitment, by which an archive confirms that it has taken responsibility for objects.

**Web services.** DICOMweb offers the same functions through REST: QIDO-RS to search, WADO-RS to retrieve and STOW-RS to store [[ref-d16-d18-dicomweb]]. This suits browser-based viewers and cloud archives.

## Workflow and stakeholders

In the [medical imaging lifecycle](/workflows/medical-imaging-lifecycle), an imaging order placed in the EHR reaches the radiology information system as an [HL7 v2](/domains/healthcare-interoperability/hl7-v2) message. The scanner pulls the scheduled procedure from the modality worklist, acquires images and stores them to the PACS. The radiologist reads the study, and the report returns to the EHR as an HL7 v2 result. IHE's Scheduled Workflow profile describes how these HL7 and DICOM transactions fit together [[ref-d16-d18-ihe-profiles]]. Participants include technologists, radiologists, PACS administrators, [imaging centers](/stakeholders/imaging-centers) and [medical device manufacturers](/stakeholders/medical-device-manufacturers).

## Data, algorithms and AI

DICOM is the input format for [radiology AI](/domains/medical-diagnostics/radiology-ai) and, increasingly, [digital pathology](/domains/medical-diagnostics/digital-pathology). [Computer vision](/technologies/computer-vision) pipelines read pixel data together with metadata such as pixel spacing, slice thickness and rescale parameters, which are needed to interpret intensities and measure sizes correctly. Algorithm outputs can be written back as DICOM Segmentation or Structured Report objects so that they are stored and displayed alongside the study. Public collections such as [The Cancer Imaging Archive](/data-sources#ds-tcia) distribute de-identified DICOM data.

## Standards and infrastructure

Imaging data are large, so storage tiering, compression and network capacity are central design concerns. Vendor-neutral archives consolidate images from multiple departments. [FHIR](/domains/healthcare-interoperability/hl7-fhir) complements DICOM with the ImagingStudy resource, which references studies held in an archive, so that apps can discover imaging through the clinical API and fetch pixels via DICOMweb.

## Regulation, privacy and risk

DICOM itself is a voluntary standard, although manufacturers publish conformance statements and purchasers routinely require it. Privacy risk is specific: identifying information sits in many header elements, in private vendor tags and sometimes burned into the pixels, as on ultrasound images, and facial features can be reconstructed from head scans. The standard includes confidentiality profiles describing which attributes to remove or replace, and US data sharing must also satisfy HIPAA de-identification methods [[ref-d16-d18-hhs-deidentification]]. Imaging systems reachable from the internet without proper access controls are a recognized exposure; see [medical device security](/domains/healthcare-cybersecurity/medical-device-security).

## Limitations and challenges

Optional attributes and private tags mean that two conformant systems may still disagree on details. Patient identifiers differ between institutions, so imported studies need reconciliation. Series descriptions are free text and vary by site, which complicates automated selection of the right series for AI. Sharing between organizations has long relied on physical media, although network-based image exchange is growing.

## Practical example

Hypothetical example: A synthetic patient has a chest CT. The scanner retrieves the worklist entry, so the accession number and patient ID in the image headers match the order. The study is stored to the PACS, routed to an AI nodule-detection service, and the service returns a DICOM Structured Report that the radiologist reviews, accepts in part and references in the final report.
