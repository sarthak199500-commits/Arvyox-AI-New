# Arvyox AI — Website

Award-grade marketing site for Arvyox AI: voice & WhatsApp AI agents that answer every customer — in Hindi, English, or Hinglish.

**Design system:** "Studio Dusk" — a light 3D studio hero (WebGL robot, cursor-tracked, iridescent) descending into an ink-dark editorial act and returning to light for the close. Full rationale in [`docs/design-research.md`](docs/design-research.md); implementation spec in [`docs/build-plan.md`](docs/build-plan.md).

## Stack

- **Vite 8** — static build, no framework tax
- **Three.js** — hero robot (`public/models/arvx.glb`, rebuilt from the Spline reference at a fraction of its runtime cost), custom lighting, iridescent head, scroll waypoints
- **GSAP ScrollTrigger + Lenis** — smooth scroll, sticky 3-beat story, line-mask reveals, act theme flips
- Self-hosted fonts: Clash Display, Satoshi, JetBrains Mono, Anek Devanagari

## Run

```bash
npm install
npm run dev       # local dev
npm run build     # production build -> dist/
npm run preview   # serve dist/
```

## Performance contract

Two-tier delivery (see `src/main.js`): capable devices get the full WebGL/GSAP experience; low-memory / slow-connection / reduced-motion visitors get the complete document with a poster hero and zero heavy JS. Baseline first-load JS is ~2 kB gzip; the Three.js chunk lazy-loads only on capable devices.

## Structure

```
index.html            all content, semantic — the baseline experience
privacy.html/terms.html  working legal pages (DPDP-aware)
src/
  main.js             tier detection + boot
  styles/             tokens (Studio Dusk palette) · base · sections
  anim/               preloader · scroll choreography · text splitting
  webgl/              stage · robot (load/relight/life) · scroll waypoints
  ui/                 transcript ticker · hero word cycle · card highlight
docs/                 design research paper + build plan
Arvyox AI New/        original assets (strategy doc, 3D library)
```
