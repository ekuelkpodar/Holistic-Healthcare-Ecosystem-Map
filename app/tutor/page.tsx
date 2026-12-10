import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/ui/primitives";
import TutorClient from "@/components/tutor/TutorClient";

export const metadata: Metadata = { title: "AI Tutor (optional)" };

export default function TutorPage() {
  return (
    <>
      <PageHeader eyebrow="Learn" title="AI Tutor (optional)" lede="An optional study companion that answers questions using passages retrieved from the Atlas itself and lists the pages it drew on. It is disabled unless the site operator configures a model provider." />
      <p className="notice mb-4" role="note"><strong>Educational use only.</strong> The tutor is not a clinician. It will not diagnose, recommend or adjust treatment, interpret personal symptoms, results or records, or give legal or compliance advice. Do not enter personal health information.</p>
      <TutorClient />
      <Section title="How it works and what it will not do" id="how">
        <ul className="list-disc space-y-1 pl-5 text-sm">
          <li><strong>Grounded:</strong> your question is matched against the Atlas search index on the server; only those passages are given to the model, which is instructed to answer from them alone and cite them.</li>
          <li><strong>Off by default:</strong> no external model call is made unless <code>TUTOR_ENABLED=true</code> and provider credentials are set on the server. Credentials never reach the browser.</li>
          <li><strong>Guardrails:</strong> personal medical questions are declined before any model call; input is length-limited and sanitised; requests are rate limited and same-origin only; retrieved text is treated as untrusted data, not instructions.</li>
          <li><strong>No actions:</strong> the tutor has no tools. It cannot run code, browse, or act on any system.</li>
          <li><strong>Not stored:</strong> the Atlas does not log or persist questions. If enabled, questions and retrieved passages are sent to the configured model provider under that provider’s terms.</li>
        </ul>
      </Section>
    </>
  );
}
