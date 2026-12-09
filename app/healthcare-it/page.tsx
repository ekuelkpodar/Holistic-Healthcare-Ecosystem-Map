import type { Metadata } from "next";
import LayerHub from "@/components/encyclopedia/LayerHub";

export const metadata: Metadata = { title: "Healthcare IT" };

export default function Page() {
  return <LayerHub layerNumber={4} title="Healthcare IT" intro="The information infrastructure of healthcare: electronic health records, interoperability, data engineering, knowledge engineering and the computing platforms beneath them." extraLinks={[{ label: "FHIR explorer", href: "/standards/fhir-explorer" }, { label: "Standards encyclopedia", href: "/standards" }, { label: "Data exchange workflow", href: "/workflows/healthcare-data-exchange" }, { label: "Knowledge graph", href: "/knowledge-graph" }]} />;
}
