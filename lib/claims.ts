/**
 * Heuristics behind `npm run check:claims`: find sentences that state a number, a date or something about
 * regulation and carry no `[[ref-id]]` citation. Pure functions, so they can be unit-tested.
 *
 * This is a worklist generator for human reviewers, not a fact checker. It over-reports on purpose:
 * a flagged sentence is one a reviewer should look at, not one that is known to be wrong.
 */
export type ClaimKind = "number" | "date" | "regulatory";
export type Unit = { section: string; text: string };
export type Flagged = Unit & { kinds: ClaimKind[]; hypothetical: boolean };

const ABBREVIATIONS = ["e.g.", "i.e.", "vs.", "etc.", "et al.", "approx.", "U.S.", "U.K.", "No.", "Fig.", "Dr.", "Inc.", "Ltd.", "Co.", "St.", "cf.", "ca."];
const MONTH = "(?:January|February|March|April|May|June|July|August|September|October|November|December)";
const DATE = new RegExp(`\\b(?:1[89]\\d\\d|20\\d\\d)s?\\b|\\b${MONTH}\\s+\\d{1,2}\\b|\\b\\d{1,2}\\s+${MONTH}\\b|\\b${MONTH}\\s+(?:1[89]|20)\\d\\d\\b`, "g");
/** Names of regulators, laws and instruments, plus verbs and nouns that assert a legal or regulatory effect. */
const REGULATORY = new RegExp([
  "\\b(?:FDA|CMS|HHS|OCR|ONC|ASTP|EMA|MHRA|FTC|DEA|CLIA|HIPAA|HITECH|GDPR|EHDS|IVDR|IMDRF|NIST)\\b", "\\bEU MDR\\b", "\\bMDR\\b", "\\bAI Act\\b", "\\bCures Act\\b",
  "\\bCFR\\b", "\\bFederal Register\\b", "\\b(?:final|proposed|interim) rule\\b", "\\bstatut(?:e|es|ory)\\b", "\\bregulat(?:ion|ions|or|ors|ory|ed|es)\\b",
  "\\bguidance\\b", "\\b(?:cleared|clearance)\\b", "\\b510\\(k\\)", "\\bDe Novo\\b", "\\bpremarket\\b", "\\bpost-?market\\b", "\\bapprov(?:ed|al|als)\\b",
  "\\bauthoriz(?:ed|ation|ations)\\b", "\\bauthoris(?:ed|ation|ations)\\b", "\\bcertifi(?:ed|cation)\\b", "\\bCE mark(?:ed|ing)?\\b", "\\bmandat(?:e|es|ed|ory)\\b",
  "\\blegally\\b", "\\bby law\\b", "\\bunder (?:the )?law\\b", "\\blawful(?:ly)?\\b", "\\bcompliance (?:date|deadline)s?\\b", "\\bmust comply\\b", "\\benforce(?:ment|able|d)\\b",
  "\\bpenalt(?:y|ies)\\b", "\\bcovered entit(?:y|ies)\\b", "\\bbusiness associates?\\b", "\\bconformity assessment\\b", "\\bnotified bod(?:y|ies)\\b",
  "\\b(?:Medicare|Medicaid) (?:pays|covers|requires|reimburses)\\b", "\\bprohibit(?:s|ed|ion)?\\b", "\\bis required to\\b", "\\bare required to\\b", "\\brequires? (?:that|manufacturers|providers|payers|hospitals|sponsors|developers|covered)\\b",
].join("|"), "i");

/** Tokens that contain digits but name a thing rather than state a quantity. Removed before looking for numbers. */
const NOT_A_QUANTITY: RegExp[] = [
  /\[\[ref-[a-z0-9-]+\]\]/g,                                  // citations
  /\]\([^)]*\)/g,                                             // link targets
  /`[^`]*`/g,                                                 // inline code
  /\b(?:ISO|IEC|ISO\/IEC|IEEE|NIST SP|RFC|X12|HL7|CPT|HCPCS|DRG|MS-DRG|USCDI|FHIR|ASC|Pub\. L\.|Public Law|Regulation \(EU\)|Directive)\s*[\d/.:-]+(?:-\d+)*/gi, // standard and law numbers
  /\b\d+\s+(?:CFR|U\.S\.C\.)(?:\s+(?:Part|§+)?\s*[\d.]+)?/gi, // 21 CFR Part 11
  /\b[A-Za-z][A-Za-z-]*\d[\w()./+-]*/g,                       // HbA1c, CYP2C19, COVID-19, ICD-10-CM, X12, E6(R3), v2
  /\b\d+[A-Za-z][\w-]*/g,                                     // 3D, 5G, 510(k) prefix, 12-lead
  /\b(?:Part|Parts|Title|Section|Sections|Subpart|Article|Articles|Annex|Chapter|Appendix|Class|Phase|Stage|Type|Level|Layer|Step|Tier|Grade|Figure|Table|Version|Release|Edition|Amendment|Rule)\s+\d+(?:\.\d+)*(?:\s*(?:\/|and|or|to|–|-)\s*\d+)*/gi,
  /\b(?:1[89]\d\d|20\d\d)s?\b/g,                              // years are counted as dates, not numbers
];

/** Split a block of prose into sentences. Citations and closing punctuation stay with their sentence. */
export function splitSentences(text: string): string[] {
  let t = text.replace(/\s+/g, " ").trim();
  if (!t) return [];
  ABBREVIATIONS.forEach((a, i) => { t = t.split(a).join(`\u0001${i}\u0001`); });
  const parts = t.split(/(?<=[.!?]["”’)\]*]*)\s+(?=["“‘(\[*]*[A-Z0-9])/);
  return parts.map((p) => p.replace(/\u0001(\d+)\u0001/g, (_m, i: string) => ABBREVIATIONS[Number(i)]).trim()).filter(Boolean);
}

export const hasCitation = (s: string) => /\[\[ref-[a-z0-9-]+\]\]/.test(s);

export function classify(sentence: string): ClaimKind[] {
  const kinds: ClaimKind[] = [];
  const plain = sentence.replace(/\[\[ref-[a-z0-9-]+\]\]/g, "").replace(/\]\([^)]*\)/g, "]");
  let q = sentence;
  for (const re of NOT_A_QUANTITY) q = q.replace(re, " ");
  if (/\d/.test(q)) kinds.push("number");
  if (plain.match(DATE)) kinds.push("date");
  if (REGULATORY.test(plain)) kinds.push("regulatory");
  return kinds;
}

/** Break an article body into checkable units: sentences of prose and list items, and whole table rows. */
export function articleUnits(body: string): Unit[] {
  const units: Unit[] = [];
  let section = "(before first heading)";
  let inCode = false;
  let para: string[] = [];
  const flush = () => { if (para.length) { for (const s of splitSentences(para.join(" "))) units.push({ section, text: s }); para = []; } };
  for (const raw of body.split("\n")) {
    const line = raw.trim();
    if (line.startsWith("```")) { flush(); inCode = !inCode; continue; }
    if (inCode) continue;
    if (line.startsWith("#")) { flush(); section = line.replace(/^#+\s*/, ""); continue; }
    if (!line) { flush(); continue; }
    if (/^\{\{diagram:[a-z0-9-]+\}\}$/.test(line)) { flush(); continue; }
    if (line.startsWith("|")) {
      flush();
      if (!/^\|[\s:|-]+\|?$/.test(line)) units.push({ section, text: line.replace(/^\||\|$/g, "").split("|").map((c) => c.trim()).filter(Boolean).join(" · ") });
      continue;
    }
    if (/^(?:[-*+]|\d+[.)])\s+/.test(line)) { flush(); para.push(line.replace(/^(?:[-*+]|\d+[.)])\s+/, "")); flush(); continue; }
    para.push(line.replace(/^>\s?/, ""));
  }
  flush();
  return units;
}

/** Sentences that make a checkable claim and carry no citation. */
export function uncitedClaims(body: string): { units: number; flagged: Flagged[]; citedClaims: number } {
  const units = articleUnits(body);
  const flagged: Flagged[] = [];
  let citedClaims = 0;
  for (const u of units) {
    const kinds = classify(u.text);
    if (!kinds.length) continue;
    if (hasCitation(u.text)) { citedClaims++; continue; }
    flagged.push({ ...u, kinds, hypothetical: /practical example/i.test(u.section) || /^\*{0,2}Hypothetical example/i.test(u.text) });
  }
  return { units: units.length, flagged, citedClaims };
}
