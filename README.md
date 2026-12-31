# Het Kikani — Portfolio Website

Personal editorial engineering portfolio for **Het Kikani** (*Aspiring AI/ML Engineer | Data Science*, Ahmedabad, India), built with **Next.js 16 (App Router, Turbopack)**, **React 19**, **Tailwind CSS v4**, and **Framer Motion**.

- **Live Website:** [https://hetkikani.vercel.app/](https://hetkikani.vercel.app/)
- **Repository:** [https://github.com/Hetk8406/Portfolio](https://github.com/Hetk8406/Portfolio)

---

## Highlights & Features

- **Editorial Design System:** Matte dark charcoal canvas (`#0C0D10`), warm paper white ink (`#EDEAE0`), restrained aged brass accent (`#C4933E`), and `Fraunces` + `Instrument Sans` + `JetBrains Mono` typography.
- **Selected Work (5 Primary Resume Projects):** Alternating 12-column editorial showcases grounded directly in `public/Het_Kikani_Resume.pdf` with verified metrics and real GitHub screenshots.
- **The Work Archive (`/projects`):** Two-level exploration pairing 5 Featured Case Studies with 7 additional GitHub repositories (`More Experiments`) in a filterable, searchable 2-column desktop / 1-column mobile grid.
- **12 Statically Generated Case-Study Pages (`/projects/[slug]`):** Every project links to a dedicated SSG technical case study featuring Problem, Approach, Implementation, Verified Results / Overview, Technologies, Previous/Next navigation, and a horizontal scrolling `04 Additional Views` screenshot gallery.
- **Verified About Profile (`/about`):** Rubixe AI & Data Analytics Internship (`04/2026 – 12/2026`), education (`SAL College of Engineering / GTU`, `L.J Polytechnic`), skills connected to real projects, 6 resume certifications (with `Escape`-closable previews for matching scans), and languages.
- **The Ananta Duology (`/books`):** Literary showcase for *Ananta: The Infinite Cycle* and *Ananta: The Unwritten Dark*, complete with optimized WebP covers, PDF preview modals, and direct PDF downloads.
- **SEO & Performance:** `metadataBase`, OpenGraph / Twitter cards, dynamic `opengraph-image`, `sitemap.xml`, `robots.txt`, `Person` JSON-LD schema, WebP assets (93.6% payload reduction via `sharp`), `next/image`, and a single global Lenis `SmoothScrollProvider` respecting `prefers-reduced-motion`.

---

## Tech Stack

| Category | Technology |
|---|---|
| **Framework** | Next.js `16.2.9` (App Router, Turbopack) |
| **Runtime** | React `19.2.4`, Node.js |
| **Styling** | Tailwind CSS v4 (`@theme inline`) |
| **Typography** | Fraunces, Instrument Sans, JetBrains Mono (`next/font/google`) |
| **Motion & Scroll** | Framer Motion, Lenis (single global provider) |
| **Icons** | Lucide React |
| **Deployment** | Vercel |

---

## Routes & Case Studies

| Route | Purpose |
|---|---|
| `/` | Editorial hero, Selected Work (5), Now, Projects by Area, How I Build, Ananta Duology, Contact/Footer |
| `/projects` | Work Archive (5 Featured + 7 More Experiments with filters & search) |
| `/projects/[slug]` | 12 SSG technical case-study pages (listed below) |
| `/about` | Profile, Rubixe internship, education, skills, 6 certifications, languages |
| `/books` | The Ananta Duology bookshelf, PDF preview modals & downloads |
| `/sitemap.xml` | Auto-generated XML sitemap |
| `/robots.txt` | Crawler rules & sitemap reference |
| `/opengraph-image` | Branded 1200×630 Open Graph preview image |

### All 12 Case Studies

**Primary Resume Projects (01–05):**
- `/projects/customer-churn-predictor`
- `/projects/sign-language-recognition`
- `/projects/house-price-prediction`
- `/projects/quantcore`
- `/projects/legalpal`

**Additional GitHub Repositories (06–12):**
- `/projects/finora`
- `/projects/riceleaf-disease-detection`
- `/projects/customer-transaction-prediction`
- `/projects/home-loan-default`
- `/projects/flipkart-project-classifier`
- `/projects/liver-patient-prediction`
- `/projects/flight-price-prediction`

---

## Project Structure

```text
├── public/
│   ├── Het_Kikani_Resume.pdf
│   ├── Ananta - The Infinite Cycle.pdf
│   ├── Ananta - The Unwritten Dark.pdf
│   └── images/                     # Optimized WebP portrait, book covers, certificates
├── scripts/
│   └── fetch-github-data.js        # Pre-dev / pre-build GitHub metadata sync
├── src/
│   ├── app/
│   │   ├── layout.js               # Fonts, global SEO metadata, JSON-LD, SmoothScrollProvider
│   │   ├── globals.css             # Tailwind v4 + @theme tokens
│   │   ├── sitemap.js              # Dynamic sitemap for all 16 public routes
│   │   ├── robots.js               # Search engine directives
│   │   ├── opengraph-image.js      # 1200×630 branded sharing card
│   │   ├── page.js                 # Homepage
│   │   ├── about/page.js           # About page
│   │   ├── books/page.js           # Books page
│   │   └── projects/
│   │       ├── page.js             # The Work Archive
│   │       └── [slug]/
│   │           ├── page.js         # SSG case-study pages
│   │           └── not-found.js    # 404 for invalid slugs
│   ├── components/
│   │   ├── Navigation.jsx          # Global editorial navigation + Resume CTA
│   │   ├── SmoothScrollProvider.jsx# Single global Lenis instance
│   │   ├── AnantaShowcase.jsx      # Bookshelf + PDF reader modal
│   │   ├── home/                   # HeroEditorial, SelectedWork, ProjectFeature
│   │   ├── projects/               # ProjectArchiveClient, HorizontalGallery
│   │   ├── about/                  # CertificationsList modal
│   │   └── bento/                  # BentoGrid, BentoCard (used by AnantaShowcase), ProjectScreenshot
│   └── data/
│       ├── resumeData.js           # Single source of truth from Het_Kikani_Resume.pdf
│       ├── projectsData.js         # primaryProjects, archiveProjects, projectMocksMap
│       ├── caseStudies.js          # All 12 verified project case studies
│       └── projectMocks.js         # Repo screenshot subpaths & tags
└── userProfileData.json            # Cached GitHub API metadata
```

---

## Getting Started

### Installation

```bash
git clone https://github.com/Hetk8406/Portfolio.git
cd Portfolio
npm install
```

Optional `.env.local` to avoid GitHub API rate limits during build-time metadata sync:

```env
GITHUB_TOKEN=your_personal_access_token_here
```

### Commands

```bash
npm run dev      # Fetch GitHub metadata & start dev server at http://localhost:3000
npm run lint     # ESLint checks
npm run build    # Production build (Turbopack, generates all static/SSG routes)
npm run start    # Start production server
```

### Deployment

Deployed on [Vercel](https://vercel.com/) with automatic Next.js detection and static/SSG prerendering for all routes.
