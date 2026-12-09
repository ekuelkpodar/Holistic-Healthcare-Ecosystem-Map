/**
 * Canonical article section headings and their mapping to reading modes.
 * Articles are Markdown; each `## Heading` must be one of these. The reading-mode
 * switcher shows/hides sections by this mapping, so one article serves three audiences.
 */
export type ReadingMode = "beginner" | "professional" | "technical" | "full";
export const READING_MODES: { id: ReadingMode; label: string; description: string }[] = [
  { id: "full", label: "Full article", description: "Every section" },
  { id: "beginner", label: "Beginner", description: "Plain-language concepts and examples" },
  { id: "professional", label: "Professional", description: "Workflows, stakeholders, economics, regulation" },
  { id: "technical", label: "Technical", description: "Algorithms, data, architecture, standards" },
];

type M = Exclude<ReadingMode, "full">;
const B: M = "beginner", P: M = "professional", T: M = "technical";

export const DOMAIN_SECTIONS: Record<string, M[]> = {
  "Executive summary": [B, P, T],
  "Plain-language explanation": [B],
  "Historical development": [B, P],
  "Scientific and technical foundations": [T],
  "Problems addressed": [B, P],
  "How it works": [B, T],
  "Healthcare workflow": [P],
  "Stakeholders": [P],
  "Data inputs and outputs": [T],
  "Algorithms and AI applications": [T],
  "Software architecture": [T],
  "Hardware and physical infrastructure": [T],
  "Interoperability standards": [P, T],
  "Representative companies and institutions": [P],
  "Public datasets": [T],
  "Regulatory considerations": [P],
  "Privacy and cybersecurity risks": [P, T],
  "Limitations": [B, P, T],
  "Implementation challenges": [P],
  "Economic and business considerations": [P],
  "Research opportunities and future developments": [P, T],
  "Practical example": [B, P],
  "Related specialties": [B, P],
  "Sections not applicable": [P, T],
};

export const SUBDOMAIN_SECTIONS: Record<string, M[]> = {
  "Overview": [B, P, T],
  "Plain-language explanation": [B],
  "How it works": [B, T],
  "Workflow and stakeholders": [P],
  "Data, algorithms and AI": [T],
  "Standards and infrastructure": [T],
  "Regulation, privacy and risk": [P],
  "Limitations and challenges": [B, P, T],
  "Economics and adoption": [P],
  "Research directions": [T],
  "Practical example": [B, P],
};

export type Section = { heading: string; slug: string; body: string; modes: M[] };
export function splitSections(markdown: string, map: Record<string, M[]>): Section[] {
  const parts = markdown.split(/^## +/m);
  const out: Section[] = [];
  const lead = parts.shift()?.trim();
  if (lead) out.push({ heading: "", slug: "lead", body: lead, modes: [B, P, T] });
  for (const p of parts) {
    const nl = p.indexOf("\n");
    const heading = (nl === -1 ? p : p.slice(0, nl)).trim();
    const body = nl === -1 ? "" : p.slice(nl + 1).trim();
    out.push({ heading, slug: heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), body, modes: map[heading] ?? [B, P, T] });
  }
  return out;
}
