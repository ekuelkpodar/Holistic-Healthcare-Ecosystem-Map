# Security

## Threat model

A public, read-only educational site. No accounts, no user-generated content stored server-side, no patient data. The realistic risks are content injection through Markdown, abuse of the optional tutor endpoint, and leaking a provider key.

## Controls in place

| Area | Control |
|---|---|
| Headers | CSP (`default-src 'self'`, `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`; `X-Powered-By` removed (`next.config.ts`) |
| Markdown | Rendered with `react-markdown` without raw HTML; no `dangerouslySetInnerHTML` on content |
| External links | `rel="noopener noreferrer"` and `target="_blank"` via the `Ext` component; URLs are schema-validated |
| Routes | Static params only (`dynamicParams = false`); unknown slugs return 404 |
| Client state | Learning progress and theme in `localStorage`; nothing is sent to the server |
| Secrets | None required. `.env*` is git-ignored (except `.env.example`); provider keys are read only on the server |
| Tutor endpoint | Disabled unless `TUTOR_ENABLED=true` and credentials exist; JSON only; same-origin check; 4 KB body limit; 3–600 character question, control characters stripped; per-IP rate limit; personal-medical-question pre-filter; no tools, code execution or browsing; no server-side fetch of user-supplied URLs (no SSRF surface); generic error messages |
| Prompt injection | Retrieved Atlas text is wrapped in delimiters, angle brackets are neutralised, and the system prompt instructs the model to treat it as data |
| Content safety | Infrastructure and cybersecurity material is generic and defensive; no real facility is described; all scenarios are synthetic |

## Known limitations

- The CSP allows `'unsafe-inline'` for scripts and styles (required by Next.js static bootstrapping and chart style attributes).
- The tutor rate limiter is in-memory per server instance and trusts `X-Forwarded-For`; deploy behind a proxy that sets it, and use a shared store when scaling out.
- The personal-medical-question filter is a heuristic plus a model instruction, not a guarantee.
- No dependency audit beyond `npm install` reporting 0 known vulnerabilities on 2026-12-09.

## Reporting

Open a private security advisory on the repository rather than a public issue.
