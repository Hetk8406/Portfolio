import { primaryProjects, archiveProjects } from './projectsData';

/**
 * Verified case-study content strictly grounded in:
 * - public/Het_Kikani_Resume.pdf (for the 5 primary resume projects)
 * - Actual GitHub repository READMEs fetched directly from raw.githubusercontent.com
 * - Verified screenshot paths in src/data/projectMocks.js
 *
 * Never invent metrics, users, clients, or unsupported functionality.
 */
const caseStudyDetails = {
  // =========================================================================
  // 5 PRIMARY RESUME PROJECTS
  // =========================================================================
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
    resultsLabel: 'Verified Results & Scope',
    results: [
      { value: '1.06M', label: 'Transaction records processed' },
      { value: '90 days', label: 'Inactivity threshold (RFM)' },
      { value: 'XGBoost + SHAP', label: 'Model & explainability' },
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
    resultsLabel: 'Verified Results & Scope',
    results: [
      { value: '99.73%', label: 'Test accuracy' },
      { value: '99.73%', label: 'Macro F1-score' },
      { value: '4,972', label: 'RGB images across 24 gestures' },
    ],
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
    resultsLabel: 'Verified Results & Scope',
    results: [
      { value: '0.9007', label: 'XGBoost R² score' },
      { value: '7 models', label: 'Regression algorithms benchmarked' },
      { value: 'SHAP', label: 'Feature-level interpretation' },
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
    resultsLabel: 'Verified Capabilities',
    results: [
      { value: 'NSE / BSE', label: 'Plus global equity coverage' },
      { value: 'OLS + LSTM', label: 'Dual forecasting approaches' },
      { value: 'VADER + Backtest', label: 'Sentiment & indicator suite' },
    ],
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
    resultsLabel: 'Verified Architecture',
    results: [
      { value: '5 modules', label: 'Integrated legal & AI workflows' },
      { value: 'MERN + Vite', label: 'React, Node, Express & MongoDB' },
    ],
  },

  // =========================================================================
  // 7 ADDITIONAL ARCHIVE PROJECTS (grounded in actual repository READMEs)
  // =========================================================================
  finora: {
    problem:
      'Professionals and small businesses preparing estimates and fee calculations often need an accounting workflow that works reliably offline while still supporting multi-device synchronization and clean document exports.',
    approach: [
      'Built an offline-first Flutter application with Material 3 design patterns for accounting, estimation, and fee calculations.',
      'Implemented local database persistence using sqflite so estimates can be created and managed without an internet connection.',
      'Added Firebase Authentication (Google Sign-In and email authentication) paired with Cloud Firestore sync for multi-device access.',
      'Integrated print-ready PDF export directly from the app.',
    ],
    implementationSections: [
      {
        title: 'Offline-First Storage & Sync',
        body: 'Uses sqflite for local persistence on-device and synchronizes records to Cloud Firestore on demand or when connected.',
      },
      {
        title: 'Smart Estimator & PDF Export',
        body: 'Calculates estimated fees and percentages based on business turnovers and types, exporting formatted estimates as print-ready PDFs.',
      },
    ],
    resultsLabel: 'Project Overview',
    results: [
      { value: 'Offline-First', label: 'sqflite local database' },
      { value: 'Firebase Sync', label: 'Auth & Cloud Firestore' },
      { value: 'PDF Export', label: 'Print-ready estimate output' },
    ],
  },

  'riceleaf-disease-detection': {
    problem:
      'Distinguishing crop infections such as Bacterial leaf blight, Brown spot, and Leaf smut from rice leaf imagery requires visual inspection workflows that can be assisted by deep learning classification.',
    approach: [
      'Organized raw image datasets across three disease classes: Bacterial leaf blight, Brown spot, and Leaf smut.',
      'Conducted exploratory analysis and trained baseline convolutional neural network experiments in Jupyter Notebook.',
      'Applied MobileNetV2 transfer learning to evaluate pretrained feature extraction on rice leaf images.',
      'Built an interactive Plotly Dash dashboard (dashboard.py) for visualization and diagnosis prediction.',
    ],
    implementationSections: [
      {
        title: 'Modeling Notebook',
        body: 'Rice_Leaf_Disease_Detection.ipynb covers exploratory analysis, baseline CNN experiments, and MobileNetV2 transfer learning using TensorFlow and OpenCV.',
      },
      {
        title: 'Diagnostic Dashboard',
        body: 'dashboard.py serves a styled Plotly Dash interface for inspecting visual analytics and running leaf disease predictions.',
      },
    ],
    resultsLabel: 'Project Overview',
    results: [
      { value: '3 classes', label: 'Blight, Brown spot & Leaf smut' },
      { value: 'MobileNetV2', label: 'Transfer learning & CNN baseline' },
      { value: 'Plotly Dash', label: 'Interactive diagnosis UI' },
    ],
  },

  'customer-transaction-prediction': {
    problem:
      'Predicting whether an e-commerce or banking customer will complete a future transaction involves handling skewed target distributions and communicating model behavior clearly to decision-makers.',
    approach: [
      'Performed exploratory data analysis, target distribution inspection, and feature correlation analysis in Jupyter Notebook.',
      'Addressed class imbalance during modeling and evaluated classifiers using performance metrics and ROC curves.',
      'Built an interactive Dash analytics application presenting data overview, feature distributions, model performance, and business insights.',
    ],
    implementationSections: [
      {
        title: 'Modeling Pipeline',
        body: 'Customer_Transaction_Prediction.ipynb walks through EDA, imbalance handling, training, and ROC curve evaluation.',
      },
      {
        title: 'Interactive Dash App',
        body: 'Surfaces target distributions, feature plots, correlation views, model comparisons, and banking strategy takeaways across dashboard screens.',
      },
    ],
    resultsLabel: 'Project Overview',
    results: [
      { value: 'EDA + Imbalance', label: 'Structured classification pipeline' },
      { value: 'ROC Curves', label: 'Classifier evaluation views' },
      { value: 'Dash UI', label: 'Multi-screen analytics dashboard' },
    ],
  },

  'home-loan-default': {
    problem:
      'Evaluating residential home loan default risk requires consolidating applicant information split across multiple relational tables into a clean feature matrix suitable for classification and risk review.',
    approach: [
      'Integrated multiple relational tables from the Home Credit dataset using structured aggregations.',
      'Executed EDA, preprocessing, feature scaling (StandardScaler), and model training in Home_Loan_Default_Prediction.ipynb.',
      'Saved the trained HistGradientBoosting model (model.pkl), scaler, and feature metadata for local serving.',
      'Served predictions and exploratory charts through a local Flask application (dashboard.py).',
    ],
    implementationSections: [
      {
        title: 'Relational Feature Pipeline',
        body: 'Aggregates primary and historical Home Credit CSV tables into a unified dataset with saved feature column mapping metadata.',
      },
      {
        title: 'Model & Flask Serving',
        body: 'Uses a serialized HistGradientBoosting model and StandardScaler served via dashboard.py with custom HTML/CSS/JS Plotly visualizations.',
      },
    ],
    resultsLabel: 'Project Overview',
    results: [
      { value: 'Multi-table', label: 'Home Credit relational data' },
      { value: 'HistGBDT', label: 'Serialized sklearn model' },
      { value: 'Flask App', label: 'Local risk analysis dashboard' },
    ],
  },

  'flipkart-project-classifier': {
    problem:
      'Catalog operations teams handling large volumes of product listings benefit from automated image classification to route items into the right department instead of relying solely on manual tagging.',
    approach: [
      'Defined a three-category image classification task covering Apparel, Electronics, and Home product departments.',
      'Trained a Convolutional Neural Network (CNN) in Keras/TensorFlow within a Jupyter Notebook workflow.',
      'Added confusion matrix analysis to examine which department pairs are most frequently confused.',
      'Built a standalone local Flask dashboard (dashboard.py) to inspect metrics and test live product image classifications.',
    ],
    implementationSections: [
      {
        title: 'CNN Training & Diagnostics',
        body: 'Processes product imagery and trains a Keras CNN classifier, pairing validation evaluation with confusion matrix error analysis.',
      },
      {
        title: 'Catalog Dashboard',
        body: 'Provides a local web dashboard where operators can view evaluation metrics and run live classification on unseen product images.',
      },
    ],
    resultsLabel: 'Project Overview',
    results: [
      { value: '3 departments', label: 'Apparel, Electronics & Home' },
      { value: 'CNN (Keras)', label: 'Automated image classification' },
      { value: 'Flask UI', label: 'Confusion matrix & live test' },
    ],
  },

  'liver-patient-prediction': {
    problem:
      'Supporting early screening for liver disease from biochemical laboratory records requires comparing multiple supervised classifiers and making relationships between patient biomarkers easy to inspect.',
    approach: [
      'Analyzed the Indian Liver Patient Dataset (ILPD), studying target balance, gender splits, enzyme correlations, and outliers.',
      'Implemented and compared six baseline classification algorithms: Logistic Regression, KNN, Decision Tree, Random Forest, SVM, and Gradient Boosting.',
      'Built a lightweight Python web application to visualize analysis results, explore feature relationships, and provide a diagnostic tool.',
    ],
    implementationSections: [
      {
        title: 'Comparative Modeling',
        body: 'Benchmarks six classical ML classifiers on clinical ILPD features to compare predictive performance across linear, tree-based, and margin-based models.',
      },
      {
        title: 'Diagnostic Web Dashboard',
        body: 'Presents dataset overview, biochemical feature analysis, and an interactive prediction view.',
      },
    ],
    resultsLabel: 'Project Overview',
    results: [
      { value: 'ILPD Dataset', label: 'Clinical biomarker records' },
      { value: '6 classifiers', label: 'Comparative ML benchmark' },
      { value: 'Web Dashboard', label: 'Analysis & diagnostic views' },
    ],
  },

  'flight-price-prediction': {
    problem:
      'Airline ticket fares fluctuate significantly across airlines, routes, stops, and departure schedules, making historical fare modeling a strong regression and feature engineering exercise.',
    approach: [
      'Performed EDA across price distributions, airline effects, source/destination pairs, timing, stops, and correlations.',
      'Cleaned data via missing value imputation and duplicate removal, engineering journey day/month/weekday, departure/arrival hours, and duration in minutes.',
      'Evaluated seven regression algorithms and conducted feature importance and residual analysis for the top model.',
      'Served predictions through a standalone local Python dashboard (app.py).',
    ],
    implementationSections: [
      {
        title: 'Feature Engineering & Regression',
        body: 'Transforms raw schedule strings into numerical temporal and duration features, comparing seven regression models with residual diagnostics.',
      },
      {
        title: 'Standalone Fare Dashboard',
        body: 'app.py provides a local Python interface for entering flight parameters and viewing fare predictions and exploratory charts.',
      },
    ],
    resultsLabel: 'Project Overview',
    results: [
      { value: '7 regressors', label: 'Multi-model evaluation' },
      { value: 'Residuals + FI', label: 'Best-model diagnostic analysis' },
      { value: 'Python App', label: 'Local fare prediction dashboard' },
    ],
  },
};

function buildGalleryPaths(primaryImage, screenshots = []) {
  const unique = [];
  const seen = new Set([primaryImage].filter(Boolean));
  for (const path of screenshots) {
    if (path && !seen.has(path)) {
      seen.add(path);
      unique.push(path);
    }
  }
  return unique;
}

const primaryNormalized = primaryProjects.map((project, index) => {
  const details = caseStudyDetails[project.slug] || {};
  return {
    ...project,
    isPrimaryResumeProject: true,
    order: index + 1,
    problem: details.problem || project.summary,
    approach: details.approach || project.highlights || [],
    implementationSections: details.implementationSections || [],
    resultsLabel: details.resultsLabel || 'Verified Highlights',
    results:
      details.results ||
      (project.metrics || []).map((m) => ({ value: m, label: 'Verified highlight' })),
    galleryPaths: buildGalleryPaths(project.image, project.screenshots),
  };
});

const additionalNormalized = archiveProjects
  .filter((repo) => !repo.isPrimaryResumeProject)
  .map((repo, idx) => {
    const details = caseStudyDetails[repo.slug] || {};
    return {
      ...repo,
      isPrimaryResumeProject: false,
      title: repo.name,
      category: repo.filterCategory || repo.category,
      summary: repo.description || repo.summary || '',
      stack: repo.tags || [],
      order: primaryNormalized.length + idx + 1,
      problem: details.problem || repo.description || repo.summary || '',
      approach: details.approach || [],
      implementationSections: details.implementationSections || [],
      resultsLabel: details.resultsLabel || 'Project Overview',
      results: details.results || [],
      galleryPaths: buildGalleryPaths(repo.image, repo.screenshots),
    };
  });

/**
 * All 12 project case studies (5 primary resume projects + 7 additional GitHub repos).
 */
export const caseStudies = [...primaryNormalized, ...additionalNormalized];

export const primaryCaseStudies = primaryNormalized;
export const additionalCaseStudies = additionalNormalized;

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
