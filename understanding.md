# Understanding this project (recruiter and interview guide)

This explains Sanyam's portfolio site so you can describe it clearly and honestly in an interview. Where a reason is not written down in the project, it is labelled **Inference** or **Not documented**.

## 1. Project at a glance

**The problem.** A recruiter screening many candidates has about a minute per portfolio and scrolls through template-looking pages. The goal (stated in [CLAUDE.md](CLAUDE.md)) is for a recruiter to find projects, résumé and contact quickly, *and* remember the site.

**The idea.** The portfolio has a small animated character, a soft white figure in a maroon scarf, who stands for Sanyam. He walks down a staircase as you scroll, presents each project, and answers questions. The positioning is that the guide is the developer's own build, "so the medium is the proof".

**Who it is for.** Recruiters and hiring managers first; engineers on the hiring panel second.

**Stage.** Live at [itsamesanyam.netlify.app](https://itsamesanyam.netlify.app), deployed from GitHub to Netlify. Project screenshots and links are still to come ([handover.md](handover.md)).

**A 30-second introduction you can adapt:**

> "My portfolio is a Next.js site where the main character is a 3D-style guide I built myself. He isn't a model or a video: his body is drawn by a shader I wrote, and a small TypeScript state machine decides how he walks, looks at your cursor, and reacts. As you scroll he walks down a staircase beside the content, and if you click a project he catches the tile and presents it. The important facts are still plain text on the page, so a recruiter never has to use the character to get them."

## 2. How the project works

**Flow 1: scrolling.**
1. The page has four sections: About, Work, Experience, Contact.
2. The code measures where each section starts and converts that into a number of stair flights ([`Avatar.measure`](figure/avatar.ts)).
3. Scroll position becomes "progress along the staircase", so the figure's feet follow the page.
4. The figure walks to that point (legs, arms and a camera that follows him), and signs hang on the landings.

**Flow 2: opening a project.**
1. Click a tile ([components/Portfolio.tsx](components/Portfolio.tsx)).
2. The figure raises his arms; the tile flies up to his hands, then grows into the project view on the right.
3. The view shows the problem, what was built, and where it stands. The figure points at it. Esc or Close returns.

**Flow 3: asking a question.**
1. Type a question or click a suggested chip.
2. [lib/assistant.ts](lib/assistant.ts) matches keywords and replies with text, sometimes also an action (scroll, open a project, copy the email).
3. All answers come from [content/portfolio.ts](content/portfolio.ts), so he cannot state something about Sanyam that is not in the file. Anything else gets an honest "I don't have that in my portfolio yet".

**Flow 4: skills.** Click a skill (for example FastAPI): the Work section scrolls into view, matching projects light up, others dim, and the figure points at the first match.

**Flow 5: on a phone.** There is no cursor, so touch gets its own version. The figure folds into a strip while you read and looks at whichever heading or project is nearest the middle of the screen. Tap him to bring him back full size, drag him with a finger, or tap the stairs to send him there. When you tap a project he opens up full size to catch it.

**How information moves.** Content file → page and assistant read it → the page tells the figure what happened (events like "say this", "zone changed") → the figure's code computes its pose every frame → the canvas draws it.

**Roles.**
- *Frontend:* everything. There is no backend, database or API; it is a static-style Next.js app.
- *Data store:* one TypeScript file.
- *External services:* none at runtime.

## 3. Technology stack

| Technology | What it does here | Why (verified or inferred) | Trade-off |
|---|---|---|---|
| **Next.js 16 (App Router)** | Page framework, fonts, metadata, the share-preview image | **Verified:** chosen by the owner ("Next.js + R3F"). **Inference:** common, easy to deploy, good SEO defaults | Heavier than plain HTML for a one-page site |
| **React 19** | Components and state (what is open, speech, skill selected) | **Inference:** required by Next.js and React Three Fiber | — |
| **TypeScript (strict)** | All logic, with types for content and events | **Inference:** catches mistakes early, e.g. in the content shape | A little more setup |
| **Three.js + React Three Fiber** | Provides the WebGL canvas and the per-frame loop | **Verified:** owner's choice. **How it is used:** only as a host for a single full-screen shader surface, not for loading 3D models | Large for what it does here (about 400 KB of JavaScript at last measurement) |
| **GLSL fragment shader** ([figure/shader.ts](figure/shader.ts)) | Draws the figure and stairs mathematically every frame | **Inference:** gives a soft, hand-drawn look and full control, with no model files to load | Hard to debug; GPU-heavy; rendering was only tested on software GL |
| **Plain CSS** ([app/globals.css](app/globals.css)) | Layout, type, phone layout, reduced-motion | **Inference:** small site, full control | No component library, so every style is hand-written |
| **Google Fonts via `next/font`** | Hanken Grotesk (text), Shantell Sans (hand-lettered signs) | **Inference:** clean readable text and a hand-written accent | Fonts are fetched at build time |
| **Netlify** | Hosts the site and redeploys it when `main` is pushed to GitHub | **Verified:** the owner deployed it there. **Not documented:** why Netlify over other hosts | The free plan adds a "Powered by Netlify" badge that the layout has to leave room for |
| **Impeccable skill + `playwright-core`** | Design review, detector and browser testing in the build session | Tooling used while building; not part of the shipped site | — |

**Not used:** no CSS framework, no UI library, no state library, no database, no authentication, no analytics, no AI model at runtime.

## 4. Architecture and key decisions

**Structure** (details in [handover.md](handover.md)):
- [content/portfolio.ts](content/portfolio.ts): the facts.
- [components/Portfolio.tsx](components/Portfolio.tsx): the page.
- [components/Stage.tsx](components/Stage.tsx): the bridge between the page and the canvas.
- [figure/avatar.ts](figure/avatar.ts): the figure's "brain".
- [figure/shader.ts](figure/shader.ts): the figure's "body" and the stairs.
- [lib/assistant.ts](lib/assistant.ts): question matching.

**Decisions worth being able to explain:**

1. **Separate the brain from the page.** The figure's logic is a plain TypeScript class with no React. *Documented in code comments.* Benefit: it can be tested and reasoned about on its own, and the page only sends events like "say this".
2. **A shader instead of a 3D model.** *Not documented as a reason.* **Inference:** it keeps the project dependency-free (no model files) and lets the look be tuned in code. Trade-off: harder to build and to hand to a non-programmer.
3. **One content file feeds everything.** *Documented in [README.md](README.md).* The page and the figure's answers both read it, so they cannot disagree.
4. **The assistant is keyword matching, not an AI model.** Documented in CLAUDE.md as a constraint: answers must come only from Sanyam's content. Benefit: cannot make things up, free to run. Trade-off: unusual phrasing can fail.
5. **Everything important stays readable without the figure.** Documented in CLAUDE.md. Experience, skills, contact and facts are real HTML text, so a recruiter can skim or Ctrl-F.
6. **Even numbers of flights per section.** The figure always finishes each section on the right-hand landing, beside the content (explained in [`measure`](figure/avatar.ts)).
7. **Phone layout folds the guide into a strip while reading.** Added after a design review found the guide used about 64% of a phone screen. It keeps the character without hiding the content.
8. **Design around the host's badge instead of hiding it.** Netlify's script says the badge is part of the free plan, so the phone's section tabs moved from the bottom of the screen into the header. This is a small example of working with a constraint rather than around someone's terms.
9. **Different input, different interaction.** A mouse can hover and a finger can't, so touch has its own behaviour instead of a reduced copy (Flow 5). Focus handling also depends on input type: keyboard users get focus moved for them, and pointer users don't see stray focus rings.
10. **Honest about what is automated.** GiggleGig (formerly Job Search OS) must say it is built on the open-source career-ops engine (CLAUDE.md).

**Alternatives worth knowing:** a Lottie or video avatar (easy but not interactive); a real 3D model with Three.js (heavier, needs assets); an LLM-powered chatbot (more flexible, but can invent facts and costs money).

## 5. Features and implementation

| Feature | How it works (conceptually) | Status |
|---|---|---|
| Walking figure that follows scroll | Scroll → stair progress → legs/arms animate to match | Complete |
| Stairs as navigation | Hand-lettered signs on landings; off-screen sections pin at the stage edge with arrows | Complete |
| Looks at your cursor, tilts when you pause | Pointer position converts to head and eye angles; a timer drives the curious tilt | Complete |
| Grab, throw, poke | Pointer drag on an invisible hit area, by mouse or finger; simple gravity, bounce and a dizzy reaction | Complete |
| Catches a clicked project | The tile animates along a path to his raised hands, then grows into the view | Complete |
| Reactions to behaviour | Pants after fast scrolling, sits and sleeps when idle, says "Looking for something?" when scrolling back | Complete |
| Q&A and reply chips | Regex matching over the content file; chips change per section | Complete (limited) |
| Skill highlighting | Click a skill used by a project; matching tiles light up | Complete |
| Copy-email door | The Contact sign is a door that opens; email is copied to the clipboard | Complete |
| Share preview | Generated 1200×630 image for Slack/LinkedIn ([app/opengraph-image.tsx](app/opengraph-image.tsx)) | Complete |
| Phone interaction | Reading strip, tap to expand, touch drag, tap-to-walk, gaze follows reading, catch at full size | Complete; tested with emulated touch, not on a real phone |
| Accessibility | Real buttons, focus handling, `inert` background when a project is open, reduced-motion support, static figure if WebGL is missing | Mostly complete; not tested with a screen reader |
| Résumé download | Button top right, saves as `Sanyam-Singh-Resume.pdf` | Complete |
| Project screenshots, videos, live links | Fields exist in the content file | **Absent** until projects are deployed |
| Authentication, database, error handling, security | Not applicable: a static site with no user input stored or sent anywhere | Absent by design |

**Data handling and security.** The site collects nothing and calls no API. The only input is the question box, which is matched locally in the browser. No secrets exist. The one environment variable (`NEXT_PUBLIC_SITE_URL`) is public by design.

## 6. Learning guide

**Glossary**
- **WebGL / shader:** the browser's way to run small programs on the graphics card. A *fragment shader* decides the colour of every pixel.
- **Signed distance field (SDF):** a way to describe a shape as "how far is this point from the surface". Blobby, soft bodies are easy to build this way.
- **Raymarching:** drawing an SDF by stepping a ray through it until it hits the surface.
- **React Three Fiber (R3F):** React wrapper around Three.js.
- **Toon shading:** flat, banded colours instead of realistic lighting; gives the soft "drawn" look.
- **Joints:** the key points (shoulder, elbow, knee) the code moves; the shader draws shapes between them.
- **Zone:** which section is active (about, work, experience, contact).
- **Quip:** a short ambient line the figure says unprompted.
- **`inert`:** an HTML attribute that makes part of the page unclickable and unfocusable (used behind the project view).
- **Open Graph image:** the preview picture shown when a link is shared.

**Suggested reading order**
1. [CLAUDE.md](CLAUDE.md): what and why.
2. [content/portfolio.ts](content/portfolio.ts): the real content.
3. [components/Portfolio.tsx](components/Portfolio.tsx): how the page behaves.
4. [lib/assistant.ts](lib/assistant.ts): short and easy to explain.
5. [figure/avatar.ts](figure/avatar.ts): start at `step()`.
6. [components/Stage.tsx](components/Stage.tsx): how the figure's state reaches the screen.
7. [figure/shader.ts](figure/shader.ts): read for the idea, not the maths.
8. [.impeccable/critique/](.impeccable/critique/2026-10-30T12-33-56Z__app-page-tsx.md): an honest outside review.

**Questions you should be able to answer after studying it**
- Why is the figure drawn by a shader and not loaded as a 3D model?
- How does scrolling turn into walking down stairs?
- Why can the assistant never say something false about you?
- What happens if the browser has no WebGL or the user prefers reduced motion?
- Why is Experience a normal text section and not only reachable through chat?
- What would you change first for performance?

## 7. Recruiter and interview preparation

**A walkthrough to adapt (about 2 minutes)**
1. *Goal:* "I wanted a portfolio people remember, but where a recruiter can still find everything in seconds."
2. *Concept:* "A small guide stands in for me and walks you down a staircase as you scroll."
3. *Engineering:* "He's not a model. I describe his shape mathematically in a GLSL shader, and a TypeScript class controls his behaviour: walking, looking at the cursor, reacting to what you do."
4. *Content safety:* "He answers questions from one content file, so he can't invent facts about me."
5. *Responsible design:* "All key information is normal text, it works on phones, respects reduced motion, and falls back to a static figure without WebGL."
6. *Honesty:* "It's live, and I'm still adding project screenshots and links."

**Likely questions and accurate answer points**

| Question | Answer points |
|---|---|
| Why not use a ready-made 3D model? | The look is drawn in code, so it needs no assets and can be tuned directly. Trade-off: more difficult to build. *(Reason inferred; not written in the project.)* |
| How does the chat work? Did you use an LLM? | No. It is keyword matching over a content file, by design (grounded answers, no cost, no invented facts). An LLM could be added later, restricted to the same file. |
| How did you handle performance? | The shader only raymarches inside a bounding box, and the canvas lowers its resolution automatically if frames are slow. Honest gap: only tested on software rendering so far. |
| How did you make it accessible? | Real buttons, focus moves into the project view, background `inert`, reduced-motion support, an `aria-live` speech region, a static fallback. Not yet tested with a screen reader. |
| What was the hardest part? | Not documented as such. Reasonable answers from the build: keeping the figure's movement natural while tied to scroll, and keeping the phone layout usable. A concrete bug you can discuss: the stage briefly measured zero height on phones and produced a grey wash until it was guarded. |
| What would you improve? | Shareable project pages with their own URL, real screenshots and video, an idle frame-rate drop, tests, and a real-device performance pass. |
| Is this production ready? | It's deployed and works, with real content. Still missing: project links and media, automated tests, and a performance check on real devices. |
| Tell me about a mobile bug you fixed. | Tapping the chat input zoomed the page and closed the keyboard. There were two causes: iOS zooms inputs under 16px, and the keyboard's scroll triggered my fold-on-scroll logic, which hid the input and dropped focus. I reproduced it, then stopped the guide folding while typing and fitted the panel to the visual viewport. |
| How did you handle mobile? | Not by shrinking the desktop version. Touch has no hover or cursor, so he follows what you're reading, responds to taps, and folds into a strip so content gets the screen. A swipe starting on him grabs him, which is a deliberate trade-off. |
| What went wrong when you deployed? | The first Netlify build failed even though the app compiled, because the publish directory defaulted to the project root. Setting it to `.next` fixed it. Reading the log closely showed the build itself had passed. |

**Strengths, with evidence**
- *Front-end depth:* a custom shader, state machine and physics-style behaviour, all in [figure/](figure/) (about 1,000 lines of TypeScript and GLSL).
- *Product thinking:* a documented audience and rules ([CLAUDE.md](CLAUDE.md)); critical info is real text.
- *Honest engineering:* answers constrained to facts; limits stated rather than hidden.
- *Quality process:* the build included a design critique, browser tests and fixes for issues it found (saved in [.impeccable/critique/](.impeccable/critique/2026-10-30T12-33-56Z__app-page-tsx.md)).
- *Content ties to the résumé:* Backend, automation, LLM and security skills in [content/portfolio.ts](content/portfolio.ts) come from the résumé and project READMEs.

**Limitations to state honestly**
- No automated tests, and only a short git history.
- Performance verified only on software rendering; real-device behaviour is unknown.
- The assistant is keyword-based and can misroute unusual questions.
- breakAPI and GiggleGig have screenshots and a walkthrough video; the Academic Publication Profiler has none yet. See docs/STATUS.md.
- The portfolio shows more front-end and graphics skill than Sanyam's résumé (a Python backend and automation profile). Be ready to explain that this is a deliberate showcase project and how it connects to the backend work.
- GiggleGig (formerly Job Search OS) builds on an open-source engine; say that clearly and describe your own part (sources, scheduling, desk, approvals) from its README.
