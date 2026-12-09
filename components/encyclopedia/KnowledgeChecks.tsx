"use client";
import { useState } from "react";
import type { TKnowledgeCheck } from "@/lib/schemas";

export default function KnowledgeChecks({ checks, onAllCorrect }: { checks: TKnowledgeCheck[]; onAllCorrect?: () => void }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const pick = (qi: number, oi: number) => {
    const next = { ...picked, [qi]: oi };
    setPicked(next);
    if (onAllCorrect && checks.every((c, i) => next[i] === c.answerIndex)) onAllCorrect();
  };
  return (
    <ol className="space-y-4" data-testid="knowledge-checks">
      {checks.map((c, qi) => {
        const chosen = picked[qi];
        const answered = chosen !== undefined;
        return (
          <li key={qi} className="card">
            <fieldset>
              <legend className="font-medium">{qi + 1}. {c.question}</legend>
              <div className="mt-2 space-y-1.5">
                {c.options.map((o, oi) => (
                  <label key={oi} className="flex cursor-pointer items-start gap-2 text-sm">
                    <input type="radio" name={`kc-${qi}-${c.question.slice(0, 12)}`} checked={chosen === oi} onChange={() => pick(qi, oi)} className="mt-1" />
                    <span>{o}{answered && oi === c.answerIndex ? <strong className="ml-2 text-accent">✓ correct answer</strong> : null}{answered && chosen === oi && oi !== c.answerIndex ? <strong className="ml-2">✗ not quite</strong> : null}</span>
                  </label>
                ))}
              </div>
              {answered && <p className="mt-3 rounded-lg bg-surface-2 p-3 text-sm" role="status"><strong>{chosen === c.answerIndex ? "Correct. " : "Explanation: "}</strong>{c.explanation}</p>}
            </fieldset>
          </li>
        );
      })}
    </ol>
  );
}
