import type { Metadata } from "next";
import LayerHub from "@/components/encyclopedia/LayerHub";

export const metadata: Metadata = { title: "Clinical Healthcare" };

export default function Page() {
  return <LayerHub layerNumber={2} title="Clinical Healthcare" intro="How care is actually delivered: diagnosis, decision support, documentation, specialty medicine and virtual care — and where AI assists clinicians rather than replaces them." extraLinks={[{ label: "Patient care journey", href: "/workflows/patient-care-journey" }, { label: "Imaging workflow", href: "/workflows/medical-imaging-lifecycle" }, { label: "Laboratory workflow", href: "/workflows/laboratory-testing-lifecycle" }, { label: "Stakeholders", href: "/stakeholders" }]} />;
}
