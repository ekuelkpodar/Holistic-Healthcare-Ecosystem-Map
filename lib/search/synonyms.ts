/** Acronym and synonym expansion for search. Each group is treated as mutually equivalent query terms. */
export const SYNONYM_GROUPS: string[][] = [
  ["ehr", "emr", "electronic health record", "electronic medical record"],
  ["fhir", "fast healthcare interoperability resources"],
  ["hl7", "health level seven"],
  ["pacs", "picture archiving and communication system"],
  ["dicom", "digital imaging and communications in medicine"],
  ["cds", "clinical decision support"],
  ["rcm", "revenue cycle management", "medical billing"],
  ["pbm", "pharmacy benefit manager"],
  ["gpo", "group purchasing organization"],
  ["cro", "contract research organization"],
  ["cdmo", "contract development and manufacturing organization"],
  ["hie", "health information exchange"],
  ["rpm", "remote patient monitoring"],
  ["cgm", "continuous glucose monitoring", "continuous glucose monitor"],
  ["icu", "intensive care unit", "critical care"],
  ["ed", "emergency department", "emergency room", "er"],
  ["samd", "software as a medical device"],
  ["drg", "diagnosis related group", "diagnosis-related group"],
  ["vbc", "value based care", "value-based care"],
  ["ffs", "fee for service", "fee-for-service"],
  ["hipaa", "health insurance portability and accountability act"],
  ["gdpr", "general data protection regulation"],
  ["llm", "large language model", "large language models"],
  ["nlp", "natural language processing"],
  ["ml", "machine learning"],
  ["ai", "artificial intelligence"],
  ["rag", "retrieval augmented generation", "retrieval-augmented generation"],
  ["kg", "knowledge graph", "knowledge graphs"],
  ["gnn", "graph neural network", "graph neural networks"],
  ["rwe", "real world evidence", "real-world evidence"],
  ["rwd", "real world data", "real-world data"],
  ["pgx", "pharmacogenomics"],
  ["ngs", "next generation sequencing", "next-generation sequencing"],
  ["mri", "magnetic resonance imaging"],
  ["ct", "computed tomography"],
  ["ecg", "ekg", "electrocardiogram"],
  ["iomt", "internet of medical things", "connected medical devices"],
  ["phi", "protected health information"],
  ["sdoh", "social determinants of health"],
  ["omop", "observational medical outcomes partnership"],
  ["eprescribing", "e-prescribing", "electronic prescribing", "erx"],
  ["prior auth", "prior authorization", "preauthorization", "pre-authorization"],
  ["telehealth", "telemedicine", "virtual care"],
  ["drug", "medicine", "medication", "pharmaceutical"],
  ["payer", "payor", "insurer", "health plan"],
  ["provider", "clinician", "physician", "doctor"],
  ["seir", "sir", "epidemic model", "compartmental model"],
  ["pk", "pharmacokinetics"], ["pd", "pharmacodynamics"],
  ["ich", "international council for harmonisation"],
  ["fda", "food and drug administration"],
  ["cms", "centers for medicare and medicaid services"],
  ["ema", "european medicines agency"],
  ["who", "world health organization"],
];

/** Returns the query plus any synonym expansions that apply. */
export function expandQuery(q: string): { expanded: string[]; applied: string[] } {
  const lower = ` ${q.toLowerCase().trim()} `;
  const out = new Set<string>(); const applied: string[] = [];
  for (const g of SYNONYM_GROUPS) {
    const hit = g.find((t) => lower.includes(` ${t} `));
    if (hit) { for (const t of g) if (t !== hit) out.add(t); applied.push(...g.filter((t) => t !== hit)); }
  }
  return { expanded: Array.from(out), applied };
}
