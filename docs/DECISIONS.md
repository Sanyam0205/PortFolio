# Decisions

Only decisions evidenced in code or docs. Reasons are as written in the source unless marked inferred.

| Decision | Reason | Source |
|---|---|---|
| Assistant is keyword/regex only, no LLM | Answers can never invent a claim about Sanyam | `lib/assistant.ts` (header comment), `README.md` |
| All facts in one content file | Page and assistant read one source of truth | `content/portfolio.ts`, `README.md` |
| Figure is a GLSL SDF shader, not a 3D model or video | Developer's own build; no model files | `README.md` |
| `figure/avatar.ts` has no React; events only | Page and figure can change independently | `README.md` |
| Important info is real HTML text | Searchable without the figure | `CLAUDE.md`, `handover.md` |
| Publish directory `.next`, set in Netlify UI, no `netlify.toml` | Build fails without it | `handover.md` |
| Site URL: `NEXT_PUBLIC_SITE_URL`, else Netlify `URL`, else localhost | Share preview needs an absolute address | `app/layout.tsx` |
| Phone number is not on the site | Owner choice | `handover.md` |
| Availability, notice period, work authorization not stated | Not on the résumé; figure points to email | `handover.md` |
| Headline says "software engineer"; exact title under Experience | Owner choice | `handover.md` |
| Purchase Order Automation Tool left out | Already under the ReKart internship | `handover.md` |
| GiggleGig is the project's one name (formerly Job Search OS) | Owner confirmation, 2026-11-15 | this session; `content/portfolio.ts` |
| No `PRODUCT.md`; `CLAUDE.md` holds the product constraints | Owner confirmation, 2026-11-15 | this session |
| Handover and other docs are tracked, not gitignored | Owner confirmation, 2026-11-15 | `.gitignore` |
| Lint `react-hooks/refs` and `react-hooks/immutability` off | Flag the deliberate per-frame ref/DOM writes; refactor would risk behaviour | `eslint.config.mjs` |
| Vitest for unit tests, ESLint via `eslint-config-next` | Owner asked for lint and tests; tool choice is mine, inferred as the lightest fit | `package.json` |
| Netlify free-plan badge is not hidden | Layout works around it (phone tabs in header) | `CLAUDE.md`, `handover.md` |
