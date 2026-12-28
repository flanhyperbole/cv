# Specification and Plan — CV Editions (5-way redesign for review & recombination)

## 1. Project Overview & Scope

- **Objective**: Produce five radically different, high-impact visual + spatial interpretations of the existing developer CV, all driven by one unchanged content source (`src/content/site.ts`). Editions are presented in a review shell with an index gallery and an instant edition switcher, so fragments can be compared and later recombined.
- **Out of Scope**: Rewriting resume facts, adding new claims/metrics, backend/data work, polishing typography for final production (refinement is a later pass).

### Design constraints (all editions)
- All resume content from `src/content/site.ts` must appear in every edition: name, title, tagline, location, intro, stats, all skill groups/skills/levels, all 3 experience entries with summaries and highlights, all 3 contact links, footer.
- No generic AI giveaways: no kicker/eyebrow text, no invented subheading sentences, no "scroll to explore" copy, no glassmorphism cards, no purple-blue gradients.
- Imagery comes exclusively from `public/images/` (`minksplat.jpg`, `minkpurple.jpg`, `fb-square.jpg`, `fb-4x3.jpg`, `img-landscape.jpeg`).
- Software-engineering iconography is custom geometric SVG in `src/versions/shared/icons.tsx` (brackets, git branch/merge, commit, terminal, database, CPU, layers, API, shield, bug, pipeline, cloud, server, package).
- Page breaks: every content unit is a self-contained block with `break-inside: avoid` / `page-break-inside: avoid` plus grouped flex/grid children, so neither scroll layout nor print splits a job, skill group, or contact block mid-copy.
- Spatial motion: scroll drives transforms via CSS custom properties on a damped rAF loop (`useSpatialScroll`), so each edition experiments with a different axis/space model.

### The five editions
| ID | Approach | Spatial experiment |
|---|---|---|
| `brutalist` | Brutalist architecture — concrete slabs, rebar grids, elevation drawings, giant structural numerals | **Horizontal axis**: vertical scroll drags four full-viewport concrete bays sideways with parallax beams + rotating trusses; space compresses from wide to dense |
| `manga` | Manga / shonen issue — halftone screentones, ink gutters, panels, speech balloons, impact lettering | **Rotation + page turn**: panels rotate into registration, spreads tilt in 3D, speed lines and balloons grow/decay around active frame |
| `zine` | Photocopy zine — cut-and-paste scraps, tape, Xerox grain, ransom type, duotone clippings | **Z-axis stack**: scroll pushes clippings toward/away from viewer (`translateZ` + scale + rotation), density swells then thins |
| `cubism` | Analytic cubism — fractured facets, overlapping viewpoints, ochre/ultramarine/charcoal planes | **Orbit / 3D rotation**: content planes arranged in a perspective volume; scroll orbits the camera around a sculpture while facets grow and decay |
| `health` | Public-health / pharmaceutical advertising — clinical white, warning stripes, prescription doses, diagnostic stamps | **Zoom tunnel + growth/decay**: scroll pushes through concentric diagnostic rings; poster blocks expand from capsule to billboard then contract |

- `legacy` (edition 00) preserves the existing Three.js tile-flip CV for comparison.
- Default route (`/`, no `?v=`) renders the review index with five preview cards.

## 2. Milestones & Subtasks

- [x] **M1: Shell, shared contract, planning**
  - [x] M1.1: `plan.md` specification and git baseline check
  - [x] M1.2: Shared runtime: `registry.ts`, `useSpatialScroll.ts`, `icons.tsx`, `src/index.css` (reset + shell + switcher + index), `App.tsx` router, legacy edition extraction
  - *Verification*: `npm run typecheck`, `npm run lint`, dev server boots.
  - *Commit*: `feat(M1): add edition shell, spatial scroll hook, iconography and index`

- [x] **M2: Five editions (parallel implementation against shared contract)**
  - [x] M2.1 `[PARALLEL-CANDIDATE]`: `src/versions/brutalist/` — horizontal bays
  - [x] M2.2 `[PARALLEL-CANDIDATE]`: `src/versions/manga/` — rotating panels
  - [x] M2.3 `[PARALLEL-CANDIDATE]`: `src/versions/zine/` — z-axis collage
  - [x] M2.4 `[PARALLEL-CANDIDATE]`: `src/versions/cubism/` — 3D facet orbit
  - [x] M2.5 `[PARALLEL-CANDIDATE]`: `src/versions/health/` — zoom tunnel posters
  - *Verification*: each edition renders full resume content, builds cleanly, and shows a distinct first viewport in headless Chromium screenshot.
  - *Commit*: `feat(M2): add five spatial CV editions`

- [x] **M3: Integration & verification**
  - [x] M3.1: Fix typecheck/lint issues, verify all five editions + index in headless Chromium at desktop and mobile widths, check scrolled mid-page states and page-break integrity
  - [x] M3.2: Update `README.md` with edition review instructions
  - *Verification*: `npm run build`, `npm run lint`, screenshots inspected.
  - *Commit*: `feat(M3): verify editions and document review workflow`

- [x] **M4: First revision pass — brutalist + cubism**
  - [x] M4.1: Shared eased page snapping (`--p` per-page ease-in-out + snap tween + arrow-key navigation) in `useSpatialScroll`
  - [x] M4.2: Brutalist skills bay photo pair replaced by a scroll-drawn orthogonal skill network diagram
  - [x] M4.3: Cubism snap scrolling, one colour-chopped/cut/scaled source image per section, staggered reversed choreography, four diagrammatic background line systems
  - *Verification*: `npm run typecheck`, `npm run lint`, `npm run build`, headless Chromium screenshots at desktop snap points.
  - *Commit*: `revise(M4): snap pages, brutalist network diagram, cubist single-image facets and reversed choreography`

- [x] **M5: No-context design review → cubism revision**
  - [x] M5.1: Two independent no-context reviewers critique `brutalist` and `cubism` (critique only, no shared history)
  - [x] M5.2: Cubism — layout-geometry snap targets, self-contained hero, word-boundary name fragments, rebalanced skills, figurative Experience shards, quieter linework, contact typography/numbering, staggered reversal
  - *Verification*: desktop screenshots at all four snap landings + typecheck/lint.
  - *Commit*: `revise(M5): cubism snap landings, name legibility, balanced skills, figurative shards and quieter diagrams`

- [x] **M6: No-context design review → brutalist revision**
  - [x] M6.1: Responsive snap mode (`axis: 'x'` desktop, `'sections'` mobile), layout-geometry proximity variables
  - [x] M6.2: Additive cross-domain network relations, fitting hub labels, readable aspect ratio, opaque cards, darkened small orange text, clickable unified datum nav, experience pacing, decorative collision cleanup
  - *Verification*: desktop + mobile (390×844) screenshots at snap landings + typecheck/lint/build.
  - *Commit*: `revise(M6): brutalist snap alignment, additive network relations, contrast and experience pacing`

- [x] **M7: Cubism selected — viewport fitting, feature crops, self-drawing & mobile interstitials**
  - [x] M7.1: Set Cubism as the root route; all four desktop sections sized to `100svh` so every section's information fits the viewport (Experience compacted into one contiguous card stack)
  - [x] M7.2: Section 2 rebuilt around one large portrait with offset eye / enlarged ear / displaced mouth crops, each colour-chopped on its own z plane and spin
  - [x] M7.3: Section 3 picture removed; flow line diagram draws itself on scroll behind the tight content stack
  - [x] M7.4: Section 4 routing diagram split into four independent planes that drift, interact, and settle into registration
  - [x] M7.5: Mobile snapping disabled; three interstitial sections inserted between informational sections with linger-triggered drift and transition elements
  - *Verification*: desktop + 390×844 screenshots across all sections and interstitials; `npm run typecheck`, `npm run lint`, `npm run build`.
  - *Commit*: `revise(M7): cubism viewport fit, feature crops, self-drawing diagram, split planes and mobile interstitials`

- [x] **M8: Feature-crop accuracy and mobile interstitial differentiation**
  - [x] M8.1: Mobile interstitial 1 — full portrait backdrop under the three floating crops
  - [x] M8.2: Mobile interstitial 2 — distinct overlapping squares / cubes / tesseract composition
  - [x] M8.3: Mobile interstitial 3 — circle, triangle and line rhombus with full independent rotations on linger
  - [x] M8.4: Desktop Section 2 — recalibrated eye / ear / mouth crops (eye above ear), flying in from distant offsets on scroll
  - [x] M8.5: Desktop Section 3 — card gutter, icons removed, bottom-left diagonal cut removed
  - [x] M8.6: Desktop Section 4 — diagram parts rotate on delayed transition, finishing after scroll settles
  - *Verification*: desktop + 390×844 screenshots; `npm run typecheck`, `npm run lint`, `npm run build`.
  - *Commit*: `revise(M8): accurate feature crops, distinct mobile interstitials, experience card cleanup and delayed diagram settle`

## 3. Parallelization Strategy

- `[PARALLEL-CANDIDATE]` M2.1–M2.5 are independent React + CSS modules. Contract shared before launch: `resume` from `src/content/site.ts`, `useSpatialScroll` hook, `icons.tsx`, `img()` helper from `src/versions/shared/assets.ts`, and `.edition-root` wrapper class. No edition may edit shared files or other editions.
- Integration step (M3) resolves any cross-file conflicts and validates the full build.

## 4. Agent Best Practices

- `plan.md` is the single source of truth for scope and edition concepts.
- Content source of truth: `src/content/site.ts` only.
- Incremental validation after each milestone (`typecheck`, `lint`, `build`, visual screenshot check).
- Commit messages reference milestone IDs.
