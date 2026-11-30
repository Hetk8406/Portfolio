/**
 * Authoritative mapping of repository names to screenshot relative paths,
 * tags, and details.
 * 
 * Subpath mappings tested and verified on raw.githubusercontent.com:
 * - QuantCore: master branch, QuantCore/1.png
 * - LegalPal: main branch, LegalPal/legalpal.png
 * - Finora: main branch, Finora/finora-logo.png
 * - RiceLeaf Disease Detection: main branch, RiceLeaf Disease Detection/DS5-Project-1.png
 * - Customer Transaction Prediction: master branch, Customer Transaction Prediction/DS6-Project-1.png
 * - Home Loan Default: main branch, Home Loan Default/DS8-Project-1.png
 * - Flipkart Project Classifier: main branch, Flipkart/Flipkart-1.png
 * - Customer Churn Predictor REST API: main branch, Customer Churn Analytics/CCA-1.png
 * - Liver Patient Prediction: master branch, Liver Patient Prediction/DS9-1.png
 * - House Price Prediction: main branch, screenshots/HPP-1.png
 * - Sign Language Detection: main branch, Screenshot/1.png
 * - Flight Price Prediction: main branch, Flight Price Prediction/DS11-1.png
 */
export const projectMocksMap = {
  "QuantCore": {
    image: "QuantCore/1.png",
    fit: "cover",
    position: "center",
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
    fit: "cover",
    position: "center",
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
    fit: "contain",
    position: "center",
    tags: ["Flutter", "Dart", "Material 3", "Firebase"],
    screenshots: [
      "Finora/finora-logo.png",
      "Finora/finora-page1.png",
      "Finora/finora-page2.png"
    ]
  },
  "RiceLeaf Disease Detection": {
    image: "RiceLeaf Disease Detection/DS5-Project-1.png",
    fit: "cover",
    position: "center",
    tags: ["Python", "Deep Learning", "TensorFlow / Keras", "Computer Vision", "Streamlit"],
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
    fit: "cover",
    position: "center",
    tags: ["Python", "Machine Learning", "LightGBM / XGBoost", "Data Analysis", "Streamlit"],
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
    fit: "cover",
    position: "center",
    tags: ["Python", "Machine Learning", "Logistic Regression", "EDA", "XGBoost"],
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
    fit: "cover",
    position: "center",
    tags: ["Python", "Deep Learning", "CNN", "Keras", "Image Classification"],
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
    fit: "cover",
    position: "center",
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
    fit: "cover",
    position: "center",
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
    image: "screenshots/HPP-1.png",
    fit: "cover",
    position: "center",
    tags: ["Python", "Scikit-Learn", "Regression", "SHAP", "Streamlit"],
    screenshots: [
      "screenshots/HPP-1.png",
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
    fit: "cover",
    position: "center",
    tags: ["Python", "MobileNetV2", "OpenCV", "TensorFlow", "Streamlit"],
    screenshots: [
      "Screenshot/1.png",
      "Screenshot/2.png",
      "Screenshot/3.png"
    ]
  },
  "Flight Price Prediction": {
    image: "Flight Price Prediction/DS11-1.png",
    fit: "cover",
    position: "center",
    tags: ["Python", "Scikit-Learn", "Random Forest", "EDA"],
    screenshots: [
      "Flight Price Prediction/DS11-1.png",
      "Flight Price Prediction/DS11-2.png",
      "Flight Price Prediction/DS11-3.png",
      "Flight Price Prediction/DS11-4.png"
    ]
  }
};
