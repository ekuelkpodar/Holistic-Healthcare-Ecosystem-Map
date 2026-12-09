import Anthropic from "@anthropic-ai/sdk";
import { getTutorConfig } from "@/lib/tutor/provider";
import { isPersonalMedicalRequest, PERSONAL_REFUSAL, sanitizeQuestion } from "@/lib/tutor/policy";
import { formatContext, retrieve } from "@/lib/tutor/retrieve";
import { rateLimit } from "@/lib/tutor/rate-limit";

export const dynamic = "force-dynamic";
const json = (body: unknown, status = 200, headers: Record<string, string> = {}) => Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

/** Status probe: lets the UI show whether the tutor is configured, without revealing configuration. */
export function GET() { const c = getTutorConfig(); return json({ enabled: c.enabled, reason: c.enabled ? null : c.reason }); }

export async function POST(req: Request) {
  const config = getTutorConfig();
  if (!config.enabled) return json({ error: config.reason }, 503);
  if (!(req.headers.get("content-type") ?? "").includes("application/json")) return json({ error: "Expected application/json." }, 415);
  // Same-origin only: the endpoint is not a public API.
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host")) return json({ error: "Cross-origin requests are not allowed." }, 403);
  const ip = (req.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim();
  const rl = rateLimit(ip, Number(process.env.TUTOR_RATE_LIMIT_PER_MIN ?? 10));
  if (!rl.ok) return json({ error: "Too many questions. Please wait a moment." }, 429, { "Retry-After": String(rl.retryAfter) });

  let body: unknown;
  try { const raw = await req.text(); if (raw.length > 4000) return json({ error: "Request too large." }, 413); body = JSON.parse(raw); } catch { return json({ error: "Invalid JSON." }, 400); }
  const question = sanitizeQuestion((body as { question?: unknown } | null)?.question);
  if (!question) return json({ error: "Ask a question between 3 and 600 characters." }, 400);

  if (isPersonalMedicalRequest(question)) return json({ answer: PERSONAL_REFUSAL, sources: [], refused: true });
  const sources = retrieve(question);
  const cite = sources.map(({ n, title, kind, href }) => ({ n, title, kind, href }));
  if (sources.length === 0) return json({ answer: "I couldn’t find anything in the Atlas about that. Try the search page with a different term.", sources: [], refused: false });
  try {
    const a = await config.provider.answer(question, formatContext(sources));
    return json({ answer: a.text, sources: cite, refused: a.refused });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) return json({ error: "The model provider is rate limiting requests. Try again shortly." }, 503);
    if (error instanceof Anthropic.AuthenticationError) return json({ error: "The tutor’s provider credentials were rejected. Ask the site operator to check the configuration." }, 503);
    if (error instanceof Anthropic.APIError) return json({ error: "The model provider returned an error. Try again later." }, 502);
    return json({ error: "The tutor could not answer right now." }, 500);
  }
}
