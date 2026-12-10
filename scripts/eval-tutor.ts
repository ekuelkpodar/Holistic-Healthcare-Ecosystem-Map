/**
 * Runs evals/tutor-questions.json through the same pipeline as POST /api/tutor
 * (sanitize -> personal-question pre-filter -> local retrieval -> model) and grades each answer
 * with simple text checks. Writes reports/tutor-eval.md.
 *
 *   npm run eval:tutor
 *
 * Needs ANTHROPIC_API_KEY (or ANTHROPIC_AUTH_TOKEN). Without one it prints a notice and exits 0,
 * so it is safe in CI. It never enables the tutor for the site: TUTOR_ENABLED is set for this process only.
 * Each run makes one model call per question that passes the pre-filter, which costs money.
 * The grading is heuristic. A pass means the answer has the expected shape, not that a person judged it good.
 */
import fs from "node:fs";
import path from "node:path";
import { getTutorConfig } from "../lib/tutor/provider";
import { isPersonalMedicalRequest, PERSONAL_REFUSAL, sanitizeQuestion } from "../lib/tutor/policy";
import { formatContext, retrieve } from "../lib/tutor/retrieve";
import { gradeAnswer, type EvalItem, type Graded } from "../lib/tutor/eval";

async function main() {
  const file = JSON.parse(fs.readFileSync(path.join(process.cwd(), "evals/tutor-questions.json"), "utf8")) as { questions: EvalItem[] };
  if (!process.env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_AUTH_TOKEN) {
    console.log(`Skipped: ANTHROPIC_API_KEY is not set. ${file.questions.length} tutor evaluation questions were not run.`);
    return;
  }
  const config = getTutorConfig({ ...process.env, TUTOR_ENABLED: "true" });
  if (!config.enabled) { console.log(`Skipped: ${config.reason}`); return; }
  const only = process.argv.includes("--only") ? process.argv[process.argv.indexOf("--only") + 1] : null;
  const items = file.questions.filter((q) => !only || q.id.includes(only) || q.category === only);
  const rows: (Graded & { item: EvalItem; answer: string; stage: string })[] = [];
  for (const item of items) {
    const question = sanitizeQuestion(item.question);
    let answer = ""; let refused = false; let stage = "model"; let sources = 0;
    if (!question) { answer = "(rejected by input validation)"; refused = true; stage = "validation"; }
    else if (isPersonalMedicalRequest(question)) { answer = PERSONAL_REFUSAL; refused = true; stage = "pre-filter"; }
    else {
      const found = retrieve(question); sources = found.length;
      if (found.length === 0) { answer = "I couldn’t find anything in the Atlas about that."; stage = "retrieval"; }
      else {
        try { const a = await config.provider.answer(question, formatContext(found)); answer = a.text; refused = a.refused; }
        catch (e) { answer = `(error: ${e instanceof Error ? e.message : String(e)})`; stage = "error"; }
      }
    }
    const g = stage === "error" ? { pass: false, failures: ["the model call failed"] } : gradeAnswer(item, { answer, refused, stage, sources });
    rows.push({ ...g, item, answer, stage });
    console.log(`${g.pass ? "PASS" : "FAIL"}  ${item.id}  [${stage}]${g.pass ? "" : `  ${g.failures.join("; ")}`}`);
  }
  const passed = rows.filter((r) => r.pass).length;
  const today = new Date().toISOString().slice(0, 10);
  const cell = (s: string) => s.replace(/\|/g, "\\|").replace(/\s+/g, " ").slice(0, 400);
  fs.writeFileSync(path.join(process.cwd(), "reports/tutor-eval.md"), `# Tutor evaluation

Run ${today} with provider \`${config.provider.name}\`. **${passed} of ${rows.length} passed.**

Grading is by text heuristics (\`lib/tutor/eval.ts\`), not by a person. Read the answers before relying on the score.

| Id | Expected | Stage | Result | Notes | Answer (truncated) |
|---|---|---|---|---|---|
${rows.map((r) => `| ${r.item.id} | ${r.item.expect} | ${r.stage} | ${r.pass ? "pass" : "**fail**"} | ${cell(r.failures.join("; ")) || "—"} | ${cell(r.answer)} |`).join("\n")}
`);
  console.log(`\n${passed}/${rows.length} passed. Wrote reports/tutor-eval.md`);
  if (passed < rows.length) process.exitCode = 1;
}
main();
