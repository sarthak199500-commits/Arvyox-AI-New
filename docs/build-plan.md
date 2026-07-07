# Arvyox AI — Build Plan
### From the "Studio Dusk" research system to shipped code

**Companion to:** `docs/design-research.md`
**Target:** a production-grade one-page site (expandable to the full IA later) that demonstrates the award-level system end to end.

---

## 1. Stack decision

| Layer | Choice | Rationale |
|---|---|---|
| Build | **Vite 5** (vanilla JS, ES modules) | Static output deployable anywhere (Pages/Netlify/Vercel); no framework tax on a marketing page; full control of the render loop |
| 3D | **Three.js** (tree-shaken imports) + `GLTFLoader` | Rebuilds the Spline reference at a fraction of its runtime cost; `MeshPhysicalMaterial.iridescence` gives the helmet effect natively |
| Motion | **GSAP + ScrollTrigger** + **Lenis** smooth scroll | The industry-standard scroll-choreography pair used by the referenced winners |
| Fonts | Self-hosted woff2: Clash Display, Satoshi (Fontshare); JetBrains Mono, Anek Devanagari (Google) — subset, `swap` | No third-party CSS requests; deterministic rendering |
| CI-ready | Plain `npm run build` → `dist/` | No server, no env vars, no CMS at v1 (strategy doc §10.1 defers CMS) |

Why not Next.js (strategy doc §10.1 suggested it): that recommendation serves the *full multi-page IA with SEO money pages*. This deliverable is the flagship page and design system; static Vite keeps the payload honest and the repo runnable by anyone. The section components and tokens port 1:1 into Next.js when the money pages get built.

## 2. Repository layout

```
/                      (repo root)
├── docs/              design-research.md · build-plan.md
├── Arvyox AI New/     (existing assets, untouched)
├── index.html         semantic, full content in HTML (baseline tier = this alone)
├── package.json / vite.config.js
├── public/
│   ├── models/arvx.glb        (copied r_4_x_bot.glb)
│   └── fonts/*.woff2
└── src/
    ├── main.js                entry: tier detect → boot
    ├── styles/                tokens.css · base.css · sections.css
    ├── webgl/
    │   ├── stage.js           renderer, camera, resize, RAF loop, visibility pause
    │   ├── robot.js           load GLB, strip baked scene, materials, blink/bob/track
    │   └── waypoints.js       scroll-scrubbed robot travel between acts
    ├── anim/
    │   ├── preloader.js       counter + curtain reveal
    │   ├── scroll.js          Lenis + ScrollTrigger wiring, act theme flips
    │   ├── text.js            line-mask splitter + staggered reveals
    │   └── marquee.js
    └── ui/
        ├── ticker.js          mono transcript ticker data + loop
        └── tilt.js            card hover tilt (capable tier only)
```

## 3. Page structure (single scroll, three acts)

| # | Section | Act | Key moves |
|---|---|---|---|
| 0 | Preloader | — | 0→100 mono counter, wordmark, curtain lift; skipped on reduced-motion |
| 1 | Nav | fixed | wordmark · links · `● LIVE` mono chip · CTA "Talk to our AI" |
| 2 | **Hero** | I light | Giant Clash type behind frosted glass; robot right-of-center tracking cursor; cycling word *Answered/जवाब/جواب/பதில்*; two CTAs; mono transcript ticker on the bottom rule |
| 3 | Marquee | I | `VOICE AGENTS · WHATSAPP · HINGLISH · 24/7 · LIVE IN 7 DAYS` |
| 4 | **Problem story** | II ink | Pinned 3 beats (`23:47` missed call → competitor answers → "every night, every lunch rush"); rig-style diagram: CALL → ✕ MISSED vs CALL → ARVYOX → ANSWERED |
| 5 | Statement | II | One-sentence manifesto, line-mask reveal, Glyphs-scale type |
| 6 | **Capabilities** | II | `[ 01 ]`–`[ 06 ]` bento cards: human voice · Hinglish · books & reminds · human handoff · DPDP-safe · live in 7 days |
| 7 | How it works | II | Day 1 → 3 → 7 horizontal timeline, progress line draws on scroll |
| 8 | **Industries index** | II | Glyphs-style giant numbered list: Real Estate · Clinics · Coaching · D2C · Logistics; hover reveals scenario line |
| 9 | Outcomes | III light | Honest counters: <1s pickup · 24/7 · 3+ languages · 7 days; no fabricated percentages |
| 10 | **Final CTA** | III | Studio returns; robot re-centers facing camera; CSS/SVG pulse ring; "Two ways to start" (mic demo / WhatsApp) |
| 11 | Footer | ink strip | Big wordmark, Lucknow, working Privacy/Terms anchors, contact |

## 4. WebGL specification

- **One fixed canvas** behind/above DOM per z-index plan: `h1` (z1) → glass panel (z2) → canvas (z3, `pointer-events:none`) → DOM UI (z4).
- **Scene:** robot only (strip `Floor`, baked lights, `Camera`, `Text` nodes). Key light + fill + rim, contact shadow via blurred radial sprite. Background transparent — the page supplies the studio.
- **Helmet:** `MeshPhysicalMaterial{ iridescence:1, iridescenceIOR:1.3, clearcoat:1, emissive: hue-eased }`; hue eases along pulse gradient with cursor X + slow autonomous drift; bloom faked by emissive + rim (no post-processing pass — budget).
- **Life:** bob `sin(t*2.4)*0.03`; head yaw/pitch lerp to pointer (max ±0.35rad, `lerp 0.06`); blink via eye scaleY 1→0.1→1 (2–6s jitter); click → 360ms squash-stretch + helmet hue spin.
- **Waypoints** (scrubbed by ScrollTrigger progress): hero (right, camera-facing) → problem (drifts left, scale 0.6, studio light dims to 15%) → capabilities (parked upper-right as a small observer) → final CTA (center, scale 1.1, lights return). Position/rotation eased with `gsap.utils.interpolate` between keyframes.
- **Perf:** DPR ≤ 2 (≤ 1.5 under 6GB deviceMemory); `powerPreference:'low-power'` mobile; RAF paused via IntersectionObserver + `visibilitychange`; model lazy-imported after first paint; `KHR_materials` untouched otherwise.

## 5. Tier contract (non-negotiable)

`capable = deviceMemory≥4 && cores≥4 && !saveData && (connection∉{2g,slow-2g}) && WebGL2 ok && !reduced-motion`

- **Baseline:** no canvas, no Lenis, no pinning; hero shows a pre-rendered robot poster (`<picture>` AVIF/WebP/PNG); all content, CTAs, and layout identical; CSS-only reveals.
- **Capable:** everything in §4. The tier check runs before any dynamic import so baseline devices never download Three.js/GSAP scroll modules.

## 6. Budgets & verification gates

| Gate | Budget | How verified |
|---|---|---|
| First JS (baseline tier) | ≤ 40kB gzip | `vite build` report |
| Capable-tier JS incl. Three+GSAP | ≤ 180kB gzip + model chunk | build report |
| Model | ≤ 950kB (stretch: quantized ≤ 600kB) | file size |
| LCP element | hero `<h1>` text | Lighthouse trace in headless Chromium |
| CLS | < 0.1 | Lighthouse |
| Visual QA | every section, 1440/1024/390 widths | Playwright screenshots, reviewed frame by frame |
| Interaction QA | cursor-track, blink, act transitions, marquee, pinning, counters | scripted Playwright scroll-through + screenshots |

## 7. Build order (with verification after each)

1. Scaffold Vite; tokens.css + fonts; semantic index.html with **all real copy** (baseline complete first — content is the floor).
2. Preloader + nav + hero DOM (type, glass, CTAs, ticker) → screenshot pass.
3. WebGL stage + robot: load, strip, relight, helmet material, idle life, cursor tracking → screenshot + interaction pass.
4. Lenis + ScrollTrigger: act theme flips, line-mask reveals, marquee, pinned problem story → scroll-through pass.
5. Capabilities bento, timeline, industries index, outcomes counters → screenshot pass.
6. Robot waypoints across acts; final CTA pulse ring; footer → full scroll-through pass.
7. Tier fallback + reduced-motion + poster generation; responsive sweep (390px) → final QA; Lighthouse; ship.

## 8. Deliberate scope cuts at v1 (so the cuts are decisions, not accidents)

- Live mic demo wiring (needs the real agent endpoint; CTA scaffolded with `data-demo` hook and honest "demo opens WhatsApp" fallback).
- Audio A/B section (no fabricated audio files; the transcript ticker carries the "hear it" promise until real recordings exist).
- Multi-page IA, blog, case-study pages (Next.js port phase; tokens/components designed to transfer).
- Real analytics events (named hooks left in place: `data-evt="demo_start|wa_click|call_booked"`).
