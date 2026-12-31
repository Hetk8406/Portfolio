# Portfolio Audit & Redesign Discovery Report (Stage 0)

**Subject:** Het Kikani — Personal Portfolio Website  
**Repository:** https://github.com/Hetk8406/Portfolio  
**Live Website:** https://hetkikani.vercel.app/  
**Audit Date:** 2026-12-31  
**Authoritative Content Source:** [`public/Het_Kikani_Resume.pdf`](file:///d:/Projects/Portfolio%20Website/public/Het_Kikani_Resume.pdf) (`103,263` bytes, updated Dec 30, 2026)  
**Mode:** Audit-only — no source files modified, no dependencies installed, no components deleted, no deployment settings changed.

> **Important Git Working-Tree Alert**  
> At audit time, the local branch is `resume-sync` at commit `3517b82` (*"Sync site content with updated resume"*), **but** the working tree has unstaged modifications across 6 files (`src/app/page.js`, `src/components/AboutHero.jsx`, `src/components/AboutSection.jsx`, `src/components/HowIBuild.jsx`, `src/components/ProjectsGallery.jsx`, and `userProfileData.json`) that revert/conflict with that commit. Before starting Stage 1, reconcile this branch state intentionally so the latest resume-synced content is preserved.

---

## 1. Existing Architecture

The repository uses the **Next.js App Router** (`src/app/`) with JavaScript (`.js`/`.jsx`, no TypeScript). All four pages are currently **Client Components** (`"use client"`), passing static JSON imported from `userProfileData.json` down to UI components.

```text
├── scripts/
│   └── fetch-github-data.js        # Pre-dev / pre-build GitHub REST API sync
├── public/
│   ├── Het_Kikani_Resume.pdf       # Authoritative resume (103 KB)
│   ├── Ananta - The Infinite Cycle.pdf   # Vol 1 PDF (2.01 MB)
│   ├── Ananta - The Unwritten Dark.pdf   # Vol 2 PDF (1.94 MB)
│   └── images/
│       ├── profile.png             # Active portrait (1.25 MB)
│       ├── picofme (2).png         # Unused portrait (0.84 MB)
│       ├── books/                  # ananta-vol1.png (4.57 MB), ananta-vol2.png (6.69 MB)
│       └── certificates/           # 9 JPG scans (0.23–0.89 MB each)
├── src/
│   ├── index.css                   # Consolidated CSS variables, global styles, Bento CSS (387 lines)
│   ├── app/
│   │   ├── globals.css             # Tailwind v4 entry (@import "tailwindcss") only
│   │   ├── icon.svg                # Site icon
│   │   ├── layout.js               # RootLayout: Google Fonts + basic metadata
│   │   ├── template.js             # Opacity fade route transition (Framer Motion)
│   │   ├── page.js                 # / (Home Bento Grid — 1,046 lines)
│   │   ├── projects/page.js        # /projects (Archive + filter + modal)
│   │   ├── books/page.js           # /books (Ananta Duology + PDF modal)
│   │   └── about/page.js           # /about (Profile, LegalPal card, Education, How I Build, Certs)
│   ├── components/
│   │   ├── Navigation.jsx          # Fixed single-row header + mobile overlay
│   │   ├── ContactFooter.jsx       # Shared contact section & mailto form
│   │   ├── AboutHero.jsx           # About top 6+6 Bento row (520 lines)
│   │   ├── AboutSection.jsx        # Education, How I Build, Certificates modal (491 lines)
│   │   ├── HowIBuild.jsx           # Compact & full tooling methodology (271 lines)
│   │   ├── ProjectsGallery.jsx     # Project cards, category tabs, modal (1,200 lines)
│   │   ├── AnantaShowcase.jsx      # Book showcase + GSAP ScrollTrigger + PDF reader (876 lines)
│   │   ├── TechStackSection.jsx    # UNUSED legacy component (232 lines)
│   │   └── bento/
│   │       ├── BentoGrid.jsx       # 12/6/1 col CSS Grid wrapper
│   │       ├── BentoCard.jsx       # Flat panel card with span normalization
│   │       ├── ProjectScreenshot.jsx # raw.githubusercontent.com fallback loader
│   │       └── index.js            # Barrel export
│   ├── data/
│   │   └── projectMocks.js         # Repo screenshot subpaths & mock tags (202 lines)
│   └── lib/
│       └── utils.js                # 3-line helper (unused in src/)
├── userProfileData.json            # Central JSON data store (412 lines)
├── next.config.mjs                 # Empty default config
├── postcss.config.mjs              # @tailwindcss/postcss only
├── eslint.config.mjs               # eslint-config-next/core-web-vitals
├── components.json                 # Legacy shadcn/VengeanceUI config
└── jsconfig.json                   # Path alias @/* -> ./src/*
```

### Vercel Deployment Configuration
- No `vercel.json` is present; deployment relies on Vercel's Next.js auto-detection.
- `package.json` runs `node scripts/fetch-github-data.js && next build` during builds. Because `fetch-github-data.js` silently preserves existing `userProfileData.json` values on API error or rate limit (when `GITHUB_TOKEN` is unset), builds are resilient—though unauthenticated API calls add latency to every `dev` and `build` run.

---

## 2. Current Technology Stack

| Layer | Package / Tool | Version | Notes |
|---|---|---|---|
| **Framework** | `next` | `16.2.9` | App Router + Turbopack |
| **UI Runtime** | `react` / `react-dom` | `19.2.4` | All pages currently `"use client"` |
| **Styling** | `tailwindcss` / `@tailwindcss/postcss` | `^4` | Used sparsely; majority is inline styles + `src/index.css` |
| **Fonts** | `next/font/google` | Built-in | `Fraunces`, `Instrument Sans`, `JetBrains Mono` |
| **Motion** | `framer-motion` | `^12.40.0` | Transitions, mobile nav, modals |
| **Scroll Motion** | `gsap` | `^3.15.0` | **Only** imported by `AnantaShowcase.jsx` (1 reveal) |
| **Smooth Scroll** | `lenis` | `^1.3.23` | Duplicated in all 4 page files |
| **Icons** | `lucide-react` | `^0.470.0` | Consistent vector icon set |
| **Linting** | `eslint` / `eslint-config-next` | `^9` / `16.2.9` | 0 errors, 7 `<img>` warnings previously observed |

---

## 3. Existing Website Analysis

### Live Site Verification (`https://hetkikani.vercel.app/`)
All 4 routes (`/`, `/projects`, `/books`, `/about`) return **HTTP 200** with zero React runtime errors. One CSP-blocked third-party script was observed in console (`static.cloudflareinsights.com/beacon.min.js`).

### Route-by-Route Summary
- **`/` (Home — `src/app/page.js`, 1,046 lines):** Asymmetric bento grid with hero intro, portrait, `Now` status tile, 4 featured projects (`QuantCore`, `LegalPal`, `Finora`, `Sign Language Detection`), `Ananta Duology` card, `Projects by Area` directory, compact `How I Build`, and contact/resume tile.
- **`/projects` (`ProjectsGallery.jsx`, 1,200 lines):** Uniform 3/2/1-column card grid with URL-synced `?category=` filter tabs (`All 12`, `Data Science 5`, etc.), `Featured` badge, GitHub screenshots, and a project detail modal.
- **`/books` (`AnantaShowcase.jsx`, 876 lines):** Dedicated showcase for *Ananta: The Infinite Cycle* and *Ananta: The Unwritten Dark* with covers, metadata, and an in-browser PDF preview modal.
- **`/about` (`AboutHero.jsx` + `AboutSection.jsx`):** 6+6 top row (bio + `LegalPal` repo breakdown), wide Education tile, `How I Build` 3-column section, and 9-item certificate thumbnail grid with preview modal.

### Resume vs. Current Working-Tree Gaps
Treating `public/Het_Kikani_Resume.pdf` as the **single source of truth**:

| Field | Authoritative Resume (`Het_Kikani_Resume.pdf`) | Current Working Tree (`userProfileData.json` / UI) |
|---|---|---|
| **Headline** | `Aspiring AI/ML Engineer \| Data Science` | Old B.E / Full Stack / Exploring AI headline |
| **Location** | `Ahmedabad, India` | `Ahmedabad, Gujarat, India` |
| **Experience** | **AI & Data Analytics Intern, Rubixe – AI Solutions Company** (`04/2026 – 12/2026`, Ahmedabad) | `experience: []` (missing entirely in working tree) |
| **Education** | B.Tech CSE (Data Science), **SAL College of Engineering / GTU** (`07/2025 – Present`); Diploma, **L.J Polytechnic** (`08/2022 – 05/2025`) | Lists `B.E` / `GTU` (omits SAL College) & `LJ University` (not L.J Polytechnic) |
| **Core Projects (5)** | `Customer Churn Predictor`, `Sign Language Recognition`, `House Price Prediction`, `QuantCore`, `LegalPal` | Home features `Finora` instead of `Customer Churn Predictor` / `House Price Prediction` |
| **Verified Metrics** | 1.06M txn records; 4,972 RGB images / 99.73% acc & macro F1; 7 models / R² 0.9007 (XGBoost) | Missing from summaries / modal case studies |
| **Certifications** | 6 listed (`Developing Interpersonal Skills`, `Introduction to Python`, `Version Control`, `Generative AI: Prompt Engineering Basics`, `Google Gemini Certified Student`, `AI/ML for Geodata Analysis`) | 9 image cards (includes older Scratch / Great Learning / Simplilearn items; missing `AI/ML for Geodata Analysis` image) |
| **Languages** | English, Hindi, Gujarati | Missing from working tree |
| **Contact Email** | `hetkikani990@gmail.com` (phone: `+91 9974439979`) | `ContactFooter.jsx` falls back to **`hetkikani880@gmail.com`** (typo) |

### Design Reference Takeaways

| Reference | Adopt | Avoid |
|---|---|---|
| **`at-buildss.vercel.app`** *(Primary)* | Monumental display typography layered around portrait; disciplined single-accent restraint; alternating large 2-column project showcases (`01.`–`06.`); interactive "Inside the Engine" architecture walkthrough tab for flagship AI work; right-edge scroll progress indicator. | Delayed hero reveal leaving an empty canvas on first paint; hiding key tech stack tags behind an extra toggle. |
| **`Sushmitadasari/Portfolio_series`** | Cinematic episodic/case-study storytelling; linking skills directly to concrete project evidence; pinned/horizontal scroll desktop showcase degrading to touch swipe on mobile; strict `prefers-reduced-motion` & `Esc` modal handling. | Pre-landing gatekeepers (`OpeningSequence` → `ProfileSelector` → `Home`) that block immediate access to work. |
| **`therishithakor.com`** | Tactile personal hooks (live local-time badge in Ahmedabad IST, sticky-year story timeline); clean discipline navigation; framed video/screen previews inside crisp project cards. | Full-screen counter preloaders (`000→100`) delaying first meaningful paint; cookie banners overlapping hero cues. |

---

## 4. Strengths Worth Preserving

1. **Cohesive, non-generic brand foundation:** The dark charcoal/navy + warm paper (`#EDEAE0`) + aged brass (`#B8862F`) tone and `Fraunces` + `Instrument Sans` pairing already feel editorial and distinct from neon/glassmorphism AI templates.
2. **Real, verifiable GitHub assets:** `ProjectScreenshot.jsx` resolves live screenshots from `raw.githubusercontent.com` across `main`/`master` branches with zero-crash fallbacks.
3. **Resilient build-time GitHub script:** `scripts/fetch-github-data.js` preserves cached data on failure and supports `GITHUB_TOKEN`.
4. **Honest engineering identity:** Real coursework, real repositories, real certificate scans, and *The Ananta Duology* as a genuine differentiator.
5. **Accessibility baseline:** `template.js` and `ProjectsGallery.jsx` already respect `prefers-reduced-motion`; `Navigation.jsx` handles active routes, Lenis anchors, and mobile menu closing.
6. **Clean modern framework baseline:** Next.js 16.2.9 + React 19.2.4 + Tailwind CSS v4 + ESLint 9 with zero build errors.

---

## 5. Weaknesses That Need Improvement

### Visual & UX Weaknesses
1. **Bento card overload vs. editorial cinema:** Every section is currently boxed inside rounded `20px` bento cards (`border + #1C1F2B`), which feels modular and static rather than delivering the **large-scale editorial hero, monumental typography, and dramatic alternating project showcases** of `at-buildss.vercel.app`.
2. **Project row visual imbalance:** On the homepage, `QuantCore` and `LegalPal` display screenshots while `Finora` and `Sign Language Detection` do not, creating uneven visual weight.
3. **Missing flagship storytelling:** The top 5 resume projects lack rich case-study layouts (Problem → Data/Approach → Architecture → Verified Metrics → Deployed Stack).
4. **Internship omitted in working tree:** The Rubixe AI & Data Analytics Internship (`04/2026 – 12/2026`) is not surfaced cleanly as a primary proof point.
5. **Known live content bugs:**
   - Typo in `userProfileData.json` line 113: `"algortihms"` → `"algorithms"`.
   - Wrong email fallback in `ContactFooter.jsx` lines 86–87: `hetkikani880@gmail.com` → `hetkikani990@gmail.com`.
   - Duplicate consecutive `<h2>How I Build</h2>` headings on `/about`.

### Codebase & Technical Debt
1. **Monolithic files:** `src/app/page.js` (1,046 lines), `ProjectsGallery.jsx` (1,200 lines), and `AnantaShowcase.jsx` (876 lines) mix data, layout, inline styles, and modal logic.
2. **Inline styles instead of design tokens/Tailwind utilities:** Nearly every component uses massive inline `style={{ ... }}` objects, preventing pseudo-classes, clean responsive rules, and easy theming.
3. **Duplicate `projectMocksMap`:** Defined in both `src/data/projectMocks.js` and locally inside `ProjectsGallery.jsx` (lines 26+).
4. **Duplicate Lenis lifecycle + leaked `rAF`:** All 4 page files independently instantiate `new Lenis()` with uncancelled `requestAnimationFrame` loops. Should be one global `<SmoothScrollProvider />`.
5. **Unnecessary GSAP dependency:** `gsap` is bundled solely for one simple fade-up in `AnantaShowcase.jsx`. Framer Motion can replace it completely.
6. **Dead code & unused assets:** `src/components/TechStackSection.jsx` (232 lines), `src/lib/utils.js`, `components.json` (unused VengeanceUI registry), `public/images/picofme (2).png` (0.84 MB), and stale CSS in `src/index.css` (`.flip-char`, `@keyframes flip-anim`, hardcoded `font-family: 'Inter'` on `.minimal-input`, hardcoded `JetBrains Mono` in `ContactFooter.jsx`).
7. **Heavy unoptimized media (8 raw `<img>` tags, 0 `next/image`):**
   - `ananta-vol2.png`: **6.69 MB**
   - `ananta-vol1.png`: **4.57 MB**
   - `profile.png`: **1.25 MB**
   - 9 certificates: **~5.9 MB combined**
8. **Weak SEO & Server/Client split:** All 4 routes are `"use client"`, blocking per-route `metadata`. Missing `robots.js`, `sitemap.js`, `opengraph-image.js`, Twitter cards, canonical URLs, and JSON-LD `Person` schema.
9. **Double CSS source:** Both `src/index.css` (imported in `layout.js`) and `src/app/globals.css` (unused!) exist.

---

## 6. Components That Can Be Reused

| Asset / Component | Action | Notes |
|---|---|---|
| `src/components/bento/ProjectScreenshot.jsx` | **Reuse & enhance** | Keep robust GitHub raw fallback logic; upgrade to `next/image` or responsive `aspect-video` container with zero CLS. |
| `src/data/projectMocks.js` | **Reuse as single source** | Delete duplicate copy in `ProjectsGallery.jsx`; extend with verified resume metadata (dates, metrics, architecture highlights). |
| `scripts/fetch-github-data.js` | **Reuse** | Add optional `--skip-if-fresh` or `dev` guard so local restarts stay instant. |
| `src/app/template.js` | **Reuse** | Clean, reduced-motion-safe opacity route fade. |
| `src/app/icon.svg` | **Reuse** | Keep favicon/app icon. |
| `public/Het_Kikani_Resume.pdf` | **Reuse** | Single source of truth for resume downloads & content sync. |
| `public/Ananta - *.pdf` & `public/images/certificates/*` | **Reuse (optimize)** | Compress book covers & certificates before redesign. |

---

## 7. Components That Should Be Redesigned

| Component | Current Issue | Redesign Direction |
|---|---|---|
| `src/app/page.js` (Home) | 1,046-line bento monolith; static, small project previews | Split into clean Server Component page + modular editorial sections (Hero, Selected Work, Experience, Capabilities, Writing/Ananta, Contact). |
| `src/components/Navigation.jsx` | Glass blur bar with dated inline CSS | Ultra-clean minimal top bar: wordmark + uppercase tracked links + active brass indicator + optional Ahmedabad live IST time chip. |
| `src/components/ProjectsGallery.jsx` | 1,200 lines; duplicate mocks; modal instead of rich case study | Clean filterable archive + dedicated case-study layout (`/projects/[slug]` or crisp full-screen editorial sheet) with Problem / Approach / Result metrics. |
| `src/components/AboutHero.jsx` & `AboutSection.jsx` | Duplicate `How I Build` heading; missing Rubixe internship in working tree | Editorial bio + Rubixe internship timeline + verified SAL/GTU & L.J Polytechnic education + 6 resume-aligned certifications. |
| `src/components/HowIBuild.jsx` | Split across card boxes with repeated text | Streamlined engineering capability rows linked directly to the projects where each skill is used. |
| `src/components/AnantaShowcase.jsx` | 876 lines; sole user of GSAP; heavy PNG covers | Remove GSAP; lean Framer Motion book showcase with optimized covers and accessible PDF reader modal. |
| `src/components/ContactFooter.jsx` | Wrong fallback email (`hetkikani880`), old monospace buttons | Editorial full-width closing CTA, copyable `hetkikani990@gmail.com`, phone/socials from resume, and direct resume download. |

**Delete candidates (in Stage 1, with approval):** `TechStackSection.jsx`, `src/lib/utils.js`, `components.json`, `src/app/globals.css`, `public/images/picofme (2).png`, and `gsap` package.

---

## 8. Recommended New Website Architecture

```text
src/
├── app/
│   ├── layout.js                 # Server: fonts, SEO metadata, SmoothScrollProvider, Navigation, Footer
│   ├── template.js               # Subtle route opacity transition
│   ├── sitemap.js                # Dynamic XML sitemap
│   ├── robots.js                 # Search crawler rules
│   ├── opengraph-image.js        # Branded OG preview card
│   ├── globals.css               # Single Tailwind v4 + @theme token file
│   ├── page.js                   # Server Component composing Home sections
│   ├── projects/
│   │   ├── page.js               # Filterable full project archive
│   │   └── [slug]/page.js        # Dedicated editorial case-study pages (SEO-friendly!)
│   ├── about/page.js             # Experience (Rubixe), Education, Skills, Certifications
│   └── books/page.js             # The Ananta Duology + PDF preview modal
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── SmoothScrollProvider.jsx  # Single Lenis instance w/ rAF cleanup
│   ├── home/
│   │   ├── HeroEditorial.jsx     # Full-viewport display type + portrait + primary CTAs
│   │   ├── SelectedWork.jsx      # Alternating 2-col large showcases (5 resume projects)
│   │   ├── EngineWalkthrough.jsx # Interactive tabbed architecture view (QuantCore/LegalPal)
│   │   ├── ExperienceBand.jsx    # Rubixe internship editorial band
│   │   ├── CapabilitiesBand.jsx  # Skills linked to project evidence (no progress bars)
│   │   └── AnantaPreview.jsx     # Restrained literary counterpoint section
│   ├── projects/
│   │   ├── ProjectArchive.jsx
│   │   ├── ProjectCaseStudy.jsx
│   │   └── ProjectScreenshot.jsx
│   └── ui/
│       ├── SectionHeading.jsx
│       ├── ScrollProgress.jsx    # Thin right-edge reading progress indicator
│       └── Button.jsx
├── data/
│   ├── resumeData.js             # Canonical single source of truth from Het_Kikani_Resume.pdf
│   ├── projectsData.js           # Merged repo metadata, resume metrics, screenshot maps
│   └── booksData.js              # Ananta Duology metadata
```

---

## 9. Proposed Design System

**Direction:** *Editorial + Cinematic + Minimal Engineering* — grounded in dark charcoal and warm neutral paper, keeping aged brass as a disciplined single accent.

### Color Palette (CSS `@theme` Tokens)
| Token | Hex / Value | Usage |
|---|---|---|
| `--bg-canvas` | `#0C0D10` | Deep matte charcoal background (no glowing blobs) |
| `--bg-surface` | `#13151B` | Elevated structural surfaces & preview frames |
| `--bg-elevated` | `#1A1D26` | Interactive states, drawers, modals |
| `--border-hairline` | `rgba(237, 234, 224, 0.10)` | Crisp 1px editorial dividers |
| `--border-active` | `rgba(184, 134, 47, 0.45)` | Subtle hover/focus borders |
| `--text-primary` | `#EDEAE0` | Warm paper white headlines & primary copy |
| `--text-secondary` | `rgba(237, 234, 224, 0.72)` | Descriptions & technical prose |
| `--text-muted` | `rgba(237, 234, 224, 0.48)` | Eyebrows, dates, indices (`01.`, `02.`) |
| `--accent-brass` | `#C4933E` | Singular accent: active nav, index dots, key CTAs, scroll bar |

### Typography
- **Display / Editorial Headlines:** `Fraunces` (optical size, light/regular/medium weights for contrast — e.g. massive hero wordmark + italic emphasis, matching `at-buildss` editorial tension without copying its font).
- **UI & Technical Body:** `Instrument Sans` (`400`/`500`/`600`, clean geometric legibility).
- **Technical Metadata / Indices:** `JetBrains Mono` (strictly for numeric indices `01`, dates, metrics like `99.73%`, and API labels — never for pseudo-code `//` noise).

### Spacing & Radius Philosophy
- **Max editorial width:** `1280px` (`px-6 md:px-10 lg:px-12`).
- **Generous vertical rhythm:** `py-24 md:py-32` between sections (breathing room replaces card borders).
- **Disciplined radii:** `2px–6px` for editorial rules/buttons, `10px–12px` for media frames (eliminating huge `20px+` rounded cards everywhere).
- **Zero fluff:** No heavy drop shadows, no neon glows, no gradients behind text, no skill progress bars.

---

## 10. Recommended Animation & Interaction Strategy

- **Single motion engine:** Use **Framer Motion** exclusively (remove `gsap`).
- **Single smooth-scroll instance:** Global `SmoothScrollProvider` using Lenis with proper `cancelAnimationFrame` cleanup and automatic bypass under `prefers-reduced-motion: reduce`.
- **Intentional, GPU-only motion (`transform`, `opacity`):**
  1. **Instant-first Hero Reveal:** Portrait and headline render immediately at `opacity: 1` (or subtle `0.35s` settle) — no multi-second preloader or blank screen.
  2. **Scroll Progress Hairline:** Minimal `2px` brass indicator along the right edge or top edge (inspired by `at-buildss`).
  3. **Project Preview Hover:** Subtle `scale(1.03)` on image frame (`600ms cubic-bezier(0.16, 1, 0.3, 1)`), brass arrow nudge (`translate(2px, -2px)`).
  4. **Interactive Architecture Switcher:** Cross-fade tabbed walkthrough (`Data Pipeline → Model → Explainability → Deployment`) for **Customer Churn Predictor** / **QuantCore** / **LegalPal** — giving technical recruiters instant engineering depth without clutter.
  5. **Viewport Entrances:** Subtle `y: 16 -> 0` fade with `viewport={{ once: true, amount: 0.15 }}` (never blocking content visibility).
- **No heavy effects:** No 3D canvas/WebGL, no floating particles, no custom cursor lag, no marquee distractions.

---

## 11. Responsive Design Strategy

| Breakpoint | Target | Key Layout Behavior |
|---|---|---|
| **Desktop (`≥ 1024px`)** | 1280px–1440px+ | Full-bleed editorial hero with display wordmark + portrait; alternating 2-col (`7/5` or `6/6`) large project rows; sticky section indices; horizontal nav bar. |
| **Tablet (`640px – 1023px`)** | iPad / split-screen | Balanced 2-col grids where appropriate; scaled `clamp()` display typography; comfortable `16px–24px` gutters; stacked alternating project rows below `900px`. |
| **Mobile (`< 640px`)** | 390px–430px | Single-column editorial flow; portrait framed cleanly above/below headline with zero overflow; `aspect-video` project frames; accessible slide-down nav drawer; `44px+` touch targets; Lenis touch kept native-feeling. |

---

## 12. Performance & SEO Improvements

### Performance (High Impact)
1. **Image Optimization:** Convert `ananta-vol1.png` (`4.57 MB`) & `ananta-vol2.png` (`6.69 MB`) and `profile.png` (`1.25 MB`) to WebP/AVIF (target `< 200 KB` each) and migrate local assets to `next/image`. Expected savings: **> 12 MB** of static payload.
2. **Remove GSAP:** Eliminates unnecessary JS bundle weight now used for a single animation.
3. **Server Components by Default:** Convert route pages to Server Components so static HTML ships with minimal client JS hydration.
4. **Fix Lenis `rAF` leak:** Single provider with proper `cancelAnimationFrame(rafId)` on unmount.
5. **Pre-build optimization:** Only hit GitHub API when `FETCH_GITHUB=1` or cache TTL expired, speeding up `npm run dev` startups.

### SEO & Accessibility
1. **Rich Metadata:** Add `metadataBase`, `title.template`, OpenGraph, Twitter cards, and canonical URL (`https://hetkikani.vercel.app`) plus per-route metadata for `/projects`, `/projects/[slug]`, `/about`, `/books`.
2. **Crawlability:** Add `src/app/sitemap.js`, `src/app/robots.js`, and `src/app/opengraph-image.js`.
3. **Structured Data:** Inject `application/ld+json` `Person` schema (name, jobTitle: `"Aspiring AI/ML Engineer | Data Science"`, location: Ahmedabad, India, `sameAs`: GitHub/LinkedIn).
4. **Heading & A11y Fixes:** Fix duplicate `<h2>How I Build</h2>`, ensure single `<h1>` per page, add descriptive `alt` text and visible `:focus-visible` brass outlines, and verify WCAG AA contrast for muted text (raise `--text-muted` if below 4.5:1 on small copy).

---

## 13. Potential Technical Risks

| Risk | Severity | Mitigation |
|---|---|---|
| **Git branch divergence (`resume-sync`)** | **High** | Reconcile the 6 unstaged working-tree edits against commit `3517b82` before making Stage 1 edits. |
| **GitHub raw screenshot URLs changing or 404ing** | Medium | Keep `ProjectScreenshot.jsx` multi-branch fallback & consider downloading optimized copies of the 5 flagship project covers into `public/images/projects/` for guaranteed instant LCP. |
| **Asset compression breaking PDF/cover clarity** | Low | Keep original PNGs out of `public/` (or convert to high-quality WebP q=82) and visually verify at desktop/mobile. |
| **Vercel CSP / external beacon warning** | Low | Confirm whether Cloudflare Web Analytics is configured outside Vercel; not a code blocker. |
| **Resume/data drift** | Medium | Centralize all resume-sourced copy in `src/data/resumeData.js` so updates happen in one file. |

---

## 14. Stage-by-Stage Implementation Roadmap

| Stage | Goal | Key Deliverables |
|---|---|---|
| **Stage 1 — Foundation & Cleanup** | Reconcile `resume-sync`, clean dead code/CSS, unify data & tokens | Single `globals.css` with `@theme` tokens; remove `gsap`, `TechStackSection`, `utils.js`, unused `picofme (2).png`; compress >12 MB of images; create `src/data/resumeData.js` + merged `projectsData.js`; add global `SmoothScrollProvider`; fix email typo & `algortihms`. |
| **Stage 2 — Editorial Shell & Hero** | Establish the new visual signature | New `Navbar` (with active indicator + optional Ahmedabad time), `Footer` (resume download + `hetkikani990@gmail.com`), and full-viewport `HeroEditorial` inspired by `at-buildss`. |
| **Stage 3 — Selected Work & Engine Walkthrough** | Upgrade core engineering proof | Alternating 2-column `SelectedWork` showcasing the **5 resume projects** with verified metrics, plus interactive tabbed `EngineWalkthrough` for flagship AI/ML architecture. |
| **Stage 4 — Case Studies & Projects Archive** | Deep storytelling & clean filtering | `/projects` archive with category filters + dedicated `/projects/[slug]` case-study pages (Problem, Data, Approach, Metrics, Screenshots, Stack, GitHub). |
| **Stage 5 — About, Experience & Ananta** | Complete personal narrative | `/about` featuring Rubixe internship timeline, SAL/GTU & L.J Polytechnic education, evidence-linked skills, and 6 resume certifications; `/books` optimized without GSAP. |
| **Stage 6 — SEO, Polish & Verification** | Ship production quality | `sitemap.js`, `robots.js`, `opengraph-image.js`, JSON-LD `Person` schema, mobile/tablet QA (`390px`, `768px`, `1024px`, `1440px`), `prefers-reduced-motion` check, `npm run lint` + `npm run build` clean pass. |

---

## Final Recommendation: Retain Architecture or Refactor Selected Parts?

**Recommendation: Retain the existing Next.js 16 + React 19 + Tailwind CSS v4 + Vercel architecture, and perform a targeted structural refactor (no full rewrite from scratch).**

Why:
- Your underlying framework (`Next.js 16.2.9`, `React 19.2.4`, `Tailwind v4`, `Framer Motion`, `Lenis`, `Lucide React`) is already modern, fast, and properly deployed on Vercel.
- Your GitHub data script (`scripts/fetch-github-data.js`), screenshot resolver (`ProjectScreenshot.jsx`), route transition (`template.js`), and `Het_Kikani_Resume.pdf` integration work well and are worth keeping.
- What holds the portfolio back is **not the stack**, but (1) the boxed bento aesthetic vs. editorial cinema, (2) oversized monolithic Client Components with inline styles, (3) 12+ MB of unoptimized raw PNGs, (4) content drift from the latest resume (especially the Rubixe internship and 5 flagship projects), and (5) missing SEO/case-study depth.

A disciplined, stage-by-stage refactor keeps your deployment stable while transforming the visual identity, performance, and engineering credibility.

---

*Audit complete. Awaiting your approval before beginning Stage 1.*
