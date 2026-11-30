import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Github, Globe, X, ExternalLink, Cpu, Layers } from 'lucide-react';
import Link from 'next/link';
import WordReveal from './WordReveal';
import { BentoGrid, BentoCard } from './bento';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Smart GitHub Raw & Local Image Resolution Component
const ProjectImage = ({ imagePath, repoUrl, alt, style, className, animate, transition, onClick, onError }) => {
  const [srcIndex, setSrcIndex] = useState(0);
  const [hasError, setHasError] = useState(false);

  const getCandidateSources = (path, url) => {
    if (!path) return [];
    if (path.startsWith('http://') || path.startsWith('https://')) return [path];

    const candidates = [];
    const filename = path.split('/').pop();

    if (url) {
      const match = url.match(/github\.com\/([^\/]+)\/([^\/]+)/);
      if (match) {
        const owner = match[1];
        const repo = match[2].replace(/\.git$/, '');
        const encodedPath = encodeURI(path);
        const encodedFilename = encodeURIComponent(filename);

        const branches = ['main', 'master'];
        const subpaths = [
          encodedPath,
          encodedFilename,
          `${repo}/${encodedFilename}`,
          `${repo}/${filename}`,
          `Screenshot/${encodedFilename}`,
          `screenshots/${encodedFilename}`,
          `images/${encodedFilename}`,
          `assets/${encodedFilename}`
        ];

        for (const branch of branches) {
          for (const sub of subpaths) {
            const candidateUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${sub}`;
            if (!candidates.includes(candidateUrl)) {
              candidates.push(candidateUrl);
            }
          }
        }
      }
    }

    // Fallback to local image if present
    candidates.push(`/images/projects/${path}`);

    return candidates;
  };

  const sources = getCandidateSources(imagePath, repoUrl);

  const handleImageError = (e) => {
    if (srcIndex < sources.length - 1) {
      setSrcIndex(prev => prev + 1);
    } else {
      setHasError(true);
      if (onError) onError(e);
    }
  };

  if (!imagePath || hasError || sources.length === 0) {
    return (
      <div style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--color-panel, #1C1F2B)',
        color: 'var(--color-secondary, #5B7B9A)',
        fontSize: '11px',
        letterSpacing: '0.04em',
        fontFamily: 'Instrument Sans, sans-serif'
      }}>
        <span>{alt || "Project Image"}</span>
      </div>
    );
  }

  if (animate) {
    return (
      <motion.img
        key={sources[srcIndex]}
        src={sources[srcIndex]}
        alt={alt || "Project"}
        onError={handleImageError}
        animate={animate}
        transition={transition}
        style={style}
        className={className}
        onClick={onClick}
      />
    );
  }

  return (
    <img
      key={sources[srcIndex]}
      src={sources[srcIndex]}
      alt={alt || "Project"}
      onError={handleImageError}
      style={style}
      className={className}
      onClick={onClick}
    />
  );
};

const ProjectsGallery = ({ userData, limit }) => {
  const repositories = userData?.github?.repositories || [];

  // Local state for active detail modal
  const [activeProject, setActiveProject] = useState(null);

  // Categories Filtering
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", "Web Apps", "Mobile Apps", "Data Science", "Artificial Intelligence (AI)", "Machine Learning Engineering"];

  // Keyed mock details with screenshot lists matching project names
  const projectMocksMap = {
    "QuantCore": {
      image: "QuantCore/1.png",
      fit: "cover",
      position: "center",
      impact: "Algorithmic forecasting of equity prices using sequence regression models.",
      tags: ["Python", "LSTM", "Pandas", "Scikit-Learn"],
      demoUrl: null,
      screenshots: ["QuantCore/1.png", "QuantCore/2.jpg", "QuantCore/3.jpg", "QuantCore/4.jpg", "QuantCore/5.jpg", "QuantCore/6.jpg"],
      fullDescription: "An advanced algorithmic forecasting engine designed to predict equity price movements in the Indian Stock Market. Built using Deep Learning LSTM sequence models, the system processes historical tick data, computes volatility metrics, and runs predictive regressions to map trading signals."
    },
    "LegalPal": {
      image: "LegalPal/legalpal.png",
      fit: "cover",
      position: "center",
      impact: "Full-stack legal assistant platform built with high-throughput inference nodes.",
      tags: ["React", "Python", "FastAPI", "LLM Integration"],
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
      ],
      fullDescription: "A complete full-stack infrastructure for the LegalPal legal assistance assistant. Integrates high-throughput inference nodes with customized legal context indexing, allowing lawyers and clients to draft contracts, analyze statutes, and query regulations with high precision."
    },
    "Finora": {
      image: "Finora/finora-logo.png",
      fit: "contain",
      position: "center",
      impact: "Comprehensive personal finance and budget management mobile app.",
      tags: ["React Native", "Expo", "SQLite", "Chart.js"],
      demoUrl: null,
      screenshots: [
        "Finora/finora-logo.png",
        "Finora/finora-page1.png",
        "Finora/finora-page2.png"
      ],
      fullDescription: "A modern personal finance and expense tracking mobile application designed to help users structure budgets, track expenses, and visualize financial habits in real-time. Employs secure local storage capabilities, custom categorization, budget capping alert thresholds, and interactive graphical analytics outputs."
    },
    "ConceptLens": {
      image: null,
      fit: "cover",
      position: "center",
      impact: "Visual exploration node framework to map concept relationships.",
      tags: ["React", "D3.js", "GraphDB", "TailwindCSS"],
      demoUrl: null,
      screenshots: [],
      fullDescription: "An interactive, visual concept-mapping node network. Allows researchers to input text datasets and automatically generate node-relationship schemas using Graph databases and dynamic D3.js physics renders."
    },
    "RiceLeaf Disease Detection": {
      image: "RiceLeaf Disease Detection/DS5-Project-1.png",
      fit: "cover",
      position: "center",
      impact: "Automating detection of rice crop diseases using Deep Convolutional Networks.",
      tags: ["Python", "Deep Learning", "TensorFlow / Keras", "Computer Vision", "Streamlit"],
      demoUrl: null,
      screenshots: [
        "RiceLeaf Disease Detection/DS5-Project-1.png",
        "RiceLeaf Disease Detection/DS5-Project-2.png",
        "RiceLeaf Disease Detection/DS5-Project-3.png",
        "RiceLeaf Disease Detection/DS5-Project-4.png",
        "RiceLeaf Disease Detection/DS5-Project-5.png",
        "RiceLeaf Disease Detection/DS5-Project-6.png",
        "RiceLeaf Disease Detection/DS5-Project-7.png",
        "RiceLeaf Disease Detection/DS5-Project-8.png"
      ],
      fullDescription: "A deep learning computer vision model trained to classify multiple types of rice leaf diseases (Bacterial leaf blight, Brown spot, and Leaf smut). Includes an interactive dashboard to upload leaf images and get instant diagnostic reports and treatment guidelines."
    },
    "Customer Transaction Prediction": {
      image: "Customer Transaction Prediction/DS6-Project-1.png",
      fit: "cover",
      position: "center",
      impact: "Predicting customer transaction potentials using classification models.",
      tags: ["Python", "Machine Learning", "LightGBM / XGBoost", "Data Analysis", "Streamlit"],
      demoUrl: null,
      screenshots: [
        "Customer Transaction Prediction/DS6-Project-1.png",
        "Customer Transaction Prediction/DS6-Project-2.png",
        "Customer Transaction Prediction/DS6-Project-3.png",
        "Customer Transaction Prediction/DS6-Project-4.png",
        "Customer Transaction Prediction/DS6-Project-5.png",
        "Customer Transaction Prediction/DS6-Project-6.png",
        "Customer Transaction Prediction/DS6-Project-7.png",
        "Customer Transaction Prediction/DS6-Project-8.png"
      ],
      fullDescription: "A predictive machine learning classifier designed to identify whether a customer will complete a transaction. Leverages light gradient-boosted machines, random forests, and deep feature exploration pipelines, providing businesses with real-time transactional forecasting and conversion analytics."
    },
    "Home Loan Default": {
      image: "Home Loan Default/DS8-Project-1.png",
      fit: "cover",
      position: "center",
      impact: "Predictive classification modeling home loan default risks using financial and demographic indicators.",
      tags: ["Python", "Machine Learning", "Logistic Regression", "EDA", "XGBoost"],
      demoUrl: null,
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
      ],
      fullDescription: "An end-to-end data science classification project designed to identify high-risk home loan applicants and predict default probabilities. Processes historical demographic, credit history, and loan request metrics, implements feature scaling and class balance methods, trains classification pipelines, and generates analytical risk dashboards."
    },
    "Flipkart Project Classifier": {
      image: "Flipkart/Flipkart-1.png",
      fit: "cover",
      position: "center",
      impact: "Deep Learning image classification system built to categorize product categories from Flipkart catalog queries.",
      tags: ["Python", "Deep Learning", "CNN", "Keras", "Image Classification"],
      demoUrl: null,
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
      ],
      fullDescription: "An end-to-end Computer Vision capstone project built to classify products from the Flipkart catalog. Integrates deep Convolutional Neural Networks (CNNs) using TensorFlow/Keras to analyze product images and accurately predict target categories, streamlining e-commerce queries."
    },
    "Customer Churn Predictor REST API": {
      image: "Customer Churn Analytics/CCA-1.png",
      fit: "cover",
      position: "center",
      impact: "End-to-end machine learning pipeline predicting customer churn with containerized REST API deployments.",
      tags: ["Python", "Machine Learning", "FastAPI", "Docker", "XGBoost"],
      demoUrl: null,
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
      ],
      fullDescription: "An end-to-end Machine Learning capstone project designed to predict customer churn. Integrates advanced exploratory data analysis with hyperparameter-optimized classification models (XGBoost/RandomForest) to identify target churn risks, packaged and deployed via containerized FastAPI REST endpoints."
    },
    "Liver Patient Prediction": {
      image: "Liver Patient Prediction/DS9-1.png",
      fit: "cover",
      position: "center",
      impact: "Predictive healthcare analytics classification system predicting liver disease risks using patient clinical biomarkers.",
      tags: ["Python", "Machine Learning", "Scikit-Learn", "Healthcare Analytics", "Classification"],
      demoUrl: null,
      screenshots: [
        "Liver Patient Prediction/DS9-1.png",
        "Liver Patient Prediction/DS9-2.png",
        "Liver Patient Prediction/DS9-3.png",
        "Liver Patient Prediction/DS9-4.png",
        "Liver Patient Prediction/DS9-5.png",
        "Liver Patient Prediction/DS9-6.png",
        "Liver Patient Prediction/DS9-7.png"
      ],
      fullDescription: "A clinical data science classification project focused on early liver disease diagnosis. Evaluates patient blood biomarkers (bilirubin, albumin, proteins, enzymes) and demographic features using supervised classification pipelines (Random Forests, Support Vector Classifiers), enabling predictive diagnostic decision support."
    },
    "House Price Prediction": {
      image: "House Price Pridiction -Ames/HPP-1.png",
      fit: "cover",
      position: "center",
      impact: "Advanced regression modeling pipeline predicting residential home sale prices using Ames housing features.",
      tags: ["Python", "Machine Learning", "Scikit-Learn", "Regression", "Feature Engineering"],
      demoUrl: null,
      screenshots: [
        "House Price Pridiction -Ames/HPP-1.png",
        "House Price Pridiction -Ames/HPP-2.png",
        "House Price Pridiction -Ames/HPP-3.png",
        "House Price Pridiction -Ames/HPP-4.png",
        "House Price Pridiction -Ames/HPP-5.png",
        "House Price Pridiction -Ames/HPP-6.png"
      ],
      fullDescription: "An advanced Machine Learning regression project implementing high-dimensional feature engineering and regularized regression pipelines (Ridge, Lasso, ElasticNet) alongside gradient boosting estimators to predict residential sale prices from the Ames Housing Dataset."
    },
    "Sign Language Detection": {
      image: "Screenshot/1.png",
      fit: "cover",
      position: "center",
      impact: "Computer Vision & Deep Learning system classifying sign language gestures in real time.",
      tags: ["Python", "OpenCV", "TensorFlow", "Keras", "Deep Learning"],
      demoUrl: null,
      screenshots: [
        "Screenshot/1.png",
        "Screenshot/2.png",
        "Screenshot/3.png"
      ],
      fullDescription: "A real-time Computer Vision and Deep Learning system engineered to detect and classify American Sign Language (ASL) gestures. Processes live video streams, extracts key hand gesture landmarks, and classifies signs using custom trained neural network architectures."
    },
    "Flight Price Prediction": {
      image: "Flight Price Prediction/DS11-1.png",
      fit: "cover",
      position: "center",
      impact: "Predictive machine learning regression model forecasting airline ticket pricing based on flight parameters.",
      tags: ["Python", "Scikit-Learn", "Random Forest", "Feature Engineering", "Jupyter"],
      demoUrl: null,
      screenshots: [
        "Flight Price Prediction/DS11-1.png",
        "Flight Price Prediction/DS11-2.png",
        "Flight Price Prediction/DS11-3.png",
        "Flight Price Prediction/DS11-4.png"
      ],
      fullDescription: "An exploratory data science regression project designed to analyze historical flight ticket prices across Indian airlines. Implements extensive feature extraction (departure/arrival times, stops, duration, carrier), trains ensemble regressor models (Random Forests, Extra Trees), and delivers accurate fare estimation predictions."
    }
  };

  // Merge repositories with mock config
  const projects = repositories.map((repo) => ({
    ...repo,
    mock: projectMocksMap[repo.name] || { image: null, fit: "cover", position: "center", impact: repo.description, tags: [], screenshots: [], fullDescription: repo.description }
  }));

  // Apply limit or filters
  const displayedProjects = limit
    ? projects.slice(0, limit)
    : activeCategory === "All"
      ? projects
      : projects.filter(p => p.category === activeCategory);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const projectsGridRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !projectsGridRef.current) return;

    const cards = projectsGridRef.current.querySelectorAll('.project-entry-card');
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: projectsGridRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );
    }, projectsGridRef);

    return () => ctx.revert();
  }, [activeCategory, limit]);

  return (
    <section id="work" style={{ padding: '120px 0', borderBottom: '1px solid var(--border-subtle)', background: 'var(--color-base, #13151C)' }}>
      <div className="container">

        {/* Header Title */}
        <div style={{ textAlign: 'center', marginBottom: limit ? '60px' : '40px' }}>
          <span className="font-sans" style={{ fontSize: '12px', fontWeight: '500', color: 'var(--color-secondary, #5B7B9A)', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: '12px', display: 'block' }}>
            Delivery Log — Technical Systems
          </span>
          <h2 className="font-serif" style={{ fontSize: 'clamp(32px, 5vw, 54px)', fontWeight: '300', lineHeight: '1.1', marginBottom: '16px', color: 'var(--color-text, #EDEAE0)' }}>
            Projects
          </h2>
          <p className="font-sans" style={{ color: 'rgba(237, 234, 224, 0.72)', fontSize: '15px', maxWidth: '520px', margin: '0 auto', fontWeight: '400', lineHeight: '1.6' }}>
            Curated machine learning models, full-stack tools, and experimental software systems.
          </p>
        </div>

        {/* Project Bifurcation Filters (Simple Text-Tab Row) */}
        {!limit && (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '24px',
            flexWrap: 'wrap',
            marginBottom: '48px',
            borderBottom: '1px solid var(--border-subtle)',
            paddingBottom: '16px'
          }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '6px 0',
                  border: 'none',
                  borderBottom: activeCategory === cat ? '2px solid var(--color-accent, #B8862F)' : '2px solid transparent',
                  background: 'transparent',
                  color: activeCategory === cat ? 'var(--text-primary)' : 'var(--text-muted)',
                  fontFamily: 'Instrument Sans, sans-serif',
                  fontSize: '13px',
                  fontWeight: activeCategory === cat ? '600' : '400',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* If homepage (limit is set), wrap grid in the preview fade layout */}
        {limit ? (
          <div className="projects-preview-wrapper" style={{
            position: 'relative',
            overflow: 'hidden',
            maxHeight: '620px',
            width: '100%',
            paddingBottom: '80px'
          }}>
            <div
              ref={projectsGridRef}
              key={activeCategory}
              style={{
                display: 'grid',
                gap: '32px'
              }}
              className="projects-grid"
            >
              {displayedProjects.map((project) => (
                <div key={project.name} className="project-entry-card" style={{ opacity: 0 }}>
                  <ProjectCard
                    project={project}
                    onClick={() => setActiveProject(project)}
                  />
                </div>
              ))}
            </div>

            {/* Premium Gradient Overlay with blur */}
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '100%',
              height: '240px',
              background: 'linear-gradient(to bottom, rgba(19, 21, 28, 0) 0%, rgba(19, 21, 28, 0.65) 45%, #13151C 100%)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'end',
              justifyContent: 'center',
              paddingBottom: '30px',
              zIndex: 10
            }}>
              <Link
                href="/projects"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '12px 28px',
                  borderRadius: '4px',
                  border: '1px solid var(--border-strong)',
                  background: 'var(--color-text, #EDEAE0)',
                  color: 'var(--color-base, #13151C)',
                  textDecoration: 'none',
                  fontSize: '13px',
                  fontFamily: 'Instrument Sans, sans-serif',
                  fontWeight: '500',
                  letterSpacing: '0.02em',
                  boxShadow: '0 8px 30px rgba(0, 0, 0, 0.5)',
                  transition: 'all 250ms ease',
                  cursor: 'pointer'
                }}
                className="view-all-pill-btn"
              >
                <span>View All Projects</span>
              </Link>
            </div>
          </div>
        ) : (
          <>
            <BentoGrid key={activeCategory} ref={projectsGridRef}>
              {displayedProjects.map((project, idx) => {
                // Varied tile spans: first project large (8 cols x 2 rows), then alternating small (4 cols) and medium (6 cols / 8 cols)
                let spanConfig;
                if (idx === 0) {
                  spanConfig = { cols: { desktop: 8, tablet: 6, mobile: 1 }, rows: { desktop: 2, tablet: 1, mobile: 1 } };
                } else if (idx === 1) {
                  spanConfig = { cols: { desktop: 4, tablet: 6, mobile: 1 }, rows: { desktop: 2, tablet: 1, mobile: 1 } };
                } else if (idx % 3 === 2) {
                  spanConfig = { cols: { desktop: 4, tablet: 6, mobile: 1 }, rows: { desktop: 1, tablet: 1, mobile: 1 } };
                } else if (idx % 3 === 0) {
                  spanConfig = { cols: { desktop: 4, tablet: 6, mobile: 1 }, rows: { desktop: 1, tablet: 1, mobile: 1 } };
                } else {
                  spanConfig = { cols: { desktop: 4, tablet: 6, mobile: 1 }, rows: { desktop: 1, tablet: 1, mobile: 1 } };
                }

                return (
                  <div key={project.name} className="project-entry-card" style={{ opacity: 0, height: '100%' }}>
                    <BentoCard
                      span={spanConfig}
                      padding="none"
                      hover="border"
                      as="button"
                      onClick={() => setActiveProject(project)}
                      style={{ height: '100%', width: '100%' }}
                    >
                      <ProjectCard
                        project={project}
                        isLarge={idx === 0}
                        onClick={() => setActiveProject(project)}
                      />
                    </BentoCard>
                  </div>
                );
              })}
            </BentoGrid>
            
            {/* Dynamic Empty State for filters */}
            {displayedProjects.length === 0 && (
              <div style={{
                textAlign: 'center',
                padding: '60px 0',
                color: 'var(--text-muted)',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '13px'
              }}>
                [ NO PROJECTS DEPLOYED IN THIS CATEGORY YET ]
              </div>
            )}
          </>
        )}
      </div>

      {/* Immersive Project Modal */}
      <AnimatePresence>
        {activeProject && (
          <ProjectDetailModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>

      <style>{`
        .projects-grid {
          grid-template-columns: repeat(3, 1fr);
        }
        @media (max-width: 1024px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

const getProjectCaseStudyDetails = (name) => {
  const n = name.toLowerCase();
  if (n.includes("stock")) {
    return {
      problem: "Forecasting stock price movements from historical market volatility.",
      achievements: ["Reached 94.2% accuracy using LSTM networks", "Built real-time training sequence chains"]
    };
  }
  if (n.includes("lawyer")) {
    return {
      problem: "Extracting legal clauses and identifying risk items in compliance reports.",
      achievements: ["Reduced document review cycles by 70%", "Built real-time PDF risk highlight system"]
    };
  }
  if (n.includes("foundit")) {
    return {
      problem: "Matching lost items to found item reports using location parameters.",
      achievements: ["Scaled to match multi-neighborhood reports", "Enabled immediate notification logs"]
    };
  }
  if (n.includes("conceptlens")) {
    return {
      problem: "Processing telemetry data arrays and rendering responsive analytics charts.",
      achievements: ["Reduced dashboard render delays by 40%", "Optimized virtualized chart metrics"]
    };
  }
  if (n.includes("finora")) {
    return {
      problem: "Organizing distributed statements and computing budgeting recommendations.",
      achievements: ["Zero-knowledge encryption layer", "Automated transaction categorizations"]
    };
  }
  if (n.includes("tumor")) {
    return {
      problem: "Diagnostic classification of Glioma, Meningioma, and Pituitary tumors from MRI.",
      achievements: ["Achieved 97.4% validation classification score", "Integrated Grad-CAM visual activation maps"]
    };
  }
  if (n.includes("spam")) {
    return {
      problem: "Identifying spam transmissions through dense message text payloads.",
      achievements: ["Processed SMS test sets with 99.1% precision", "Integrated TF-IDF + Naive Bayes"]
    };
  }
  if (n.includes("insurance")) {
    return {
      problem: "Estimating medical premium pricing based on age, BMI, and smoking metrics.",
      achievements: ["Developed highly reliable R² score of 0.89", "Integrated ensemble modeling"]
    };
  }
  if (n.includes("bike")) {
    return {
      problem: "Predicting bike-sharing demand curves across changing weather cycles.",
      achievements: ["Minimized root-mean-squared errors", "Engineered custom temperature features"]
    };
  }
  if (n.includes("rice")) {
    return {
      problem: "Classifying crop infections (Bacterial blight, brown spot) from photos.",
      achievements: ["Reached 96.8% model validation classification score", "Integrated real-time diagnostic reports"]
    };
  }
  if (n.includes("transaction") || (n.includes("customer") && !n.includes("churn"))) {
    return {
      problem: "Classifying customer conversion potentials from web-session logs.",
      achievements: ["Maintained ROC-AUC score of 0.91", "Handled imbalanced datasets using SMOTE"]
    };
  }
  if (n.includes("forest") || n.includes("cover")) {
    return {
      problem: "Diagnostic classification of forest cover types based on cartographic and geological variables.",
      achievements: ["Evaluated cover types using Random Forest models", "Engineered elevation and distance ratios"]
    };
  }
  if (n.includes("loan") || n.includes("default")) {
    return {
      problem: "Predictive classification of home loan default risks to identify high-risk applicants.",
      achievements: ["Handled class imbalances and scaled numeric parameters", "Trained XGBoost and Logistic Regression pipelines"]
    };
  }
  if (n.includes("flipkart")) {
    return {
      problem: "Deep Learning product classification categorizing catalog query categories from images.",
      achievements: ["Developed highly responsive CNN models using Keras", "Implemented high-throughput model evaluation runs"]
    };
  }
  if (n.includes("churn")) {
    return {
      problem: "Identifying high-probability customer churn groups using behavioral analytics and session trends.",
      achievements: ["Configured containerized deployments using Docker and FastAPI", "Trained hyperparameter-optimized classification pipelines"]
    };
  }
  if (n.includes("liver")) {
    return {
      problem: "Predictive clinical classification of patient liver disease risks using blood biomarkers.",
      achievements: ["Evaluated clinical features with Random Forests & SVCs", "Optimized diagnostic sensitivity and recall metrics"]
    };
  }
  if (n.includes("house")) {
    return {
      problem: "Regression prediction of residential property sale prices using Ames housing features.",
      achievements: ["Engineered regularized regression pipelines (Ridge/Lasso/ElasticNet)", "Implemented advanced feature preprocessing and imputation"]
    };
  }
  return {
    problem: "Developing performant backend features and structural modules.",
    achievements: ["Optimized processing cycle efficiencies", "Integrated clean documentation"]
  };
};

// Project Card formatted cleanly inside BentoCard
const ProjectCard = ({ project, isLarge, onClick }) => {
  const [imgError, setImgError] = useState(false);
  const details = project.mock;

  return (
    <div
      onClick={onClick}
      style={{
        display: isLarge ? 'grid' : 'flex',
        gridTemplateColumns: isLarge ? '1.1fr 1fr' : undefined,
        flexDirection: isLarge ? undefined : 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        boxSizing: 'border-box'
      }}
      className={isLarge ? "bento-large-project-inner" : undefined}
    >
      {/* Project Image Area */}
      <div style={{
        height: isLarge ? '100%' : '170px',
        minHeight: isLarge ? '260px' : '170px',
        background: 'var(--color-base, #13151C)',
        overflow: 'hidden',
        position: 'relative',
        padding: isLarge ? '16px' : '14px 14px 0 14px',
        boxSizing: 'border-box'
      }}>
        <div style={{ width: '100%', height: '100%', borderRadius: '12px', overflow: 'hidden' }}>
          <ProjectImage
            imagePath={details.image}
            repoUrl={project.url}
            alt={project.name}
            onError={() => setImgError(true)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: details.fit || 'cover',
              objectPosition: details.position || 'center',
              display: 'block'
            }}
          />
        </div>
      </div>

      {/* Content Area */}
      <div style={{
        padding: isLarge ? '28px' : '20px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        flex: 1,
        gap: '14px',
        boxSizing: 'border-box'
      }}>
        <div>
          {/* Metadata Role & Domain Tags */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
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
              {project.category}
            </span>
            <span className="font-sans" style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
              {project.role || "Developer"}
            </span>
          </div>

          <h3 className="font-serif" style={{ fontSize: isLarge ? '24px' : '19px', fontWeight: '400', marginBottom: '8px', color: 'var(--color-text, #EDEAE0)', lineHeight: '1.25' }}>
            {project.name}
          </h3>
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '13px',
            lineHeight: '1.55',
            margin: 0,
            fontWeight: '300',
            display: '-webkit-box',
            WebkitLineClamp: isLarge ? 4 : 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}>
            {details.impact}
          </p>
        </div>

        {/* Technologies & Trigger */}
        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
            {project.languages && Object.keys(project.languages).slice(0, 3).map((lang, lIdx) => (
              <span
                key={`lang-${lIdx}`}
                className="font-mono"
                style={{
                  fontSize: '9.5px',
                  background: 'var(--color-raised, #242838)',
                  padding: '2px 7px',
                  borderRadius: '4px',
                  color: 'var(--text-secondary)'
                }}
              >
                {lang}
              </span>
            ))}
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: '10px'
          }}>
            <span className="font-mono" style={{ fontSize: '11px', color: 'var(--color-accent, #B8862F)', fontWeight: '500' }}>
              Case details &rarr;
            </span>
            <ExternalLink size={13} color="var(--color-accent, #B8862F)" />
          </div>
        </div>
      </div>
    </div>
  );
};

// Immersive Detail Modal Component
const ProjectDetailModal = ({ project, onClose }) => {
  const details = project.mock;
  const hasScreenshots = details.screenshots && details.screenshots.length > 0;
  const caseStudy = getProjectCaseStudyDetails(project.name);

  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'specs' | 'screenshots'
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
  }, [activeImageIndex, details.screenshots.length]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(5, 5, 5, 0.88)',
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
          maxWidth: '880px',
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
        <div style={{
          padding: '24px 28px',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          background: 'var(--color-panel, #1C1F2B)',
          zIndex: 10
        }}>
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
              {project.category}
            </span>
            <h2 className="font-serif" style={{ fontSize: '22px', fontWeight: '400', color: 'var(--color-text, #EDEAE0)', margin: '4px 0 0 0' }}>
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
        <div style={{
          display: 'flex',
          gap: '24px',
          padding: '0 28px',
          borderBottom: '1px solid var(--border-subtle)',
          background: 'var(--color-panel, #1C1F2B)'
        }}>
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Cover Image Area */}
              {details.image && (
                <div style={{ height: '260px', borderRadius: '12px', overflow: 'hidden', background: 'var(--color-base, #13151C)', border: '1px solid var(--border-subtle)' }}>
                  <ProjectImage
                    imagePath={details.image}
                    repoUrl={project.url}
                    alt={project.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: details.fit || 'cover',
                      objectPosition: details.position || 'center'
                    }}
                  />
                </div>
              )}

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
                  Description
                </h4>
                <p className="font-sans" style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.65', margin: 0 }}>
                  {details.fullDescription || details.impact}
                </p>
              </div>

              {caseStudy.problem && (
                <div style={{ borderLeft: '2px solid var(--border-subtle)', paddingLeft: '16px' }}>
                  <h4
                    className="font-sans"
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      fontVariantCaps: 'all-small-caps',
                      marginBottom: '6px'
                    }}
                  >
                    Problem Addressed
                  </h4>
                  <p className="font-sans" style={{ color: 'var(--text-secondary)', fontSize: '13.5px', lineHeight: '1.55', margin: 0 }}>
                    {caseStudy.problem}
                  </p>
                </div>
              )}

              {caseStudy.achievements && caseStudy.achievements.length > 0 && (
                <div>
                  <h4
                    className="font-sans"
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      fontVariantCaps: 'all-small-caps',
                      marginBottom: '10px'
                    }}
                  >
                    Milestones &amp; Highlights
                  </h4>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {caseStudy.achievements.map((ach, idx) => (
                      <li key={idx} style={{ fontSize: '13.5px', color: 'var(--color-text, #EDEAE0)', display: 'flex', alignItems: 'start', gap: '10px' }}>
                        <span style={{ color: 'var(--color-accent, #B8862F)', flexShrink: 0 }}>•</span>
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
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
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: '14px'
              }}>
                {details.screenshots.map((src, sIdx) => (
                  <div
                    key={sIdx}
                    onClick={() => setActiveImageIndex(sIdx)}
                    style={{
                      borderRadius: '8px',
                      border: '1px solid var(--border-subtle)',
                      overflow: 'hidden',
                      height: '150px',
                      background: 'var(--color-base, #13151C)',
                      cursor: 'zoom-in',
                      transition: 'border-color 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--color-accent, #B8862F)'}
                    onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
                  >
                    <ProjectImage
                      imagePath={src}
                      repoUrl={project.url}
                      alt={`Screenshot ${sIdx + 1}`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </motion.div>

      {/* Immersive Lightbox / Zoom Overlay */}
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
              onClick={(e) => { e.stopPropagation(); setActiveImageIndex(null); }}
              style={{
                position: 'absolute',
                top: '24px',
                right: '24px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                color: 'var(--text-primary)',
                padding: '10px',
                borderRadius: '50%',
                cursor: 'pointer',
                zIndex: 10
              }}
            >
              <X size={20} />
            </button>

            {/* Left navigation arrow */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveImageIndex((prev) => (prev - 1 + details.screenshots.length) % details.screenshots.length);
              }}
              style={{
                position: 'absolute',
                left: '24px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                color: 'var(--text-primary)',
                padding: '16px',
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
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              style={{ maxWidth: '85vw', maxHeight: '85vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
              onClick={(e) => e.stopPropagation()}
            >
              <ProjectImage
                imagePath={details.screenshots[activeImageIndex]}
                repoUrl={project.url}
                alt={`Screenshot ${activeImageIndex + 1}`}
                style={{
                  maxWidth: '100%',
                  maxHeight: '75vh',
                  objectFit: 'contain',
                  borderRadius: '12px',
                  boxShadow: '0 30px 60px rgba(0,0,0,0.9)',
                  border: '1px solid rgba(255,255,255,0.06)'
                }}
              />
              <div style={{
                textAlign: 'center',
                color: 'var(--text-secondary)',
                marginTop: '20px',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '12px',
                letterSpacing: '1px'
              }}>
                {activeImageIndex + 1} / {details.screenshots.length} (Use Left / Right Arrow keys)
              </div>
            </motion.div>

            {/* Right navigation arrow */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveImageIndex((prev) => (prev + 1) % details.screenshots.length);
              }}
              style={{
                position: 'absolute',
                right: '24px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                color: 'var(--text-primary)',
                padding: '16px',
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

      <style>{`
        @media (max-width: 600px) {
          .modal-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default ProjectsGallery;
