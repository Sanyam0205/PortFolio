# Handover: Sanyam Singh portfolio

**Snapshot from 2026-10-30; current state lives in `docs/STATUS.md` and history in `docs/HISTORY.md` (`CLAUDE.md` and `docs/` are local-only and gitignored, so they are not on GitHub).** Written from the project files and the build session, and updated the same day after the first deployment. Statements marked **Unknown** or **Needs confirmation** could not be verified from the files or from checks run in the session.

## 1. Project identity and purpose

A personal developer portfolio for **Sanyam Singh** (Software Development Engineer I, India) aimed at **recruiters and hiring managers** who have a minute or two, and secondarily at engineers on a hiring panel (see `CLAUDE.md`).

The page is a **split screen**:

- **Left (about 42%):** a soft white 3D-style figure with a round head, two black eyes and a maroon-and-black striped scarf. It stands on a white zigzag staircase and walks down it as the visitor scrolls. It talks in a speech bubble, offers reply chips, and accepts typed questions.
- **Right (about 58%):** the information: About, Work (two projects), Experience (jobs, education, certifications, clickable skills), Contact.

Main flows:

1. Scroll: the figure walks down the stairs, one section per group of flights.
2. Click a project tile: the tile flies to the figure's raised hands, then grows into a project view (problem, what was built, where it stands) while the figure points at it.
3. Click a skill: matching projects are lit up and the figure points at the first.
4. Ask a question: answered from a keyword matcher over [content/portfolio.ts](content/portfolio.ts). Unknown questions get an honest "not in my portfolio" reply.
5. Contact: the door sign beside the figure opens and copies the email.
6. A "Download résumé" button is fixed top right on every section.
7. On touch screens: tap the mini figure to bring him back full size, drag and throw him, tap the stairs to send him there; he looks at what you're reading and steps out of the strip to catch a project.

**Stage:** live at https://itsamesanyam.netlify.app, deployed from https://github.com/Sanyam0205/PortFolio (`main`). Placeholder content has been replaced with real content from the résumé and project READMEs. Project screenshots, videos and links are still to come.

## 2. Architecture and structure

Next.js App Router, one page. The figure is **not a 3D model**: it is a signed-distance-field shape raymarched in a fragment shader on a full-viewport canvas, plus a plain TypeScript class that decides what the figure does.

```
scroll / pointer / UI events
        │
        ▼
figure/avatar.ts  ── per-frame joint positions, head/eye angles, marks ──►  components/Stage.tsx ──► figure/shader.ts (GLSL)
        ▲  events: say(), zone(), signs()                                    (R3F canvas, signs, hit area, marks)
        │
components/Portfolio.tsx  (page, conversation, project catch, skills, copy-email)
        │
        ├── content/portfolio.ts   (all facts: single source of truth)
        └── lib/assistant.ts       (keyword answers read only from the content file)
```

| Path | Responsibility |
|---|---|
| [content/portfolio.ts](content/portfolio.ts) | All site facts: name, intro, facts strip, experience, education, certifications, skill groups, two projects, email, contact rows, `resumeUrl`. |
| [components/Portfolio.tsx](components/Portfolio.tsx) | The whole page UI: header, guide panel (bubble, option chips, ask box), About/Work/Experience/Contact, project view, tile "flyer" animation, skill highlighting, copy-email door, mobile compact guide and bottom tabs. Creates the `Avatar` once and wires its events to React state. |
| [components/Stage.tsx](components/Stage.tsx) | Loaded client-only (`dynamic`, `ssr:false`). Hosts the R3F `<Canvas>` and a full-screen quad shader material, feeds `Avatar` output into shader uniforms each frame, and moves DOM that rides on the figure (hand-lettered signs, the Contact door, the invisible grab/poke hit area, `?`/spark/`z` marks). Includes the static SVG figure fallback when WebGL is missing. Lowers DPR automatically if frames are slow. |
| [figure/avatar.ts](figure/avatar.ts) | The figure's behaviour, no React. Maps scroll position to progress along the stairs, walking and arm/leg poses, head and eye tracking of the pointer, following the pointer along the stairs, drag/throw/bounce physics, sit and sleep when idle, panting after fast scrolling, hover pointing, the tile catch pose, muffler tail springs, and a layered speech "quip" system. |
| [figure/shader.ts](figure/shader.ts) | GLSL: the soft pear-shaped body, mitts, feet, head, eyes and striped muffler as signed distance functions; toon shading with a soft outline; the staircase drawn as ink lines with a pale fill; a soft shadow. |
| [lib/assistant.ts](lib/assistant.ts) | Regex/keyword question matcher. Returns `{ say, action? }`. An action (scroll to section, open a project, copy email) may accompany an answer but never replaces it. |
| [app/layout.tsx](app/layout.tsx) | Fonts (Hanken Grotesk, Shantell Sans via `next/font/google`), metadata, Open Graph config. |
| [app/globals.css](app/globals.css) | All styles, design tokens, SVG filters usage, phone layout (`@media (max-width: 980px)`), reduced-motion rules. |
| [app/opengraph-image.tsx](app/opengraph-image.tsx) | Generated 1200×630 share image with a flat SVG version of the figure. |
| [.github/preview.png](.github/preview.png) | Screenshot used by the README. |
| [.github/workflows/ci.yml](.github/workflows/ci.yml), `.nvmrc` | CI workflow and the Node version it uses (22, inferred). |
| [app/icon.svg](app/icon.svg) | Favicon. |
| [.impeccable/surfaces/app-page-tsx.md](.impeccable/surfaces/app-page-tsx.md) | Design "direction contract" (thesis, own-world, story, first viewport). |
| [.impeccable/critique/](.impeccable/critique/2026-10-30T12-33-56Z__app-page-tsx.md) | Saved design critique (18/32, assessed before that round's fixes). |

**External services:** none in the app at runtime. Fonts come from Google Fonts at build time through `next/font`. No database, API calls, queues or analytics. Netlify hosts the site and injects its own "Powered by Netlify" badge (see section 5).

**Design exploration artifact:** a design canvas of the earlier directions lives at `https://claude.ai/artifact/3NR1G41bT5L6XAwM58meEL` (private to the owner). It is reference only; the real site is this repository.

## 3. Technology and setup

- **Languages/frameworks:** TypeScript (strict), React 19.3.1, Next.js 16.4.3 (App Router), `@react-three/fiber` 9.8.2, `three` 0.187.0, GLSL (inline strings), plain CSS. Verified from [package.json](package.json).
- **Prerequisites:** Node.js and npm. The session used Node v26.13.0 and npm 11.20.0. Minimum supported versions: **Unknown**.
- **Commands** (all defined in `package.json`):

```bash
npm install
npm run dev          # http://localhost:3000
npm run build
npm run start        # production server (the session ran it on port 3100: npx next start -p 3100)
npm run typecheck    # tsc --noEmit
npm run lint         # eslint .
npm test             # vitest run
```

- **Lint and tests:** ESLint (`eslint.config.mjs`, flat config from `eslint-config-next`) and Vitest (`vitest.config.mts`, tests in `lib/*.test.ts`). Added after this handover was written; see `docs/STATUS.md`. CI: `.github/workflows/ci.yml` (GitHub Actions; Node version from `.nvmrc`, 22) runs typecheck, lint with `--max-warnings 0`, test and build on pushes to `staged` and `main` and on pull requests; there is no deploy step.
- **Environment variables:** only one, optional.
  - `NEXT_PUBLIC_SITE_URL`: the public site address, used by [app/layout.tsx](app/layout.tsx) as `metadataBase` for the share preview. If unset it falls back to `URL`, which Netlify sets during builds, then to `http://localhost:3000`. No secrets are used anywhere.
- **Hosting:** Netlify, connected to GitHub, with the publish directory set to `.next` in the Netlify UI (build fails without it; there is no `netlify.toml`). The build ran on Netlify's default Node version.

## 4. Current state

**Working (verified in a headless browser, see section 6):**

- All sections render with real content, no `[bracket]` placeholders remain on the page.
- Stairs persist through the whole page; figure walks with scroll; signs, pinned off-screen signs and the Contact door work; door click copies the email.
- Click a project: catch animation, project view, focus moves to Close, background is `inert`, Esc and Close work, top nav closes it.
- Assistant answers: email, education, "do you know X" (yes/no from the skill list), project by number or name, "what was hard", where a project stands, how the figure is built, availability-type questions (sends to email), unknown (honest fallback).
- Skills: clicking a skill used by a project lights the matching projects and dims the rest.
- Phone (400×809, touch emulated): the guide folds into a strip while reading; an Ask button or tapping the figure reopens it; section tabs sit in the header; touch drag and tap-to-walk work; the figure opens full size for the catch; the project view scrolls with Close reachable and the figure still visible; no horizontal overflow.
- Keyboard: tabbing to the figure shows a "Press Enter to say hi" label and Enter pokes him. Clicking him then pressing arrow keys shows no focus ring.
- Open Graph image route returns a PNG.
- `npm run build` and `tsc --noEmit` passed on the last change; the Impeccable design detector returned no findings.

**Known broken / needs a fix:**

- Nothing known to be broken in the code. The résumé path is fixed: `/Sanyam_Singh_Resume.pdf` returned 200 on the live site.
- **The latest fixes are not deployed until pushed.** See "Git" below. Until then the live site still has the tabs under the badge, the focus ring, and a share preview image pointing at `localhost` (confirmed in the live HTML).

**Incomplete (by design, waiting on the owner):**

- No project screenshots, videos, `liveUrl` or `sourceUrl`; the project view shows the summary with "coming soon".
- LinkedIn and GitHub URLs: the résumé text did not expose them. Those contact rows stay hidden until `href` is set.
- `sourceUrl` for the site itself (shown in the "How he's built" note) is empty.

**Decisions made in this session (preserve unless the owner changes them):**

- Two projects: **breakAPI** and **GiggleGig** (formerly called Job Search OS; must say it is built on the open-source career-ops engine). The Automated Academic Publication Profiler was removed on 2026-11-24 (owner choice). The Purchase Order Automation Tool was left out because it is already under the ReKart internship.
- The headline says "software engineer"; the exact title (SDE I) is under "Currently" and Experience.
- Phone number is deliberately not on the site. Availability, notice period and work authorization are not on the résumé, so the site does not state them; the figure points those questions to email.
- Tone: warm, never silly (no "poke me" language, no "That tickles").
- Résumé button, door and email are the conversion path.

**Git:** branch `main`, remote `origin` at https://github.com/Sanyam0205/PortFolio.git, see `docs/HISTORY.md` for commits (this paragraph was written when there was one). The owner pushes. Pushing `main` redeploys on Netlify.

## 5. Important implementation details

- **Single source of truth:** keep every fact in [content/portfolio.ts](content/portfolio.ts). The page, skill buttons and the assistant all read it. A project's `skills` strings **must exactly match** names in `skillGroups` or skill highlighting finds nothing. Skills not used by any project render as plain text (not clickable) on purpose.
- **`Avatar` is framework-free.** Keep React out of [figure/avatar.ts](figure/avatar.ts). Page and figure talk only through `AvatarEvents` (`say`, `zone`, `signs`) and method calls (`beginCatch`, `present`, `release`, `hover`, `celebrate`, `think`, `answered`, `navigate`).
- **Stairs and scroll are coupled.** `Avatar.measure(workTop, experienceTop, contactTop, maxScroll)` converts section positions into whole numbers of stair flights, always an **even** number per section so the figure ends on the right-hand landing beside the content. Adding or removing a section means updating `Zone`, `measure`, `updateZone`, the sign list and the `SECTIONS` array in `Portfolio.tsx`.
- **Guard against zero-size stage.** `setStage` ignores rects under 8px. Without this, the phone guide folding can drive `scale` to 0 and produce `NaN` camera values (a grey wash over the page). This was a real bug.
- **Rendering cost.** The shader raymarches inside a bounding box only; the canvas is full viewport at DPR up to 1.75 and drops automatically if frames exceed about 28ms. `frameloop="always"` means continuous GPU use even while idle (possible improvement).
- **Uniform gotcha.** R3F copies the `uniforms` object onto the material, so [components/Stage.tsx](components/Stage.tsx) writes to `material.uniforms`, not to the original object.
- **Accessibility choices:** the canvas is `aria-hidden`; speech is also in an `aria-live` region; the figure has a real `<button>` hit area; `main` is `inert` while a project is open; `prefers-reduced-motion` stops animation and skips the flight; WebGL missing shows a static SVG figure and an honest bubble line. Hover/pointing is also triggered by keyboard focus on tiles.
- **Assistant limits:** it is regex matching, not AI. Odd phrasing can misroute (for example "why should I hire you" returns the contact line). Answers can never invent facts because they only read the content file.
- **Intentionally not done:** bouncy text (user explicitly excluded it).
- **Netlify badge: do not hide it.** Netlify's script (`/.netlify/scripts/hud?variant=public`) injects a fixed iframe, 216×92px, at the bottom right above everything, and its source says that on the free tier the badge is part of the plan. So the layout works around it: phone tabs moved into the header, and the page and project view have extra bottom padding. A paid Netlify plan or another host would remove it.
- **Focus handling.** `usingPointer` in [components/Portfolio.tsx](components/Portfolio.tsx) tracks the last input type. Focus moves to Close and back to the tile only for keyboard users, and buttons and links blur after a pointer press, because otherwise pressing an arrow key draws a focus ring on the last thing clicked. The figure's hit area shows a text label instead of a ring.
- **Touch behaviour.** Window `pointerdown` feeds tap positions into `Avatar.pointerMove` (he looks there, and walks if it's on the stage). `attend()` in `Portfolio.tsx` sets his gaze to the heading or tile nearest the middle of the screen and points at a tile after a 900ms pause. `.figure-hit` is `touch-action: none`, so a swipe that starts on the figure grabs him instead of scrolling. `Avatar.setStage` uses a closer crop when the stage is under 140px wide.
- **Technical debt / risks:**
  - Several magic numbers in the figure's proportions and camera band (documented only by code).
  - `Shot` typing and `image` handling exist but are unused until media is added; `Shot` now also supports `video` (used by breakAPI and GiggleGig).
  - Project view has no URL, no previous/next, and the catch replays each open (critique P1, still open).
  - Only `lib/assistant.ts` has unit tests; the figure and page have none.
  - A few tap targets were just under 44px in the last measurements (brand link and nav links, partly fixed). Needs a fresh check.

**Typing on phones.** While the input has focus, the `typing` state stops the scroll handler folding the guide. Folding it would hide the input with `display: none`, which drops focus and closes the keyboard. The input stays at 16px on phones because iOS zooms the page for anything smaller. The panel takes its height from `visualViewport` so the input sits above the keyboard, and on phones sending a message blurs the input so he isn't covered while answering. Tested by emulating the keyboard's resize and scroll in a touch browser, not yet confirmed on a real phone.

## 6. Verification

**Performed in this session:**

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Passed after the last code change. |
| `npx next build` | Passed after the last code change (routes: `/`, `/icon.svg`, `/opengraph-image`, `/_not-found`). |
| `impeccable detect --json app components` | `[]` (no findings), last run after the badge, focus and touch changes. |
| Netlify production build | Succeeded once the publish directory was set to `.next` (site live at the first commit). Latest changes not deployed. |
| Live site checks | Page and résumé PDF return 200. `og:image` in the live HTML pointed at `localhost:3000`; fixed in code, not yet deployed. |
| Touch and keyboard script at 400×809 and 1280×720 (headless Brave, emulated touch) | Touch drag, tap-to-walk, catch, project view, tabs, copy email, focus behaviour: as expected. No page errors. |
| Headless Brave via `playwright-core`, SwiftShader (software GL), 1440×860 and 390×844 | Page errors: none. No horizontal overflow on phone. Behaviours listed in section 4 as "working" were exercised by scripted clicks, typing and screenshots. |
| Assistant spot checks (email, education, python yes, rust no, project 4, project 2, who are you, how built) | Answers as expected. |
| Independent design review | Run once (score 18/32, 0 P0, 4 P1), **before** the latest fixes. Not re-run. |

**Not performed, or not verifiable here:**

- Real GPU performance and smoothness. The browser used software rendering (frame times 30–100ms there), so this is **Unknown**.
- A real phone, Safari/iOS, Firefox, a screen reader, the soft keyboard on mobile.
- The no-WebGL fallback visually; the résumé download click on the live site.
- Touch pointing at a tile you stop on: the script ran, but the only measurement was a very small change in the figure's size, so it isn't confirmed visually.
- The badge overlap on the live site after the fix, since headless runs against the local build have no Netlify badge. The padding was set from the size in Netlify's script.
- The finish review and the DESIGN.md write-up (both were stopped before finishing; **`DESIGN.md` does not exist**).

**Recommended next checks:** after pushing, open the live site on a real phone and laptop and paste the link into Slack or LinkedIn to check the preview; re-run `/impeccable critique`; run Lighthouse; keyboard-only and VoiceOver pass.

## 7. Handover for the next session

**Single most useful next action:** commit and push the working tree to `main`, then check the live site on a real phone (tabs clear of the badge, drag, catch) and paste the link somewhere to confirm the share preview.

**Prioritised tasks:**

1. Commit, push and check the live site (owner pushes).
2. Add LinkedIn and GitHub URLs as `href` on the contact rows (**blocked on owner**: addresses not available).
3. Project pages with their own URL plus previous/next, and play the full catch only on the first open (critique P1).
4. Add project screenshots, videos and live/source links once the projects are deployed (**blocked on owner**; video support needs a small addition to `Shot` and the project view).
5. Test on a real GPU and phone; consider lowering frame rate while idle (`frameloop`).
6. Decide whether the free-plan badge is acceptable; removing it means a paid plan or another host.
7. Re-run the design critique and write `DESIGN.md` if wanted.
8. Optional ideas the owner liked: "how he's built" source link, a paste-a-job-description matcher (needs an LLM; do only after assistant reliability is higher).

**Questions needing answers:**

- LinkedIn and GitHub addresses?
- Is a custom domain wanted?
- Is "GiggleGig (Job Search OS) … for entry-level software roles" the wording the owner wants public?
- Should the Purchase Order Automation Tool replace or join the two projects?
- Should availability, notice period or work authorization appear on the site?

**How to resume:**

1. Read `CLAUDE.md`, `docs/STATUS.md`, then [content/portfolio.ts](content/portfolio.ts).
2. `npm install && npm run dev`, open http://localhost:3000, scroll top to bottom, click a project, click a skill, click the Contact door.
3. Skim [components/Portfolio.tsx](components/Portfolio.tsx), then [figure/avatar.ts](figure/avatar.ts) (`step()` is the heart), then [figure/shader.ts](figure/shader.ts).
4. For the design intent: [.impeccable/surfaces/app-page-tsx.md](.impeccable/surfaces/app-page-tsx.md) and the saved critique.

Note: a background production server may still be running on port 3100 from this session; stop it with `pkill -f "next start -p 3100"` if it conflicts. The README screenshot came from software rendering, so the figure may look slightly rougher than on a real graphics card.
