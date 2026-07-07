# TimBergFit Landing Page — Design Brainstorm

## Brand Identity (from Instagram Research)
- **Name:** Tim Berg | Fat Loss Specialist (@timbergfit)
- **Bio:** "I help men get lean and build discipline. Christ first. Discipline always."
- **CTA:** DM "START" for 1:1 Coaching
- **Audience:** Men seeking fat loss, discipline, and faith-based transformation
- **Content Pillars:** Fat loss science, faith & scripture, mindset/discipline, 1:1 coaching
- **Top Posts:** Faith + fitness content, gym footage, transformation results

---

## Three Design Approaches

### Approach A — Iron & Scripture
Brutalist-meets-sacred. Raw concrete textures, heavy slab serif type, blood-orange accent. Feels like a training manifesto carved in stone. Probability: **0.07**

### Approach B — Dark Discipline
Deep charcoal black backgrounds, razor-sharp white typography, single electric amber accent. Military-clean, no-nonsense. Feels like a locker room wall before a championship. Probability: **0.06**

### Approach C — Forge & Faith
Warm dark background (near-black with warm undertone), burnished gold accent, cinematic editorial layout. Feels like a premium men's coaching brand where faith and physical excellence are inseparable. Probability: **0.08**

---

## ✅ Chosen Approach: **C — Forge & Faith**

### Design Movement
Premium editorial men's wellness — think GQ meets devotional. Not a generic fitness site. A coaching brand with conviction.

### Core Principles
1. **Conviction over hype** — Every headline sounds like it means something. No filler copy.
2. **Warmth in the darkness** — Deep backgrounds with warm gold light, not cold blue-gray.
3. **Asymmetric editorial layouts** — Text and image never just sit centered. They lean, overlap, breathe.
4. **Faith is structural, not decorative** — Scripture references and faith language are woven into the design, not bolted on.

### Color Philosophy
- Background: `oklch(0.12 0.015 55)` — near-black with a warm amber undertone (like charred wood)
- Foreground: `oklch(0.94 0.01 80)` — warm off-white, never pure white
- **Signature Brand Color:** Burnished gold `oklch(0.72 0.14 75)` — ownable, warm, earned
- Accent: `oklch(0.55 0.18 55)` — deep amber for hover states
- Muted: `oklch(0.35 0.02 60)` — warm mid-tone for secondary text

### Layout Paradigm
- Full-bleed hero with diagonal text placement and a strong vertical rhythm
- Testimonials in a staggered card layout (not a boring carousel)
- Stats section with oversized numerals and thin rule lines
- Services/coaching section with offset columns
- NO centered hero text blocks — always left-anchored or offset

### Signature Elements
1. **Thin gold horizontal rules** — used as section dividers and text accents
2. **Oversized scripture/quote callouts** — pulled out of body text, set in italic display type
3. **Cross motif** — subtle, used in the logo mark and as a decorative element

### Interaction Philosophy
- Scroll-triggered fade-ups with stagger (not bounce, not slide — just opacity + slight Y translate)
- CTA buttons have a warm glow on hover (gold box-shadow)
- Nav becomes solid on scroll with a subtle blur backdrop

### Animation
- Entrance: `opacity: 0 → 1` + `translateY(20px → 0)` over 500ms ease-out
- Stagger: 80ms between grouped items
- CTA hover: gold glow pulse, scale(1.02)
- All under 300ms for UI interactions

### Typography System
- **Display:** `Playfair Display` — bold italic for hero headlines, scripture quotes
- **Body:** `DM Sans` — clean, modern, highly readable at small sizes
- **Accent/Label:** `DM Sans` uppercase tracking-widest for section labels
- Hierarchy: 72px hero → 48px section → 32px subsection → 18px body

### Brand Essence
**TimBergFit** — Precision fat loss coaching for men who lead with faith and finish with discipline.
Personality: **Convicted. Grounded. Relentless.**

### Brand Voice
- Headlines sound like declarations, not questions: "You don't need more motivation. You need a system."
- CTAs are direct: "Start Your Transformation" / "DM 'START' — No Fluff."
- Ban: "Welcome to TimBergFit", "Get started today", "Transform your body!"

### Wordmark & Logo
Bold cross-integrated "T" mark — a capital T where the crossbar is a stylized cross. Set in Playfair Display Bold. Gold on dark.

### Signature Brand Color
Burnished Gold `oklch(0.72 0.14 75)` — the color of earned results.

---

## Style Decisions
- Use dark theme (`defaultTheme="dark"`) throughout
- Profile photo of Tim Berg used in the About/Coach section
- Transformation photo used in the Results section
- Testimonials are written based on brand voice (coaching outcomes, faith + discipline themes)
- Instagram post thumbnails used in a "Content" or social proof strip
