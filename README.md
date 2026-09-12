# Developer CV — scroll transition site

A static single-page developer CV. A fixed WebGL layer renders **full-bleed image
backplanes** that tile-flip between sections as you scroll — each background splits
into a grid of tiles that rotate away piece-by-piece to reveal the next, and the
scroll itself is the navigation (sections snap cleanly into view, so the flip always
completes before you stop). A faint accent-scrim keeps the UI legible over any artwork.

## Stack

- Vite 8 + React 19 + TypeScript
- Three.js via `@react-three/fiber` (v9), `@react-three/postprocessing` (Bloom)
- zustand for the scroll store
- Deployed to GitHub Pages via GitHub Actions

## Structure

```
public/images/               ← section background artwork (edit/replace freely)
src/
├── content/site.ts          ← ALL CV content lives here. Edit this, push, done.
├── theme.ts                 ← per-section backdrop image, accent colours + tint
├── store/scroll.ts          ← DOM scroll → shared 3D state
└── three/
    ├── Scene.tsx            ← planes + camera rig + bloom
    └── BackgroundPlane.tsx  ← cover-fit full-screen image plane per section
src/components/              ← Hero · Skills · Experience · Contact, dot nav, readout
```

## Updating content (the only workflow you need)

1. Edit `src/content/site.ts` (name, skills, experience, contact links).
2. Commit and push to `main`.
3. GitHub Actions rebuilds and deploys — no server, no admin.

## Changing the background artwork

1. Drop an image into `public/images/`.
2. In `src/theme.ts`, set that section's `image` (and optionally `tint` — how strongly
   the section accent colour nudges the photo). Backdrops are cover-fitted edge-to-edge
   with their native aspect ratio preserved.

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build into dist/
npm run preview  # preview the production build
npm run lint
npm run typecheck
```

## Deploying to GitHub Pages

The repository must be public (or your account on a paid GitHub plan).

1. Push the repo to GitHub (`main` branch).
2. Repo → Settings → Pages → **Build and deployment** → Source: **GitHub Actions**.
3. Push subsequent commits to `main` to redeploy.

`vite.config.ts` uses a relative `base: './'`, so the build works from any subpath
(`user.github.io/cv/`) with no further configuration.

## Accessibility & fallbacks

- `prefers-reduced-motion`: crossfade transition stays; tile flips, Ken Burns drift and camera parallax freeze.
- WebGL unavailable/crashes: a static gradient background renders, content stays usable.
- Semantic HTML, labelled nav, keyboard-scrollable content