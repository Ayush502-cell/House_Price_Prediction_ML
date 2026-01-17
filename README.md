# House Price Prediction Project

This project implements a machine learning model to predict house prices using the California Housing dataset. The model uses various features such as location, number of rooms, population, and other factors to predict house prices.

## Project Structure

```
.
├── house_price_prediction.ipynb   # Main Jupyter notebook containing the analysis
├── archive/
│   └── housing.csv               # Dataset file
├── house_price_model.joblib      # Saved trained model
└── house_price_scaler.joblib     # Saved data scaler
```

## Features

- Data preprocessing and feature engineering
- Exploratory data analysis with visualizations
- Model development and comparison
  - Linear Regression (baseline)
  - Random Forest with hyperparameter tuning
- Model evaluation and visualization
- Feature importance analysis

## Requirements

- Python 3.x
- Required packages:
  - pandas
  - numpy
  - matplotlib
  - seaborn
  - scikit-learn
  - joblib

## Usage

1. Open the Jupyter notebook `house_price_prediction.ipynb`
2. Run the cells in sequence to:
   - Load and preprocess the data
   - Explore the dataset through visualizations
   - Train and evaluate models
   - Save the best model

## Model Performance

The project compares two models:
1. Linear Regression (baseline)
2. Random Forest with GridSearchCV

The Random Forest model typically performs better due to its ability to capture non-linear relationships in the data.

## Future Improvements

- Experiment with more feature engineering
- Try other algorithms (XGBoost, LightGBM)
- Add cross-validation for more robust evaluation
- Create a web interface for predictions