import { Box, Frame, Label, STROKE, makeArrow } from "./parts";

const ID = "dg-data-pipeline";
const Arrow = makeArrow(ID);

const SOURCES = ["EHR", "Claims", "Labs", "Devices", "Imaging"];
const CONSUMERS = ["Analytics / BI", "Machine learning", "Registries"];
const GOVERNANCE = ["Identity resolution", "Data quality", "Lineage", "De-identification", "Access control"];

export function DataPipeline() {
  const sy = (i: number) => 40 + i * 34;
  const cy = (i: number) => 50 + i * 52;
  const stY = 67;
  const stH = 110;
  const mid = stY + stH / 2; // 122
  const bandY = 228;
  return (
    <Frame
      id={ID}
      h={316}
      title="Healthcare data pipeline"
      desc="Data from sources (EHR, claims, labs, devices and imaging) is ingested in batch or streaming mode into a raw zone or data lake, then transformed and mapped to standard terminologies and models such as the OMOP common data model or FHIR, loaded into a curated warehouse, and used for analytics, machine learning and registries. A governance band spans all stages: identity resolution, data quality, lineage, de-identification and access control."
    >
      <Label x={16} y={24} caps>Sources</Label>
      {SOURCES.map((s, i) => (
        <g key={s}>
          <Box x={16} y={sy(i)} w={84} h={28} title={s} plain tone="rose" />
          <Arrow head={false} pts={[[100, sy(i) + 14], [112, sy(i) + 14]]} />
        </g>
      ))}
      <Arrow head={false} pts={[[112, sy(0) + 14], [112, sy(4) + 14]]} />
      <Arrow pts={[[112, mid], [130, mid]]} />

      <Label x={130} y={52} caps>Pipeline stages</Label>
      <Box x={130} y={stY} w={96} h={stH} title="Ingestion" sub={["batch and", "streaming"]} tone="blue" />
      <Arrow pts={[[226, mid], [246, mid]]} />
      <Box x={246} y={stY} w={96} h={stH} title="Raw zone" sub={["data lake,", "source format", "preserved"]} tone="cyan" />
      <Arrow pts={[[342, mid], [362, mid]]} />
      <Box x={362} y={stY} w={130} h={stH} title="Transformation" sub={["cleaning and", "terminology mapping,", "e.g. to OMOP CDM", "or FHIR"]} tone="purple" />
      <Arrow pts={[[492, mid], [512, mid]]} />
      <Box x={512} y={stY} w={96} h={stH} title={["Curated", "warehouse"]} sub={["conformed,", "query-ready"]} tone="green" />

      <Label x={636} y={34} caps>Uses</Label>
      <Arrow head={false} pts={[[608, mid], [620, mid]]} />
      <Arrow head={false} pts={[[620, cy(0) + 20], [620, cy(2) + 20]]} />
      {CONSUMERS.map((c, i) => (
        <g key={c}>
          <Arrow pts={[[620, cy(i) + 20], [636, cy(i) + 20]]} />
          <Box x={636} y={cy(i)} w={108} h={40} title={c} plain tone="amber" />
        </g>
      ))}

      {/* governance band */}
      {[178, 427, 560].map((x) => (
        <Arrow key={x} dashed pts={[[x, bandY], [x, stY + stH]]} />
      ))}
      <rect x={16} y={bandY} width={728} height={72} rx={8} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={STROKE} />
      <Label x={28} y={bandY + 15} caps>Governance (applies across every stage)</Label>
      {GOVERNANCE.map((g, i) => (
        <Box key={g} x={28 + i * 142} y={bandY + 30} w={136} h={30} title={g} plain rx={6} />
      ))}
    </Frame>
  );
}
