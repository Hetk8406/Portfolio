/**
 * Authoritative resume data sourced strictly from public/Het_Kikani_Resume.pdf
 * (updated December 30, 2026). Do not introduce unverified claims or metrics.
 */
export const resumeData = {
  personal: {
    name: 'Het Kikani',
    headline: 'Aspiring AI/ML Engineer | Data Science',
    location: 'Ahmedabad, India',
    summary:
      'Computer Science student specializing in Data Science, with hands-on experience building AI/ML applications, predictive models, and data-driven solutions. Skilled in Python, Machine Learning, Deep Learning, NLP, and Computer Vision, with experience deploying applications using Flask, FastAPI, and Streamlit. Interested in applying AI to solve real-world problems.',
    profileImage: '/images/profile.webp',
    resumePdf: '/Het_Kikani_Resume.pdf',
  },

  contact: {
    email: 'hetkikani990@gmail.com',
    phone: '+91 9974439979',
    location: 'Ahmedabad, India',
    portfolio: 'https://hetkikani.vercel.app/',
    github: 'https://github.com/Hetk8406',
    linkedin: 'https://www.linkedin.com/in/het-kikani-67817236b/',
    twitter: 'https://x.com/HetKikani_804',
    instagram: 'https://www.instagram.com/hetkikani_804',
  },

  technicalSkills: [
    {
      group: 'Programming Languages',
      items: ['Python', 'Java', 'C'],
    },
    {
      group: 'AI / ML',
      items: ['Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'XGBoost', 'SHAP'],
    },
    {
      group: 'Libraries & Frameworks',
      items: ['Pandas', 'NumPy', 'Flask', 'FastAPI', 'Streamlit'],
    },
    {
      group: 'Web Development',
      items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js'],
    },
    {
      group: 'Databases',
      items: ['SQL', 'MongoDB'],
    },
  ],

  education: [
    {
      degree: 'B.Tech in Computer Science and Engineering (Data Science)',
      institution: 'SAL College of Engineering / Gujarat Technological University',
      period: '07/2025 – Present',
      location: 'Ahmedabad, India',
    },
    {
      degree: 'Diploma in Computer Engineering',
      institution: 'L.J Polytechnic',
      period: '08/2022 – 05/2025',
      location: 'Ahmedabad, India',
    },
  ],

  experience: [
    {
      role: 'AI & Data Analytics Intern',
      company: 'Rubixe – AI Solutions Company',
      period: '04/2026 – 12/2026',
      location: 'Ahmedabad, India',
      highlights: [
        'Worked on AI and Proof of Concept (POC) projects, project-based assignments, and client-oriented tasks.',
        'Applied analytical and AI concepts to real-world business problems, focusing on data analysis and identifying meaningful insights.',
        'Collaborated with project teams to contribute to structured problem-solving and project deliverables.',
      ],
    },
  ],

  primaryProjects: [
    {
      slug: 'customer-churn-predictor',
      repoName: 'Customer Churn Predictor REST API',
      title: 'Customer Churn Predictor',
      period: '06/2026 – 07/2026',
      category: 'Machine Learning Engineering',
      repoUrl: 'https://github.com/Hetk8406/Customer-Churn-Predictor-REST-API',
      summary:
        'Built an end-to-end ML pipeline processing 1.06M e-commerce transaction records using Python, Pandas, and NumPy, combining RFM analysis, XGBoost (90-day inactivity threshold), SHAP explainability, FastAPI REST API, and a Streamlit dashboard.',
      highlights: [
        'Built an end-to-end ML pipeline processing 1.06M e-commerce transaction records using Python, Pandas, and NumPy.',
        'Applied RFM analysis and XGBoost to identify churn patterns using a 90-day inactivity threshold.',
        'Integrated SHAP explainability and deployed predictions through a FastAPI REST API with a Streamlit dashboard.',
      ],
      metrics: ['1.06M transaction records', '90-day inactivity threshold', 'SHAP explainability'],
      stack: ['Python', 'Pandas', 'NumPy', 'XGBoost', 'SHAP', 'FastAPI', 'Streamlit'],
    },
    {
      slug: 'sign-language-recognition',
      repoName: 'Sign Language Detection',
      title: 'Sign Language Recognition',
      period: '09/2026 – 09/2026',
      category: 'Computer Vision / AI',
      repoUrl: 'https://github.com/Hetk8406/AI-Project--Sign-Language',
      summary:
        'Built an Indian Sign Language recognition model for 24 static alphabet gestures using 4,972 RGB images and MobileNetV2 transfer learning, achieving 99.73% test accuracy and 99.73% macro F1-score, deployed with Streamlit.',
      highlights: [
        'Built an Indian Sign Language recognition model for 24 static alphabet gestures using 4,972 RGB images.',
        'Applied MobileNetV2 transfer learning, achieving 99.73% test accuracy and 99.73% macro F1-score.',
        'Deployed a Streamlit application with image preprocessing, real-time inference, and top-5 predictions.',
      ],
      metrics: ['99.73% test accuracy', '99.73% macro F1-score', '4,972 RGB images', '24 gestures'],
      stack: ['Python', 'MobileNetV2', 'TensorFlow', 'OpenCV', 'Streamlit'],
    },
    {
      slug: 'house-price-prediction',
      repoName: 'House Price Prediction',
      title: 'House Price Prediction',
      period: '08/2026 – 08/2026',
      category: 'Machine Learning Engineering',
      repoUrl: 'https://github.com/Hetk8406/House-Price-Prediction',
      summary:
        'Built a regression pipeline on the Ames Housing dataset with data cleaning, EDA, and feature engineering. Benchmarked seven regression models, achieving an R² score of 0.9007 with XGBoost, SHAP interpretation, and a Streamlit dashboard.',
      highlights: [
        'Built a regression pipeline using the Ames Housing dataset, including data cleaning, EDA, and feature engineering.',
        'Benchmarked seven regression models and achieved an R² score of 0.9007 with XGBoost.',
        'Used SHAP for model interpretation and created an interactive Streamlit prediction dashboard.',
      ],
      metrics: ['R² 0.9007 (XGBoost)', '7 models benchmarked', 'SHAP interpretation'],
      stack: ['Python', 'XGBoost', 'Scikit-Learn', 'SHAP', 'Streamlit'],
    },
    {
      slug: 'quantcore',
      repoName: 'QuantCore',
      title: 'QuantCore',
      period: '11/2025 – 05/2026',
      category: 'Machine Learning Engineering',
      repoUrl: 'https://github.com/Hetk8406/QuantCore',
      summary:
        'Built a full-stack financial analytics platform covering NSE, BSE, and global equity markets with OLS and LSTM forecasting models, VADER financial news sentiment analysis, backtesting, RSI/MACD indicators, and market heatmaps.',
      highlights: [
        'Built a full-stack financial analytics platform covering NSE, BSE, and global equity markets.',
        'Implemented OLS and LSTM models for stock forecasting, alongside VADER-based financial news sentiment analysis.',
        'Created interactive dashboards with backtesting, RSI/MACD indicators, market heatmaps, and prediction comparisons.',
      ],
      metrics: ['OLS + LSTM models', 'VADER sentiment analysis', 'Backtesting & RSI/MACD'],
      stack: ['Python', 'JavaScript', 'LSTM', 'OLS', 'VADER', 'Pandas'],
    },
    {
      slug: 'legalpal',
      repoName: 'LegalPal',
      title: 'LegalPal',
      period: '11/2024 – 05/2025',
      category: 'Full-Stack AI Web App',
      repoUrl: 'https://github.com/Hetk8406/LegalPal',
      summary:
        'Created a full-stack AI-powered legal assistance platform for citizens, students, and legal professionals using React.js, Vite, Node.js, Express.js, and MongoDB with document analysis, IPC Finder, Virtual Courtroom, and AI Strategy Generator.',
      highlights: [
        'Created a full-stack AI-powered legal assistance platform for citizens, students, and legal professionals.',
        'Built the application using React.js, Vite, Node.js, Express.js, and MongoDB.',
        'Integrated AI legal assistance, document analysis, IPC Finder, Virtual Courtroom, and AI Strategy Generator.',
      ],
      metrics: ['5 integrated legal modules', 'Full-stack MERN architecture'],
      stack: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB'],
    },
  ],

  certifications: [
    {
      name: 'Developing Interpersonal Skills',
      issuer: 'Coursera',
      date: '2023',
      image: '/images/certificates/Coursera -Developing Interpersonal Skills.webp',
    },
    {
      name: 'Introduction to Python',
      issuer: 'Coursera',
      date: '2023',
      image: '/images/certificates/Coursera -Intoduction to Python.webp',
    },
    {
      name: 'Version Control',
      issuer: 'Coursera',
      date: '2025',
      image: '/images/certificates/Coursera Version Control.webp',
    },
    {
      name: 'Generative AI: Prompt Engineering Basics',
      issuer: 'Coursera',
      date: '2024',
      image: '/images/certificates/Coursera_Certificate_Generative AI.webp',
    },
    {
      name: 'Google Gemini Certified Student',
      issuer: 'Google',
      date: '2025',
      image: '/images/certificates/Google Certificate.webp',
    },
    {
      name: 'AI/ML for Geodata Analysis',
      issuer: null,
      date: null,
      image: null,
    },
  ],

  additionalCertifications: [
    {
      name: 'Generative AI',
      issuer: 'Simplilearn',
      date: '2025',
      image: '/images/certificates/Simplilearn -GenAI.webp',
    },
    {
      name: 'Python for Everyone',
      issuer: 'Coursera / University of Michigan',
      date: '2024',
      image: '/images/certificates/Coursera -Pyton for Everyone.webp',
    },
    {
      name: 'Programming with Scratch',
      issuer: 'Coursera',
      date: '2023',
      image: '/images/certificates/Coursera -Programming with Scratch.webp',
    },
    {
      name: 'Python Fundamentals for Beginners',
      issuer: 'Great Learning',
      date: '2023',
      image: '/images/certificates/Python fundamentals for beginner -Great learning.webp',
    },
  ],

  languages: ['English', 'Hindi', 'Gujarati'],
};

export default resumeData;
