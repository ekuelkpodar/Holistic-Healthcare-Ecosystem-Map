import { Box, Frame, Label, makeArrow } from "./parts";

const ID = "dg-fhir-exchange";
const Arrow = makeArrow(ID);

export function FhirExchange() {
  return (
    <Frame
      id={ID}
      h={392}
      title="FHIR API exchange and legacy HL7 v2 messaging"
      desc="API path: a client app first obtains an access token from an authorization server using SMART on FHIR and OAuth 2.0, then calls the FHIR server REST API with requests such as GET /Patient/{id} and GET /Observation?patient=. The FHIR server reads from the EHR database and can consult a terminology service. Legacy path: a lab system sends an HL7 version 2 message to an interface engine, which routes and transforms it into the EHR, where it is stored in the EHR database."
    >
      <Label x={20} y={18} caps>API-based exchange (FHIR)</Label>

      <Box x={270} y={36} w={200} h={56} title="Authorization server" sub="SMART on FHIR / OAuth 2.0" tone="amber" />
      <Box x={570} y={36} w={170} h={56} title="Terminology service" sub="SNOMED CT, LOINC, RxNorm" tone="purple" />

      <Box x={20} y={136} w={150} h={70} title="Client app" sub={["patient- or clinician-", "facing (SMART app)"]} tone="blue" />

      {/* 1: authorization */}
      <Arrow both tone="amber" pts={[[95, 136], [95, 64], [270, 64]]} />
      <Label x={104} y={40} lh={12}>{["1. authorize and", "obtain access token"]}</Label>

      {/* 2: API call */}
      <Arrow both tone="blue" pts={[[170, 176], [270, 176]]} />
      <Label x={220} y={152} anchor="middle" lh={12}>{["2. request with", "access token"]}</Label>
      <Label x={220} y={190} anchor="middle" muted>JSON response</Label>

      <Box
        x={270}
        y={136}
        w={200}
        h={104}
        title="FHIR server (REST API)"
        sub={["GET /Patient/{id}", "GET /Observation?patient=…", "returns FHIR resources"]}
        mono
        subSize={10.5}
        tone="green"
      />

      <Arrow dashed tone="amber" pts={[[340, 136], [340, 92]]} />
      <Label x={348} y={114} muted>token validated</Label>

      <Arrow dashed tone="purple" pts={[[470, 150], [520, 150], [520, 64], [570, 64]]} />
      <Label x={528} y={108} muted lh={12}>{["code lookup,", "validation"]}</Label>

      <Arrow tone="green" pts={[[570, 205], [470, 205]]} />
      <Label x={520} y={219} anchor="middle" muted lh={12}>{["data mapped to", "FHIR resources"]}</Label>
      <Box x={570} y={170} w={170} h={70} title="EHR database" sub="clinical data store" />

      <line x1={20} y1={280} x2={540} y2={280} stroke="var(--border)" strokeWidth={1.5} strokeDasharray="5 4" />
      <Label x={20} y={298} caps>Legacy messaging path (HL7 v2)</Label>

      <Box x={20} y={316} w={150} h={56} title="Lab system" sub="results ready" tone="cyan" />
      <Arrow tone="cyan" pts={[[170, 344], [330, 344]]} />
      <Label x={250} y={332} anchor="middle">HL7 v2 message</Label>
      <Label x={250} y={357} anchor="middle" muted>e.g. ORU^R01 result</Label>
      <Box x={330} y={316} w={170} h={56} title="Interface engine" sub="routes and transforms" tone="cyan" />
      <Arrow tone="cyan" pts={[[500, 344], [600, 344]]} />
      <Label x={550} y={332} anchor="middle">HL7 v2</Label>
      <Box x={600} y={316} w={140} h={56} title="EHR application" sub="files the result" />
      <Arrow pts={[[670, 316], [670, 240]]} />
      <Label x={678} y={278} muted>stores</Label>
    </Frame>
  );
}
