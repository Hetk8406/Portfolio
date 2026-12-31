# Stage 4 Report — Project Archive & Dedicated Case-Study Routes

**Date:** 2026-12-31  
**Branch:** `resume-sync`  
**Status:** Complete — awaiting approval before **Stage 5 (`/about`, `/books`, & Image/Heading Polish)**.  
**Scope Check:** Only `/projects`, the five `/projects/[slug]` case-study routes, `/projects/[slug]/not-found.js`, and `src/data/caseStudies.js` were created/modified. Homepage Hero, Selected Work, Inside the Engine, `/about`, `/books`, Ananta PDFs, and resume data remain intact.

---

## 1. Archive Design Decisions (`/projects`)

- **Two-level exploration:**
  - **Level 1 (`Featured Projects`):** Compact, asymmetric editorial list rows (`01`–`05`) distinct from the homepage's large alternating `Selected Work` showcases, each showing index, period, category, title, concise summary, `16:10` screenshot thumbnail, and `Explore Case Study →` link.
  - **Level 2 (`More Experiments`):** Displays the **7 additional archive-only GitHub repositories** (out of 12 total repositories; 5 belong to the primary resume showcase and are elevated above rather than duplicated below) with restrained cards, verified descriptions, tech tags, genuine screenshots, and direct `View on GitHub ↗` links.
- **No fabricated data:** Every repository count, description, tag, and metric comes directly from `src/data/resumeData.js`, `src/data/projectsData.js`, and `userProfileData.json`.

---

## 2. Filtering & Search (`src/components/projects/ProjectArchiveClient.jsx`)

- **Category Filter Tabs** (dynamically derived from actual `filterCategory` values across the 7 additional repositories): `All (7)`, `Data Science (5)`, `AI (1)`, `Mobile Apps (1)`. Reads initial `?category=` query param cleanly via `<Suspense>`.
- **Search Input:** Filters by name, description, summary, category, and tags with clear button.
- **Empty State:** Displays `"No matching repositories found."` with a working `"Reset filters"` button.

---

## 3. Five Dedicated Case-Study Routes (`src/app/projects/[slug]/page.js`)

Statically prerendered using `generateStaticParams()` with per-route `generateMetadata()` and editorial `not-found.js` (`HTTP 404`) for invalid slugs:

| # | Route | Verified Primary + Additional Screenshots (all HTTP `200`) | Verified Highlights |
|---|---|---|---|
| 01 | `/projects/customer-churn-predictor` | `CCA-1.png`, `CCA-2.png`, `CCA-3.png` | `1.06M` records, `90 days` threshold, `XGBoost + SHAP` |
| 02 | `/projects/sign-language-recognition` | `1.png`, `2.png`, `3.png` | `99.73%` test accuracy, `99.73%` macro F1, `4,972` images / `24` gestures |
| 03 | `/projects/house-price-prediction` | `HPP-1.png`, `HPP-2.png`, `HPP-3.png` | `0.9007` XGBoost R², `7 models` benchmarked, `SHAP` |
| 04 | `/projects/quantcore` | `1.png`, `2.jpg`, `3.jpg` | `NSE / BSE` + global, `OLS + LSTM`, `VADER + Backtest` |
| 05 | `/projects/legalpal` | `legalpal.png`, `legalpal-dashboard.png`, `legalpal-IPCpage.png` | `5 modules`, `MERN + Vite` |

Each page follows a clean technical-article reading hierarchy (`max-w-[1040px]`): Back breadcrumb → Header + primary screenshot → Verified Results strip → `01 The Problem` → `02 The Approach` → `03 Implementation` → `04 Additional Views` → `Technologies` → Previous / Next / Back to All Projects navigation.

---

## 4. Files Created & Modified

| File | Action | Summary |
|---|---|---|
| `src/data/caseStudies.js` | Created | Verified case-study narratives, implementation sections, results strips, gallery paths, and `getCaseStudyBySlug` / `getAdjacentCaseStudies` helpers. |
| `src/components/projects/ProjectArchiveClient.jsx` | Created | Client archive UI (`The Work Archive`, `Featured Projects`, `More Experiments`, category tabs, search, empty state). |
| `src/app/projects/page.js` | Modified | Converted to Server Component with `metadata`, `<Suspense>`, and minimal editorial footer. |
| `src/app/projects/[slug]/page.js` | Created | SSG dynamic case-study route with `generateStaticParams()`, `generateMetadata()`, and prev/next navigation. |
| `src/app/projects/[slug]/not-found.js` | Created | Editorial 404 page for invalid project slugs. |
| `STAGE_4_REPORT.md` | Created | This report. |

---

## 5. Browser Verification & QA Results (`http://localhost:3007`)

- **`/projects` (Desktop `1440×900`):** **PASS** — HTTP `200`, `<h1>` `"The Work Archive"`, `5` Featured Projects with working case-study links, `7` More Experiments.
  - Category tabs: `"Data Science"` → `5` repos; `"All"` → `7` repos.
  - Search: `"nonexistentxyz"` → empty state + `"Reset filters"` restores all `7` repos.
- **All 5 `/projects/[slug]` Routes:** **PASS** — All HTTP `200`, all `15` genuine GitHub screenshots returned HTTP `200`, `Next Project` navigation verified (`customer-churn-predictor` → `sign-language-recognition`).
- **Invalid Slug (`/projects/does-not-exist`):** **PASS** — Returns HTTP `404` with `"Project Not Found"` and link back to `/projects`.
- **Mobile (`390×844`):** **PASS** — Zero horizontal overflow on `/projects` (79 checked elements) and `/projects/sign-language-recognition` (31 checked elements).
- **Regression Check:** **PASS** — `/`, `/books`, `/about` all HTTP `200`, zero console/hydration errors.

### Screenshots Captured
- `/projects` Archive (Desktop `1440×900`): `C:\Users\Het\.gemini\antigravity\brain\b3d84593-ab61-43f6-bf32-b69da696b0a1\browser_sandbox\screenshots\step_2_shot_1_projects_desktop.png`
- `/projects/customer-churn-predictor` (Desktop `1440×900`): `C:\Users\Het\.gemini\antigravity\brain\b3d84593-ab61-43f6-bf32-b69da696b0a1\browser_sandbox\screenshots\step_6_shot_1_case_study_churn_desktop.png`
- `/projects/sign-language-recognition` (Mobile `390×844`): `C:\Users\Het\.gemini\antigravity\brain\b3d84593-ab61-43f6-bf32-b69da696b0a1\browser_sandbox\screenshots\step_11_shot_1_sign_language_mobile.png`
- Latest verified screenshot: `C:\Users\Het\.gemini\antigravity\brain\e31f47d1-c2b7-4faf-9762-b9fbbbf50ac1\browser_evidence\b3d84593-ab61-43f6-bf32-b69da696b0a1\final_step_17.png`

---

## 6. Lint & Build Results

- **`npm run lint`:** **0 errors, 4 warnings** (fixed one React 19 `set-state-in-effect` error in `ProjectArchiveClient.jsx`). Only pre-existing `<img>` warnings remain in `AnantaShowcase.jsx` and `ProjectScreenshot.jsx`.
- **`npm run build`:** **Passed cleanly** (`Next.js 16.2.9 Turbopack`), compiled in `1.88s`, all **12 static/SSG routes** generated.

---

## 7. Remaining Items for Stage 5–6

- Redesign `/about` (Rubixe internship, education, skills linked to projects, 6 resume certifications) and `/books` (promote heading to `<h1>`, migrate covers to `next/image`) (Stage 5).
- Full SEO (`sitemap.js`, `robots.js`, `opengraph-image.js`, `Person` JSON-LD), final QA, and cleanup of unused legacy `ProjectsGallery.jsx` if no longer referenced (Stage 6).

*Stage 4 complete. Awaiting your approval before starting Stage 5.*
