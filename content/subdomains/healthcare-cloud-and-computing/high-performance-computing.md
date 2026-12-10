---
id: d20-s4
summary: High-performance computing supplies the parallel CPU and GPU capacity, fast storage and job scheduling needed for genomics, molecular simulation, medical imaging AI and large model training.
technologyIds: [tech-deep-learning, tech-bioinformatics, tech-computational-chemistry, tech-scientific-machine-learning, tech-biomedical-foundation-models]
relatedSubdomainIds: [d20-s1, d20-s5, d02-s1, d01-s3, d03-s5, d06-s1, d04-s5, d15-s2]
keyTerms:
  - term: Graphics processing unit
    definition: A processor with thousands of simple cores optimised for performing the same arithmetic on many data elements at once, widely used to train and run neural networks.
  - term: Job scheduler
    definition: Software that queues computational jobs submitted by users and allocates them to cluster nodes according to resource requests, priorities and fair-share policies.
  - term: Embarrassingly parallel
    definition: Describes a workload that divides into independent tasks needing no communication with each other, so that it scales almost linearly with added processors.
  - term: Workflow manager
    definition: Software that describes a multi-step analysis as a graph of tasks and runs it reproducibly across clusters or clouds, tracking inputs, outputs and software versions.
  - term: Trusted research environment
    definition: A controlled computing environment in which approved researchers analyse sensitive data without being able to remove it, with outputs checked before release.
referenceIds:
  - ref-d19-d21-jumper-2021-alphafold
  - ref-d19-d21-poplin-2018-deepvariant
  - ref-d19-d21-nist-sp-800-145
reviewStatus: ai-drafted-unreviewed
---
## Overview

High-performance computing (HPC) is the use of many processors working in parallel to solve problems too large for a single machine. In biomedicine it began with sequence analysis and molecular simulation on university clusters and national supercomputers and now also covers GPU clusters for [deep learning](/technologies/deep-learning). The boundary between traditional HPC and cloud computing has blurred: the same workloads run on owned clusters, rented cloud capacity or both.

## Plain-language explanation

Some scientific tasks would take one computer years to finish. Comparing billions of fragments of DNA against a reference genome, or simulating how every atom in a protein moves, involves enormous numbers of small calculations. HPC spreads the work over hundreds or thousands of processors at once, the way a large team can sort a warehouse of mail far faster than one person. A scheduling program acts as the dispatcher, deciding whose job runs where and when.

## How it works

A cluster has four main parts. *Compute nodes* contain central processing units (CPUs), large memory and often GPUs. A *high-speed interconnect* links nodes so that tightly coupled programs can exchange data quickly. A *parallel file system* or object store lets many nodes read and write simultaneously. A *job scheduler* accepts jobs, each declaring the cores, memory, GPUs and time it needs, and places them on free resources.

Workloads differ in how they parallelise.

- **Embarrassingly parallel** tasks split into independent units. Processing thousands of samples through the same [genomic sequencing](/domains/genomics-and-precision-medicine/genomic-sequencing) pipeline is the typical case: read alignment and variant calling for each sample run separately. Neural network variant callers such as DeepVariant use GPUs within that pipeline [[ref-d19-d21-poplin-2018-deepvariant]].
- **Tightly coupled** simulations, such as molecular dynamics used in [virtual drug screening](/domains/ai-drug-discovery-and-development/virtual-drug-screening) or the physiological models behind [organ simulation](/domains/healthcare-digital-twins/organ-simulation), require constant communication between processes and benefit from fast interconnects.
- **Deep learning training** performs dense linear algebra that GPUs execute efficiently. Large models are trained across many GPUs by splitting each batch of data among them and combining gradients. Protein structure prediction with AlphaFold is a well-known example of a GPU-based biomedical model [[ref-d19-d21-jumper-2021-alphafold]].
- **Inference** runs trained models on new inputs. It needs less hardware than training but must meet response-time targets in clinical use, for example in [radiology AI](/domains/medical-diagnostics/radiology-ai).

Analyses are expressed in a workflow manager and packaged in containers so that the same pipeline produces the same result on different systems.

## Workflow and stakeholders

Users are bioinformaticians, computational chemists, imaging scientists and machine learning engineers at [academic medical centers](/stakeholders/academic-medical-centers), [academic research institutions](/stakeholders/academic-research-institutions), [pharmaceutical manufacturers](/stakeholders/pharmaceutical-manufacturers) and [biotechnology companies](/stakeholders/biotechnology-companies). Research computing teams operate clusters, allocate quotas and support users. Funders such as [NIH](/stakeholders/nih) support shared platforms. A project typically obtains data access approval, stages data, develops on a small sample, scales out, and archives results with provenance.

## Data, algorithms and AI

Data volumes drive design. Whole-genome sequencing produces files on the order of tens to hundreds of gigabytes per sample depending on depth and format; whole-slide pathology images and volumetric scans are similarly large. Moving data is often slower than computing on it, so computation is brought to where the data are stored. Training [biomedical foundation models](/technologies/biomedical-foundation-models) adds a need for fast shared storage and sustained multi-GPU allocations. [Bioinformatics](/technologies/bioinformatics) and [computational chemistry](/technologies/computational-chemistry) codes remain major consumers of CPU time.

## Regulation, privacy and risk

Genomic and clinical research data are sensitive and frequently governed by data use agreements and consent terms in addition to law. Shared clusters must isolate users and projects; trusted research environments add controlled entry and checked outputs. In the US, the [Common Rule](/regulations/common-rule) and the [HIPAA Privacy Rule](/regulations/hipaa-privacy-rule) may apply depending on the data and institution; in the EU, [GDPR](/regulations/gdpr) treats genetic and health data as special categories. Software used for clinical diagnosis, as opposed to research, faces validation and possibly device requirements.

## Limitations and challenges

Parallel speed-up is bounded by the part of a program that cannot be parallelised. Queues introduce waiting when demand exceeds capacity. Reproducibility suffers when software environments and reference data are not pinned. GPU supply and power and cooling capacity constrain expansion. Many research codes are maintained by small teams with limited testing.

## Economics and adoption

The choice between owned clusters and cloud depends on utilisation. A cluster that runs near full most of the year is usually cheaper to own; sporadic or bursty demand favours renting. Energy use is a significant operating cost and an environmental consideration, which motivates efficient scheduling and model design.

## Practical example

Hypothetical example: a fictional research institute needs to reprocess two thousand stored genomes with an updated pipeline. The workflow manager launches one job per sample; each requests a GPU for variant calling. The scheduler runs as many jobs as the allocation permits, retries three that fail from a transient storage error, and writes outputs with the pipeline version recorded. A summary report compares results against the previous run for a set of control samples before the new calls are released to investigators.
