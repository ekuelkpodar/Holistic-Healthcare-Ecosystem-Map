import Link from "next/link";
import type { Metadata } from "next";
import { getStats } from "@/lib/stats";
import { PageHeader, Section } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  const s = getStats();
  return (
    <>
      <PageHeader eyebrow="Learn" title="About the Atlas" lede="The Healthcare Ecosystem Atlas is an interactive encyclopedia, systems map and learning platform for understanding how the parts of healthcare connect." />
      <div className="prose-atlas max-w-3xl">
        <p>Most explanations of healthcare stay inside one silo: the biology, or the clinic, or the software, or the money. People entering the field — engineers joining a health-tech company, clinicians moving into informatics, scientists meeting regulation for the first time, founders looking for a real problem — need the connections between the silos. The Atlas is built around those connections.</p>
        <h2>What it contains</h2>
        <ul>
          <li>An <Link href="/ecosystem">interactive ecosystem map</Link> and <Link href="/knowledge-graph">knowledge graph</Link>.</li>
          <li>An <Link href="/domains">encyclopedia</Link> of {s.domains} domains and {s.subdomains} subdomains with three reading modes.</li>
          <li>Reference atlases for <Link href="/technologies">{s.technologies} technologies</Link>, <Link href="/standards">{s.standards} standards</Link>, <Link href="/regulations">{s.regulations} regulatory instruments</Link>, <Link href="/stakeholders">{s.stakeholders} stakeholder types</Link>, <Link href="/companies">{s.companies} organizations</Link> and <Link href="/data-sources">{s.dataSources} public data sources</Link>.</li>
          <li><Link href="/workflows">{s.workflows} step-through workflows</Link>, <Link href="/simulations">{s.simulations} simulations</Link>, an <Link href="/economics">economics explorer</Link>, a <Link href="/multiscale">molecules-to-society view</Link> and an <Link href="/infrastructure">infrastructure dependency atlas</Link>.</li>
          <li><Link href="/learning">{s.learningPaths} learning paths</Link> and a <Link href="/glossary">{s.glossary.toLocaleString("en-US")}-term glossary</Link>.</li>
        </ul>
        <h2>Who it is for</h2>
        <p>Students, software and AI engineers, clinicians, life-science researchers, operators, analysts and founders. Articles offer a beginner, professional and technical view so that a newcomer and a specialist can use the same page.</p>
        <h2>How it is built</h2>
        <p>The Atlas is a statically generated web application. All content lives in versioned data and Markdown files inside the project; pages, search index and knowledge graph are derived from them at build time. It runs without accounts, analytics, an external database or any AI service. Learning progress is kept in your browser’s local storage only. An <Link href="/tutor">AI tutor</Link> exists but is switched off unless an operator configures it.</p>
        <h2>Accessibility</h2>
        <p>The interface supports keyboard navigation, light and dark themes, reduced-motion preferences and screen readers. Every interactive graph has a table alternative, and meaning is never carried by colour alone. Press <kbd>/</kbd> or <kbd>Ctrl/⌘ K</kbd> to jump to search.</p>
        <h2>Please read before relying on anything</h2>
        <p>The content is AI-drafted and has not yet been expert-reviewed, and the taxonomy is the Atlas’s own. The <Link href="/methodology">methodology page</Link> explains exactly what has and has not been verified. The Atlas is an educational resource — not medical, legal, compliance or investment advice.</p>
      </div>
      <Section title="Keyboard shortcuts"><dl className="grid max-w-xl grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm"><dt><kbd>/</kbd> or <kbd>Ctrl/⌘ K</kbd></dt><dd>Focus search</dd><dt><kbd>Tab</kbd></dt><dd>Move through controls; a “skip to content” link appears first</dd><dt><kbd>↑</kbd> <kbd>↓</kbd></dt><dd>Move between levels in the multiscale explorer</dd></dl></Section>
    </>
  );
}
