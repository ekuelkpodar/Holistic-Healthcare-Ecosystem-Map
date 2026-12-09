import Link from "next/link";
import type { Metadata } from "next";
import { getFhirExamples } from "@/lib/data";
import { PageHeader, SyntheticNotice } from "@/components/ui/primitives";
import FhirExplorer from "@/components/encyclopedia/FhirExplorer";
import { Diagram } from "@/components/diagrams";

export const metadata: Metadata = { title: "FHIR resource explorer" };

export default function FhirExplorerPage() {
  const ex = getFhirExamples();
  return (
    <>
      <PageHeader eyebrow="Standards" title="FHIR resource explorer"
        lede={`${ex.length} linked example resources showing how HL7 FHIR models a patient encounter: who was seen, by whom, where, what was observed, diagnosed, prescribed, performed, reported and billed.`}>
        <p className="mt-2 text-sm">Background: <Link className="link" href="/standards/hl7-fhir">HL7 FHIR</Link> · <Link className="link" href="/standards/smart-on-fhir">SMART on FHIR</Link> · <Link className="link" href="/domains/healthcare-interoperability">Healthcare interoperability</Link> · <Link className="link" href="/workflows/healthcare-data-exchange">Data exchange workflow</Link></p>
      </PageHeader>
      <SyntheticNotice>Every resource below is invented. Identifiers use example.org systems; no real patient, practitioner or organization is described. Examples are simplified for teaching and are not validated against any FHIR profile.</SyntheticNotice>
      <div className="mt-4"><FhirExplorer examples={ex} /></div>
      <Diagram name="fhir-exchange" />
    </>
  );
}
