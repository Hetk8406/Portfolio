import { primaryProjects } from './projectsData';

/**
 * Verified case-study content strictly grounded in public/Het_Kikani_Resume.pdf
 * and repository metadata in userProfileData.json / projectMocks.js.
 * Do not add fabricated clients, user counts, latency numbers, or unsupported claims.
 */
const caseStudyDetails = {
  'customer-churn-predictor': {
    problem:
      'Identifying customers at risk of churning from raw e-commerce transaction histories requires turning high-volume purchase logs into structured behavioral signals that can be explained and served for real-time evaluation.',
    approach: [
      'Processed 1.06M e-commerce transaction records using Python, Pandas, and NumPy into customer-level features.',
      'Applied RFM (Recency, Frequency, Monetary) analysis to frame churn patterns around a 90-day inactivity threshold.',
      'Trained an XGBoost classification model to predict churn risk from the engineered behavioral features.',
      'Integrated SHAP explainability so individual and global prediction drivers can be inspected.',
    ],
    implementationSections: [
      {
        title: 'Data & Feature Pipeline',
        body: 'Aggregates raw e-commerce transaction logs into customer-level RFM features defined against a 90-day inactivity window using Python, Pandas, and NumPy.',
      },
      {
        title: 'Modeling & Explainability',
        body: 'Uses XGBoost for churn classification paired with SHAP values to attribute prediction outcomes back to underlying customer behavior.',
      },
      {
        title: 'Serving & Interface',
        body: 'Deploys model predictions through a FastAPI REST API alongside an interactive Streamlit dashboard for exploring churn risk.',
      },
    ],
    results: [
      { value: '1.06M', label: 'Transaction records processed' },
      { value: '90 days', label: 'Inactivity threshold (RFM)' },
      { value: 'XGBoost + SHAP', label: 'Model & explainability' },
    ],
    galleryPaths: [
      'Customer Churn Analytics/CCA-2.png',
      'Customer Churn Analytics/CCA-3.png',
    ],
  },

  'sign-language-recognition': {
    problem:
      'Recognizing static Indian Sign Language (ISL) alphabet gestures from RGB images requires a lightweight computer vision pipeline capable of accurately classifying 24 distinct hand shapes and delivering fast interactive feedback.',
    approach: [
      'Curated and prepared a dataset of 4,972 RGB images spanning 24 static Indian Sign Language alphabet gestures.',
      'Applied MobileNetV2 transfer learning to adapt pretrained visual feature extractors to the gesture classification task.',
      'Evaluated performance using both overall test accuracy and macro F1-score to check balance across all 24 classes.',
      'Built an interactive Streamlit application combining image preprocessing, real-time inference, and top-5 predicted classes.',
    ],
    implementationSections: [
      {
        title: 'Transfer Learning Architecture',
        body: 'Uses MobileNetV2 transfer learning trained across 24 static Indian Sign Language alphabet classes on 4,972 RGB images.',
      },
      {
        title: 'Interactive Inference App',
        body: 'Streamlit frontend handles image preprocessing, runs real-time inference, and displays the top-5 class predictions to the user.',
      },
    ],
    results: [
      { value: '99.73%', label: 'Test accuracy' },
      { value: '99.73%', label: 'Macro F1-score' },
      { value: '4,972', label: 'RGB images across 24 gestures' },
    ],
    galleryPaths: ['Screenshot/2.png', 'Screenshot/3.png'],
  },

  'house-price-prediction': {
    problem:
      'Estimating residential sale prices from multi-attribute housing data requires systematic data cleaning, feature engineering, fair model comparison, and transparent explanations of which property attributes drive each valuation.',
    approach: [
      'Performed data cleaning, exploratory data analysis (EDA), and feature engineering on the Ames Housing dataset.',
      'Benchmarked seven distinct regression models under a consistent evaluation setup.',
      'Selected XGBoost as the strongest performer after achieving an R² score of 0.9007.',
      'Added SHAP model interpretation and built an interactive Streamlit prediction dashboard.',
    ],
    implementationSections: [
      {
        title: 'Regression Benchmarking',
        body: 'Evaluates seven regression algorithms on engineered Ames Housing features, identifying XGBoost as the top-performing model.',
      },
      {
        title: 'Explainability & Dashboard',
        body: 'Pairs SHAP interpretation with an interactive Streamlit dashboard so users can inspect how property characteristics influence predicted prices.',
      },
    ],
    results: [
      { value: '0.9007', label: 'XGBoost R² score' },
      { value: '7 models', label: 'Regression algorithms benchmarked' },
      { value: 'SHAP', label: 'Feature-level interpretation' },
    ],
    galleryPaths: [
      'House Price Pridiction -Ames/HPP-2.png',
      'House Price Pridiction -Ames/HPP-3.png',
    ],
  },

  quantcore: {
    problem:
      'Analyzing equities across Indian (NSE, BSE) and global markets often fragments historical prices, technical indicators, forecasting models, and news sentiment across disconnected tools.',
    approach: [
      'Built a full-stack financial analytics platform supporting NSE, BSE, and global equity market tickers.',
      'Implemented both OLS (statistical regression) and LSTM (recurrent neural network) models for stock price forecasting.',
      'Integrated VADER-based sentiment analysis for financial news alongside historical market data.',
      'Combined backtesting workflows, RSI/MACD technical indicators, market heatmaps, and prediction comparison views in interactive dashboards.',
    ],
    implementationSections: [
      {
        title: 'Forecasting Models',
        body: 'Pairs interpretable OLS regression baselines with sequence-aware LSTM neural networks for side-by-side prediction comparison.',
      },
      {
        title: 'Sentiment & Technical Analysis',
        body: 'Incorporates VADER financial news sentiment scoring together with RSI/MACD indicators and backtesting tools.',
      },
      {
        title: 'Interactive Market Views',
        body: 'Presents market heatmaps, indicator overlays, and forecasting outputs in a unified analytics dashboard.',
      },
    ],
    results: [
      { value: 'NSE / BSE', label: 'Plus global equity coverage' },
      { value: 'OLS + LSTM', label: 'Dual forecasting approaches' },
      { value: 'VADER + Backtest', label: 'Sentiment & indicator suite' },
    ],
    galleryPaths: ['QuantCore/2.jpg', 'QuantCore/3.jpg'],
  },

  legalpal: {
    problem:
      'Navigating legal documents, statutory sections, and case strategy can be intimidating for citizens, students, and legal professionals without accessible digital tools for structured research and document review.',
    approach: [
      'Architected a full-stack web platform using React.js, Vite, Node.js, Express.js, and MongoDB.',
      'Designed modular workflows covering AI legal assistance, document analysis, and statutory reference.',
      'Built dedicated modules for IPC Finder, Virtual Courtroom simulation, and an AI Strategy Generator.',
    ],
    implementationSections: [
      {
        title: 'Full-Stack Web Architecture',
        body: 'Built with a React.js and Vite frontend communicating with a Node.js and Express.js backend backed by MongoDB.',
      },
      {
        title: 'Integrated Legal Modules',
        body: 'Combines five core capabilities in one platform: AI legal assistance, document analysis, IPC Finder, Virtual Courtroom, and AI Strategy Generator.',
      },
    ],
    results: [
      { value: '5 modules', label: 'Integrated legal & AI workflows' },
      { value: 'MERN + Vite', label: 'React, Node, Express & MongoDB' },
    ],
    galleryPaths: [
      'LegalPal/legalpal-dashboard.png',
      'LegalPal/legalpal-IPCpage.png',
    ],
  },
};

export const caseStudies = primaryProjects.map((project) => ({
  ...project,
  ...(caseStudyDetails[project.slug] || {
    problem: project.summary,
    approach: project.highlights || [],
    implementationSections: [],
    results: (project.metrics || []).map((m) => ({ value: m, label: 'Verified highlight' })),
    galleryPaths: [],
  }),
}));

export function getCaseStudyBySlug(slug) {
  return caseStudies.find((study) => study.slug === slug) || null;
}

export function getAdjacentCaseStudies(slug) {
  const idx = caseStudies.findIndex((study) => study.slug === slug);
  if (idx === -1) return { prev: null, next: null };

  return {
    prev: idx > 0 ? caseStudies[idx - 1] : null,
    next: idx < caseStudies.length - 1 ? caseStudies[idx + 1] : null,
  };
}
