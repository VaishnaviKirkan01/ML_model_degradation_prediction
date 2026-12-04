
# Real-Time ML Model Performance Degradation Prediction

## Project Overview

An end-to-end Machine Learning project designed to predict the risk of model performance degradation using monitoring indicators such as data drift, missing values, prediction confidence, and model age.

The project combines a trained Random Forest classifier, MLflow experiment tracking, and an interactive Streamlit dashboard.

## Objectives

- Monitor machine learning model performance.
- Calculate data drift using Population Stability Index (PSI).
- Track missing-value rates and prediction confidence.
- Predict future model degradation risk.
- Visualize monitoring indicators and risk alerts.
- Track model experiments using MLflow.

## Technology Stack

- **Programming:** Python
- **Data Processing:** Pandas, NumPy
- **Machine Learning:** Scikit-learn
- **Visualization:** Plotly, Matplotlib
- **Experiment Tracking:** MLflow
- **Dashboard:** Streamlit
- **Model Storage:** Joblib

## Project Workflow

1. Hotel Booking Demand dataset collection.
2. Data cleaning and preprocessing.
3. Feature engineering.
4. Chronological train, validation, and test splitting.
5. Logistic Regression cancellation prediction baseline.
6. Historical model performance monitoring.
7. PSI-based data drift analysis.
8. Controlled simulation of monitoring scenarios.
9. Degradation target generation.
10. Logistic Regression and Random Forest model comparison.
11. Model evaluation and feature importance analysis.
12. MLflow experiment tracking.
13. Interactive Streamlit monitoring dashboard.

## Model Performance

### Degradation Prediction — Random Forest

| Metric | Test Result |
|---|---:|
| Accuracy | 0.8889 |
| Precision | 0.9282 |
| Recall | 0.8331 |
| F1 Score | 0.8780 |
| ROC-AUC | 0.9481 |
| PR-AUC | 0.9560 |

These results were obtained using the controlled simulated monitoring dataset.

## Dashboard Features

- Model performance summary.
- Custom degradation risk prediction.
- Low, medium, and high risk indicators.
- Monitoring feature indicators.
- Monitoring trend visualizations.
- Feature importance chart.
- Recommended monitoring actions.
- Downloadable prediction reports.
- Monitoring alert history.

## Project Structure

```text
ml-model-degradation-prediction/
│
├── app.py
├── requirements.txt
├── README.md
├── mlflow.db
│
├── data/
│   ├── raw/
│   └── processed/
│
├── models/
│   ├── degradation_prediction_rf.joblib
│   └── degradation_feature_columns.json
│
├── notebooks/
│
└── .gitignore
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/VaishnaviKirkan01/ml-model-degradation-prediction.git
```

### 2. Navigate to the project

```bash
cd ml-model-degradation-prediction
```

### 3. Create a virtual environment

```bash
py -3.13 -m venv .venv
```

### 4. Activate the environment

```bash
.venv\Scripts\activate
```

### 5. Install dependencies

```bash
python -m pip install -r requirements.txt
```

### 6. Run the Streamlit dashboard

```bash
python -m streamlit run app.py
```

Open `http://localhost:8501` in your browser.

### 7. Open MLflow

In a separate terminal, run:

```bash
python -m mlflow ui --backend-store-uri sqlite:///mlflow.db --port 5000
```

Open `http://127.0.0.1:5000`.

## Important Methodological Note

The historical Hotel Booking Demand monitoring analysis and controlled simulated monitoring experiments are kept conceptually separate.

The degradation classifier was trained and evaluated using controlled simulated monitoring scenarios. Its evaluation scores demonstrate performance on that simulated dataset; they do not establish real-world production predictive validity.

The project is a demonstration of an ML monitoring and degradation-risk prediction workflow, not a live production monitoring deployment.

## Author

**Vaishnavi Kirkan**

GitHub: [VaishnaviKirkan01](https://github.com/VaishnaviKirkan01)
=======
"# ml-model-degradation-prediction
