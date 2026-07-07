# Arvyox AI — Design Research Paper
### Deconstructing award-level web design for a voice-AI brand, and the system derived from it

**Prepared:** July 7, 2026
**Inputs:** Reference video (R4X Spline scene), glyphslabs.com teardown, rig.ai teardown, `aryvox-ux-research-and-website-strategy.md` (July 6, 2026), Awwwards judging criteria, the repository's 3D asset library.
**Output:** A named design system — **"Studio Dusk"** — and the evidence for every decision in it.

---

## 1. The question this paper answers

The existing aryvox.ai site is a deployed template with placeholder statistics ("00%"), dead legal links, and stock testimonials — audited at severity 4 in the strategy document. The brief is not "make it prettier." The brief is: **what specifically separates a template site from an Awwwards-level site, and how do we manufacture that difference for Arvyox with the assets we already own?**

Three primary sources were deconstructed frame-by-frame and section-by-section to answer it.

---

## 2. Source A — The reference video (R4X Spline scene)

Fourteen frames were extracted and analyzed. The scene contains, in order of visual weight:

1. **A character, not a decoration.** A rounded white robot (the same `r_4_x_bot.glb` shipped in this repository) sits front-center. Its helmet is an **iridescent, self-illuminated dome** that cycles hue — lime → coral → violet → teal — as the cursor moves. The body stays matte porcelain white. One glowing element against one neutral body: that contrast is the entire color story.
2. **Cursor intimacy.** The robot *watches the cursor*. Head-tracking with soft lag (~200–400ms ease-out) is what makes viewers feel the thing is alive. Reaction emotes (a heart, blinking "o o" eyes) fire on interaction. The lesson: **interactivity read as personality, not as physics.**
3. **Typography behind glass.** A frosted-glass card floats behind the character carrying giant display type ("R4X"), partially occluded by the robot. Depth is communicated by blur and occlusion, not by drop shadows.
4. **A disciplined void.** The environment is a near-white studio (`#E8E9EB` ± 2%), one soft key light, one contact shadow under the character. No environment map showing, no floor texture, no gradient sky. The character earns all attention because nothing competes with it.

**What we take:** the exact hero grammar — porcelain robot with an iridescent living head, cursor-tracked, floating before a glass-backed giant wordmark in a white studio. We own the identical model; this is directly buildable, not aspirational.

**What we reject:** Spline's runtime (800kB–2MB of JS, the strategy doc's documented Core-Web-Vitals killer). We rebuild the scene in raw Three.js at a fraction of the cost — the model is 928kB and compresses further.

---

## 3. Source B — glyphslabs.com (editorial-typographic school)

Full-page captures at seven scroll depths. Structural findings:

| Pattern | Implementation detail | Why it reads as expensive |
|---|---|---|
| **Type as image** | Project names set at ~180–240px, single word per viewport ("Reversion", "Mendi", "Custompack") | Scale contrast (12px labels vs 200px display) is the cheapest reliable luxury signal in web design |
| **The index list** | Numbered rows `01 / 02 / 03` with category metadata right-aligned in letterspaced caps | Implies a body of work; ordering implies editorial judgment |
| **Light↔dark act structure** | Page opens near-white, pivots to charcoal (`#232323`-ish) for the "Narrativa/Futuro" manifesto chapters, returns to light for the footer | Theme inversion at chapter boundaries makes one page feel like a sequence of acts — cinema, not scrolling |
| **Persistent chrome** | Fixed header + centered emblem + fixed footer strip (location · brand · contact) framing every viewport | The frame never moving while content flows through it = gallery hanging system |
| **Progress furniture** | `01 / 04` counters, thin rule lines, an award badge in the top-right | Mono-spaced meta-information is the "backstage pass" texture — visitors feel let into the process |
| **Micro-decoration budget** | Exactly one glyph motif (gear/diamond marks) recurring sparsely on dark sections | One motif repeated beats ten motifs used once |

**What we take:** the act structure (light → dark → light), the giant single-word section titles, the numbered index list for industries, the persistent mono meta-chrome, thin hairline rules at 8–12% opacity.

**What we reject:** Spanish-language quirk aside, Glyphs is a portfolio — it can afford to say almost nothing. A product site must argue and convert, which is what Source C solves.

---

## 4. Source C — rig.ai (technical-terminal school)

Full-page captures at seven scroll depths, plus a successful text-level fetch. Structural findings:

| Pattern | Implementation detail | Why it reads as expensive |
|---|---|---|
| **Thesis-first hero** | "Everything local. Own your AI." Two sentences, both under five words | Confidence is brevity; the site states a worldview before a feature |
| **The systems diagram** | Boxes labeled YOUR MACHINE / CLOUD / TELEMETRY with a red ✕ severing unwanted paths | A diagram that takes a side is rhetoric, not documentation |
| **Bracketed indices** | `[ 01 ]` … `[ 06 ]` capability cards, mono labels, hairline borders | Terminal texture = engineering credibility for an AI product |
| **Glitch accents** | Scattered red scanline bars around the hero type; noise texture over the whole dark field | Controlled imperfection reads as craft (perfect gradients read as template) |
| **Numbers as proof** | "144 tokens/second", "<300ms", "16GB RAM" — specific, falsifiable | Specificity is the anti-"00%": the exact failure of the current Arvyox site, inverted |
| **One accent color** | Everything is near-black/off-white except signal-red (and a signal-green for "live") | Single-accent discipline; color = meaning, never decoration |

**What we take:** bracketed mono indices for the capabilities grid, the "diagram that takes a side" (our version: MISSED CALL → ✕ vs ARVYOX → answered), falsifiable numbers everywhere, one accent used only for live/voice states.

**What we reject:** full-dark single-theme. Arvyox's product is warm (a voice that answers humans); rig's audience is systems programmers. We keep the terminal texture only in the dark act of the page.

---

## 5. What the Awwwards data actually rewards (evidence check)

Cross-referencing the strategy document's 2026 trend audit (§9.1) with the two references:

- **Judging split:** Design 40% · Usability 30% · Creativity 20% · Content 10%. A site that ships a spectacular hero but fails mid-range Android has already lost 30 points — the strategy doc's two-tier delivery contract is therefore a *scoring strategy*, not just engineering hygiene.
- **Winners' pattern:** WebGL wins when **the brand is the experience** (OHZI, ElevenLabs — live demo as hero). Arvyox qualifies: an AI-agent company whose homepage *is* an AI agent character.
- **Losers' pattern:** kinetic type everywhere, blob heroes, Spline scenes shipped raw. All three references avoid all three failures.
- **The common denominator of both references:** massive type scale contrast + mono meta-labels + single accent discipline + one signature interactive element. Two sites from opposite aesthetic schools agree on the *system*; they differ only in palette. That system is the spec.

---

## 6. Synthesis — the "Studio Dusk" design system

**Concept sentence:** *A porcelain robot receptionist, alive in a white studio, walks you down into the ink-dark reality of missed calls — and brings you back into the light where every customer is answered.*

The page is a three-act structure (Glyphs's inversion trick) with the R4X character as continuity (the video's hero grammar) and terminal-grade evidence design (rig's proof texture):

- **Act I — The Studio (light).** Hero: white studio, giant type behind frosted glass, the robot ARV·X tracking the cursor, iridescent helmet. Marquee strip of the offer. The brand thesis: **"Every customer, answered."**
- **Act II — The Dusk (ink).** The problem told as a pinned 3-beat story (the 11:47pm missed call), then capabilities as `[ 01 ]`–`[ 06 ]` bracketed cards, then the 7-day "how it works" timeline, then the industries index list in giant editorial type.
- **Act III — Return to Studio (light).** Honest outcome numbers, final CTA with a cymatic pulse ring (the strategy doc's "Pulse" motif, scoped to one moment), footer with working legal links — the exact repair of audit findings #1 and #2.

### 6.1 Design tokens (final)

Palette merges the video's studio neutrals with the strategy doc's "Indian dusk on ink" (§9.3), keeping its accent discipline:

| Token | Value | Role |
|---|---|---|
| `studio-0` | `#EDEEF0` | Act I/III background (the video's white studio) |
| `studio-1` | `#F7F7F8` | Elevated light surfaces, glass fills |
| `ink-950` | `#0A0D16` | Act II background (blue-black, never pure black) |
| `ink-800` | `#141A2A` | Cards on ink |
| `ink-text` | `#101321` | Text on studio |
| `chalk` | `#F2F0EA` | Text on ink |
| `pulse-blue` | `#3D5AFE` | Voice-energy gradient start |
| `pulse-rose` | `#FF4D6D` | Gradient mid — human warmth |
| `pulse-saffron` | `#FFB454` | Gradient end — the Indian dusk note |
| `signal-green` | `#2BD576` | Live states & WhatsApp affordances only |

The blue→rose→saffron gradient appears **only** on: the robot's helmet (as thin-film iridescence), live-state dots, the final pulse ring, and selection highlights. UI chrome stays neutral. (Both references proved single-accent discipline; ours is a single *gradient* treated as one accent.)

**Typography** (all self-hosted, subset, `font-display: swap`):

- **Display:** Clash Display 500/600 (Fontshare) — the characterful grotesque both references approximate. Hero clamp: `clamp(3rem, 11vw, 9.5rem)`, tracking −0.03em.
- **Body/UI:** Satoshi 400/500/700 — warm, unfussy, 1.6 leading, 68ch max measure.
- **Meta/mono:** JetBrains Mono 400/500 — indices, timestamps, transcript ticker, `[ 01 ]` brackets, all letterspaced caps at 11–12px.
- **Indic signature:** Anek Devanagari — the hero's cycling word *Answered · जवाब · جواب · பதில்* (strategy doc §9.2's "one kinetic allowance"). The multiscript moment is the single most brand-specific typographic move available to an Indian voice-AI company; neither reference can do it.

**Space & structure:** 12-col grid, 1440px max frame, 24px gutters; section padding `clamp(96px, 14vh, 200px)`; hairline rules `currentColor @ 10%`; radius 18px on cards, 999px on chips; shadows banned on light (depth via glass blur + contact shadow), banned on dark (depth via 1px borders + glow).

**Motion grammar:** ease `cubic-bezier(0.22, 1, 0.36, 1)` ("quart-out-ish" — both references' reveal feel); UI transitions 300–500ms; scroll scenes scrub-linked (no duration); text reveals by line-mask (translateY 110% → 0, 60ms stagger); marquee 60s linear infinite; `prefers-reduced-motion` collapses everything to opacity-only and freezes the robot into a posed still.

### 6.2 The character system (from the video, made ours)

- `r_4_x_bot.glb` nodes confirmed by binary inspection: `Helmet`, `Eyes` ×2, `Body`, `ear` ×4, `Collar` ×2, `Shield`, plus baked `Floor`/lights/camera (stripped at load). No animations, no textures — everything below is code, which keeps the payload at model-only size.
- **Helmet:** Three.js `MeshPhysicalMaterial` with `iridescence: 1`, emissive tinted by a hue that eases along the pulse gradient as the cursor moves — the video's color-cycling dome, implemented in ~10 lines instead of a Spline runtime.
- **Life:** idle bob (sine, ~0.4Hz, 2–3cm), head-group cursor tracking with lagged lerp, eye blink every 3–7s (scale-Y pinch), a "delight" pulse on click. On scroll into Act II the studio dims and the helmet becomes the brightest object in frame — the agent stays awake while the world shows the problem.
- **Continuity:** one fixed WebGL canvas; the robot travels between five scroll waypoints (hero right-of-center → dims into Act II corner → returns center for the final CTA). One continuous actor beats five section decorations — this is the "single instrument" principle from strategy doc §9.2, embodied by the character instead of an abstract field.

### 6.3 Copy register (strategy doc §7, unchanged)

Level 0 *Every customer, answered* / campaign mirror *Har customer ko jawab*; hero A-line **"Never miss another customer."**; pillars → the `[ 01 ]`–`[ 06 ]` cards; falsifiable numbers only (7 days to live, <1s pickup, 3+ languages, 24/7) — no "00%", ever, anywhere. Tone: quick, clear, human; no "revolutionize", no "unleash".

---

## 7. Performance & inclusivity constraints carried into the plan

1. **The 4G Android contract (strategy doc §10.2):** capable-tier detection (deviceMemory + cores + connection + GPU probe). Baseline tier gets a poster hero and full content — zero WebGL, zero GSAP pinning; the page must *argue* identically in HTML alone.
2. **Budgets:** ≤ 180kB JS gzip before the 3D chunk; model lazy-loaded and Draco/quantize-compressed toward ≤ 600kB; LCP is DOM text (the H1), never the canvas; CLS < 0.1 via reserved layout; DPR capped at 2; canvas paused when off-screen.
3. **Accessibility floor:** AA contrast both acts (chalk on ink-950 ≈ 15:1); keyboard-complete; visible focus; `lang` tags on Devanagari/Arabic/Tamil strings; reduced-motion honored; marquee pausable; no information conveyed only by motion or color.

## 8. Risks noted for the build plan

- **Model materials are unnamed** in the GLB → target nodes by name (`Helmet`, `Eyes`), not material index.
- **Baked floor/lights in the export** fight custom lighting → strip at load, relight from scratch.
- **Glass-over-type on low-end GPUs:** `backdrop-filter` is the one expensive CSS effect we keep — bounded to a single hero element, with an opaque fallback.
- **Font pairing risk:** Clash Display's tight counters at 200px need −0.03em tracking and 0.95 leading or Devanagari conjuncts will clip — test the जवाब cycle at all clamp stops.

*Every decision above traces to a source: the video gave the character grammar, Glyphs gave the editorial skeleton, rig gave the evidence texture, and the strategy document gave the words, the palette's dusk, and the performance religion. Nothing here is taste alone.*
