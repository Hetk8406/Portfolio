"use client";

import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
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

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    window.__lenis = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Initial hash scroll handling (e.g. landing on /#contact)
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        setTimeout(() => {
          lenis.scrollTo(target, { offset: -90 });
        }, 250);
      }
    }

    const handleHashChange = () => {
      if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) {
          lenis.scrollTo(target, { offset: -90 });
        }
      }
    };
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.__lenis = null;
      lenis.destroy();
    };
  }, []);

  return (
    <div style={{ background: 'var(--color-base, #13151C)', minHeight: '100vh', position: 'relative' }}>
      <Navigation />

      {/* Main Anchor */}
      <div id="home" />

      {/* Main Content Area */}
      <main style={{ padding: '110px 20px 80px 20px', width: '100%', boxSizing: 'border-box' }}>
        <BentoGrid>

          {/* =================================================================
              1. Intro Tile (8 cols x 3 rows desktop | 6 cols tablet | 1 col mobile)
              ================================================================= */}
          <BentoCard
            span={{
              cols: { desktop: 8, tablet: 6, mobile: 1 },
              rows: { desktop: 3, tablet: 1, mobile: 1 }
            }}
            padding="lg"
            hover="subtle"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '380px'
            }}
          >
            <div>
              {/* Kicker */}
              <div
                className="font-sans"
                style={{
                  fontSize: '12px',
                  fontWeight: '600',
                  color: 'var(--color-secondary, #5B7B9A)',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '8px'
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <MapPin size={13} />
                  {personalInfo.location || "Ahmedabad, India"}
                </span>
                <span style={{ opacity: 0.45 }}>•</span>
                <span style={{ color: 'var(--color-accent, #B8862F)' }}>
                  {personalInfo.headline || "Aspiring AI/ML Engineer | Data Science"}
                </span>
              </div>

              {/* Fraunces Headline: Calm single fade-in */}
              <h1
                className="font-serif bento-intro-headline"
                style={{
                  fontSize: 'clamp(26px, 3.2vw, 42px)',
                  fontWeight: '300',
                  lineHeight: '1.22',
                  letterSpacing: '-0.02em',
                  color: 'var(--color-text, #EDEAE0)',
                  marginBottom: '20px',
                  textAlign: 'left'
                }}
              >
                Building systems that learn. Creating narratives that explore memory, loops, and entropy.
              </h1>

              {/* Bio text with plain inline brass links */}
              <p
                className="font-sans"
                style={{
                  fontSize: '15px',
                  fontWeight: '400',
                  lineHeight: '1.65',
                  color: 'var(--text-secondary, rgba(237, 234, 224, 0.72))',
                  maxWidth: '680px'
                }}
              >
                I&apos;m Het, a B.Tech student in Computer Science (Data Science) in Ahmedabad. I interned at Rubixe (AI &amp; Data Analytics, Apr - Dec 2026) and build machine learning projects end to end, from churn prediction on 1M+ transactions to a sign language recogniser with 99.73% test accuracy, plus full-stack tools like{' '}
                <a
                  href="https://github.com/Hetk8406/QuantCore"
                  target="_blank"
                  rel="noreferrer"
                  className="bento-bio-link"
                >
                  QuantCore
                </a>
                {' '}and{' '}
                <a
                  href="https://github.com/Hetk8406/LegalPal"
                  target="_blank"
                  rel="noreferrer"
                  className="bento-bio-link"
                >
                  LegalPal
                </a>
                . I also write the Ananta duology, two sci-fi novels about memory, loops and entropy.
              </p>
            </div>

            {/* Factual Academic Status Line */}
            <div
              className="font-sans"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '12.5px',
                color: 'var(--color-text, #EDEAE0)',
                background: 'var(--color-raised, #242838)',
                borderLeft: '2px solid var(--color-accent, #B8862F)',
                padding: '9px 14px',
                borderRadius: '0 6px 6px 0',
                marginTop: '28px',
                width: 'fit-content',
                maxWidth: '100%',
                boxSizing: 'border-box'
              }}
            >
              <span style={{ color: 'var(--color-accent, #B8862F)' }}>•</span>
              <span>
                {studyDegree}{languagesSpoken.length > 0 ? ` · Languages: ${languagesSpoken.join(', ')}` : ''}
              </span>
            </div>
          </BentoCard>

          {/* =================================================================
              2. Portrait Tile (4 cols x 3 rows desktop | 6 cols tablet | 1 col mobile)
              ================================================================= */}
          <BentoCard
            span={{
              cols: { desktop: 4, tablet: 6, mobile: 1 },
              rows: { desktop: 3, tablet: 1, mobile: 1 }
            }}
            padding="none"
            hover="subtle"
            style={{
              position: 'relative',
              minHeight: '380px',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <img
              src={personalInfo.profilePicture || "/images/profile.png"}
              alt={personalInfo.name || "Het Kikani"}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 20%',
                display: 'block'
              }}
            />
            {/* Location chip at bottom */}
            <div
              style={{
                position: 'absolute',
                bottom: '16px',
                left: '16px',
                right: '16px',
                background: 'rgba(19, 21, 28, 0.88)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '8px',
                padding: '8px 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                color: 'var(--color-text, #EDEAE0)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <MapPin size={13} color="var(--color-secondary, #5B7B9A)" />
                <span className="font-sans" style={{ fontSize: '12px', fontWeight: '500' }}>
                  {personalInfo.location || "Ahmedabad, India"}
                </span>
              </div>
              <span className="font-mono" style={{ fontSize: '10.5px', color: 'var(--color-accent, #B8862F)' }}>
                IN
              </span>
            </div>
          </BentoCard>

          {/* =================================================================
              3. Now Tile (4 cols x 2 rows desktop | 6 cols tablet | 1 col mobile)
              ================================================================= */}
          <BentoCard
            span={{
              cols: { desktop: 4, tablet: 6, mobile: 1 },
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
                  marginBottom: '20px',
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
              4. Featured Project Tile (8 cols x 2 rows desktop | 6 cols tablet | 1 col mobile)
              ================================================================= */}
          <BentoCard
            as="a"
            href={featuredProject.url || "https://github.com/Hetk8406/QuantCore"}
            span={{
              cols: { desktop: 8, tablet: 6, mobile: 1 },
              rows: { desktop: 2, tablet: 1, mobile: 1 }
            }}
            padding="none"
            hover="border"
            style={{
              display: 'grid',
              gridTemplateColumns: '1.1fr 1fr',
              alignItems: 'stretch'
            }}
            className="bento-featured-grid"
          >
            {/* Screenshot side */}
            <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '220px', padding: '14px' }}>
              <ProjectScreenshot
                repoUrl={featuredProject.url}
                imagePath={featuredProject.featuredImage || projectMocksMap[featuredProject.name]?.image}
                alt={featuredProject.name}
                fallbackTitle={featuredProject.name}
                style={{ height: '100%', width: '100%' }}
              />
            </div>

            {/* Info side */}
            <div
              style={{
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span
                    className="font-sans"
                    style={{
                      fontSize: '11px',
                      fontWeight: '600',
                      color: 'var(--color-secondary, #5B7B9A)',
                      letterSpacing: '0.08em',
                      fontVariantCaps: 'all-small-caps',
                      textTransform: 'uppercase'
                    }}
                  >
                    {featuredProject.category || "Featured Repository"}{featuredProject.dates ? ` · ${featuredProject.dates}` : ''}
                  </span>
                  <ArrowUpRight size={16} color="var(--color-accent, #B8862F)" />
                </div>

                <h2
                  className="font-serif"
                  style={{
                    fontSize: '22px',
                    fontWeight: '400',
                    color: 'var(--color-text, #EDEAE0)',
                    lineHeight: '1.2',
                    marginBottom: '10px'
                  }}
                >
                  {featuredProject.name}
                </h2>

                <p
                  className="font-sans"
                  style={{
                    fontSize: '13.5px',
                    lineHeight: '1.55',
                    color: 'var(--text-secondary, rgba(237, 234, 224, 0.72))',
                    marginBottom: '16px'
                  }}
                >
                  {featuredProject.summary || featuredProject.description}
                </p>
              </div>

              {/* Result Chips */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
                {featuredProject.results && featuredProject.results.length > 0
                  ? featuredProject.results.map((res) => (
                      <span
                        key={res}
                        className="font-sans"
                        style={{
                          fontSize: '10.5px',
                          padding: '3px 8px',
                          borderRadius: '4px',
                          background: 'rgba(184, 134, 47, 0.1)',
                          color: 'var(--color-accent, #B8862F)',
                          border: '1px solid rgba(184, 134, 47, 0.28)'
                        }}
                      >
                        {res}
                      </span>
                    ))
                  : featuredProject.languages &&
                    Object.keys(featuredProject.languages).slice(0, 3).map((lang) => (
                      <span
                        key={lang}
                        className="font-mono"
                        style={{
                          fontSize: '10px',
                          padding: '3px 8px',
                          borderRadius: '4px',
                          background: 'var(--color-raised, #242838)',
                          color: 'var(--color-text, #EDEAE0)',
                          border: '1px solid var(--border-subtle)'
                        }}
                      >
                        {lang}
                      </span>
                    ))}
                <span
                  className="font-sans"
                  style={{
                    fontSize: '11px',
                    color: 'var(--color-accent, #B8862F)',
                    marginLeft: 'auto',
                    fontWeight: '500'
                  }}
                >
                  View Code &rarr;
                </span>
              </div>
            </div>
          </BentoCard>

          {/* =================================================================
              5. Smaller Project Tile 1: Image-Led (4 cols x 2 rows)
              ================================================================= */}
          <BentoCard
            as="a"
            href={projectImageLed.url}
            span={{
              cols: { desktop: 4, tablet: 6, mobile: 1 },
              rows: { desktop: 2, tablet: 1, mobile: 1 }
            }}
            padding="none"
            hover="border"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '260px'
            }}
          >
            <div style={{ height: '140px', width: '100%', padding: '12px 12px 0 12px', boxSizing: 'border-box' }}>
              <ProjectScreenshot
                repoUrl={projectImageLed.url}
                imagePath={projectImageLed.featuredImage || projectMocksMap[projectImageLed.name]?.image}
                alt={projectImageLed.name}
                fallbackTitle={projectImageLed.name}
                style={{ height: '100%', width: '100%' }}
              />
            </div>
            <div style={{ padding: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h3 className="font-serif" style={{ fontSize: '17px', color: 'var(--color-text, #EDEAE0)', fontWeight: '400' }}>
                  {projectImageLed.name}
                </h3>
                <ArrowUpRight size={14} color="var(--color-accent, #B8862F)" />
              </div>
              <p className="font-sans" style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: '1.45', marginTop: '4px', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {projectImageLed.summary || projectImageLed.description}
              </p>
              {projectImageLed.results && projectImageLed.results.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '10px' }}>
                  {projectImageLed.results.map((res) => (
                    <span
                      key={res}
                      className="font-sans"
                      style={{
                        fontSize: '10px',
                        padding: '2px 7px',
                        borderRadius: '4px',
                        background: 'rgba(184, 134, 47, 0.1)',
                        color: 'var(--color-accent, #B8862F)',
                        border: '1px solid rgba(184, 134, 47, 0.28)'
                      }}
                    >
                      {res}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </BentoCard>

          {/* =================================================================
              6. Smaller Project Tile 2: Text-Led (4 cols x 2 rows)
              ================================================================= */}
          <BentoCard
            as="a"
            href={projectTextLed.url}
            span={{
              cols: { desktop: 4, tablet: 6, mobile: 1 },
              rows: { desktop: 2, tablet: 1, mobile: 1 }
            }}
            padding="md"
            hover="border"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '260px'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span
                  className="font-sans"
                  style={{
                    fontSize: '11px',
                    fontWeight: '600',
                    color: 'var(--color-secondary, #5B7B9A)',
                    letterSpacing: '0.08em',
                    fontVariantCaps: 'all-small-caps',
                    textTransform: 'uppercase'
                  }}
                >
                  {projectTextLed.category || "Mobile Apps"}
                </span>
                <ArrowUpRight size={14} color="var(--color-accent, #B8862F)" />
              </div>
              <h3 className="font-serif" style={{ fontSize: '20px', color: 'var(--color-text, #EDEAE0)', fontWeight: '400', marginBottom: '8px' }}>
                {projectTextLed.name}
              </h3>
              <p className="font-sans" style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.55', display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {projectTextLed.summary || projectTextLed.description}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '16px' }}>
              {projectTextLed.results && projectTextLed.results.length > 0
                ? projectTextLed.results.map((res) => (
                    <span
                      key={res}
                      className="font-sans"
                      style={{
                        fontSize: '10px',
                        padding: '2px 7px',
                        borderRadius: '4px',
                        background: 'rgba(184, 134, 47, 0.1)',
                        color: 'var(--color-accent, #B8862F)',
                        border: '1px solid rgba(184, 134, 47, 0.28)'
                      }}
                    >
                      {res}
                    </span>
                  ))
                : projectTextLed.languages &&
                  Object.keys(projectTextLed.languages).slice(0, 3).map((lang) => (
                    <span
                      key={lang}
                      className="font-mono"
                      style={{
                        fontSize: '10px',
                        padding: '2px 7px',
                        borderRadius: '4px',
                        background: 'var(--color-raised, #242838)',
                        color: 'var(--color-text, #EDEAE0)'
                      }}
                    >
                      {lang}
                    </span>
                  ))}
            </div>
          </BentoCard>

          {/* =================================================================
              7. Smaller Project Tile 3: Language-Bar Led (4 cols x 2 rows)
              ================================================================= */}
          <BentoCard
            as="a"
            href={projectLanguageLed.url}
            span={{
              cols: { desktop: 4, tablet: 6, mobile: 1 },
              rows: { desktop: 2, tablet: 1, mobile: 1 }
            }}
            padding="md"
            hover="border"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '260px'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span
                  className="font-sans"
                  style={{
                    fontSize: '11px',
                    fontWeight: '600',
                    color: 'var(--color-secondary, #5B7B9A)',
                    letterSpacing: '0.08em',
                    fontVariantCaps: 'all-small-caps',
                    textTransform: 'uppercase'
                  }}
                >
                  {projectLanguageLed.category || "Data Science"}
                </span>
                <ArrowUpRight size={14} color="var(--color-accent, #B8862F)" />
              </div>
              <h3 className="font-serif" style={{ fontSize: '18px', color: 'var(--color-text, #EDEAE0)', fontWeight: '400', marginBottom: '8px' }}>
                {projectLanguageLed.name}
              </h3>
              <p className="font-sans" style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: '1.45', marginBottom: '14px', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {projectLanguageLed.summary || projectLanguageLed.description}
              </p>
              {projectLanguageLed.results && projectLanguageLed.results.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '12px' }}>
                  {projectLanguageLed.results.map((res) => (
                    <span
                      key={res}
                      className="font-sans"
                      style={{
                        fontSize: '10px',
                        padding: '2px 7px',
                        borderRadius: '4px',
                        background: 'rgba(184, 134, 47, 0.1)',
                        color: 'var(--color-accent, #B8862F)',
                        border: '1px solid rgba(184, 134, 47, 0.28)'
                      }}
                    >
                      {res}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Language Distribution Bar */}
            <div>
              <div style={{ display: 'flex', height: '6px', borderRadius: '3px', overflow: 'hidden', background: 'var(--color-raised, #242838)', marginBottom: '8px' }}>
                {projectLanguageLed.languages &&
                  Object.entries(projectLanguageLed.languages).map(([lang, pct], idx) => (
                    <div
                      key={lang}
                      style={{
                        width: `${pct}%`,
                        background: mutedTokenPalette[idx % mutedTokenPalette.length],
                        height: '100%'
                      }}
                      title={`${lang}: ${pct}%`}
                    />
                  ))}
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {projectLanguageLed.languages &&
                  Object.entries(projectLanguageLed.languages).slice(0, 2).map(([lang, pct], idx) => (
                    <span key={lang} className="font-mono" style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                      <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', background: mutedTokenPalette[idx % mutedTokenPalette.length], marginRight: '4px' }} />
                      {lang} ({pct}%)
                    </span>
                  ))}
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
                  <img
                    src="/images/books/ananta-vol1.png"
                    alt="Ananta Volume 1"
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
                  <img
                    src="/images/books/ananta-vol2.png"
                    alt="Ananta Volume 2"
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
