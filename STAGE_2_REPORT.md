# Stage 2 Report — Editorial Shell & Hero Redesign

**Date:** 2026-12-31  
**Branch:** `resume-sync`  
**Status:** Complete — awaiting approval before **Stage 3 (Selected Work & Engine Walkthrough)**.  
**Scope Check:** Only global navigation, homepage hero, hero typography/spacing, and the transition into the next homepage section were redesigned. Existing Projects, Books, and About sections remain functional and intact.

---

## 1. Design Decisions & Inspiration

Drawing from the primary reference (`at-buildss.vercel.app`) without copying code:
- **Editorial + Cinematic + Minimal Engineering mood:** Deep matte charcoal (`#0C0D10`), warm paper ink (`#EDEAE0`), restrained aged brass accent (`#C4933E`), crisp hairline dividers, and zero neon glow or heavy glassmorphism.
- **Typography tension:** Monumental `Fraunces` name heading (`Het` upright + *`Kikani`* italic + brass period `.`), paired with `Instrument Sans` body/nav and `JetBrains Mono` strictly for location/academic/experience metadata.
- **Unboxed portrait integration:** `public/images/profile.webp` sits directly inside the right editorial column (`aspect-[4/5]`, subtle grayscale + bottom vignette caption), avoiding generic rounded profile cards.
- **Restrained motion:** Short, GPU-only Framer Motion fade/settle reveals (`0.5s–0.6s`), zero floating loops, zero multi-second preloaders, and full `prefers-reduced-motion` support.

---

## 2. Global Navigation Changes (`src/components/Navigation.jsx`)

- Replaced legacy inline-styled nav with a clean single-row Tailwind v4 editorial header (`max-w-[1280px]`, `76px` tall).
- Wordmark: `Het Kikani.` (`Fraunces` + brass period).
- Links: `Home`, `Projects`, `Books`, `About` with active brass underline and `aria-current="page"`.
- Resume action: Dedicated `Resume` download button (`/Het_Kikani_Resume.pdf`, `download`) in both desktop header and mobile drawer.
- Scrolled state: Transitions cleanly to opaque matte `#0C0D10/95` with a `1px` bottom hairline border (removed heavy blur soup).
- Accessibility: Full keyboard `:focus-visible` brass outlines, `Escape` closes the mobile drawer, proper `aria-expanded` / `aria-controls`, and single shared navigation component across all routes.

---

## 3. Hero Layout & Responsive Behavior (`src/components/home/HeroEditorial.jsx`)

Data sourced strictly from `src/data/resumeData.js`:
- **Eyebrow:** `Ahmedabad, India` (brass dot) `/` `B.Tech CSE (Data Science)`
- **Heading (`<h1>`):** `Het Kikani.` (`clamp(48px, 8vw, 96px)`)
- **Positioning:** `Aspiring AI/ML Engineer | Data Science`
- **Intro:** Concise, accurate resume-grounded summary (Python, ML, Deep Learning, NLP, Computer Vision, Flask, FastAPI, Streamlit).
- **Actions:** `Explore Projects` (`/projects`) and `View Resume` (`/Het_Kikani_Resume.pdf`, `download`).
- **Portrait:** `next/image` with `priority` loading `/images/profile.webp` (`4:5` frame with `Ahmedabad, India` / `23.02° N` vignette caption).
- **Transition Bar:** Hairline bottom strip highlighting `AI & Data Analytics Intern — Rubixe – AI Solutions Company · 04/2026 – 12/2026` and a smooth `Scroll to explore` button targeting `#home-work`.
- **Responsive:**
  - Desktop (`>= 1024px`): 12-col asymmetric split (`7` text / `5` portrait).
  - Tablet & Mobile (`390px`): Clean vertical stack (portrait above typography), zero horizontal overflow (`385px` within `390px`), full-reach CTAs and accessible mobile menu drawer.

---

## 4. Files Created & Modified

| File | Action | Summary |
|---|---|---|
| `src/components/home/HeroEditorial.jsx` | Created | New editorial hero component consuming `src/data/resumeData.js` and `next/image`. |
| `src/components/Navigation.jsx` | Modified | Minimal editorial header, active route state, Resume download, accessible mobile drawer. |
| `src/app/page.js` | Modified | Replaced only old intro + portrait bento tiles with `<HeroEditorial />` above `#home-work`. |
| `src/app/globals.css` | Modified | Wrapped base CSS reset inside `@layer base { ... }` so Tailwind v4 utility classes (`px-*`, `py-*`, `mt-*`, `mb-*`) never get overridden. |
| `src/components/AnantaShowcase.jsx` | Modified | Bugfix caught in QA: changed leftover `opacity: 0` (from removed GSAP reveal) to `opacity: 1` so both Ananta book cards render visibly on `/books`. |
| `src/components/AboutSection.jsx` | Modified | Bugfix caught in QA: restored single clean `<h2>How I Build</h2>` heading on `/about` (verified count = exactly `1`). |
| `STAGE_2_REPORT.md` | Created | This report. |

---

## 5. Browser Verification & QA Results (`http://localhost:3005`)

- **Desktop (`1440×900`):**
  - `/` Hero & Navigation: **PASS** — Portrait loaded HTTP 200 (`418×523`, `45 KB`), zero console/hydration errors, zero failed network requests, all lower sections (`Now`, featured projects, `Ananta Duology`, `Projects by area`, `How I Build`, footer) intact.
  - `/projects`: **PASS** — Desktop nav links visible (`mobileToggleVisible: false`), 12 projects & category filters render cleanly.
  - `/books`: **PASS** (after `opacity: 1` fix) — Both *Ananta: The Infinite Cycle* and *Ananta: The Unwritten Dark* cards render visibly with HTTP 200 `.webp` covers and working PDF download links in `Read Preview` modals.
  - `/about`: **PASS** (after heading fix) — Rubixe internship (`04/2026 – 12/2026`), Education, and exactly **1** `<h2>How I Build</h2>` heading render cleanly.
  - Resume download (`/Het_Kikani_Resume.pdf`): **PASS** (HTTP 200).
- **Mobile (`390×844`):**
  - Zero horizontal overflow (`scrollWidth <= innerWidth`).
  - Portrait & typography stack cleanly; `Explore Projects` and `View Resume` CTAs reachable.
  - Mobile drawer opens with all 4 routes + `Download Resume`, closes cleanly with `Escape`.

### Screenshots Captured
- Desktop Homepage (`1440×900`): `C:\Users\Het\.gemini\antigravity\brain\e31f47d1-c2b7-4faf-9762-b9fbbbf50ac1\browser_evidence\2af578f4-7a97-4ce7-a9c7-694f5f895982\final_step_27.png` *(latest verified screenshot)*
- Also captured during browser QA sandbox session:
  - `step_2_shot_1_desktop_home_top.png` (desktop nav + hero)
  - `step_27_shot_1_mobile_390_top.png` (mobile top nav + hero)
  - `step_27_shot_2_mobile_390_drawer.png` (mobile open menu drawer)

---

## 6. Lint & Build Results

- **`npm run lint`:** **0 errors, 4 warnings** (unchanged pre-existing `<img>` warnings in `AnantaShowcase.jsx` and `ProjectScreenshot.jsx`).
- **`npm run build`:** **Passed cleanly** (`Next.js 16.2.9 Turbopack`), all 7 static routes generated.

---

## 7. Remaining Items for Stage 3+

- Redesign homepage `SelectedWork` (alternating large 2-column showcases for the 5 primary resume projects) and add interactive `EngineWalkthrough` (Stage 3).
- Upgrade `AnantaShowcase.jsx` and `ProjectScreenshot.jsx` `<img>` tags to `next/image` (Stage 4–5).
- Add SEO metadata (`sitemap.js`, `robots.js`, `opengraph-image.js`, `Person` JSON-LD) (Stage 6).

*Stage 2 complete. Awaiting your approval before starting Stage 3.*
