# Status

Last verified: 2026-11-15 (working tree, branch `main`, HEAD `1cae014`).

## Current focus

Docs workflow set up and lint and tests configured. No feature work in progress.

## Done recently

- Added ESLint (`eslint.config.mjs`) and Vitest (`vitest.config.mts`, 5 tests for `lib/assistant.ts`) with `npm run lint` and `npm test`.
- Added `CLAUDE.md` (rewritten), `docs/STATUS.md`, `docs/HISTORY.md`, `docs/DECISIONS.md`.
- Corrected stale `README.md`, `handover.md` and `understanding.md`: removed links to the nonexistent `PRODUCT.md`, project is named GiggleGig, video support exists.
- `handover.md`, `understanding.md` and the `.impeccable` surfaces and critique docs are no longer gitignored.
- Last committed work (2026-11-05): GiggleGig and breakAPI screenshots and videos, education details.

## Next steps

1. Review and commit the uncommitted changes (owner decides).
2. Push to `main` to redeploy on Netlify.
3. Add LinkedIn and GitHub `href`s in `content/portfolio.ts` (blocked on owner).
4. Add Academic Publication Profiler screenshots and links when they exist.
5. Real phone and real GPU pass.

## Known state

| Check (2026-11-15) | Result |
|---|---|
| `npm run typecheck` | passes |
| `npm run build` | passes (routes `/`, `/_not-found`, `/icon.svg`, `/opengraph-image`) |
| `npm run lint` | 0 errors, 1 warning (`react-hooks/exhaustive-deps`, `flight.current` in `components/Portfolio.tsx` cleanup) |
| `npm test` | 5 passed, 1 file |

- Uncommitted: the changes above, plus `AGENTS.md` deleted (intentional; `next dev` regenerates it).
- Lint rules `react-hooks/refs` and `react-hooks/immutability` are off, because they flag the deliberate imperative render-loop code (see `docs/DECISIONS.md`).
- Not configured: CI, `netlify.toml` (publish directory `.next` is set in the Netlify UI per `handover.md`), tests for `figure/avatar.ts` or the page.
- `graphify-out/` is still gitignored (generated tool output, not hand-written docs). `.impeccable/*` other than `surfaces/` and `critique/` is ignored.
- Not verified here: the live site, deployment state, real devices, screen readers.

## Open questions

- Are LinkedIn and GitHub URLs wanted on the site, and what are they?
- Custom domain wanted?
- Should availability, notice period or work authorization appear on the site? (`handover.md`)
- Should `.claude/settings.local.json` stay tracked? (it holds only two allow-list entries)

## Known gaps

- No tests for the figure or page; assistant can misroute unusual phrasing.
- Academic Publication Profiler has no screenshots or links.
- No real-device performance pass; no idle frame-rate drop.
- Projects have no shareable URLs.
- No `DESIGN.md`; the saved design critique (18/32) predates later fixes.
