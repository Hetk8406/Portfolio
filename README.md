# Het Kikani — Developer & Author Portfolio

A modern, editorial developer portfolio and creative showcase built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and a modular **Bento Grid** architecture. 

Designed with an editorial aesthetic featuring **Fraunces** typography, **Instrument Sans** body text, and a refined midnight-and-aged-brass palette.

---

## 🌟 Highlights & Features

- **🍱 Bento Grid Architecture**: Modular, responsive 12-column bento grid system (`BentoGrid`, `BentoCard`) with balanced aspect ratios, smooth entrance animations, and clean hover states.
- **🤖 Machine Learning & Software Showcase**:
  - **QuantCore**: Advanced quantitative stock analysis & forecasting system combining LSTM, XGBoost, and sentiment analysis for Indian and international markets.
  - **LegalPal**: AI-powered legal assistant tailored for Indian Law (IPC/BNS) with semantic retrieval and document analysis.
  - **Finora**: Personal finance intelligence platform with portfolio analytics and tracking.
  - **Sign Language Detection**, **Brain Tumor Classifier**, **FoodSense**, and more across Data Science, AI, Web, and Mobile.
- **🖼️ Resilient GitHub Screenshot Engine**: `ProjectScreenshot` intelligently resolves repository cover assets and screenshots directly from `raw.githubusercontent.com` across branches (`main`/`master`) and directory variations with graceful zero-shift fallbacks.
- **⚡ Dynamic GitHub Data Sync**: Build-time script (`scripts/fetch-github-data.js`) queries the GitHub REST API to calculate byte-weighted language breakdowns, pushed dates, and repository metrics with offline fallbacks.
- **📚 The Ananta Duology**: Dedicated showcase (`/books`) for Het's science-fiction novels (*The Edge of Continuity* and *The Loop of Infinity*), featuring a live in-browser PDF reader modal.
- **🎓 Verified Profile & Methodology**: An honest, student-first About page (`/about`) highlighting B.Tech in CSE (Data Science) coursework, engineering principles, and a verified certification grid with credential viewers.
- **🧭 Deep-Linked Filtering**: Project Archive (`/projects`) with URL-synchronized category filters (`?category=`), instant tab counts, and keyboard-accessible case study modals.
- **✨ Smooth Motion & Performance**: Fluid inertia scrolling via **Lenis**, responsive animations with **Framer Motion**, and strict 0-error builds on Turbopack.

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) |
| **Runtime & Core** | [React 19](https://react.dev/), Node.js |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) |
| **Typography** | [Fraunces](https://fonts.google.com/specimen/Fraunces) & [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans) |
| **Animations** | [Framer Motion](https://www.framer.com/motion/), [Lenis Smooth Scroll](https://lenis.darkroom.engineering/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Deployment** | [Vercel](https://vercel.com/) |

---

## 🎨 Design System Tokens

The visual language is grounded in an editorial midnight palette paired with aged metallic brass and warm paper white:

```css
--bg-base:        #13151C; /* Midnight dark background */
--bg-panel:       #1C1F2B; /* Raised bento card surface */
--border-subtle:  #262A3B; /* Subtle structural borders */
--accent-brass:   #B8862F; /* Warm aged brass accent */
--text-primary:   #EDEAE0; /* Warm paper white text */
--text-muted:     #8E95A5; /* Muted cool slate text */
```

---

## 📂 Project Structure

```text
├── public/                     # Static assets, book covers, resume, certificate previews
│   ├── books/                  # Book cover art and reading samples
│   ├── certificates/           # Credential preview screenshots
│   └── Het Kikani Resume.pdf   # Downloadable curriculum vitae
├── scripts/
│   └── fetch-github-data.js    # Pre-build script fetching live GitHub repository stats
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.js           # Root layout with fonts, metadata, and smooth scroll
│   │   ├── page.js             # Home page (Hero, Status, Bento Grid, Featured Projects)
│   │   ├── projects/           # /projects archive with category filters & case study modals
│   │   ├── books/              # /books showcase with PDF preview reader
│   │   └── about/              # /about profile, education, architecture, & certifications
│   ├── components/
│   │   ├── bento/              # BentoGrid, BentoCard, ProjectScreenshot components
│   │   ├── Header.jsx          # Top navigation bar
│   │   ├── Footer.jsx          # Global site footer
│   │   ├── ProjectModal.jsx    # Fullscreen accessible project detail drawer
│   │   └── ...                 # Modular page sections
│   ├── data/
│   │   ├── userProfileData.json# User profile, repository metadata, education, certificates
│   │   ├── projectMocks.js     # Fallback repository configurations & direct subpaths
│   │   └── booksData.js        # The Ananta Duology metadata & synopsis
│   └── styles/
│       └── globals.css         # Tailwind v4 theme variables and global styles
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18.18.0 or higher recommended)
- **npm**, **pnpm**, or **yarn**

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Hetk8406/Portfolio.git
   cd Portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Optional) Set up GitHub Token:
   To prevent GitHub API rate-limiting during data fetch, create a `.env.local` file:
   ```env
   GITHUB_TOKEN=your_personal_access_token_here
   ```

### Running Locally

Run the development server (automatically triggers `fetch-github-data.js` before booting Next.js):

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Quality & Verification

Run static analysis and production build:

```bash
# Run ESLint checks
npm run lint

# Build production bundle with Turbopack
npm run build
```

---

## 👤 Author

**Het Kikani**
- **Studies**: B.Tech in Computer Science and Engineering (Data Science) — Ahmedabad, India
- **GitHub**: [@Hetk8406](https://github.com/Hetk8406)
- **Portfolio**: [https://github.com/Hetk8406/Portfolio](https://github.com/Hetk8406/Portfolio)
- **Author of**: *The Ananta Duology* (*The Edge of Continuity* & *The Loop of Infinity*)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
