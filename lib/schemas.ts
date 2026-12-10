import { z } from "zod";

/** Canonical schemas for all Atlas content. Every data file is validated against these. */

export const RELATIONSHIP_TYPES = [
  "PART_OF", "CONTAINS", "DEPENDS_ON", "ENABLES", "REGULATES", "EXCHANGES_DATA_WITH", "PROVIDES_SERVICE_TO",
  "REIMBURSES", "MANUFACTURES", "DISTRIBUTES", "TREATS", "DIAGNOSES", "TARGETS", "INVESTIGATES", "EMPLOYS",
  "OPERATES", "USES_STANDARD", "GENERATES_DATA", "CONSUMES_DATA", "AFFECTS", "MITIGATES", "ASSOCIATED_WITH",
  "PARTICIPATES_IN", "MONITORS", "ADJUDICATES", "GOVERNS", "RELATED_TO", "APPLIED_IN", "SUPPORTS", "MAINTAINS",
] as const;
export const RelationshipType = z.enum(RELATIONSHIP_TYPES);

/**
 * Evidence tiers for graph edges, strongest first.
 *  - factual:    carries at least one `ref-` source that supports the relationship (enforced by the validator)
 *  - curated:    hand-written, textbook-level statement with no source attached yet
 *  - structural: membership in the Atlas's own taxonomy (true by definition of this custom framework)
 *  - inferred:   derived mechanically from AI-drafted entity metadata
 *  - conceptual: editorial "related to" style links and teaching-model flows
 *  - synthetic:  involves an invented example entity
 */
export const EVIDENCE_TYPES = ["factual", "curated", "structural", "inferred", "conceptual", "synthetic"] as const;
export const EvidenceType = z.enum(EVIDENCE_TYPES);
/** Tiers shown by default in the graph explorer; the rest are an explicit opt-in. */
export const DEFAULT_EVIDENCE_TIERS: readonly (typeof EVIDENCE_TYPES)[number][] = ["factual", "curated", "structural"];

export const ReviewStatus = z.enum(["ai-drafted-unreviewed", "editor-reviewed", "expert-reviewed"]);
export const VerificationStatus = z.enum(["unverified", "url-resolved", "url-unreachable", "verified"]);
export const Maturity = z.enum(["established", "emerging", "research", "conceptual"]);

const id = z.string().regex(/^[a-z0-9][a-z0-9-]*$/, "ids are lowercase kebab-case");
const ids = z.array(id).default([]);
const strs = z.array(z.string().min(1)).default([]);
const isoDate = z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/);

/**
 * Identifiers in external registries. Every field is optional and is filled in only when the identifier
 * was confirmed by looking the record up in the registry itself (see docs/ONTOLOGY.md, "External identifiers").
 */
export const ExternalIds = z.object({
  mondo: z.string().regex(/^MONDO:\d{7}$/).optional(),      // diseases
  chembl: z.string().regex(/^CHEMBL\d+$/).optional(),       // drugs (ChEMBL molecule)
  rxnorm: z.string().regex(/^\d+$/).optional(),             // drugs (RxNorm ingredient RxCUI)
  hgnc: z.string().regex(/^HGNC:\d+$/).optional(),          // genes
  ncbiGene: z.string().regex(/^\d+$/).optional(),           // genes (NCBI Gene id)
  uniprot: z.string().regex(/^[A-Z][0-9][A-Z0-9]{3}[0-9]([A-Z][A-Z0-9]{2}[0-9])?$/).optional(), // proteins (UniProtKB accession)
  wikidata: z.string().regex(/^Q\d+$/).optional(),          // organizations, standards bodies
  uri: z.string().url().optional(),                          // official URI of a standard or code system
}).strict();
export type TExternalIds = z.infer<typeof ExternalIds>;

export const MacroSystem = z.object({
  id, slug: id, number: z.number().int(), name: z.string(), summary: z.string(), topics: z.array(z.string()),
});
export const Layer = z.object({
  id, slug: id, number: z.number().int(), roman: z.string(), name: z.string(),
  color: z.enum(["purple", "green", "cyan", "blue", "amber", "rose"]),
});
export const SubdomainStub = z.object({ id, number: z.number().int().min(1).max(5), slug: id, name: z.string() });
export const DomainStub = z.object({
  id, number: z.number().int(), slug: id, name: z.string(), layerId: id, macroSystemIds: z.array(id).min(1),
  scope: z.string(), subdomains: z.array(SubdomainStub),
});

export const KnowledgeCheck = z.object({
  question: z.string().min(10),
  options: z.array(z.string().min(1)).min(3).max(5),
  answerIndex: z.number().int().min(0),
  explanation: z.string().min(10),
});
export const KeyTerm = z.object({ term: z.string().min(2), definition: z.string().min(20) });

/** data/domain-meta/<domain-slug>.json */
export const DomainMeta = z.object({
  id,
  summary: z.string().min(40),
  relatedDomainIds: z.array(id).min(2),
  technologyIds: z.array(id).min(2),
  stakeholderIds: z.array(id).min(2),
  companyIds: ids,
  standardIds: ids,
  datasetIds: ids,
  regulationIds: ids,
  workflowIds: ids,
  keyTakeaways: z.array(z.string().min(20)).min(3).max(7),
  keyTerms: z.array(KeyTerm).min(4),
  knowledgeChecks: z.array(KnowledgeCheck).min(3),
  reviewStatus: ReviewStatus,
  lastReviewedAt: isoDate.nullable(),
});

/** Front matter of content/domains/<domain-slug>.md */
export const DomainArticleFrontmatter = z.object({ id, referenceIds: z.array(id).min(3) });

/** Front matter of content/subdomains/<domain-slug>/<subdomain-slug>.md */
export const SubdomainFrontmatter = z.object({
  id,
  summary: z.string().min(40),
  technologyIds: z.array(id).min(1),
  relatedSubdomainIds: z.array(id).min(1),
  keyTerms: z.array(KeyTerm).min(2),
  referenceIds: z.array(id).min(1),
  reviewStatus: ReviewStatus,
});

export const Reference = z.object({
  id,
  title: z.string().min(3),
  authorOrOrganization: z.string().min(2),
  sourceType: z.enum(["government", "standards-body", "journal-article", "database", "book", "organization", "regulation", "company", "preprint"]),
  url: z.string().url(),
  identifier: z.string().nullable().default(null), // DOI or PMID, only when certain
  publicationDate: isoDate.nullable().default(null),
  accessDate: isoDate.nullable().default(null),
  license: z.string().nullable().default(null),
  verificationStatus: VerificationStatus,
  verificationNote: z.string().optional(),
});

export const TechnologyApplication = z.object({ domainId: id, description: z.string().min(20), maturity: Maturity });
export const Technology = z.object({
  id, name: z.string(), aliases: strs,
  category: z.enum(["Machine learning and AI", "Language, retrieval and knowledge", "Statistics and inference", "Modeling and simulation", "Computational life sciences", "Systems and infrastructure"]),
  definition: z.string().min(60),
  foundations: z.string().min(150),
  coreAlgorithms: z.array(z.string()).min(3),
  applications: z.array(TechnologyApplication).min(5),
  datasetIds: ids,
  inputs: z.array(z.string()).min(1),
  outputs: z.array(z.string()).min(1),
  advantages: z.array(z.string()).min(2),
  limitations: z.array(z.string()).min(2),
  validationMethods: z.array(z.string()).min(2),
  libraries: strs,
  relatedTechnologyIds: ids,
  researchOpportunities: z.array(z.string()).min(2),
  referenceIds: ids,
});

export const Standard = z.object({
  id, name: z.string(), fullName: z.string(),
  category: z.enum(["Data exchange", "Administrative transaction", "Terminology and code set", "Data model", "Semantic web", "Clinical document", "Imaging", "Security and app integration", "Research data"]),
  primarySubject: z.string(),
  maintainers: z.array(z.string()).min(1),
  whatItIs: z.string().min(100),
  whyItExists: z.string().min(60),
  problemsAddressed: z.array(z.string()).min(2),
  whereUsed: z.array(z.string()).min(2),
  relatedStandardIds: ids,
  relationshipNotes: z.string().min(30),
  example: z.object({ title: z.string(), language: z.string(), code: z.string().min(10), note: z.string() }).nullable(),
  versionConsiderations: z.string().min(30),
  jurisdiction: z.string().min(20),
  licensing: z.string().min(20),
  officialUrl: z.string().url(),
  externalIds: ExternalIds.optional(),
  /** Standards bodies named in `maintainers`, with a confirmed Wikidata item where one was found. */
  maintainerOrganizations: z.array(z.object({ name: z.string().min(2), wikidata: z.string().regex(/^Q\d+$/).optional() })).default([]),
  domainIds: z.array(id).min(1),
  referenceIds: ids,
});

export const FhirExample = z.object({
  resourceType: z.string(), purpose: z.string().min(30),
  keyElements: z.array(z.object({ path: z.string(), meaning: z.string() })).min(3),
  references: z.array(z.string()).default([]), // other resource types this one points to
  json: z.record(z.string(), z.unknown()),
});

export const Regulation = z.object({
  id, name: z.string(),
  jurisdiction: z.string(),
  region: z.enum(["United States", "European Union", "International"]),
  instrumentType: z.enum(["statute", "regulation", "guidance", "voluntary-standard", "voluntary-framework", "international-forum", "policy-framework"]),
  regulator: z.string(),
  scope: z.string().min(40),
  purpose: z.string().min(40),
  applicableEntities: z.array(z.string()).min(1),
  keyDates: z.array(z.object({ date: z.string(), event: z.string() })).default([]),
  status: z.string().min(10),
  explanation: z.string().min(300),
  primarySourceUrl: z.string().url(),
  /** Day on which status and key dates were last compared with the primary source; null if that has never been done. */
  lastChecked: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable(),
  /** What that check covered, in one or two sentences. */
  lastCheckedNote: z.string().min(10).optional(),
  domainIds: z.array(id).min(1),
  relatedRegulationIds: ids,
  limitations: z.string().min(30),
  referenceIds: ids,
});

export const Stakeholder = z.object({
  id, name: z.string(), category: z.string(),
  purpose: z.string().min(60),
  responsibilities: z.array(z.string()).min(3),
  businessModel: z.string().min(40),
  customers: z.array(z.string()).min(1),
  suppliers: z.array(z.string()).min(1),
  informationExchanged: z.array(z.string()).min(2),
  financialRelationships: z.array(z.string()).min(1),
  technologiesUsed: z.array(z.string()).min(2),
  regulatoryObligations: z.array(z.string()).min(1),
  dependencies: z.array(z.string()).min(1),
  operationalRisks: z.array(z.string()).min(2),
  jurisdictionNote: z.string().optional(),
  relationships: z.array(z.object({ targetId: id, type: RelationshipType, description: z.string().min(10) })).min(2),
  domainIds: z.array(id).min(1),
  exampleCompanyIds: ids,
  regulationIds: ids,
});

export const Company = z.object({
  id, name: z.string(),
  website: z.string().url(),
  description: z.string().min(80),
  headquarters: z.string().nullable(),
  segments: z.array(z.string()).min(1),
  products: z.array(z.string()).min(1),
  targetCustomers: z.array(z.string()).min(1),
  domainIds: z.array(id).min(1),
  technologies: strs,
  ownership: z.enum(["public", "private", "subsidiary", "nonprofit", "cooperative", "government"]).nullable(),
  parentOrTicker: z.string().nullable().default(null),
  relatedCompanyIds: ids,
  sourceUrls: z.array(z.string().url()).min(1),
  lastVerified: isoDate.nullable(),
  verificationStatus: VerificationStatus,
  externalIds: ExternalIds.optional(),
  notes: z.string().optional(),
});

export const DataSource = z.object({
  id, name: z.string(), url: z.string().url(), maintainer: z.string(),
  group: z.enum(["Government and public health", "Biomedical research", "Healthcare engineering"]),
  description: z.string().min(80),
  dataCategories: z.array(z.string()).min(1),
  geographicCoverage: z.string(),
  accessRequirements: z.string().min(10),
  apiAvailable: z.enum(["yes", "no", "partial", "unknown"]),
  apiNote: z.string().optional(),
  dataFormats: strs,
  updateFrequency: z.string().nullable(),
  licenseOrTerms: z.string().min(10),
  redistributable: z.enum(["yes", "with-conditions", "no", "check-terms"]),
  privacyClassification: z.enum(["public-aggregate", "public-non-personal", "de-identified-open", "de-identified-controlled-access", "synthetic", "documentation"]),
  domainIds: z.array(id).min(1),
  lastVerified: isoDate.nullable(),
  verificationStatus: VerificationStatus,
});

export const GlossaryTerm = z.object({
  id, term: z.string().min(2), abbreviation: z.string().nullable().default(null),
  definition: z.string().min(30), domainIds: ids, relatedTermIds: ids,
  category: z.string().default("General"),
});

export const WorkflowStage = z.object({
  id, name: z.string(), description: z.string().min(60),
  actors: z.array(z.string()).min(1),
  stakeholderIds: ids,
  dataInputs: z.array(z.string()).min(1),
  dataOutputs: z.array(z.string()).min(1),
  standardIds: ids,
  standardsNote: z.string().optional(),
  technologies: z.array(z.string()).min(1),
  aiOpportunities: z.array(z.string()).min(1),
  failureModes: z.array(z.string()).min(1),
  securityConsiderations: z.array(z.string()).min(1),
});
export const Workflow = z.object({
  id, slug: id, name: z.string(), summary: z.string().min(80),
  jurisdictionNote: z.string().nullable().default(null),
  syntheticNote: z.string().nullable().default(null),
  stages: z.array(WorkflowStage).min(6),
  transitions: z.array(z.object({ from: id, to: id, label: z.string().optional(), kind: z.enum(["normal", "branch", "feedback"]) })).min(5),
  domainIds: z.array(id).min(1),
  referenceIds: ids,
});

export const Discipline = z.object({
  id, name: z.string(),
  group: z.enum(["Biomedical sciences", "Population and quantitative sciences", "Engineering and physical sciences", "Computational and information sciences", "Systems and human sciences"]),
  definition: z.string().min(80),
  coreConcepts: z.array(z.string()).min(4),
  contributionToHealthcare: z.string().min(120),
  domainIds: z.array(id).min(2),
  relatedDisciplineIds: z.array(id).min(1),
  technologyIds: ids,
});
export const DisciplineCombination = z.object({
  id, title: z.string(), disciplineIds: z.array(id).min(2), domainIds: z.array(id).min(1), explanation: z.string().min(120),
});

export const LearningModule = z.object({
  id, title: z.string(), objective: z.string().min(30), overview: z.string().min(120),
  readings: z.array(z.object({ label: z.string(), href: z.string().startsWith("/") })).min(2),
  exercise: z.object({ label: z.string(), href: z.string().startsWith("/"), task: z.string().min(30) }).nullable(),
  knowledgeChecks: z.array(KnowledgeCheck).min(1),
});
export const LearningPath = z.object({
  id, slug: id, name: z.string(), audience: z.string().min(40),
  prerequisites: z.array(z.string()).min(1),
  estimatedEffort: z.string(),
  outcomes: z.array(z.string()).min(3),
  modules: z.array(LearningModule).min(5),
  relatedDomainIds: z.array(id).min(2),
});

const Qual = z.enum(["low", "moderate", "high", "very high", "varies"]);
export const Opportunity = z.object({
  id, name: z.string(), problem: z.string().min(80),
  potentialCustomers: z.array(z.string()).min(1),
  existingWorkflow: z.string().min(60),
  proposedTechnology: z.string().min(60),
  requiredData: z.array(z.string()).min(1),
  technicalDependencies: z.array(z.string()).min(1),
  regulatoryConsiderations: z.string().min(40),
  clinicalRisk: Qual, clinicalRiskNote: z.string().min(20),
  integrationRequirements: z.array(z.string()).min(1),
  integrationComplexity: Qual,
  businessModels: z.array(z.string()).min(1),
  existingCompanyIds: ids,
  adoptionBarriers: z.array(z.string()).min(2),
  evaluationMetrics: z.array(z.string()).min(2),
  domainIds: z.array(id).min(1),
  regulationIds: ids,
  standardIds: ids,
});

export const EconomicsTopic = z.object({
  id, name: z.string(),
  group: z.enum(["Financing sources", "Insurance mechanics", "Payment models", "Pharmaceutical economics", "Industry business models", "Labor and capital"]),
  jurisdiction: z.string(),
  explanation: z.string().min(300),
  whoPays: z.string(), whoReceives: z.string(),
  incentives: z.array(z.string()).min(2),
  relatedTopicIds: ids, domainIds: z.array(id).min(1), referenceIds: ids,
});
export const SourcedStatistic = z.object({
  id, statement: z.string(), value: z.string(), year: z.string(), sourceName: z.string(), sourceUrl: z.string().url(),
  verificationStatus: VerificationStatus,
});

export const ScaleLevel = z.object({
  id, level: z.number().int().min(1).max(7), name: z.string(), characteristicScale: z.string(),
  entities: z.array(z.string()).min(3), explanation: z.string().min(250),
  dynamics: z.array(z.string()).min(2), upwardLinks: z.string(), downwardLinks: z.string(),
  domainIds: z.array(id).min(1), disciplineIds: ids,
});
export const ComplexityConcept = z.object({
  id, name: z.string(), definition: z.string().min(80), healthcareExample: z.string().min(80), levels: z.array(z.number().int()).min(1),
});
export const CaseStudy = z.object({
  id, title: z.string(), kind: z.enum(["historical", "illustrative"]), summary: z.string().min(80),
  steps: z.array(z.object({ level: z.number().int().min(1).max(7), event: z.string().min(30) })).min(4),
  conceptIds: ids, domainIds: ids, referenceIds: ids,
});

export const InfraDependency = z.object({
  id, name: z.string(), whatHealthcareNeeds: z.string().min(120),
  dependentFunctions: z.array(z.string()).min(3),
  failureEffects: z.array(z.string()).min(2),
  resilienceMeasures: z.array(z.string()).min(3),
  dependsOnIds: ids, // other infrastructure ids this one itself needs
  domainIds: ids, referenceIds: ids,
});

export const GraphNode = z.object({
  id, type: z.string(), label: z.string(), description: z.string().default(""),
  properties: z.record(z.string(), z.unknown()).default({}),
  domainIds: ids, sourceIds: ids,
  status: z.enum(["canonical", "curated", "synthetic"]).default("canonical"),
  href: z.string().optional(),
  externalIds: ExternalIds.optional(),
});
export const GraphEdge = z.object({
  id: z.string(), sourceNodeId: id, targetNodeId: id, relationshipType: RelationshipType,
  description: z.string().default(""), evidenceType: EvidenceType, referenceIds: ids,
  confidence: z.number().min(0).max(1).nullable().default(null),
  provenance: z.string().default("derived-from-canonical-data"),
  validFrom: isoDate.nullable().default(null), validTo: isoDate.nullable().default(null),
});
/** data/graph/curated.json — hand-curated biomedical/semantic entities beyond the canonical registries */
export const CuratedGraph = z.object({
  nodes: z.array(GraphNode), edges: z.array(GraphEdge.omit({ id: true }).extend({ id: z.string().optional() })),
});

export type TMacroSystem = z.infer<typeof MacroSystem>;
export type TLayer = z.infer<typeof Layer>;
export type TDomainStub = z.infer<typeof DomainStub>;
export type TSubdomainStub = z.infer<typeof SubdomainStub>;
export type TDomainMeta = z.infer<typeof DomainMeta>;
export type TSubdomainFrontmatter = z.infer<typeof SubdomainFrontmatter>;
export type TReference = z.infer<typeof Reference>;
export type TTechnology = z.infer<typeof Technology>;
export type TStandard = z.infer<typeof Standard>;
export type TFhirExample = z.infer<typeof FhirExample>;
export type TRegulation = z.infer<typeof Regulation>;
export type TStakeholder = z.infer<typeof Stakeholder>;
export type TCompany = z.infer<typeof Company>;
export type TDataSource = z.infer<typeof DataSource>;
export type TGlossaryTerm = z.infer<typeof GlossaryTerm>;
export type TWorkflow = z.infer<typeof Workflow>;
export type TWorkflowStage = z.infer<typeof WorkflowStage>;
export type TDiscipline = z.infer<typeof Discipline>;
export type TDisciplineCombination = z.infer<typeof DisciplineCombination>;
export type TLearningPath = z.infer<typeof LearningPath>;
export type TOpportunity = z.infer<typeof Opportunity>;
export type TEconomicsTopic = z.infer<typeof EconomicsTopic>;
export type TSourcedStatistic = z.infer<typeof SourcedStatistic>;
export type TScaleLevel = z.infer<typeof ScaleLevel>;
export type TComplexityConcept = z.infer<typeof ComplexityConcept>;
export type TCaseStudy = z.infer<typeof CaseStudy>;
export type TInfraDependency = z.infer<typeof InfraDependency>;
export type TGraphNode = z.infer<typeof GraphNode>;
export type TGraphEdge = z.infer<typeof GraphEdge>;
export type TKnowledgeCheck = z.infer<typeof KnowledgeCheck>;
export type TKeyTerm = z.infer<typeof KeyTerm>;
