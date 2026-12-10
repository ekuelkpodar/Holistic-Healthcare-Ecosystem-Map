import { Box, Frame, Group, Label, makeArrow, type Tone } from "./parts";

const ID = "dg-ehr-architecture";
const Arrow = makeArrow(ID);

const MODULES: string[][] = [
  ["Registration and", "scheduling"],
  ["Clinical", "documentation"],
  ["Order entry"],
  ["Results review"],
  ["Medication", "administration"],
  ["Audit and", "access control"],
];

type Channel = { y: number; title: string; sub: string[]; tone: Tone; partner: string[] };

const CHANNELS: Channel[] = [
  { y: 60, title: "Interface engine", sub: ["HL7 v2 messages"], tone: "cyan", partner: ["Pharmacy, laboratory,", "radiology systems"] },
  { y: 150, title: "Document exchange", sub: ["C-CDA summaries"], tone: "purple", partner: ["Other care", "organizations"] },
  { y: 240, title: "FHIR API", sub: ["secured with", "SMART on FHIR"], tone: "green", partner: ["Third-party", "applications"] },
];

export function EhrArchitecture() {
  return (
    <Frame
      id={ID}
      h={350}
      title="Electronic health record architecture"
      desc="An EHR application groups tightly integrated modules (registration and scheduling, clinical documentation, order entry, results review, medication administration, and audit and access control) around a central transactional database that they read and write. The database is copied to a reporting replica that isolates analytic queries. An integration layer connects the EHR to other systems through three channels: an interface engine exchanging HL7 version 2 messages with pharmacy, laboratory and radiology systems; document exchange of C-CDA summaries with other care organizations; and a FHIR API secured with SMART on FHIR for third-party applications."
    >
      <Group x={16} y={16} w={320} h={318} label="EHR application modules" />
      {MODULES.map((m, i) => (
        <Box key={m.join(" ")} x={28 + (i % 2) * 154} y={42 + Math.floor(i / 2) * 48} w={142} h={40} title={m} plain tone="blue" />
      ))}

      <Arrow both pts={[[99, 178], [99, 206]]} />
      <Arrow both pts={[[253, 178], [253, 206]]} />
      <Label x={176} y={192} anchor="middle" muted>read and write</Label>
      <Box x={28} y={206} w={296} h={48} title="Central transactional database" sub="production record" tone="accent" />

      <Arrow dashed pts={[[176, 254], [176, 278]]} />
      <Label x={184} y={266} muted>copied to</Label>
      <Box x={28} y={278} w={296} h={44} title="Reporting replica" sub="isolates analytic queries" tone="amber" />

      <Label x={372} y={31} caps>Integration layer</Label>
      <Label x={584} y={31} caps>Connected systems</Label>
      {CHANNELS.map((c) => (
        <g key={c.title}>
          <Arrow both tone={c.tone} pts={[[336, c.y + 28], [372, c.y + 28]]} />
          <Box x={372} y={c.y} w={160} h={56} title={c.title} sub={c.sub} tone={c.tone} />
          <Arrow both tone={c.tone} pts={[[532, c.y + 28], [584, c.y + 28]]} />
          <Box x={584} y={c.y} w={160} h={56} title={c.partner} plain />
        </g>
      ))}
    </Frame>
  );
}
