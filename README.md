# Developer CV — Five Editions · Cubism Selected

Five experimental redesigns of the same CV, built for side-by-side review. All five render the exact content in `src/content/site.ts`; only layout, typography, imagery treatment, and scroll-space motion change.

**Cubism (`FACETS`) won the design tournament and is now the working CV at `/`.** The other editions remain available for reference via the switcher or `?v=index`.

## Reviewing the editions

Open `/` for the working Cubism CV, or `?v=index` for the five-card overview. Use the bottom-right switcher or keys `1`–`5` to jump between editions, `0` for the original Three.js tile-flip CV, `I` for the index, and `×` (or `?clean=1`) to hide the review chrome.

| Key | URL | Approach | Spatial experiment |
| --- | --- | --- | --- |
| `1` | `?v=brutalist` | Brutalist architecture (`MONOLITH`) | Horizontal corridor; structural parallax & compression |
| `2` | `?v=manga` | Manga (`ISSUE 08`) | Rotating panels; perspective page tilt; balloon growth/decay |
| `3` | `?v=zine` | Photocopy zine (`CUT / PASTE / COMPILE`) | Z-axis scrap stack; scale & density swell |
| `4` | `?v=cubism` | Analytic cubism (`FACETS`) | 3D facet orbit; growth/decay through depth |
| `5` | `?v=health` | Public-health advertising (`DOSAGE`) | Zoom tunnel; capsule-to-billboard expansion |
| `0` | `?v=0` | Original tile-flip CV | Full-bleed WebGL backplanes, tile rotation |

## Structure

```
plan.md                        ← specification and milestone plan
public/images/                 ← artwork used by every edition
src/
├── content/site.ts            ← ALL CV content (single source of truth)
├── types.ts                   ← resume data types
├── App.tsx                    ← edition router + keyboard shortcuts
├── index.css                  ← reset, review bar, overview gallery
├── components/
│   ├── ReviewBar.tsx          ← edition switcher
│   ├── IndexGallery.tsx       ← 5-edition overview
│   └── ...                    ← original CV components (edition 00)
├── versions/
│   ├── registry.ts            ← edition metadata & URL parsing
│   ├── shared/
│   │   ├── assets.ts          ← public/images paths
│   │   ├── icons.tsx          ← software-engineering SVG glyphs
│   │   └── useSpatialScroll.ts← damped scroll → CSS spatial variables
│   ├── brutalist/             ← Edition.tsx + edition.css
│   ├── manga/
│   ├── zine/
│   ├── cubism/
│   ├── health/
│   └── legacy/                ← edition 00 (Three.js)
└── three/, store/, theme.ts   ← edition 00 WebGL backdrop
```

## Spatial scroll contract

`useSpatialScroll()` exposes CSS custom properties rather than React state per frame:

- On `.edition-root`: `--p` (damped 0..1 document progress), `--p-raw`.
- On each `[data-space-section]`: `--sp` (local 0..1 passage), `--dist` (signed distance of section centre from viewport centre, in viewport heights), `--near` (0..1 proximity to centre).

Each edition maps these onto its own axis/projection in CSS. `prefers-reduced-motion` is respected. Content units carry `.keep-together` and `break-inside: avoid` so jobs, skill groups, and contact blocks stay intact.

## Updating content

Edit `src/content/site.ts` once — all five editions update.

## Local development

```bash
npm install
npm run dev          # http://localhost:5173 (full five-edition review shell)
npm run build        # typecheck + review-shell build into dist/
npm run build:pages  # typecheck + cubism-only build into dist/ (GitHub Pages)
npm run lint
npm run typecheck
```

`.github/workflows/deploy.yml` runs `npm run build:pages`, so GitHub Pages serves only the winning Cubism edition with no review chrome. `vite.config.ts` uses relative `base: './'` so the build works from any GitHub Pages subpath.
