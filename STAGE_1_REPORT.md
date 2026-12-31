# Stage 1 Report — Foundation, Data Consolidation & Technical Cleanup

**Date:** 2026-12-31  
**Branch:** `resume-sync` (base commit `3517b82`: *"Sync site content with updated resume"*)  
**Status:** Complete — awaiting approval before **Stage 2 (Editorial Shell & Hero Redesign)**.  
**Boundary Check:** Homepage layout was **not** redesigned; the Ananta Duology experience and all original PDF downloads remain fully intact.

---

## 1. Git Safety & Reconciliation

Before touching any code, the working tree was inspected thoroughly:

- **Initial state:** 6 modified files (`src/app/page.js`, `src/components/AboutHero.jsx`, `src/components/AboutSection.jsx`, `src/components/HowIBuild.jsx`, `src/components/ProjectsGallery.jsx`, `userProfileData.json`) and 2 deleted files (`src/components/TechStackSection.jsx`, `src/lib/utils.js`).
- **Verification against `3517b82~1`:** Running `git diff 3517b82~1 -- <6 files>` produced **zero content differences**, proving those 6 unstaged edits were pure reversals back to the older pre-resume-sync commit, while `HEAD` (`3517b82`) contained all valuable latest-resume updates (Rubixe internship, SAL College of Engineering / GTU, L.J Polytechnic, headline, languages, and verified project summaries/metrics).
- **Backup created:** A full binary patch of the initial working tree was saved outside the repo at `C:\Users\Het\.gemini\antigravity\brain\e31f47d1-c2b7-4faf-9762-b9fbbbf50ac1\scratch\pre-stage1-working-tree.patch`.
- **Safe restoration:** No `git reset --hard` or destructive checkout commands were used. The 6 files were cleanly restored from `HEAD` (`3517b82`) via `git restore --source=HEAD -- <6 files>`, preserving all resume-synced content.
- **Final Git state:** All Stage 1 work sits cleanly as unstaged/untracked changes on `resume-sync` above `3517b82` so you can review or commit before Stage 2.

---

## 2. Files Created

| File | Purpose |
|---|---|
| `src/data/resumeData.js` | Single authoritative source of truth synced strictly from `public/Het_Kikani_Resume.pdf` (personal info, headline, location, contact, technical skills, education, Rubixe internship, 5 primary resume projects with verified metrics, 6 certifications, languages). |
| `src/data/projectsData.js` | Separated project metadata module combining `resumeData.primaryProjects` with GitHub repo stats/screenshots (`primaryProjects`) and all 12 archive repos (`archiveProjects`), re-exporting canonical `projectMocksMap`. |
| `src/components/SmoothScrollProvider.jsx` | Single global Lenis smooth-scroll provider with `requestAnimationFrame`/`cancelAnimationFrame` lifecycle, `prefers-reduced-motion` bypass/listener, and accessible hash navigation. |
| `public/images/profile.webp` | Optimized WebP portrait (65 KB). |
| `public/images/books/ananta-vol1.webp` | Optimized WebP cover (306 KB). |
| `public/images/books/ananta-vol2.webp` | Optimized WebP cover (274 KB). |
| `public/images/certificates/*.webp` | 9 optimized WebP certificate previews (569 KB total). |
| `STAGE_1_REPORT.md` | This report. |

---

## 3. Files Modified

| File | Summary of Changes |
|---|---|
| `src/app/globals.css` | Consolidated design system tokens (`#0C0D10`, `#13151B`, `#1A1D26`, `#EDEAE0`, `rgba(237,234,224,0.72)`, `#C4933E`) with Tailwind v4 `@theme inline`, typography tokens (`Fraunces`, `Instrument Sans`, `JetBrains Mono`), `:focus-visible` outlines, and backward-compatible CSS variable aliases. Removed dead `.flip-char` / `@keyframes flip-anim` CSS and hardcoded `'Inter'` font. |
| `src/app/layout.js` | Switched stylesheet import from `../index.css` to `./globals.css`, wrapped `{children}` in `<SmoothScrollProvider />`, and updated site title/description to match resume positioning (`Aspiring AI/ML Engineer | Data Science`). |
| `next.config.mjs` | Configured `images.remotePatterns` for `raw.githubusercontent.com`. |
| `src/app/page.js` | Removed duplicate Lenis setup/effect; migrated portrait and Ananta book covers to `next/image` with `.webp` assets. |
| `src/app/about/page.js` | Removed duplicate Lenis setup/effect. |
| `src/app/books/page.js` | Removed duplicate Lenis setup/effect. |
| `src/app/projects/page.js` | Removed duplicate Lenis setup/effect. |
| `src/components/AboutSection.jsx` | Removed duplicate outer `<h2>How I Build</h2>` header block (now rendered once inside `HowIBuild variant="full"`). |
| `src/components/AnantaShowcase.jsx` | Removed `gsap` and `ScrollTrigger` imports/effect; updated book cover filenames to `.webp`. |
| `src/components/ContactFooter.jsx` | Fixed fallback email typo `hetkikani880@gmail.com` → `hetkikani990@gmail.com`; replaced hardcoded `'JetBrains Mono, monospace'` with `var(--font-jetbrains-mono), monospace`. |
| `src/components/ProjectsGallery.jsx` | Removed 161-line duplicated `projectMocksMap`; now imports canonical `projectMocksMap` from `../data/projectsData`. |
| `userProfileData.json` | Restored resume-synced `3517b82` content (Rubixe internship, SAL/GTU, L.J Polytechnic, fixed `algorithms` spelling) and updated profile/certificate image paths to `.webp`. |
| `package.json` & `package-lock.json` | Uninstalled unused `gsap` dependency. |

---

## 4. Files Removed & Why

| File / Package | Reason |
|---|---|
| `src/components/TechStackSection.jsx` | Verified unused (zero imports in `src/`). |
| `src/lib/utils.js` | Verified unused (zero imports in `src/`). |
| `src/index.css` | Consolidated into `src/app/globals.css`. |
| `components.json` | Unused legacy shadcn/VengeanceUI configuration. |
| `public/images/picofme (2).png` | Unused duplicate portrait (0.84 MB). |
| `public/images/profile.png` | Replaced by `profile.webp` (94.9% smaller). |
| `public/images/books/ananta-vol1.png` | Replaced by `ananta-vol1.webp` (93.5% smaller). |
| `public/images/books/ananta-vol2.png` | Replaced by `ananta-vol2.webp` (96.0% smaller). |
| `public/images/certificates/*.jpg` (9 files) | Replaced by `.webp` equivalents (90.6% smaller). |
| `gsap` (npm dependency) | Only used for one simple reveal in `AnantaShowcase.jsx`; removed cleanly (`removed 1 package`). |

*Note: All original PDF files (`Het_Kikani_Resume.pdf`, `Ananta - The Infinite Cycle.pdf`, `Ananta - The Unwritten Dark.pdf`) were preserved untouched.*

---

## 5. New Data Architecture

- **`src/data/resumeData.js`**: Canonical single source of truth sourced strictly from `public/Het_Kikani_Resume.pdf`:
  - Personal positioning: `Het Kikani` — `Aspiring AI/ML Engineer | Data Science` (`Ahmedabad, India`)
  - Contact: `hetkikani990@gmail.com`, `+91 9974439979`, portfolio, GitHub, LinkedIn
  - Experience: `AI & Data Analytics Intern, Rubixe – AI Solutions Company` (`04/2026 – 12/2026`)
  - Education: B.Tech CSE (Data Science) at `SAL College of Engineering / Gujarat Technological University` (`07/2025 – Present`); Diploma at `L.J Polytechnic` (`08/2022 – 05/2025`)
  - 5 primary resume projects with verified metrics: `Customer Churn Predictor`, `Sign Language Recognition`, `House Price Prediction`, `QuantCore`, `LegalPal`
  - 6 certifications (`AI/ML for Geodata Analysis` has `issuer: null, date: null, image: null` to avoid inventing unverified details)
  - Languages: `English`, `Hindi`, `Gujarati`
- **`src/data/projectsData.js`**: Exports `primaryProjects` (strictly the 5 resume projects enriched with repo URLs/screenshots/metrics) and `archiveProjects` (all 12 GitHub repositories), plus `projectMocksMap` for single-source deduplication.

---

## 6. Image Optimization Results

Converted using `sharp 0.34.5` (already bundled by Next.js — **zero new dependencies added**):

| Asset | Before | After (`.webp`) | Savings |
|---|---|---|---|
| `profile.png` | `1,284 KB` | `65 KB` | **94.9%** |
| `ananta-vol1.png` | `4,683 KB` | `306 KB` | **93.5%** |
| `ananta-vol2.png` | `6,848 KB` | `274 KB` | **96.0%** |
| 9 certificate JPGs | `6,070 KB` | `569 KB` | **90.6%** |
| **Total converted** | **`18,885 KB` (18.44 MB)** | **`1,214 KB` (1.19 MB)** | **93.6% (`17.25 MB` saved)** |

Plus `0.84 MB` saved by removing unused `picofme (2).png`.

---

## 7. Design Token & Smooth Scrolling Implementation

- **Design Tokens (`src/app/globals.css`):** Canvas `#0C0D10`, Surface `#13151B`, Elevated `#1A1D26`, Text `#EDEAE0`, Secondary `rgba(237,234,224,0.72)`, Brass `#C4933E`; Fonts wired to `Fraunces`, `Instrument Sans`, and `JetBrains Mono` with Tailwind v4 `@theme inline`.
- **Smooth Scrolling (`src/components/SmoothScrollProvider.jsx`):** One global Lenis instance mounted in `RootLayout`, proper `cancelAnimationFrame(rafId)` cleanup, `prefers-reduced-motion: reduce` respected both on mount and dynamically via `change` listener, and smooth hash/route-top handling.

---

## 8. Issues Fixed

- Fixed fallback email typo (`hetkikani880@gmail.com` → `hetkikani990@gmail.com`) in `ContactFooter.jsx`.
- Restored corrected `algorithms` spelling (removed `algortihms`) from `3517b82`.
- Removed duplicate consecutive `<h2>How I Build</h2>` heading on `/about`.
- Restored accurate education (`SAL College of Engineering / GTU`, `L.J Polytechnic`) and Rubixe internship (`04/2026 – 12/2026`).
- Eliminated duplicate `projectMocksMap` (161 lines removed from `ProjectsGallery.jsx`).
- Eliminated 4 duplicate Lenis instances and uncancelled `requestAnimationFrame` loops.

---

## 9. Lint & Build Verification

- **`npm run lint`:** **0 errors, 4 warnings** (down from 7 warnings; only remaining `<img>` warnings are in `AnantaShowcase.jsx` and `ProjectScreenshot.jsx`).
- **`npm run build`:** **Passed cleanly** (`Next.js 16.2.9 Turbopack`), compiled in `4.1s`, all 7 routes generated:
  - `/` (static)
  - `/_not-found` (static)
  - `/about` (static)
  - `/books` (static)
  - `/icon.svg` (static)
  - `/projects` (static)

---

## 10. Remaining Technical Items (Scheduled for Stages 2–6)

- Migrate the 3 remaining `<img>` elements in `AnantaShowcase.jsx` and the GitHub fallback `<img>` in `ProjectScreenshot.jsx` to optimized `next/image` wrappers during component redesign.
- Convert route pages from `"use client"` to Server Components and add `sitemap.js`, `robots.js`, `opengraph-image.js`, and JSON-LD `Person` schema (Stage 6).
- Wire existing pages directly to `resumeData.js` and `projectsData.js` as each section is rebuilt in Stages 2–5.
- Obtain an image/certificate details for `AI/ML for Geodata Analysis` if you want it visually displayed alongside the other 5 resume certifications.

---

## 11. Functionality Confirmation

- Existing routes (`/`, `/projects`, `/about`, `/books`) build and render with zero errors.
- Resume download (`/Het_Kikani_Resume.pdf`), Ananta PDF files/reader (`/Ananta - The Infinite Cycle.pdf`, `/Ananta - The Unwritten Dark.pdf`), GitHub repository links, and screenshot fallback resolution remain intact.
- Homepage layout was **not** redesigned.

*Stage 1 complete. Awaiting your approval before starting Stage 2.*
