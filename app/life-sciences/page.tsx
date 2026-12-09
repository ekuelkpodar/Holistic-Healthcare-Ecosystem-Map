import type { Metadata } from "next";
import LayerHub from "@/components/encyclopedia/LayerHub";

export const metadata: Metadata = { title: "Life Sciences" };

export default function Page() {
  return <LayerHub layerNumber={1} title="Life Sciences" intro="How diseases are understood and how treatments are discovered: from genomes, proteins and biological networks to drug discovery and clinical trials." extraLinks={[{ label: "Drug discovery workflow", href: "/workflows/drug-discovery-lifecycle" }, { label: "Clinical trial workflow", href: "/workflows/clinical-trial-lifecycle" }, { label: "Network propagation simulation", href: "/simulations/network-propagation" }, { label: "Scientific disciplines", href: "/disciplines" }]} />;
}
