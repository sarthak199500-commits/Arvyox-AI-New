# Aryvox AI — UX Research, Competitive Analysis & Website Strategy
### Research-backed foundation for an Awwwards-standard redesign

**Prepared:** July 6, 2026
**Scope:** Desk research, heuristic audit, market & competitor analysis, audience modelling, positioning strategy, website & design direction, technical plan, and a validation roadmap.
**Status:** Strategic hypotheses grounded in market evidence. Sections flagged "validate" require primary research (plan included in §11) before treating as fact.

---

## 1. Executive Summary

Aryvox sits on a name it isn't using. The domain says *vox* — voice — while the current site sells generic "AI chatbots and automation," a category where Indian SaaS players (AiSensy, Wati, BotPenguin, Interakt) compete on ₹1,500–3,000/month price points and enterprise platforms (Yellow.ai, Haptik, Gupshup) own the top end. Meanwhile, **India's voice AI market is growing at ~35.7% CAGR (from ~$153M in 2024 toward ~$958M by 2030) — significantly faster than conversational AI overall (~26%)** — and no one owns the "done-for-you voice + WhatsApp AI agents for Indian service businesses" position at the SMB/mid-market level.

**The strategic recommendation in one line:** Reposition Aryvox from "AI chatbot company" to **"AI agents that answer every call and every message — in your customer's language"**, with voice as the differentiator, WhatsApp as the volume channel, and done-for-you deployment as the wedge against DIY SaaS.

**The website recommendation in one line:** Build a site where **the product is the hero** — a live, talking AI agent embedded in the homepage, visualised through a single signature WebGL element (an audio-reactive "Pulse"), wrapped in disciplined editorial design. The visitor doesn't read about Aryvox; they *talk to it* within 15 seconds.

Five findings drive everything below:

1. **The market is real and local.** India's conversational AI market reached roughly $653M in 2025, projected to grow at ~25.6% CAGR through 2034. WhatsApp is the substrate: ~535–550M Indian users, ~73–78% of Indian businesses already using WhatsApp for customer communication, and ~1.5 crore businesses on WhatsApp Business — with **Uttar Pradesh (Aryvox's home state) as India's largest WhatsApp state at ~67M users**. That last fact is a brand asset, not trivia.

2. **Voice is the escape from commodity.** Text chatbots are a red-ocean, price-compared category. Vernacular voice — Hindi, Hinglish code-switching (present in ~57% of urban Indian business conversations), regional languages — is where trust, differentiation, and 2026 momentum live. ~600M Indians use the internet primarily in languages other than English; only ~10% are fluent in English.

3. **The buyer's real objection is "AI sounds robotic / my last chatbot was dumb."** No amount of copy defeats this. Only a live demo does. The website's core conversion mechanic must be *experiential proof*: talk to the agent, or scan a QR and message it on WhatsApp, in under 30 seconds.

4. **The Awwwards ambition and the buyer's device are in tension — and that tension is the design brief.** Awwwards-calibre WebGL typically costs 800kB–2MB of JavaScript; Indian SMB buyers browse on mid-range Androids over 4G (95.7% of Indian WhatsApp users are on Android). Sites that ignore this fail Core Web Vitals and lose the very customers they're built for. The answer is a two-tier progressive-enhancement architecture: cinematic on capable devices, instant and lightweight on the rest. Done well, this *strengthens* an Awwwards case (usability is 30% of the score).

5. **The current site is a liability.** Placeholder "00%" statistics, dead legal links, template remnants, and stock testimonials actively damage trust for a company selling trust in automation. A redesign isn't cosmetic; it's remedial.

---

## 2. Methodology & Limitations

**What this document is based on:**
- Heuristic audit of aryvox.ai (homepage, About, Services) conducted July 2026.
- Secondary research across ~40 sources: market reports (IMARC, Grand View, Research & Markets, NextMSC), WhatsApp/Meta usage statistics, competitor sites and pricing pages, third-party platform comparisons, voice-AI-in-India industry analyses, and 2026 web design trend retrospectives including Awwwards-winner teardowns. Full source list in §14.
- Established UX frameworks: Jobs-to-be-Done, proto-personas, journey mapping, Nielsen severity ratings, and Teresa Torres's continuous discovery model.

**What this document is NOT:**
- It contains **no primary research**. No Aryvox customers, prospects, or stakeholders have been interviewed. All personas are *proto-personas* (assumption-based), all journey maps are hypothesised, and the positioning recommendation rests on market logic, not validated demand.
- Per research-ethics practice: AI-assisted synthesis (this document) must be validated by humans against real customer contact before high-stakes decisions — especially the voice-first positioning pivot, which affects brand, sales motion, and product roadmap.

**Confidence key used throughout:**
- ✦ **Evidence-backed** — supported by cited market data.
- ◈ **Strong inference** — follows logically from evidence; low risk.
- ◇ **Hypothesis** — plausible, must be validated (§11) before betting on it.

---

## 3. Current Site Audit (Heuristic Evaluation)

Issues rated on the Nielsen 0–4 severity scale (4 = catastrophic, must fix before launch).

| # | Finding | Severity | Why it matters |
|---|---------|:---:|----------------|
| 1 | Animated stat counters render as "00 %" (Projects, Accuracy, Clients, Awards) | **4** | A company selling "AI model accuracy" displaying 00% accuracy is self-refuting. First-screen trust killer. |
| 2 | Footer Terms & Privacy links point to "#-" (nowhere) | **4** | An AI company handling customer data with no reachable privacy policy fails buyer diligence, ad-platform policy (Meta/Google), and India's DPDP Act expectations. |
| 3 | Identity mismatch: title/meta say "AI Voice & Automation," content says chatbots only | **3** | Confused positioning suppresses both SEO relevance and buyer comprehension. Also wastes the name's built-in differentiation. |
| 4 | Template remnants: "All kinds of industries" filler ×8, raw "services-details.html" link text | **3** | Signals an unfinished, low-effort operation — the opposite of "enterprise-grade." |
| 5 | Testimonials without company names, using template stock photos | **3** | Sophisticated buyers reverse-image-search. Unverifiable praise reads as fabricated praise. |
| 6 | No demo, no proof artefact, no pricing signal anywhere | **3** | The single highest-converting asset for this category (live agent demo) is absent; buyers can't self-qualify. |
| 7 | Service links in feature cards dead ("#-") | **2** | Blocks the primary browse path from homepage to offer detail. |
| 8 | No case studies, numbers, or named clients | **2** | Category buyers are burned by "dumb chatbot" experiences; claims without evidence don't move them. |

**Verdict:** the current site is ~70% deployed template. Nothing on it should constrain the redesign; treat this as a greenfield with one salvageable asset — the contact details and the (excellent, unused) name.

---

## 4. Market Landscape ✦

### 4.1 The demand side: India's conversational & voice AI economy

- **Conversational AI (India):** ~USD 653M in 2025 → projected ~USD 5.9B by 2034 (~25.6% CAGR, IMARC). Alternative estimates converge on the same shape: INR 38.1B (2024) → INR 152.3B (2030) at ~26.2% CAGR (Research & Markets); ~USD 455M (2024) → ~USD 1.85B (2030) at 26.3% (Grand View). Whichever figure one prefers, the market roughly *quadruples-to-nonuples* within the planning horizon.
- **Voice AI specifically (India):** ~USD 153M (2024) → ~USD 958M (2030) at **35.7% CAGR** (NextMSC) — the fastest-growing slice, driven by vernacular demand, falling per-minute costs (₹2–9/min vs ₹7–9/min for human agents, a 45–85% saving), and post-IVR user expectations.
- **Buyer intent:** ~80% of Indian businesses treat AI as a top strategic priority; 69% planned to increase tech spend in 2025 (PIB/CCI data).

### 4.2 The channel: WhatsApp is India's business operating system

- ~535–550M+ Indian WhatsApp users — the world's largest market; ~97% penetration among internet users; 75% of smartphone users.
- ~73–78% of Indian businesses use WhatsApp for customer communication; ~1.5 crore (15M) Indian businesses are on WhatsApp Business — the densest adoption on Earth.
- Message open rates ~98% vs ~20–25% for email; median response expectations under 90 seconds; 72% of Indian customers expect near-instant WhatsApp support.
- **Uttar Pradesh leads all Indian states with ~67M WhatsApp users.** For a Lucknow company, "built in India's biggest WhatsApp state" is a legitimate, ownable brand line.
- 95.7% of Indian WhatsApp users are on Android — the definitive constraint for the site's mobile performance budget (§10).
- Meta's mid-2026 moves (Kunal Shah appointed global WhatsApp head; UPI payments opened to the full Indian base) signal WhatsApp-as-commerce deepening, not plateauing.

### 4.3 The language reality

- ~600M vernacular-first internet users; only ~10% of India is fluent in English; ~90% of new internet users prefer regional-language content.
- **Hinglish code-switching appears in ~57% of urban Indian business conversations** — the single hardest technical bar, and the single most persuasive demo moment ("Haan, price theek hai, but Tuesday ka slot book kar do" must just *work*).
- Vernacular-first voice measurably outperforms English-first IVR on resolution and completion in BFSI deployments; in Tier-2/3 logistics, English-only systems literally leave packages undelivered.

### 4.4 Regulatory context (trust content the site must carry)

- **DPDP Act (2023, matured by 2026):** voice-based notice & consent in the user's language, data residency in India, voice-command consent withdrawal.
- **TRAI DND registry:** outbound AI calling must scrub DND lists; RBI Fair Practices Code adds constraints for collections use cases.
- Implication: a visible "Compliance & Data" page is not legal hygiene — it's a sales asset that most SMB-tier competitors lack.

### 4.5 What this means for Aryvox ◈

The market does not need another chatbot vendor. It has dozens, price-listed and interchangeable. It has a shortage of **operators who make the new stack work for ordinary businesses**: the clinic in Gomti Nagar, the real-estate agency in Indiranagar, the D2C brand shipping COD to Deoria. The SaaS players sell tools and leave the owner to build; the enterprise players sell six-month deployments in lakhs. The middle — *outcome-delivered AI agents, live in days, fluent in Hinglish, priced against a salary* — is open.

---

## 5. Audience Research: Segments, Personas, Jobs & Journeys

### 5.1 Segmentation ◈

Three revenue segments, one aspirational tier. The website must serve all four without diluting the primary.

| Segment | Who | Core pain | Buying trigger | Deal shape | Priority |
|---|---|---|---|---|:---:|
| **S1 — Service SMBs** | Real estate agencies, clinics, coaching institutes, salons, travel agents (Tier-1/2/3) | Missed leads after hours; owner/staff drowning in repetitive WhatsApp & calls | A specific lost deal; a competitor replying faster; staff attrition | ₹3k–15k/mo, done-for-you, decided by the owner in days | **Primary** |
| **S2 — D2C / e-commerce** | Shopify/WooCommerce brands, marketplace sellers | Support tickets scale faster than revenue; COD confirmation & RTO losses; abandoned carts | Festival-season volume spikes; RTO % on the P&L | ₹10k–50k/mo + usage; compares SaaS features | **Secondary** |
| **S3 — Mid-market ops** | Logistics, manufacturing, education groups, hospitals | WISMO call volume; multilingual coverage; agent costs | Cost-cutting mandate; CX escalations; digital-transformation budget | ₹1L+/mo, pilots, SLAs, compliance review, 1–3 month cycle | **Growth** |
| **S4 — Enterprise** | BFSI, large healthcare | Scale + compliance | RFP-driven | Custom | Aspirational — separate consultative track, *not* homepage focus |

### 5.2 Proto-personas ◇ *(assumption-based; validate via §11 interviews)*

**P1 · Rajesh, 38 — Real-estate agency owner, Lucknow (S1, primary)**
Runs a 6-person agency. 60–80 WhatsApp inquiries/day plus calls; leads arrive at 10pm from portal listings and Instagram ads. His phone *is* his CRM. Speaks and sells in Hinglish. Has heard of "AI chatbots," tried a free bot once — it embarrassed him with canned replies. Will pay ₹5–10k/month without a committee *if* he hears the AI handle a real buyer question in natural Hindi. Buys from people, ideally people he can call. **Device:** ₹18k Android. **Trust markers:** local presence, a named client he can phone, WhatsApp green tick.
*Quote to design for:* "Raat ko lead aayi, subah tak woh kisi aur se baat kar chuka tha." (The lead came at night; by morning he'd already talked to someone else.)

**P2 · Dr. Meera, 45 — Clinic owner, Kanpur (S1)**
Two receptionists, 200+ calls/day, chronic no-shows. Wants appointment booking, reminders, and answers to the same 15 questions (timings, fees, reports ready?) handled automatically — in Hindi for older patients, English for younger. Extremely sensitive to patient-data handling and to the AI "saying something medically wrong." Needs guardrails and human handoff to be visibly designed, not promised.

**P3 · Aman, 29 — D2C founder, Delhi NCR (S2)**
₹40L/month GMV skincare brand. Knows the SaaS landscape; has AiSensy tabs open. Pain: 30% RTO on COD orders, support backlog every sale event, cart abandonment. Evaluates on integrations (Shopify, Shiprocket), analytics, and per-conversation economics. Will read a technical FAQ. The "done-for-you + we optimise monthly" service layer is what pulls him off self-serve SaaS.

**P4 · Vikram, 41 — Ops head, regional logistics firm (S3)**
2,000+ WISMO calls/day across UP/Bihar in Hindi, Bhojpuri-inflected. KPI: cost per resolved contact. Needs: concurrency at scale, TRAI/DND compliance for outbound, CRM integration, a pilot with success criteria, and someone senior to own the account. Sales cycle 4–10 weeks; the website's job is to earn the meeting, not close him.

### 5.3 Jobs-to-be-Done ◈

1. *When a customer contacts my business outside working hours, I want them answered instantly and credibly in their language, so I don't lose them to whoever replies first.*
2. *When my team spends hours on the same 20 questions, I want those handled automatically, so my people work on work that pays.*
3. *When I run ads that drive WhatsApp clicks, I want every click qualified and followed up, so my ad spend stops leaking.*
4. *When I consider automation, I want proof it won't embarrass my brand, so I can adopt it without risking relationships I spent years building.*
5. *(S3) When leadership demands cost reduction, I want a measurable per-contact saving with compliance intact, so I can defend the decision.*

Note what's absent: nobody's job is "adopt AI." The site must never sell technology as the outcome.

### 5.4 Journey map (S1 primary persona) ◇

| Stage | Doing | Thinking | Feeling | Drop-off risk | Site's job |
|---|---|---|---|---|---|
| **Trigger** | Loses a specific lead; sees competitor's instant reply; staff quits | "I can't keep answering at midnight" | Frustration, FOMO | — | Be findable for the *pain*, not the tech (SEO: "WhatsApp pe leads miss ho rahi hain") |
| **Explore** | Googles; asks peers; clicks an ad | "Is this a real company? Will it work in Hindi?" | Skeptical curiosity | Jargon walls; enterprise vibes; no price signal | 10-second comprehension; Hinglish proof above the fold |
| **Evaluate** | Compares 2–3 options; lurks | "My last chatbot was dumb. Will this sound robotic?" | Burned-before wariness | No demo = no belief | **The 30-second proof:** talk to the agent / QR to WhatsApp demo |
| **Decide** | Wants a human conversation | "What exactly do I pay? How fast? Who fixes it when it breaks?" | Cautious optimism | Hidden pricing; slow follow-up | Transparent starting price, "live in 7 days" promise, one-tap WhatsApp to a human |
| **Onboard** | Shares FAQs, catalogue, calendar | "Did I make a mistake?" | Anxious | Setup friction | (Product, but site sets expectation: "we build it, you approve it") |
| **Expand** | Sees the lead log grow | "What else can it do?" | Advocacy | Neglect | Case-study flywheel; referral prompt |

**The critical moment is Evaluate.** Every design decision in §9 exists to make the 30-second proof unavoidable, delightful, and shareable.

### 5.5 Objection matrix ◈ (each objection gets a designed answer, not a paragraph)

| Objection | Root | Site countermeasure |
|---|---|---|
| "It'll sound robotic / my customers hate bots" | Burned by decision-tree bots | Live voice demo with Hinglish; side-by-side "old chatbot vs Aryvox agent" audio comparison |
| "AI will say something wrong and embarrass me" | Brand-risk fear | "Guardrails" section: knowledge-grounding, human handoff shown as a first-class feature, approval workflow |
| "Too expensive for my size" | Anchored to enterprise stories | ROI calculator: cost vs. one receptionist's salary vs. leads lost/month; transparent starting price |
| "Too complicated to set up" | SaaS DIY trauma | "Live in 7 days, we do everything" timeline graphic; zero mentions of APIs on SMB paths |
| "My customers want humans" | Identity, partially valid | Position as *augmentation*: "Your team, plus an agent that never sleeps"; handoff demo |
| "Is my data safe? Is this legal?" | DPDP awareness rising | Compliance page: DPDP, data residency, TRAI/DND for outbound — written in plain language |
| "Who even are you?" | Unknown brand | Founder-forward About, Lucknow story, named clients with phone-verifiable consent, green-tick verified demo number |

---

## 6. Competitive Analysis ✦

Aryvox competes in three concentric rings. Knowing which ring each rival occupies dictates how the website must differentiate.

### 6.1 Ring 1 — SMB WhatsApp SaaS (the price-visible crowd)

| Player | Positioning | Pricing signal (2026) | Strength | Exploitable weakness |
|---|---|---|---|---|
| **AiSensy** | WhatsApp marketing & broadcasts, India-first | Free tier; ~₹1,500/mo Basic; ~₹3,200/mo Pro; chatbot add-on ≈$72/mo; 100k+ channels | Cheap entry, green-tick help, huge India footprint | Despite the name, native AI is thin — flows, not agents; reviews cite slow support |
| **Wati** | WhatsApp support inbox + flows | ~₹2,499 / ₹5,999 / ₹16,999/mo + ~20% message markup | Easy onboarding, strong docs, shared inbox | Costs balloon with seats/volume; AI gated to upper tiers; WhatsApp-only |
| **BotPenguin** | Budget omnichannel bots | Free forever tier; ~$5–29/mo | Price floor of the market | Basic flows; "sophistication is the tradeoff" per reviewers |
| **Interakt (Jio)** | E-commerce WhatsApp ops | Entry ~₹999–2,499/mo | Shopify/Woo depth, Jio distribution | FAQ-level bots; not agentic |
| **Gallabox, respond.io, etc.** | Regional/omnichannel variants | $29–159/mo | Various niches | Same ceiling: tools, not outcomes |

**Pattern:** every Ring-1 player sells *software the buyer must operate*. Their sites lead with feature grids, template galleries, and "Start free trial." None leads with a talking agent. None is voice-first. None says "we build it for you."

### 6.2 Ring 2 — Enterprise conversational platforms

| Player | Positioning | Notes |
|---|---|---|
| **Yellow.ai** | Global enterprise agentic CX; 150+ languages; voice+chat+email | Custom pricing (reportedly ~$600+/mo floor, typically lakhs/yr). Polished, credible, aimed at Fortune-1000 logos. |
| **Haptik (Jio)** | Enterprise CX, strong India BFSI/telecom; publishing serious vernacular-voice thought leadership | Jio distribution muscle; enterprise sales motion. |
| **Gupshup** | Messaging infrastructure/API at massive scale | Developer/enterprise; overwhelming for SMBs by design. |
| **Kore.ai, Cognigy, SquadStack** | Enterprise agents; SquadStack notable for India voice (trained on 600M+ calls) | Signals where voice AI credibility markers are heading. |

**Pattern:** Ring 2 owns trust and scale but is structurally unable to serve a ₹8k/month clinic. Their design language (dark, dense, logo walls, analyst badges) is what S3/S4 buyers expect — worth borrowing selectively for Aryvox's mid-market pages.

### 6.3 Ring 3 — Voice AI natives (the category Aryvox's name belongs to)

| Player | Positioning | Relevance to Aryvox |
|---|---|---|
| **Bolna AI** | India voice-agent orchestration; $6.3M seed; 1,000+ companies; 10+ Indian languages | Proof the India voice wave is funded and real — and still infrastructure-shaped, not service-shaped |
| **Gnani.ai** | Vernacular STT/TTS, 12+ languages, Hinglish code-switching engine | Potential *supplier*, not just rival |
| **SquadStack, Ringg, CarmaOne, VaaniAI** | India voice agents for sales/collections/support; ₹2–9/min economics; sub-400ms latency claims | Sets the technical benchmarks the demo must meet |
| **Vapi / Retell / ElevenLabs** (global) | Developer voice infra; ElevenLabs' homepage hero is a *live try-it-now* generator | The design/UX benchmark: the product demonstrates itself. ElevenLabs agents now span phone, chat, email & WhatsApp — category convergence is underway |

**Pattern:** Ring 3 validates the thesis and supplies the plumbing. Crucially, *none of these sells to Rajesh*. They sell to developers and enterprises. The service layer on top of this infrastructure — localised, done-for-you, outcome-priced — is the white space.

### 6.4 Local ring (Lucknow/UP agencies) ◇
Generic web/digital agencies bolting "AI" onto service lists; no live demos, no vernacular voice, no productised pricing found in desk research. Validate with 2–3 local checks, but the regional field appears open. "The AI agency of Uttar Pradesh" is claimable.

### 6.5 Positioning map

```
                    VOICE-FIRST / AGENTIC
                            │
        (open territory)    │     Bolna · Gnani · SquadStack
             ★ ARYVOX       │     Vapi · ElevenLabs
        done-for-you,       │     (sold to developers/
        Hinglish, SMB-mid   │      enterprises, not owners)
                            │
 DONE-FOR-YOU ──────────────┼────────────────── SELF-SERVE TOOL
 (outcome sold)             │                    (software sold)
                            │
        Local agencies      │     AiSensy · Wati · BotPenguin
        (no AI depth,       │     Interakt · Gallabox
         no demos)          │     — crowded, price-compared —
                            │
                     TEXT/CHAT-FIRST
```

**The claim:** Aryvox = top-left. Voice-led, agentic, delivered as an outcome. Ring 1 can't follow without becoming an agency; Ring 2 won't follow downmarket; Ring 3 doesn't want to run services. Defensible for the planning horizon. ◈

---

## 7. Positioning & Messaging Strategy

### 7.1 The identity decision ◈

**Own the name.** Aryvox should not "fix" the voice/chatbot mismatch by deleting voice from the metadata — it should fix it by putting voice at the centre of the offer. Voice is (a) in the name, (b) the fastest-growing segment, (c) the hardest thing for Ring 1 to copy, (d) the most demo-able capability ever handed to a marketing site, and (e) native to how Bharat actually communicates (7B+ voice notes/day on WhatsApp globally; voice-note culture is strongest in India).

Chat/WhatsApp automation remains in the portfolio — it's the volume channel — but the brand leads with the thing only it will say: *your business now answers.*

### 7.2 Positioning statement

> For Indian service businesses losing customers to unanswered calls and messages, **Aryvox builds and runs AI agents that answer every customer — by voice and on WhatsApp, in Hindi, English, or Hinglish, 24/7.** Unlike DIY chatbot software you have to build yourself, or enterprise platforms that take months and lakhs, Aryvox agents are designed for you, live in days, and priced like a hire — not a project.

### 7.3 Messaging hierarchy

**Level 0 — Brand idea:** *Every customer, answered.* (Hindi mirror for campaigns: "Har customer ko jawab.")

**Level 1 — Hero options (test per §11.3):**
- A. **"Never miss another customer."** — sub: "Aryvox AI agents answer your calls and WhatsApp — in your customer's language, at 3pm or 3am. Live in 7 days."
- B. **"Your business just learned to speak."** — sub: "AI voice & WhatsApp agents, fluent in Hindi, English, and everything in between."
- C. **"While you slept, it booked three appointments."** — narrative/outcome-forward variant for ads.

**Level 2 — Pillars:** (1) *Answers like a human* — natural voice, Hinglish, interruptions handled; (2) *Works where India talks* — phone calls + WhatsApp + your website; (3) *Done for you* — we design, train, launch, and tune it; (4) *Safe by design* — grounded answers, human handoff, DPDP-compliant.

**Level 3 — Proof:** live demo, real metrics (replace 00% with modest true numbers), named case studies (target: 3 at launch), response-time counters, compliance page.

**Voice & tone:** confident, plain, lightly warm; sentence case; Hinglish welcome in demo copy and campaign lines, English for legal/enterprise surfaces. Never "revolutionize," "unleash," "cutting-edge." The copy should sound like the agent sounds: quick, clear, human.

---

## 8. Website Strategy

### 8.1 Goals & KPIs

| Goal | KPI | Target (90 days post-launch) |
|---|---|---|
| Experiential proof | % of visitors who start the voice/WhatsApp demo | ≥ 20% |
| Lead capture | Demo→WhatsApp-conversation or call-booking rate | ≥ 8% of demo starters |
| Comprehension | 5-second test: correct "what do they do?" | ≥ 80% (§11.4) |
| Performance | LCP on mid-range Android/4G | < 2.5s (CLS < 0.1, INP < 200ms) |
| Craft recognition | Awwwards submission | Honorable Mention minimum; SOTD ambition |
| Organic engine | Indexed vernacular-intent pages ranking | 10 money pages in top-10 for city+use-case terms |

### 8.2 Information architecture

```
Home
├── Solutions
│   ├── AI Voice Agents (inbound calls, outbound follow-up)
│   ├── WhatsApp AI Agents (sales, support, broadcasts)
│   ├── Website AI Concierge
│   └── Workflow Automation & Integrations
├── Industries  → Real Estate · Clinics & Healthcare · Coaching &
│                 Education · D2C & E-commerce · Logistics
├── Proof       → Case Studies · Live Demo Library · Metrics
├── Pricing     (transparent starting points + ROI calculator)
├── Company     → About (Lucknow story, team) · Compliance & Data
│                 (DPDP, TRAI/DND) · Careers · Contact
└── Resources   → Blog/Guides (SEO+AEO) · WhatsApp API explainers
Persistent: "Talk to Aryvox" orb (bottom-right, every page)
```

Two visible tracks from the nav: **"For your business"** (S1/S2, outcome language, prices) and **"For enterprises"** (S3/S4, capabilities, compliance, book-a-pilot). Same brand, two registers — resolving the SMB-vs-enterprise tension the old site fudged.

### 8.3 Homepage narrative (ten beats, one scroll)

1. **Hero / The Proof.** H1 + the Pulse (§9) + primary CTA **"🎙 Talk to our AI"** and secondary **"WhatsApp the demo"** (wa.me deep link + QR on desktop). The agent greets in Hinglish, answers questions about Aryvox itself — the site is the case study.
2. **The pain, told in one story.** 11:47pm missed call → competitor's reply → the montage every owner recognises. Scroll-driven, 3 beats, no jargon.
3. **What Aryvox is.** One sentence + three channel cards (Calls / WhatsApp / Website) that the Pulse threads through.
4. **Hear the difference.** Audio A/B: old decision-tree bot vs Aryvox agent handling the same Hinglish query. Tap to play; waveform is the UI.
5. **How it works.** Week-one timeline: Day 1 discovery → Day 3 trained agent preview → Day 7 live. "We build. You approve."
6. **Outcomes.** Honest counters (fixed, never 00%): avg response time, conversations handled, hours saved — sourced from real deployments, however modest.
7. **Industries.** Five cards with a persona-true scenario line each ("Site visit at 6? Booked, reminded, confirmed.").
8. **Case study spotlight.** One deep, named story with numbers; link to more.
9. **Guardrails & compliance.** Human handoff, grounded answers, DPDP/data-residency badges — designed calmly, not defensively.
10. **Final CTA.** "Two ways to start": talk to the agent again, or book a 15-min human call. Footer with *working* legal links.

### 8.4 Conversion system

- **Primary:** live voice demo (browser mic) — instrumented as the north-star event.
- **Parallel:** WhatsApp demo number (green-tick verified) — zero-friction on mobile, and it *is* the product.
- **Assist:** ROI calculator (leads/month × close rate × avg ticket vs receptionist salary) → outputs a shareable one-pager; captures nothing until the user asks to send it to themselves on WhatsApp.
- **Human path:** 15-minute call booking; response-time promise stated ("we reply within 10 minutes, 9am–9pm — usually the agent does it faster").
- **No gated PDFs, no newsletter modals.** Category buyers are drowning in both.

### 8.5 Search & AI-answer strategy (SEO + AEO)

- Money pages: {industry} × {city} × {use case} — "WhatsApp AI agent for real estate Lucknow," "clinic appointment booking AI Kanpur," including Hindi/Hinglish query variants ("WhatsApp pe auto reply business ke liye").
- Answer-engine readiness: llms.txt, FAQ/HowTo schema, clean semantic HTML — 2026's retrospectives show AI-readability layers became a real traffic channel; a site about AI agents should be exemplary food for them.
- Every case study doubles as a landing page; every blog post answers one owner-phrased question.

---

## 9. Design Direction — "The Pulse" (Awwwards-standard, evidence-tempered)

### 9.1 What 2026 actually rewards ✦

The trend evidence splits into two honest piles. **Shipping & winning:** dark-mode-default systems, bento-style modular layouts, restrained kinetic type (hero only), and WebGL used *when the brand is the experience* — with winners like OHZI proving 60fps desktop / 45–50fps mobile is the craft bar, and ElevenLabs proving the strongest hero in this category is a live, working demo. **Demo-reel only:** kinetic type everywhere, blob heroes, heavy Spline scenes (800kB–2MB JS) that collapse Core Web Vitals on 4G mobiles.

Aryvox qualifies for the WebGL exception — an AI-experience company's brand *is* the experience — but only under the performance regime in §10. The design must be spectacular *and* load like a utility on Rajesh's ₹18k Android. That constraint, embraced, is the portfolio story.

### 9.2 Creative concept ◈

**"The Pulse" — sound made visible.** One signature element carries the whole site: a cymatic particle field (the physics of sound rendered as light — concentric interference rings, like a voice touching water). It has four states:

1. **Idle:** a calm, breathing ring of ~20–40k particles; slow drift; responds subtly to cursor proximity (desktop) or gyroscope tilt (mobile-capable tier).
2. **Listening:** on mic permission, the visitor's own voice perturbs the field in real time — *your voice, visualised* — an intimacy no competitor site offers.
3. **Speaking:** the agent's reply drives the field's amplitude and colour temperature; the Pulse *is* the agent's face.
4. **Narrative:** on scroll, the Pulse travels the page — splitting into three streams (call/WhatsApp/web) at the channels section, weaving a node-graph at integrations, settling into a ring around the final CTA. One continuous canvas, choreographed by scroll (GSAP ScrollTrigger + Lenis), so the page reads as a single instrument rather than decorated sections.

The concept is subject-native (voice → cymatics), demo-fused (the effect and the product are the same object), and unclonable by Ring-1 template sites.

**Signature type moment (the one kinetic allowance):** the hero's key word cycles scripts — *Answered · जवाब · பதில் · جواب* — typeset in Anek (Ek Type's multiscript Indian variable family), encoding the multilingual promise in the typography itself. Everything else stays still.

### 9.3 Design tokens

**Colour — "Indian dusk on ink."** Deliberately avoids the three AI-default looks (cream+terracotta, black+acid-green, hairline broadsheet):

| Token | Hex | Role |
|---|---|---|
| `ink-950` | `#0A0D16` | Base background (blue-black, not pure black) |
| `ink-800` | `#141A2A` | Cards, elevated surfaces |
| `chalk` | `#F2F0EA` | Primary text (warm off-white) |
| `pulse-blue` | `#3D5AFE` | Voice energy start (ultramarine) |
| `pulse-rose` | `#FF4D6D` | Spectrum mid — human warmth |
| `pulse-saffron` | `#FFB454` | Spectrum end — the Indian dusk note |
| `signal-green` | `#2BD576` | Success/live states, WhatsApp affordances only |

The blue→rose→saffron gradient is reserved *exclusively* for the Pulse and live states; UI chrome stays ink/chalk. Discipline is the luxury cue.

**Type:**
- Display: **Clash Display** (Fontshare) — characterful grotesque, tight, confident; weights 500–600 only.
- Body/UI: **Satoshi** — warm, highly legible, unfussy.
- Data/labels: **JetBrains Mono** — timestamps, metrics, transcript lines (the "call log" texture).
- Indic companion: **Anek Devanagari** (+ Latin) for bilingual moments — an Indian foundry telling an Indian story.
- Scale: 1.25 modular; hero clamp(2.75rem → 6.5rem); generous 1.6 body leading; max 68ch measure.

**Layout:** 12-col / 1200px content max on desktop; bento-modular for proof and industries sections; mobile-first single column with the Pulse docked as a compact live element, not a background. Corner radius 16px; borders `1px chalk @ 8%`; shadows off — depth comes from the Pulse's light.

**Motion grammar:** ease `cubic-bezier(0.22, 1, 0.36, 1)`; durations 300–600ms UI, scroll scenes ≤ 1200ms; nothing autoplays with sound; `prefers-reduced-motion` → static poster of the Pulse + full content, zero canvas.

**Hero wireframe (desktop):**
```
┌────────────────────────────────────────────────────────────┐
│ ARYVOX          Solutions  Industries  Proof  Pricing  ●EN │
│                                                            │
│   Never miss another                    ◜ ◝                │
│   customer. [जवाब]                    ◟  ●  ◞   ← Pulse    │
│                                        ◞ ◜     (listening) │
│   Voice + WhatsApp AI agents,                              │
│   fluent in your customer's            "Namaste! Ask me    │
│   language. Live in 7 days.             anything about     │
│                                         Aryvox…"           │
│   [ 🎙 Talk to our AI ]  [ ⬚ WhatsApp the demo ]           │
│                                                            │
│   ── live transcript ticker (mono): 14:02 caller asked…──  │
└────────────────────────────────────────────────────────────┘
```
Mobile hero: headline → tap-to-talk Pulse (compact) → single WhatsApp CTA. Thumb-reachable, sub-1s render.

### 9.4 Section-by-section interactive spec

| Section | Capable-device experience | Baseline (all devices) |
|---|---|---|
| Hero | Full Pulse, mic-reactive, WebGL | Static gradient poster + CSS-animated ring; demo still works (audio only) |
| Pain story | Scroll-pinned 3-beat sequence, Pulse dims to a lone missed-call dot | Stacked cards, fade-ins |
| Audio A/B | Waveform scrubber, spectrum colours | Native audio elements, styled |
| How it works | Pulse draws the 7-day line as you scroll | Numbered timeline (a true sequence — numbering earns its place) |
| Outcomes | Counters animate once, from real data | Static figures |
| Integrations | Pulse weaves a constellation of logos | Logo grid |
| Final CTA | Pulse settles into a ring around the button | Gradient ring, CSS only |

### 9.5 Accessibility & inclusivity floor (non-negotiable)
Keyboard-complete including the demo (space to talk, or type-to-chat fallback); visible focus; live transcript rendered as real text (the voice demo is *more* accessible than competitors' text bots when captioned); contrast AA on ink (chalk on ink-950 ≈ 15:1); Hindi content properly lang-tagged; no motion-triggered content reveals that hide information.

### 9.6 Awwwards criteria mapping
**Design (40%)** → token discipline + Anek multiscript signature; **Usability (30%)** → sub-2.5s LCP on 4G, transcript accessibility, two-register IA; **Creativity (20%)** → the Pulse as fused demo/brand element, voice-reactive; **Content (10%)** → real bilingual copy, named case studies, the audio A/B. The submission narrative writes itself: *an award-tier experience engineered for ₹18k Androids.*

---

## 10. Technical Architecture & Performance Budget

### 10.1 Stack recommendation

| Layer | Choice | Rationale |
|---|---|---|
| Framework | **Next.js 15 (App Router)** on Vercel | SSR/ISR for SEO money pages, edge delivery to India (bom1), image pipeline |
| 3D | **React Three Fiber + drei**, custom GLSL for the Pulse (GPGPU/FBO particles) | Full art direction; Spline ruled out on payload evidence |
| Motion | **GSAP ScrollTrigger + Lenis** | Industry-standard scroll choreography; ties canvas to scroll cleanly |
| Styling | Tailwind + CSS variables from §9.3 tokens | Token-driven system, fast iteration |
| CMS | MDX (launch) → Sanity when case studies scale | Avoid CMS overhead at v1 |
| Voice demo | Aryvox's own agent endpoint via WebRTC widget; Web Audio AnalyserNode feeds the Pulse. (Dev scaffolding may use Vapi/ElevenLabs web SDKs, but the shipped demo **must be the product** — sub-800ms round-trip target, the naturalness threshold) | The demo *is* the sales pitch; it must be real |
| WhatsApp | wa.me deep links + QR; green-tick verified number | Native, zero-friction |
| Analytics | GA4 or Plausible + event map: `demo_start`, `demo_30s`, `wa_click`, `roi_used`, `call_booked` | KPI instrumentation from day one |

### 10.2 The two-tier delivery contract (the make-or-break engineering rule)

**Tier detection at runtime:** `deviceMemory`, hardware concurrency, connection type (Network Information API), and a 100ms GPU micro-benchmark → `capable` | `baseline`.

**Baseline tier (default until proven capable):**
- Zero WebGL. Hero renders as an optimised AVIF poster of the Pulse + a 6KB CSS ring animation.
- Critical JS < 90KB gz; total initial transfer < 300KB; fonts subset (Latin + Devanagari subsets, `font-display: swap`, variable where possible).
- LCP < 2.0s on a Moto-G-class device over 4G. The voice demo still works — audio + transcript, no particle field.

**Capable tier (progressive enhancement, post-LCP):**
- Pulse module lazy-loads *after* interactive (dynamic import, `requestIdleCallback`), budget ≤ 450KB gz including Three.js; particle count adapts 40k→12k by frame-time telemetry; hard floor 45fps or auto-degrade to baseline.
- No layout shift on upgrade: canvas replaces the poster in-place (CLS ≈ 0).

**Global:** route-level code splitting; no third-party tag managers; self-hosted fonts; `prefers-reduced-motion` honoured before tier logic; the 3D never gates content — every fact on the page exists in DOM text.

This contract is what lets one site court an Awwwards jury on an M-series laptop and convert a clinic owner on a budget Android without either audience noticing a compromise.

---

## 11. Validation Plan (before & alongside the build)

Everything marked ◇ above is a bet until tested. This plan de-risks the two biggest: *the voice-first positioning* and *the demo-led conversion model*. Follow research ethics throughout: informed consent, no PII in reports, human review of any AI-assisted synthesis.

### 11.1 Research questions
1. Do S1 owners recognise "missed customers" as their words for the problem? What language do they actually use?
2. Does voice (calls) rank above WhatsApp automation in perceived value — or is voice the differentiator that sells the WhatsApp deal?
3. What proof converts skeptics burned by old chatbots? (demo? named local client? price?)
4. What are true willingness-to-pay bands per segment?

### 11.2 Customer interviews — Checkpoint 1
6–8 semi-structured interviews (45 min): 3–4 existing Aryvox/Sileo clients incl. the testimonial-givers, 3–4 target prospects (1 realtor, 1 clinic, 1 coaching, 1 D2C). Discussion guide in Appendix A. Synthesis by affinity mapping; output = validated/killed hypotheses + verbatims for copy. **Gate:** positioning statement (§7.2) confirmed or revised before visual design finalises.

### 11.3 Message testing — Checkpoint 2
Hero variants A/B/C (§7.3) as Meta click-to-WhatsApp ads, ₹8–10k total, S1 targeting in UP metros. Metric: cost per started conversation. **Gate:** winning line becomes H1.

### 11.4 Prototype usability tests — Checkpoint 3
5 users (mix S1/S2) on the staging build, moderated, on *their own phones*: (T1) "What does this company do?" — 5-second test; (T2) start the demo unprompted; (T3) find the price; (T4) reach a human. Severity-rate findings 0–4; fix all 3–4 before launch. Also validates the baseline tier on real mid-range Androids.

### 11.5 Post-launch continuous discovery
Weekly: funnel review against §8.1 KPIs + 1 customer touchpoint (Torres cadence); monthly copy/section experiments; quarterly case-study production (target 3 named studies by day 90 — content debt is the plan's biggest non-technical risk).

### Definition of done (research)
☑ Each ◇ hypothesis marked validated/revised/killed with evidence · ☑ Personas upgraded from proto to evidence-based · ☑ Winning message chosen on data · ☑ Zero severity-3+ usability issues at launch · ☑ Insights repository started.

---

## 12. Roadmap

| Phase | Weeks | Workstream | Exit criteria |
|---|---|---|---|
| 0 · Validate & decide | 1–2 | Interviews (11.2), positioning sign-off, demo-agent scoping, case-study outreach | Checkpoint 1 passed; brand direction locked |
| 1 · Design | 2–4 | Moodboards → hi-fi Figma (home + 2 templates), Pulse motion prototype (code, not video), copy deck EN+HI | Stakeholder sign-off; motion proto hits 60fps desktop |
| 2 · Build | 4–8 | Next.js build, Pulse GLSL, demo integration, money pages ×5, CMS, analytics | Staging complete; Lighthouse ≥ 90 mobile on baseline tier |
| 3 · Harden | 8–9 | Usability tests (11.4), a11y audit, real-device perf lab (₹10–20k Androids), content load | Zero sev-3+; budgets met on device |
| 4 · Launch | 9–10 | DNS cutover, ads live (11.3 winner), Awwwards + FWA + CSSDA submissions | KPIs instrumented and reporting |
| 5 · Compound | ongoing | CRO cadence, case studies, vernacular SEO expansion, enterprise track buildout | 90-day KPI review vs §8.1 |

---

## 13. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Voice-first pivot misreads existing revenue (clients may be buying plain chatbots) | Med | High | Checkpoint 1 *before* design lock; portfolio keeps WhatsApp offer prominent either way |
| Live demo latency/quality underwhelms (>1s feels broken) | Med | High | Sub-800ms budget; constrain demo scope to Aryvox-FAQ domain; WhatsApp demo as robust fallback; cap session length/cost |
| WebGL degrades buyer experience on low-end devices | Med | High | Two-tier contract (§10.2); baseline is the default, tested on real hardware |
| No real numbers/case studies at launch (00% problem recurs) | High | Med | Start case-study production week 1; launch with honest modest metrics rather than placeholders — *credibility beats magnitude* |
| Demo abuse / cost blowout | Med | Low | Rate-limit by IP/session, silent hours cap, WhatsApp path absorbs overflow |
| Regulatory (DPDP/TRAI) missteps in outbound claims | Low | High | Compliance page reviewed by counsel; no outbound-calling promises without DND scrubbing described |
| Award-chasing distorts UX priorities | Med | Med | Awwwards mapping (§9.6) subordinated to §8.1 conversion KPIs; usability is 30% of the score anyway |

---

## 14. Sources

Market: IMARC India Conversational AI 2026–34 · Grand View Research India outlook · Research & Markets "Conversational AI in India 2025–30" · BlueWeave · NextMSC India Voice AI (via SquadStack/ZenXAI citations) · ResearchNester/PIB/CCI adoption data.
WhatsApp/channel: AiSensy WhatsApp Statistics 2026 · Hyperleap India dashboard 2026 · SQ Magazine 2026 · Business of Apps · TechRT · Couponsly India statistics (state-level, device split) · Infobip 2026.
Voice AI India: Haptik "Voice AI Agents for Indian Languages" · CarmaOne 2026 comparison · EchoLeads multilingual guide · AutoInterviewAI Hinglish code-switching analysis · Edesy language-adoption dataset · Bolna.ai · SquadStack top-companies 2026 · ZenXAI India guide (market size, DPDP/TRAI).
Competitors: respond.io, Kommunicate, JoyzAI, SendPulse, sbl.so, CXWizard platform comparisons (pricing verified ranges) · BotPenguin vs Wati · vendor sites.
Design/tech: studiomeyer.io "2026 Trends: What Actually Held Up" (WebGL payload & CWV data, bento/dark-mode evidence) · Tilda Education 2026 trends · Lovable interactive-website teardowns (OHZI fps benchmarks) · SpinX best-designs (Awwwards SOTY analyses) · Awwwards WebGL gallery · ElevenLabs/Vapi/Retell product pages & comparisons · orb-ui (voice-orb UI pattern).

*All figures paraphrased from the above; ranges shown where sources disagree. Retrieved July 6, 2026.*

---

## Appendix A — Interview Discussion Guide (S1 owners, 45 min)

**Consent & framing (3 min).** Recording permission; no right answers; we're studying how businesses handle customer inquiries — deliberately not "our website/AI" (avoids leading).

**Context (7 min).** Walk me through yesterday: how did customers reach you? Who answered what, when? *(Listen for: channels, volumes, after-hours behaviour.)*

**The pain, in their words (10 min).** Tell me about the last inquiry you know you lost — what happened? What time of day hurts most? What would you *never* want automated? *(Capture verbatims — these become headlines.)*

**Past solutions (8 min).** Have you tried any tool for this — auto-replies, a chatbot, an answering person/service? What happened? What made you stop/stay? *(Listen for: the "dumb bot" scar tissue.)*

**Reaction, not pitch (10 min).** Play a 30-sec Hinglish agent demo clip. First reaction? What would your customers say? What would have to be true for you to put this on your number? *(Never ask "would you buy"; ask what would have to be true.)*

**Value & trade-offs (5 min).** If this saved you [their stated loss], what would that be worth monthly? What's the comparison in your head — software, staff, ads?

**Close (2 min).** Who else should we talk to? Permission to follow up with the prototype.

*Analysis: transcribe (AI-assisted, human-verified), code against §11.1 questions, affinity-map, report top 5 insights with evidence + verbatims. Anonymise before sharing.*

---

## Appendix B — Immediate no-regret fixes (pre-redesign, this week)

Regardless of the redesign timeline, the live site should not keep bleeding trust: (1) replace 00% counters with three honest numbers or remove the strip; (2) publish real Privacy/Terms pages and fix footer links; (3) fix dead service links; (4) replace "All kinds of industries" filler with one true sentence each; (5) add a WhatsApp click-to-chat button — the cheapest conversion lift available today.

— *End of document* —
