# Stage 3 Report — Selected Work & Engine Walkthrough

**Date:** 2026-12-31  
**Branch:** `resume-sync`  
**Status:** Complete — awaiting approval before **Stage 4 (`/projects` Archive & Case-Study Routes)**.  
**Scope Check:** Only the homepage `Selected Work` and `Inside the Engine` sections (plus removing duplicated old homepage project tiles) were modified. Navigation, `HeroEditorial`, `/projects`, `/books`, `/about`, Ananta PDFs, and resume data remain intact.

---

## 1. Selected Work Design Decisions

- **Editorial alternating layout (no identical card grid):** Five generous, hairline-separated project features (`py-14 md:py-20`, `max-w-[1280px]`), alternating 12-column composition (`7` visual / `5` narrative):
  - `01 Customer Churn Predictor` — Image left, text right
  - `02 Sign Language Recognition` — Text left, image right
  - `03 House Price Prediction` — Image left, text right
  - `04 QuantCore` — Text left, image right
  - `05 LegalPal` — Image left, text right
- **Clear hierarchy:** Large light `Fraunces` index (`01`–`05`) in brass (`#C4933E`), period & category metadata in `JetBrains Mono`, prominent `Fraunces` title, concise overview, approach bullets, verified metrics row, restrained hairline tech tags, and a single `View Source Code ↗` link (no fake live-demo buttons since none exist in centralized data).
- **Restrained motion:** Subtle `y: 18 -> 0` Framer Motion reveals (`viewport={{ once: true, amount: 0.15 }}`), `scale(1.03)` image hover, full `prefers-reduced-motion` support.

---

## 2. Five Primary Projects & Verified Sources

All data consumed directly from `src/data/projectsData.js` (`primaryProjects`, sourced from `src/data/resumeData.js`):

| # | Project | Period | Verified Source Code Link | Resolved Screenshot URL (`raw.githubusercontent.com`, HTTP `200`) |
|---|---|---|---|---|
| 01 | **Customer Churn Predictor** | `06/2026 – 07/2026` | `https://github.com/Hetk8406/Customer-Churn-Predictor-REST-API` | `.../Customer-Churn-Predictor-REST-API/main/Customer%20Churn%20Analytics/CCA-1.png` |
| 02 | **Sign Language Recognition** | `09/2026 – 09/2026` | `https://github.com/Hetk8406/AI-Project--Sign-Language` | `.../AI-Project--Sign-Language/main/Screenshot/1.png` |
| 03 | **House Price Prediction** | `08/2026 – 08/2026` | `https://github.com/Hetk8406/House-Price-Prediction` | `.../House-Price-Prediction/main/screenshots/HPP-1.png` |
| 04 | **QuantCore** | `11/2025 – 05/2026` | `https://github.com/Hetk8406/QuantCore` | `.../QuantCore/main/QuantCore/1.png` |
| 05 | **LegalPal** | `11/2024 – 05/2025` | `https://github.com/Hetk8406/LegalPal` | `.../LegalPal/main/LegalPal/legalpal.png` |

---

## 3. Inside the Engine (`src/components/home/EngineWalkthrough.jsx`)

Interactive 6-stage general AI/ML project lifecycle (framed honestly as a general engineering workflow, not a live telemetry engine):

- **Stages:** `01 Data` · `02 Explore` · `03 Prepare` · `04 Model` · `05 Evaluate` · `06 Deploy`.
- **Interactions:**
  - Clickable horizontal `role="tablist"` sequence (`2 cols` mobile, `3 cols` tablet, `6 cols` desktop).
  - Thin brass progress indicator (`16.67%` → `100%`).
  - Smooth Framer Motion `AnimatePresence` cross-fade panel (`role="tabpanel"`) showing stage role, explanation, typical output, and Previous/Next controls.
  - Full keyboard support (`ArrowLeft`, `ArrowRight`, `Home`, `End`) and `prefers-reduced-motion` bypass.

---

## 4. Files Created & Modified

| File | Action | Summary |
|---|---|---|
| `src/components/home/ProjectFeature.jsx` | Created | Alternating editorial project showcase component using `ProjectScreenshot` and verified `primaryProjects` data. |
| `src/components/home/SelectedWork.jsx` | Created | Dedicated `#selected-work` section with header, archive link (`12`), and 5 primary resume projects. |
| `src/components/home/EngineWalkthrough.jsx` | Created | Interactive, keyboard-accessible 6-stage AI/ML lifecycle walkthrough. |
| `src/app/page.js` | Modified | Inserted `<SelectedWork />` and `<EngineWalkthrough />` under `#home-work`, removed old duplicated project tiles (`4–7`, 368 lines), widened `Now` tile cleanly to `12` columns above `Books` / `Projects by Area` / `How I Build` / `Contact`. |
| `STAGE_3_REPORT.md` | Created | This report. |

---

## 5. Browser Verification & QA Results (`http://localhost:3006`)

- **Desktop (`1440×900`):**
  - All 5 projects render in exact order with alternating image/text columns (`x=126.5` / `x=848.8` vs `x=125.5` / `x=643.2`).
  - All 5 GitHub screenshots returned HTTP `200` and rendered cleanly (`665.3×415.8`).
  - All 5 `View Source Code` links match their actual GitHub repos.
  - `Inside the Engine`: click on `04 Model` updated panel & progress bar (`197.33px` → `789.33px`); `ArrowRight` moved focus/selection to `05 Evaluate` (`986.66px`).
  - Hero, `Now`, `Ananta Duology`, `Projects by area`, `How I Build`, and Contact footer all remain intact.
  - **Zero console errors** and **zero hydration errors**.
- **Tablet (`768×1024`) & Mobile (`390×844`):**
  - Tablet: `763px <= 768px` (**0 horizontal overflow**).
  - Mobile: `385px <= 390px` (**0 horizontal overflow**); Project `01` stacks image cleanly above heading.
- **Route Sanity Check:**
  - `/projects`: HTTP `200` (`<h1>` `"Project Archive"`).
  - `/books`: HTTP `200` (note: currently uses `<h2>Books</h2>` with no `<h1>`; scheduled to address in Stage 5).
  - `/about`: HTTP `200` (`<h1>` `"Behind the Code"`).

### Screenshots Captured
- Selected Work + Project 01 (Desktop `1440×900`): `C:\Users\Het\.gemini\antigravity\brain\ebad701d-5c93-43f6-bf32-03ed565f155d\browser_sandbox\screenshots\step_6_shot_1_selected_work_p01_desktop.png`
- Inside the Engine (Desktop `1440×900`): `C:\Users\Het\.gemini\antigravity\brain\ebad701d-5c93-43f6-bf32-03ed565f155d\browser_sandbox\screenshots\step_8_shot_1_inside_the_engine_desktop.png`
- Selected Work Project 01 stacked (Mobile `390×844`): `C:\Users\Het\.gemini\antigravity\brain\ebad701d-5c93-43f6-bf32-03ed565f155d\browser_sandbox\screenshots\step_12_shot_1_selected_work_p01_mobile_390.png`
- Latest verified screenshot: `C:\Users\Het\.gemini\antigravity\brain\e31f47d1-c2b7-4faf-9762-b9fbbbf50ac1\browser_evidence\ebad701d-5c93-43f6-bf32-03ed565f155d\final_step_17.png`

---

## 6. Lint & Build Results

- **`npm run lint`:** **0 errors, 4 warnings** (pre-existing `<img>` warnings in `AnantaShowcase.jsx` and `ProjectScreenshot.jsx`).
- **`npm run build`:** **Passed cleanly** (`Next.js 16.2.9 Turbopack`), compiled in `5.7s`, all 7 static routes generated.

---

## 7. Remaining Items for Stage 4–6

- Dedicated `/projects/[slug]` case-study pages and redesigned `/projects` archive (Stage 4).
- Migrate `<img>` in `AnantaShowcase.jsx` and `ProjectScreenshot.jsx` to `next/image`, and promote `"Books"` on `/books` to `<h1>` (Stage 5).
- Full SEO (`sitemap.js`, `robots.js`, `opengraph-image.js`, `Person` JSON-LD) (Stage 6).

*Stage 3 complete. Awaiting your approval before starting Stage 4.*
