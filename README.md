# Developer CV — morph scroll site

A static single-page developer CV. A fixed Three.js (react-three-fiber) sculpture floats
behind the content and **morphs** as you scroll between sections — the scroll itself is the
navigation.

## Stack

- Vite 8 + React 19 + TypeScript
- Three.js via `@react-three/fiber` (v9), `@react-three/postprocessing` (Bloom)
- zustand for the scroll store
- Deployed to GitHub Pages via GitHub Actions

## Structure

```
src/
├── content/site.ts        ← ALL CV content lives here. Edit this, push, done.
├── theme.ts               ← per-section morph targets (colors, distortion params)
├── store/scroll.ts        ← DOM scroll → shared 3D state
├── three/                 ← Sculpture (morph shader), Particles, Scene, scroll wiring
└── components/
    ├── Section.tsx        ← shell that sets the per-section accent
    ├── sections/          ← Hero · Skills · Experience · Contact
    └── SectionNav.tsx     ← dot nav + page readout + progress bar
```

## Updating content (the only workflow you need)

1. Edit `src/content/site.ts` (name, skills, experience, contact links).
2. Commit and push to `main`.
3. GitHub Actions rebuilds and deploys — no server, no admin.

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

## Customising the morph

Each section in `src/theme.ts` defines a target: accent color, emissive, distortion
`mode` (`spike | flow | crystal | scatter`) and `amplitude`/`frequency`/`speed`. The
sculpture continuously lerps toward the target of the section you're nearest. Tune the
numbers there, or add a fifth entry (plus a matching section component) to grow the CV.

## Accessibility & fallbacks

- `prefers-reduced-motion`: the animation freezes; sections still shift colour.
- WebGL unavailable/crashes: a static gradient background renders, content stays usable.
- Semantic HTML, labelled nav, keyboard-scrollable content.