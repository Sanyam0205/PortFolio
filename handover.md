# Handover: Sanyam Singh portfolio

How the site is built and what to know before changing it. Every fact shown on the site is in [content/portfolio.ts](content/portfolio.ts).

## 1. Project identity and purpose

A personal developer portfolio for **Sanyam Singh** (Software Development Engineer I, India) aimed at **recruiters and hiring managers** who have a minute or two, and secondarily at engineers on a hiring panel.

The page is a **split screen**:

- **Left (about 42%):** a soft white 3D-style figure with a round head, two black eyes and a maroon-and-black striped scarf. It stands on a white zigzag staircase and walks down it as the visitor scrolls. It talks in a speech bubble, offers reply chips, and accepts typed questions.
- **Right (about 58%):** the information: About, Work (three projects), Experience (jobs, education, certifications, clickable skills), Contact.

Main flows:

1. Scroll: the figure walks down the stairs, one section per group of flights.
2. Click a project tile: the tile flies to the figure's raised hands, then grows into a project view (problem, what was built, where it stands) while the figure points at it.
3. Click a skill: matching projects are lit up and the figure points at the first.
4. Ask a question: answered from a keyword matcher over [content/portfolio.ts](content/portfolio.ts). Unknown questions get an honest "not in my portfolio" reply.
5. Contact: the door sign beside the figure opens and copies the email.
6. A "Download résumé" button is fixed top right on every section.
7. On touch screens: tap the mini figure to bring him back full size, drag and throw him, tap the stairs to send him there; he looks at what you're reading and steps out of the strip to catch a project.

**Stage:** live at https://itsamesanyam.netlify.app, deployed from https://github.com/Sanyam0205/PortFolio (`main`).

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
| [content/portfolio.ts](content/portfolio.ts) | All site facts: name, intro, facts strip, experience, education, certifications, skill groups, three projects, email, contact rows, `resumeUrl`. |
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

**External services:** none in the app at runtime. Fonts come from Google Fonts at build time through `next/font`. No database, API calls, queues or analytics. Netlify hosts the site and injects its own "Powered by Netlify" badge (see section 4).

## 3. Technology and setup

- **Languages/frameworks:** TypeScript (strict), React 19.3.1, Next.js 16.4.6 (App Router), `@react-three/fiber` 9.8.2, `three` 0.187.0, GLSL (inline strings), plain CSS. Verified from [package.json](package.json).
- **Prerequisites:** Node.js and npm. CI and `.nvmrc` use Node 22.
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

- **Lint and tests:** ESLint (`eslint.config.mjs`, flat config from `eslint-config-next`) and Vitest (`vitest.config.mts`, tests in `lib/*.test.ts`). CI: `.github/workflows/ci.yml` (GitHub Actions; Node version from `.nvmrc`, 22) runs typecheck, lint with `--max-warnings 0`, test and build on pushes to `staged` and `main` and on pull requests; there is no deploy step.
- **Environment variables:** only one, optional.
  - `NEXT_PUBLIC_SITE_URL`: the public site address, used by [app/layout.tsx](app/layout.tsx) as `metadataBase` for the share preview. If unset it falls back to `URL`, which Netlify sets during builds, then to `http://localhost:3000`. No secrets are used anywhere.
- **Hosting:** Netlify, connected to GitHub, with the publish directory set to `.next` in the Netlify UI (build fails without it; there is no `netlify.toml`). The build ran on Netlify's default Node version.

## 4. Important implementation details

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
  - Project view has no URL, no previous/next, and the catch replays each open (still open).
  - Only `lib/assistant.ts` has unit tests; the figure and page have none.
  - A few tap targets were just under 44px in the last measurements (brand link and nav links, partly fixed). Needs a fresh check.

**Typing on phones.** While the input has focus, the `typing` state stops the scroll handler folding the guide. Folding it would hide the input with `display: none`, which drops focus and closes the keyboard. The input stays at 16px on phones because iOS zooms the page for anything smaller. The panel takes its height from `visualViewport` so the input sits above the keyboard, and on phones sending a message blurs the input so he isn't covered while answering. Tested by emulating the keyboard's resize and scroll in a touch browser, not yet confirmed on a real phone.
