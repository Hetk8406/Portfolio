"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Instagram, 
  ExternalLink, 
  Download, 
  Copy, 
  Check, 
  MapPin, 
  ArrowUpRight,
  BookOpen,
  GitBranch,
  Layers
} from 'lucide-react';
import Navigation from '../components/Navigation';
import HeroEditorial from '../components/home/HeroEditorial';
import SelectedWork from '../components/home/SelectedWork';
import EngineWalkthrough from '../components/home/EngineWalkthrough';
import { BentoGrid, BentoCard } from '../components/bento';
import ProjectScreenshot from '../components/bento/ProjectScreenshot';
import HowIBuild from '../components/HowIBuild';
import { projectMocksMap } from '../data/projectMocks';
import userData from '../../userProfileData.json';

export default function Home() {
  const profileData = userData?.userProfileData;
  const personalInfo = profileData?.personalInfo || {};
  const socialLinks = personalInfo?.socialLinks || {};
  const repos = profileData?.github?.repositories || [];

  // Pick projects by featured + order (not positional repos[0], repos[1])
  const featuredRepos = [...repos]
    .filter((r) => r.featured)
    .sort((a, b) => (a.order || 99) - (b.order || 99));

  const featuredProject = featuredRepos[0] || repos[0] || {
    name: "QuantCore",
    category: "Machine Learning Engineering",
    summary: "Full-stack financial analytics platform for NSE, BSE and global equity markets. OLS and LSTM models for forecasting, plus VADER-based news sentiment analysis, backtesting, RSI/MACD indicators, market heatmaps and prediction comparisons.",
    dates: "11/2025 - 05/2026",
    results: ["OLS + LSTM", "VADER sentiment", "Backtesting"],
    url: "https://github.com/Hetk8406/QuantCore",
    languages: { JavaScript: 79.7, Python: 17.1, CSS: 2.1 }
  };

  const projectImageLed = featuredRepos[1] || repos[1] || {
    name: "LegalPal",
    category: "Web Apps",
    summary: "Full-stack AI legal assistance platform for citizens, students and legal professionals, built with React.js, Vite, Node.js, Express.js and MongoDB. Includes AI legal assistance, document analysis, IPC Finder, Virtual Courtroom and an AI Strategy Generator.",
    dates: "11/2024 - 05/2025",
    results: ["React + Node + MongoDB", "5 AI features"],
    url: "https://github.com/Hetk8406/LegalPal",
    languages: { JavaScript: 98.9, Python: 0.8 }
  };

  const projectTextLed = featuredRepos[2] || repos[2] || {
    name: "Customer Churn Predictor REST API",
    category: "Machine Learning Engineering",
    summary: "End-to-end ML pipeline on 1.06M e-commerce transaction records using Python, Pandas and NumPy. RFM analysis and XGBoost find churn patterns with a 90-day inactivity threshold, with SHAP explainability, a FastAPI REST API and a Streamlit dashboard.",
    dates: "06/2026 - 07/2026",
    results: ["1.06M records", "XGBoost + SHAP", "FastAPI + Streamlit"],
    url: "https://github.com/Hetk8406/Customer-Churn-Predictor-REST-API",
    languages: { "Jupyter Notebook": 98.7, Python: 1.3 }
  };

  const projectLanguageLed = featuredRepos[3] || repos[3] || {
    name: "Sign Language Detection",
    category: "Artificial Intelligence (AI)",
    summary: "Indian Sign Language recognition for 24 static alphabet gestures using 4,972 RGB images and MobileNetV2 transfer learning. Deployed as a Streamlit app with image preprocessing, real-time inference and top-5 predictions.",
    dates: "09/2026",
    results: ["99.73% test accuracy", "99.73% macro F1", "24 gestures"],
    url: "https://github.com/Hetk8406/AI-Project--Sign-Language",
    languages: { "Jupyter Notebook": 99.7, Python: 0.3 }
  };

  // Education details dynamically from education data
  const primaryEdu = profileData?.linkedin?.education?.[0] || {};
  const eduPeriod = primaryEdu.period || '';
  const studyStartDate = eduPeriod.includes('-')
    ? eduPeriod.split('-')[0].trim()
    : eduPeriod;
  const studyDegree = primaryEdu.degree || '';
  const languagesSpoken = personalInfo?.languages || [];

  // Category counts for Projects by Area tile
  const categoryOrder = [
    "Data Science",
    "Machine Learning Engineering",
    "AI",
    "Web Apps",
    "Mobile Apps"
  ];

  const categoryCounts = repos.reduce((acc, repo) => {
    const cat = repo.filterCategory;
    if (cat) {
      acc[cat] = (acc[cat] || 0) + 1;
    }
    return acc;
  }, {});

  // Muted 5-step palette built from tokens (brass, steel blue, paper at different opacities)
  const mutedTokenPalette = [
    '#B8862F',                   // Step 1: Brass primary
    '#5B7B9A',                   // Step 2: Steel blue
    'rgba(237, 234, 224, 0.75)', // Step 3: Paper 75%
    'rgba(91, 123, 154, 0.65)',  // Step 4: Steel blue 65%
    'rgba(237, 234, 224, 0.35)', // Step 5: Paper 35%
  ];

  // State for email clipboard copy
  const [copied, setCopied] = useState(false);
  const emailAddress = "hetkikani990@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div style={{ background: 'var(--bg-canvas, #0C0D10)', minHeight: '100vh', position: 'relative' }}>
      <Navigation />

      {/* Stage 2: Editorial Hero */}
      <HeroEditorial />

      {/* Stage 3: Selected Work & Engine Walkthrough */}
      <div id="home-work">
        <SelectedWork />
        <EngineWalkthrough />
      </div>

      {/* Remaining Existing Homepage Sections */}
      <main style={{ padding: '64px 20px 80px 20px', width: '100%', boxSizing: 'border-box' }}>
        <BentoGrid>

          {/* =================================================================
              3. Now Tile (4 cols x 2 rows desktop | 6 cols tablet | 1 col mobile)
              ================================================================= */}
          <BentoCard
            span={{
              cols: { desktop: 12, tablet: 6, mobile: 1 },
              rows: { desktop: 1, tablet: 1, mobile: 1 }
            }}
            padding="md"
            hover="subtle"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: 'auto'
            }}
          >
            <div>
              <div
                className="font-sans"
                style={{
                  fontSize: '11px',
                  fontWeight: '600',
                  color: 'var(--color-secondary, #5B7B9A)',
                  letterSpacing: '0.08em',
                  fontVariantCaps: 'all-small-caps',
                  textTransform: 'uppercase',
                  marginBottom: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-accent, #B8862F)' }} />
                Now
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <div
                    className="font-sans"
                    style={{
                      fontSize: '11px',
                      fontWeight: '600',
                      color: 'var(--color-secondary, #5B7B9A)',
                      letterSpacing: '0.06em',
                      fontVariantCaps: 'all-small-caps',
                      textTransform: 'uppercase',
                      marginBottom: '4px'
                    }}
                  >
                    Building
                  </div>
                  <div
                    className="font-sans"
                    style={{
                      fontSize: '14px',
                      lineHeight: '1.5',
                      color: 'var(--color-text, #EDEAE0)'
                    }}
                  >
                    QuantCore, a stock market predictor
                  </div>
                </div>

                <div>
                  <div
                    className="font-sans"
                    style={{
                      fontSize: '11px',
                      fontWeight: '600',
                      color: 'var(--color-secondary, #5B7B9A)',
                      letterSpacing: '0.06em',
                      fontVariantCaps: 'all-small-caps',
                      textTransform: 'uppercase',
                      marginBottom: '4px'
                    }}
                  >
                    Studying
                  </div>
                  <div
                    className="font-sans"
                    style={{
                      fontSize: '14px',
                      lineHeight: '1.5',
                      color: 'var(--color-text, #EDEAE0)'
                    }}
                  >
                    {studyDegree} ({eduPeriod || `since ${studyStartDate}`})
                  </div>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* =================================================================
              8. Books Tile (6 cols x 3 rows desktop | 6 cols tablet | 1 col mobile)
              ================================================================= */}
          <BentoCard
            span={{
              cols: { desktop: 6, tablet: 6, mobile: 1 },
              rows: { desktop: 3, tablet: 1, mobile: 1 }
            }}
            padding="lg"
            hover="subtle"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '440px'
            }}
          >
            <div>
              {/* Header & Link to /books */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <span
                  className="font-sans"
                  style={{
                    fontSize: '11px',
                    fontWeight: '600',
                    color: 'var(--color-accent, #B8862F)',
                    letterSpacing: '0.08em',
                    fontVariantCaps: 'all-small-caps',
                    textTransform: 'uppercase'
                  }}
                >
                  Ananta Duology — Sci-Fi Novels
                </span>
                <Link
                  href="/books"
                  className="font-sans"
                  style={{
                    fontSize: '12px',
                    color: 'var(--color-accent, #B8862F)',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontWeight: '500'
                  }}
                >
                  View Library <ArrowUpRight size={13} />
                </Link>
              </div>

              {/* Overlapping Book Covers */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '14px 0 20px', height: '140px' }}>
                <div style={{ position: 'relative', width: '220px', height: '140px' }}>
                  <Image
                    src="/images/books/ananta-vol1.webp"
                    alt="Ananta Volume 1"
                    width={95}
                    height={135}
                    style={{
                      position: 'absolute',
                      left: '20px',
                      top: '0',
                      width: '95px',
                      height: '135px',
                      objectFit: 'cover',
                      borderRadius: '4px',
                      border: '1px solid var(--border-subtle)',
                      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)',
                      transform: 'rotate(-4deg)',
                      zIndex: 1
                    }}
                  />
                  <Image
                    src="/images/books/ananta-vol2.webp"
                    alt="Ananta Volume 2"
                    width={95}
                    height={135}
                    style={{
                      position: 'absolute',
                      left: '85px',
                      top: '5px',
                      width: '95px',
                      height: '135px',
                      objectFit: 'cover',
                      borderRadius: '4px',
                      border: '1px solid var(--border-subtle)',
                      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.7)',
                      transform: 'rotate(5deg)',
                      zIndex: 2
                    }}
                  />
                </div>
              </div>

              {/* Exact Copy Requested */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '10px' }}>
                <div>
                  <h4 className="font-serif" style={{ fontSize: '15px', color: 'var(--color-text, #EDEAE0)', fontWeight: '400', marginBottom: '2px' }}>
                    Vol 1, &ldquo;Ananta: The Infinite Cycle&rdquo;
                  </h4>
                  <p className="font-sans" style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                    &ldquo;A memory is not a recording. It is a fragile reconstruction of what once was.&rdquo; A deep dive into recursive loops, identity containment, and the boundaries of human recollection, where time behaves like an unhandled loop.
                  </p>
                </div>

                <div>
                  <h4 className="font-serif" style={{ fontSize: '15px', color: 'var(--color-text, #EDEAE0)', fontWeight: '400', marginBottom: '2px' }}>
                    Vol 2, &ldquo;Ananta: The Unwritten Dark&rdquo;
                  </h4>
                  <p className="font-sans" style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                    &ldquo;At the end of memory erosion lies the silence between code segments.&rdquo; Exploring the edge of memory erosion and the final state of empty information, an existential sci-fi narrative mapping reality onto entropy.
                  </p>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '16px', borderTop: '1px solid var(--border-subtle)', paddingTop: '12px' }}>
              <Link
                href="/books"
                className="font-sans"
                style={{
                  fontSize: '12px',
                  color: 'var(--color-text, #EDEAE0)',
                  textDecoration: 'none',
                  fontWeight: '500'
                }}
              >
                Read preview edition &rarr;
              </Link>
            </div>
          </BentoCard>

          {/* =================================================================
              9. Projects by Area Tile (6 cols x 2 rows desktop | 6 cols tablet | 1 col mobile)
              ================================================================= */}
          <BentoCard
            span={{
              cols: { desktop: 6, tablet: 6, mobile: 1 },
              rows: { desktop: 2, tablet: 1, mobile: 1 }
            }}
            padding="md"
            hover="subtle"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '260px'
            }}
          >
            <div>
              <div
                className="font-sans"
                style={{
                  fontSize: '11px',
                  fontWeight: '600',
                  color: 'var(--color-secondary, #5B7B9A)',
                  letterSpacing: '0.08em',
                  fontVariantCaps: 'all-small-caps',
                  textTransform: 'uppercase',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <Layers size={13} color="var(--color-secondary, #5B7B9A)" />
                Projects by area
              </div>

              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {categoryOrder.map((cat, idx) => (
                  <Link
                    key={cat}
                    href={`/projects?category=${encodeURIComponent(cat)}`}
                    className="font-sans bento-category-row"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 0',
                      textDecoration: 'none',
                      borderBottom: idx < categoryOrder.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <span
                      className="bento-category-name"
                      style={{
                        fontSize: '13.5px',
                        color: 'var(--color-text, #EDEAE0)',
                        transition: 'color 0.2s ease'
                      }}
                    >
                      {cat}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '11.5px',
                          color: 'var(--color-secondary, #5B7B9A)',
                          background: 'var(--color-raised, #242838)',
                          padding: '2px 8px',
                          borderRadius: '4px'
                        }}
                      >
                        {categoryCounts[cat] || 0}
                      </span>
                      <ArrowUpRight size={13} color="var(--color-accent, #B8862F)" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* =================================================================
              10. How I Build Tile (6 cols x 2 rows desktop | 6 cols tablet | 1 col mobile)
              ================================================================= */}
          <BentoCard
            span={{
              cols: { desktop: 6, tablet: 6, mobile: 1 },
              rows: { desktop: 2, tablet: 1, mobile: 1 }
            }}
            padding="md"
            hover="subtle"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '260px'
            }}
          >
            <HowIBuild variant="compact" />
          </BentoCard>

          {/* =================================================================
              11. Contact Tile (12 cols x 1 row desktop | 6 cols tablet | 1 col mobile)
              ================================================================= */}
          <BentoCard
            id="contact"
            span={{
              cols: { desktop: 12, tablet: 6, mobile: 1 },
              rows: { desktop: 1, tablet: 1, mobile: 1 }
            }}
            padding="md"
            hover="subtle"
            style={{
              scrollMarginTop: '100px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px'
            }}
          >
            {/* Left: Email Copy Button */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="font-sans bento-contact-btn"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: copied ? 'var(--color-raised, #242838)' : 'transparent',
                  border: '1px solid var(--border-strong)',
                  borderRadius: '6px',
                  padding: '9px 16px',
                  color: 'var(--color-text, #EDEAE0)',
                  fontSize: '13px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                {copied ? <Check size={14} color="var(--color-accent, #B8862F)" /> : <Copy size={14} />}
                <span>{copied ? "Email copied to clipboard" : emailAddress}</span>
              </button>

              {/* Resume download */}
              <a
                href="/Het_Kikani_Resume.pdf"
                download
                className="font-sans bento-contact-btn"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'transparent',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '6px',
                  padding: '9px 16px',
                  color: 'var(--color-text, #EDEAE0)',
                  fontSize: '13px',
                  fontWeight: '500',
                  textDecoration: 'none',
                  transition: 'all 0.2s ease'
                }}
              >
                <Download size={14} />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Right: Social Links Icons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {[
                { name: 'GitHub', icon: <Github size={15} />, url: socialLinks?.github || "https://github.com/Hetk8406" },
                { name: 'LinkedIn', icon: <Linkedin size={15} />, url: socialLinks?.linkedin },
                { name: 'Twitter', icon: <Twitter size={15} />, url: socialLinks?.twitter },
                { name: 'Instagram', icon: <Instagram size={15} />, url: socialLinks?.instagram }
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  title={item.name}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--color-raised, #242838)',
                    color: 'var(--color-secondary, #5B7B9A)',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--color-text, #EDEAE0)';
                    e.currentTarget.style.borderColor = 'var(--color-accent, #B8862F)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--color-secondary, #5B7B9A)';
                    e.currentTarget.style.borderColor = 'var(--border-subtle)';
                  }}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </BentoCard>

        </BentoGrid>
      </main>

      {/* Responsive Inline Tweak Rules */}
      <style>{`
        .bento-bio-link {
          color: var(--color-accent, #B8862F);
          text-decoration: none;
          transition: text-decoration 150ms ease;
        }
        .bento-bio-link:hover {
          text-decoration: underline;
        }

        .bento-contact-btn:hover {
          border-color: var(--color-accent, #B8862F) !important;
          color: var(--color-text, #EDEAE0) !important;
        }

        .bento-category-row:hover .bento-category-name {
          color: var(--color-accent, #B8862F) !important;
        }

        @media (max-width: 868px) {
          .bento-featured-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
