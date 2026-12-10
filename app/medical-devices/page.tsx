import type { Metadata } from "next";
import LayerHub from "@/components/encyclopedia/LayerHub";

export const metadata: Metadata = { title: "Medical Devices" };

export default function Page() {
  return <LayerHub layerNumber={3} title="Medical Devices" intro="The physical technology of medicine: devices, robots, wearables, critical-care equipment and the simulation models used to design and understand them." extraLinks={[{ label: "Medical device lifecycle", href: "/workflows/medical-device-lifecycle" }, { label: "Device regulation", href: "/regulations/fda-medical-device-oversight" }, { label: "Device cybersecurity", href: "/domains/healthcare-cybersecurity/medical-device-security" }, { label: "Infrastructure dependencies", href: "/infrastructure" }]} />;
}
