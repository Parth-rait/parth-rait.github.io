# parth-rait.github.io

Portfolio of Parth Rait, AI architect. Live at https://parth-rait.github.io/

Act one is a scroll-driven 3D keyboard that comes apart into the seven layers of how I build. Act two is the work itself: Parc Fermé, reasoning-loop probes, Yatri Bandhu and mini-FinRL, an open research problem, and the record.

## Stack

Vite, React 19, TypeScript (strict), three.js, postprocessing + N8AO, GSAP.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and build to dist/
```

## Layout

- `src/lib/` holds the 3D scene: keyboard build, textures, lighting rig, post-processing, scroll timeline.
- `src/components/` holds the copy layer and the portfolio (`Portfolio.tsx`, `Case.tsx`).
- `src/content.ts` holds every project, number and link in one typed file. Edit this to update the site.
- `public/` holds static files: `media/` (screenshots, demo video), `figures/`, `docs/` (résumé and field-research PDFs).

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes `dist/` to GitHub Pages. The repository's Pages source must be set to **GitHub Actions**.

Keyboard textures are loaded from `assets.uberdesigner.ai`. If WebGL or those textures are unavailable, the page falls back to a plain hero and the full portfolio.
