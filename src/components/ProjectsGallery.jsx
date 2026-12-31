"use client";

import React, { useState, useEffect, useSyncExternalStore } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, X, FolderGit2 } from 'lucide-react';
import ProjectScreenshot from './bento/ProjectScreenshot';

function subscribeToReducedMotion(callback) {
  if (typeof window === 'undefined') return () => {};
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

// Keyed mock details with screenshot lists and tags matching repository names
const projectMocksMap = {
  "QuantCore": {
    image: "QuantCore/1.png",
    tags: ["Python", "LSTM", "Pandas", "Scikit-Learn"],
    screenshots: [
      "QuantCore/1.png",
      "QuantCore/2.jpg",
      "QuantCore/3.jpg",
      "QuantCore/4.jpg",
      "QuantCore/5.jpg",
      "QuantCore/6.jpg"
    ]
  },
  "LegalPal": {
    image: "LegalPal/legalpal.png",
    tags: ["React", "Node.js", "Express", "MongoDB", "Gemini AI"],
    screenshots: [
      "LegalPal/legalpal-dashboard.png",
      "LegalPal/legalpal-chat.png",
      "LegalPal/legalpal-chat2.png",
      "LegalPal/legalpal-chatAI.png",
      "LegalPal/legalpal-ChatAI2.png",
      "LegalPal/legalpal-docanalzer.png",
      "LegalPal/legalpal-docanalzer (2).png",
      "LegalPal/legalpal-IPCpage.png",
      "LegalPal/legalpal-mocktrail.png"
    ]
  },
  "Finora": {
    image: "Finora/finora-logo.png",
    tags: ["Flutter", "Dart", "Material 3", "Firebase"],
    screenshots: [
      "Finora/finora-logo.png",
      "Finora/finora-page1.png",
      "Finora/finora-page2.png"
    ]
  },
  "RiceLeaf Disease Detection": {
    image: "RiceLeaf Disease Detection/DS5-Project-1.png",
    tags: ["Python", "TensorFlow", "Keras", "MobileNetV2", "Plotly Dash"],
    screenshots: [
      "RiceLeaf Disease Detection/DS5-Project-1.png",
      "RiceLeaf Disease Detection/DS5-Project-2.png",
      "RiceLeaf Disease Detection/DS5-Project-3.png",
      "RiceLeaf Disease Detection/DS5-Project-4.png",
      "RiceLeaf Disease Detection/DS5-Project-5.png",
      "RiceLeaf Disease Detection/DS5-Project-6.png",
      "RiceLeaf Disease Detection/DS5-Project-7.png",
      "RiceLeaf Disease Detection/DS5-Project-8.png"
    ]
  },
  "Customer Transaction Prediction": {
    image: "Customer Transaction Prediction/DS6-Project-1.png",
    tags: ["Python", "Scikit-Learn", "LightGBM", "XGBoost", "Dash"],
    screenshots: [
      "Customer Transaction Prediction/DS6-Project-1.png",
      "Customer Transaction Prediction/DS6-Project-2.png",
      "Customer Transaction Prediction/DS6-Project-3.png",
      "Customer Transaction Prediction/DS6-Project-4.png",
      "Customer Transaction Prediction/DS6-Project-5.png",
      "Customer Transaction Prediction/DS6-Project-6.png",
      "Customer Transaction Prediction/DS6-Project-7.png",
      "Customer Transaction Prediction/DS6-Project-8.png"
    ]
  },
  "Home Loan Default": {
    image: "Home Loan Default/DS8-Project-1.png",
    tags: ["Python", "XGBoost", "Logistic Regression", "EDA", "Flask"],
    screenshots: [
      "Home Loan Default/DS8-Project-1.png",
      "Home Loan Default/DS8-Project-2.png",
      "Home Loan Default/DS8-Project-3.png",
      "Home Loan Default/DS8-Project-4.png",
      "Home Loan Default/DS8-Project-5.png",
      "Home Loan Default/DS8-Project-6.png",
      "Home Loan Default/DS8-Project-7.png",
      "Home Loan Default/DS8-Project-8.png",
      "Home Loan Default/DS8-Project-9.png"
    ]
  },
  "Flipkart Project Classifier": {
    image: "Flipkart/Flipkart-1.png",
    tags: ["Python", "CNN", "Keras", "TensorFlow", "Flask"],
    screenshots: [
      "Flipkart/Flipkart-1.png",
      "Flipkart/Flipkart-2.png",
      "Flipkart/Flipkart-3.png",
      "Flipkart/Flipkart-4.png",
      "Flipkart/Flipkart-5.png",
      "Flipkart/Flipkart-6.png",
      "Flipkart/Flipkart-7.png",
      "Flipkart/Flipkart-8.png",
      "Flipkart/Flipkart-9.png",
      "Flipkart/Flipkart-10.png",
      "Flipkart/Flipkart-11.png",
      "Flipkart/Flipkart-12.png",
      "Flipkart/Flipkart-13.png"
    ]
  },
  "Customer Churn Predictor REST API": {
    image: "Customer Churn Analytics/CCA-1.png",
    tags: ["Python", "FastAPI", "Docker", "XGBoost", "RFM Analysis"],
    screenshots: [
      "Customer Churn Analytics/CCA-1.png",
      "Customer Churn Analytics/CCA-2.png",
      "Customer Churn Analytics/CCA-3.png",
      "Customer Churn Analytics/CCA-4.png",
      "Customer Churn Analytics/CCA-5.png",
      "Customer Churn Analytics/CCA-6.png",
      "Customer Churn Analytics/CCA-7.png",
      "Customer Churn Analytics/CCA-8.png",
      "Customer Churn Analytics/CCA-9.png"
    ]
  },
  "Liver Patient Prediction": {
    image: "Liver Patient Prediction/DS9-1.png",
    tags: ["Python", "Scikit-Learn", "Healthcare Analytics", "Classification"],
    screenshots: [
      "Liver Patient Prediction/DS9-1.png",
      "Liver Patient Prediction/DS9-2.png",
      "Liver Patient Prediction/DS9-3.png",
      "Liver Patient Prediction/DS9-4.png",
      "Liver Patient Prediction/DS9-5.png",
      "Liver Patient Prediction/DS9-6.png",
      "Liver Patient Prediction/DS9-7.png"
    ]
  },
  "House Price Prediction": {
    image: "House Price Pridiction -Ames/HPP-1.png",
    tags: ["Python", "Scikit-Learn", "Regression", "SHAP", "Streamlit"],
    screenshots: [
      "House Price Pridiction -Ames/HPP-1.png",
      "House Price Pridiction -Ames/HPP-2.png",
      "House Price Pridiction -Ames/HPP-3.png",
      "House Price Pridiction -Ames/HPP-4.png",
      "House Price Pridiction -Ames/HPP-5.png",
      "House Price Pridiction -Ames/HPP-6.png"
    ]
  },
  "Sign Language Detection": {
    image: "Screenshot/1.png",
    tags: ["Python", "MobileNetV2", "OpenCV", "TensorFlow", "Streamlit"],
    screenshots: [
      "Screenshot/1.png",
      "Screenshot/2.png",
      "Screenshot/3.png"
    ]
  },
  "Flight Price Prediction": {
    image: "Flight Price Prediction/DS11-1.png",
    tags: ["Python", "Scikit-Learn", "Random Forest", "EDA"],
    screenshots: [
      "Flight Price Prediction/DS11-1.png",
      "Flight Price Prediction/DS11-2.png",
      "Flight Price Prediction/DS11-3.png",
      "Flight Price Prediction/DS11-4.png"
    ]
  }
};

const ProjectsGallery = ({ userData }) => {
  const searchParams = useSearchParams();
  const repositories = userData?.github?.repositories || [];
  const [activeProject, setActiveProject] = useState(null);

  // Categories list using filterCategory with "AI"
  const categories = [
    "All",
    "Data Science",
    "Machine Learning Engineering",
    "AI",
    "Web Apps",
    "Mobile Apps"
  ];

  const categoryQuery = searchParams.get('category');
  const [selectedCategory, setSelectedCategory] = useState(null);

  // If user selected a category explicitly, use it; otherwise fallback to URL searchParams query or "All"
  const activeCategory = selectedCategory !== null
    ? selectedCategory
    : (categoryQuery && categories.includes(categoryQuery) ? categoryQuery : "All");

  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  // Merge repositories with mocks
  const projects = repositories.map((repo) => ({
    ...repo,
    mock: projectMocksMap[repo.name] || {
      image: null,
      tags: Object.keys(repo.languages || {}),
      screenshots: []
    }
  }));

  // Helper for category matching and counts using filterCategory
  const getProjectFilterCat = (p) => p.filterCategory || (p.category === "Artificial Intelligence (AI)" ? "AI" : p.category);

  const getCategoryCount = (cat) => {
    if (cat === "All") return projects.length;
    return projects.filter((p) => getProjectFilterCat(p) === cat).length;
  };

  // Order: featured projects first (sorted by order), then the rest
  const sortedProjects = [...projects].sort((a, b) => {
    const aFeatured = Boolean(a.featured);
    const bFeatured = Boolean(b.featured);
    if (aFeatured && !bFeatured) return -1;
    if (!aFeatured && bFeatured) return 1;
    if (aFeatured && bFeatured) {
      return (a.order ?? 99) - (b.order ?? 99);
    }
    return (a.order ?? 99) - (b.order ?? 99);
  });

  const displayedProjects = activeCategory === "All"
    ? sortedProjects
    : sortedProjects.filter((p) => getProjectFilterCat(p) === activeCategory);

  return (
    <section id="work" style={{ padding: '20px 24px 100px 24px', background: 'var(--color-base, #13151C)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
        
        {/* Page Header (Left-aligned) */}
        <div style={{ textAlign: 'left', marginBottom: '36px' }}>
          {/* Pill Label */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 10px',
            borderRadius: '9999px',
            background: 'var(--color-raised, #242838)',
            border: '1px solid var(--border-subtle)',
            marginBottom: '14px'
          }}>
            <FolderGit2 size={13} style={{ color: 'var(--color-accent, #B8862F)' }} />
            <span style={{
              fontFamily: 'var(--font-instrument-sans), Instrument Sans, sans-serif',
              fontSize: '11px',
              fontWeight: 600,
              color: 'var(--color-secondary, #5B7B9A)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              fontVariantCaps: 'all-small-caps'
            }}>
              Projects
            </span>
          </div>

          {/* Fraunces H1 */}
          <h1
            className="font-serif"
            style={{
              fontSize: 'clamp(34px, 4.5vw, 48px)',
              fontWeight: 300,
              lineHeight: 1.15,
              color: 'var(--color-text, #EDEAE0)',
              marginBottom: '12px',
              letterSpacing: '-0.01em'
            }}
          >
            Project Archive
          </h1>

          {/* One-line Intro */}
          <p
            className="font-sans"
            style={{
              color: 'rgba(237, 234, 224, 0.72)',
              fontSize: '15px',
              lineHeight: 1.6,
              maxWidth: '680px',
              margin: 0
            }}
          >
            Machine learning, data science and full-stack projects I&apos;ve built while studying CSE (Data Science).
          </p>
        </div>

        {/* Category Filter: Plain Text Tabs with Project Counts (e.g. AI 2) */}
        <div
          style={{
            display: 'flex',
            gap: '24px',
            flexWrap: 'wrap',
            marginBottom: '36px',
            borderBottom: '1px solid var(--border-subtle)',
            paddingBottom: '14px'
          }}
        >
          {categories.map((cat) => {
            const count = getCategoryCount(cat);
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  padding: '6px 0',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-instrument-sans), Instrument Sans, sans-serif',
                  fontSize: '13px',
                  color: isActive ? 'var(--color-text, #EDEAE0)' : 'rgba(237, 234, 224, 0.55)',
                  fontWeight: isActive ? 600 : 400,
                  position: 'relative',
                  transition: 'color 150ms ease',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <span>{cat}</span>{' '}
                <span
                  style={{
                    fontSize: '11px',
                    color: isActive ? 'var(--color-accent, #B8862F)' : 'rgba(237, 234, 224, 0.35)',
                    fontVariantNumeric: 'tabular-nums'
                  }}
                >
                  {count}
                </span>
                {isActive && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '-15px',
                      left: 0,
                      right: 0,
                      height: '2px',
                      background: 'var(--color-accent, #B8862F)',
                      borderRadius: '1px'
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Uniform Grid: 3 cols desktop, 2 tablet, 1 mobile, 20px gap */}
        <div className="projects-uniform-grid">
          {displayedProjects.map((project, idx) => (
            <motion.div
              key={project.name}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.45,
                      delay: Math.min(idx, 8) * 0.06,
                      ease: [0.16, 1, 0.3, 1]
                    }
              }
              style={{ height: '100%' }}
            >
              <article
                className="project-card"
                tabIndex={0}
                role="button"
                aria-label={`View case study: ${project.name}`}
                onClick={() => setActiveProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveProject(project);
                  }
                }}
              >
                {/* Image Area 224px tall */}
                <div className="project-card-image">
                  <ProjectScreenshot
                    repoUrl={project.url}
                    imagePath={project.mock?.image}
                    alt={project.name}
                    fallbackTitle={project.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      borderRadius: 0,
                      border: 'none',
                      display: 'block'
                    }}
                  />

                  {/* Subtle bottom fade into the card background */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: '64px',
                      background: 'linear-gradient(to bottom, rgba(28, 31, 43, 0) 0%, rgba(28, 31, 43, 0.95) 100%)',
                      pointerEvents: 'none',
                      zIndex: 1
                    }}
                  />

                  {/* Featured Pill floating top-left (16px inset) */}
                  {project.featured && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '16px',
                        left: '16px',
                        zIndex: 2,
                        padding: '3px 8px',
                        borderRadius: '4px',
                        background: 'rgba(184, 134, 47, 0.14)',
                        border: '1px solid rgba(184, 134, 47, 0.35)',
                        color: 'var(--color-accent, #B8862F)',
                        fontFamily: 'var(--font-instrument-sans), Instrument Sans, sans-serif',
                        fontSize: '11px',
                        fontWeight: 600,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        fontVariantCaps: 'all-small-caps',
                        lineHeight: '1.2'
                      }}
                    >
                      Featured
                    </div>
                  )}
                </div>

                {/* Body Area: padding 20px, 14px vertical gap */}
                <div
                  style={{
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                    flex: 1,
                    justifyContent: 'space-between',
                    boxSizing: 'border-box'
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {project.dates && (
                      <span
                        className="font-sans"
                        style={{
                          fontSize: '11px',
                          color: 'var(--color-secondary, #5B7B9A)',
                          letterSpacing: '0.06em',
                          fontWeight: 500
                        }}
                      >
                        {project.dates}
                      </span>
                    )}
                    <h3
                      className="font-serif"
                      style={{
                        fontSize: '19px',
                        fontWeight: 400,
                        lineHeight: 1.3,
                        color: 'var(--color-text, #EDEAE0)',
                        margin: 0,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {project.name}
                    </h3>

                    <p
                      className="font-sans"
                      style={{
                        fontSize: '14px',
                        lineHeight: 1.55,
                        color: 'rgba(237, 234, 224, 0.72)',
                        margin: 0,
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {project.summary || project.description}
                    </p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: 'auto' }}>
                    {/* Result chips (if present) */}
                    {project.results && project.results.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {project.results.map((res, rIdx) => (
                          <span
                            key={rIdx}
                            className="font-sans"
                            style={{
                              fontSize: '10.5px',
                              padding: '3px 8px',
                              borderRadius: '4px',
                              background: 'rgba(184, 134, 47, 0.1)',
                              border: '1px solid rgba(184, 134, 47, 0.28)',
                              color: 'var(--color-accent, #B8862F)',
                              lineHeight: 1.3
                            }}
                          >
                            {res}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Tech chips (first 3, then muted +N) */}
                    {(() => {
                      const tags = (project.mock?.tags && project.mock.tags.length > 0)
                        ? project.mock.tags
                        : Object.keys(project.languages || {});
                      const visibleTags = tags.slice(0, 3);
                      const remainingCount = tags.length - 3;
                      return (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {visibleTags.map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="font-sans"
                              style={{
                                fontSize: '11px',
                                padding: '3px 8px',
                                borderRadius: '4px',
                                background: 'var(--color-raised, #242838)',
                                border: '1px solid var(--border-subtle)',
                                color: 'var(--color-text, #EDEAE0)',
                                lineHeight: 1.3
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                          {remainingCount > 0 && (
                            <span
                              className="font-sans"
                              style={{
                                fontSize: '11px',
                                padding: '3px 8px',
                                borderRadius: '4px',
                                background: 'var(--color-raised, #242838)',
                                border: '1px solid var(--border-subtle)',
                                color: 'rgba(237, 234, 224, 0.5)',
                                lineHeight: 1.3
                              }}
                            >
                              +{remainingCount}
                            </span>
                          )}
                        </div>
                      );
                    })()}

                    {/* View case study in brass */}
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        color: 'var(--color-accent, #B8862F)',
                        fontFamily: 'var(--font-instrument-sans), Instrument Sans, sans-serif',
                        fontSize: '13px',
                        fontWeight: 500
                      }}
                    >
                      <span>View case study</span>
                      <span className="case-study-arrow" style={{ display: 'inline-block', transition: 'transform 200ms ease' }}>
                        ↗
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </motion.div>
          ))}
        </div>

        {/* Empty state */}
        {displayedProjects.length === 0 && (
          <div
            style={{
              textAlign: 'center',
              padding: '60px 0',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-instrument-sans), Instrument Sans, sans-serif',
              fontSize: '14px'
            }}
          >
            No projects found in this category.
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <ProjectDetailModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>

      <style jsx global>{`
        .projects-uniform-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
          width: 100%;
          box-sizing: border-box;
        }

        @media (max-width: 1024px) {
          .projects-uniform-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .projects-uniform-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }

        .project-card {
          background: var(--color-panel, #1C1F2B);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-bento, 20px);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          height: 100%;
          cursor: pointer;
          text-align: left;
          transition: border-color 300ms ease;
          box-sizing: border-box;
          outline: none;
        }

        .project-card:focus-visible {
          border-color: var(--color-accent, #B8862F);
        }

        .project-card:hover {
          border-color: rgba(184, 134, 47, 0.35);
        }

        .project-card-image {
          height: 224px;
          min-height: 224px;
          max-height: 224px;
          position: relative;
          overflow: hidden;
          background: var(--color-base, #13151C);
        }

        .project-card-image img {
          transition: transform 600ms cubic-bezier(0.16, 1, 0.3, 1) !important;
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .project-card:hover .project-card-image img {
          transform: scale(1.04);
        }

        .project-card:hover .case-study-arrow {
          transform: translate(2px, -2px);
        }

        @media (prefers-reduced-motion: reduce) {
          .project-card-image img,
          .project-card:hover .project-card-image img,
          .case-study-arrow,
          .project-card:hover .case-study-arrow {
            transform: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
};

// Immersive Detail Modal Component (Restyled flat, 20px radius)
const ProjectDetailModal = ({ project, onClose }) => {
  const details = project.mock;
  const hasScreenshots = details.screenshots && details.screenshots.length > 0;

  const [activeTab, setActiveTab] = useState('overview');
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (activeImageIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        setActiveImageIndex((prev) => (prev + 1) % details.screenshots.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveImageIndex((prev) => (prev - 1 + details.screenshots.length) % details.screenshots.length);
      } else if (e.key === 'Escape') {
        setActiveImageIndex(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeImageIndex, details.screenshots]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(10, 12, 16, 0.88)',
        zIndex: 1100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
      onClick={onClose}
    >
      <motion.div
        data-lenis-prevent
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        style={{
          width: '100%',
          maxWidth: '840px',
          maxHeight: '88vh',
          background: 'var(--color-panel, #1C1F2B)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-bento, 20px)',
          overflowY: 'auto',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div
          style={{
            padding: '24px 28px',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            background: 'var(--color-panel, #1C1F2B)',
            zIndex: 10
          }}
        >
          <div>
            <span
              className="font-sans"
              style={{
                fontSize: '11px',
                fontWeight: 600,
                color: 'var(--color-secondary, #5B7B9A)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                fontVariantCaps: 'all-small-caps'
              }}
            >
              {project.category}{project.dates ? ` · ${project.dates}` : ''}
            </span>
            <h2
              className="font-serif"
              style={{
                fontSize: '22px',
                fontWeight: '400',
                color: 'var(--color-text, #EDEAE0)',
                margin: '4px 0 0 0'
              }}
            >
              {project.name}
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="font-sans"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '7px 14px',
                  borderRadius: '6px',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--color-raised, #242838)',
                  color: 'var(--color-text, #EDEAE0)',
                  fontSize: '12px',
                  textDecoration: 'none'
                }}
              >
                <Github size={13} />
                <span>Code</span>
              </a>
            )}

            <button
              onClick={onClose}
              aria-label="Close modal"
              style={{
                background: 'transparent',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-muted)',
                padding: '7px',
                borderRadius: '6px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text-primary)';
                e.currentTarget.style.borderColor = 'var(--border-strong)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-muted)';
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
              }}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Text Tabs Row */}
        <div
          style={{
            display: 'flex',
            gap: '24px',
            padding: '0 28px',
            borderBottom: '1px solid var(--border-subtle)',
            background: 'var(--color-panel, #1C1F2B)'
          }}
        >
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'specs', label: 'Architecture & Tech' },
            ...(hasScreenshots ? [{ id: 'screenshots', label: `Screenshots (${details.screenshots.length})` }] : [])
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="font-sans"
              style={{
                padding: '14px 0',
                background: 'transparent',
                border: 'none',
                borderBottom: activeTab === tab.id ? '2px solid var(--color-accent, #B8862F)' : '2px solid transparent',
                color: activeTab === tab.id ? 'var(--color-text, #EDEAE0)' : 'var(--text-muted)',
                fontSize: '13px',
                fontWeight: activeTab === tab.id ? '500' : '400',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Modal Tab Body */}
        <div style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              {/* Problem / Approach / Result blocks ONLY if those fields exist in userProfileData.json */}
              {project.problem && (
                <div style={{ borderLeft: '2px solid var(--color-accent, #B8862F)', paddingLeft: '16px' }}>
                  <h4
                    className="font-sans"
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: 'var(--color-secondary, #5B7B9A)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      fontVariantCaps: 'all-small-caps',
                      marginBottom: '6px'
                    }}
                  >
                    Problem
                  </h4>
                  <p className="font-sans" style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6', margin: 0 }}>
                    {project.problem}
                  </p>
                </div>
              )}

              {project.approach && (
                <div style={{ borderLeft: '2px solid var(--color-accent, #B8862F)', paddingLeft: '16px' }}>
                  <h4
                    className="font-sans"
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: 'var(--color-secondary, #5B7B9A)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      fontVariantCaps: 'all-small-caps',
                      marginBottom: '6px'
                    }}
                  >
                    Approach
                  </h4>
                  <p className="font-sans" style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6', margin: 0 }}>
                    {project.approach}
                  </p>
                </div>
              )}

              {(project.result || (project.results && project.results.length > 0)) && (
                <div style={{ borderLeft: '2px solid var(--color-accent, #B8862F)', paddingLeft: '16px' }}>
                  <h4
                    className="font-sans"
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: 'var(--color-secondary, #5B7B9A)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      fontVariantCaps: 'all-small-caps',
                      marginBottom: '6px'
                    }}
                  >
                    Result
                  </h4>
                  {project.result && (
                    <p className="font-sans" style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6', margin: project.results?.length ? '0 0 8px 0' : 0 }}>
                      {project.result}
                    </p>
                  )}
                  {project.results && project.results.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {project.results.map((res, rIdx) => (
                        <span
                          key={rIdx}
                          className="font-sans"
                          style={{
                            fontSize: '11.5px',
                            padding: '4px 10px',
                            borderRadius: '4px',
                            background: 'rgba(184, 134, 47, 0.1)',
                            border: '1px solid rgba(184, 134, 47, 0.3)',
                            color: 'var(--color-accent, #B8862F)',
                            lineHeight: 1.3
                          }}
                        >
                          {res}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Cover Screenshot Image Area */}
              {details.image && (
                <div
                  style={{
                    height: '240px',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    background: 'var(--color-base, #13151C)',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  <ProjectScreenshot
                    repoUrl={project.url}
                    imagePath={details.image}
                    alt={project.name}
                    fallbackTitle={project.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              )}

              {/* Description */}
              <div>
                <h4
                  className="font-sans"
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: 'var(--color-secondary, #5B7B9A)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    fontVariantCaps: 'all-small-caps',
                    marginBottom: '8px'
                  }}
                >
                  Project Summary
                </h4>
                <p
                  className="font-sans"
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '14px',
                    lineHeight: '1.65',
                    margin: 0
                  }}
                >
                  {project.summary || project.description}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'specs' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <h4
                  className="font-sans"
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: 'var(--color-secondary, #5B7B9A)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    fontVariantCaps: 'all-small-caps',
                    marginBottom: '12px'
                  }}
                >
                  Technologies &amp; Frameworks
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {details.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="font-mono"
                      style={{
                        fontSize: '11px',
                        background: 'var(--color-raised, #242838)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: '6px',
                        padding: '5px 12px',
                        color: 'var(--color-text, #EDEAE0)'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {project.languages && Object.keys(project.languages).length > 0 && (
                <div>
                  <h4
                    className="font-sans"
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: 'var(--color-secondary, #5B7B9A)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      fontVariantCaps: 'all-small-caps',
                      marginBottom: '12px'
                    }}
                  >
                    Repository Language Composition
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {Object.entries(project.languages).map(([lang, pct], lIdx) => (
                      <span
                        key={lIdx}
                        className="font-mono"
                        style={{
                          fontSize: '11px',
                          background: 'var(--color-raised, #242838)',
                          border: '1px solid var(--border-strong)',
                          borderRadius: '6px',
                          padding: '5px 12px',
                          color: 'var(--color-text, #EDEAE0)'
                        }}
                      >
                        {lang}: {pct}%
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'screenshots' && hasScreenshots && (
            <div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                  gap: '14px'
                }}
              >
                {details.screenshots.map((src, sIdx) => (
                  <div
                    key={sIdx}
                    onClick={() => setActiveImageIndex(sIdx)}
                    style={{
                      borderRadius: '8px',
                      border: '1px solid var(--border-subtle)',
                      overflow: 'hidden',
                      height: '140px',
                      background: 'var(--color-base, #13151C)',
                      cursor: 'zoom-in',
                      transition: 'border-color 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--color-accent, #B8862F)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border-subtle)';
                    }}
                  >
                    <ProjectScreenshot
                      repoUrl={project.url}
                      imagePath={src}
                      alt={`Screenshot ${sIdx + 1}`}
                      fallbackTitle={`Screenshot ${sIdx + 1}`}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Lightbox / Zoom Overlay */}
      <AnimatePresence>
        {activeImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(3, 3, 5, 0.98)',
              zIndex: 1200,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'zoom-out'
            }}
            onClick={() => setActiveImageIndex(null)}
          >
            {/* Close Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveImageIndex(null);
              }}
              style={{
                position: 'absolute',
                top: '24px',
                right: '24px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: 'var(--text-primary)',
                padding: '10px',
                borderRadius: '50%',
                cursor: 'pointer',
                zIndex: 10
              }}
            >
              <X size={20} />
            </button>

            {/* Left arrow */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveImageIndex((prev) => (prev - 1 + details.screenshots.length) % details.screenshots.length);
              }}
              style={{
                position: 'absolute',
                left: '24px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: 'var(--text-primary)',
                padding: '14px',
                borderRadius: '50%',
                cursor: 'pointer',
                zIndex: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <span style={{ fontSize: '18px', fontWeight: 'bold' }}>&larr;</span>
            </button>

            {/* Centered Large Image */}
            <motion.div
              key={activeImageIndex}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              style={{ maxWidth: '85vw', maxHeight: '85vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ maxWidth: '100%', maxHeight: '75vh', overflow: 'hidden', borderRadius: '12px' }}>
                <ProjectScreenshot
                  repoUrl={project.url}
                  imagePath={details.screenshots[activeImageIndex]}
                  alt={`Screenshot ${activeImageIndex + 1}`}
                  fallbackTitle={`Screenshot ${activeImageIndex + 1}`}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '75vh',
                    objectFit: 'contain',
                    border: '1px solid rgba(255,255,255,0.08)'
                  }}
                />
              </div>
              <div
                style={{
                  textAlign: 'center',
                  color: 'var(--text-secondary)',
                  marginTop: '16px',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '12px',
                  letterSpacing: '1px'
                }}
              >
                {activeImageIndex + 1} / {details.screenshots.length} (Use Arrow keys to navigate)
              </div>
            </motion.div>

            {/* Right arrow */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveImageIndex((prev) => (prev + 1) % details.screenshots.length);
              }}
              style={{
                position: 'absolute',
                right: '24px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: 'var(--text-primary)',
                padding: '14px',
                borderRadius: '50%',
                cursor: 'pointer',
                zIndex: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <span style={{ fontSize: '18px', fontWeight: 'bold' }}>&rarr;</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ProjectsGallery;
