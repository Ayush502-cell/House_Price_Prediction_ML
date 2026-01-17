from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import pandas as pd
import os

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

# Load model and scaler
# Get the directory where this script is located
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
# Go up one level to project root
PROJECT_ROOT = os.path.dirname(BASE_DIR)
MODEL_PATH = os.path.join(PROJECT_ROOT, 'house_price_model.joblib')
SCALER_PATH = os.path.join(PROJECT_ROOT, 'house_price_scaler.joblib')

model = None
scaler = None

def load_model():
    global model, scaler
    try:
        if os.path.exists(MODEL_PATH):
            model = joblib.load(MODEL_PATH)
        else:
            print(f"Warning: Model file not found at {MODEL_PATH}")
        
        if os.path.exists(SCALER_PATH):
            scaler = joblib.load(SCALER_PATH)
        else:
            print(f"Warning: Scaler file not found at {SCALER_PATH}")
    except Exception as e:
        print(f"Error loading model: {e}")

# Load model on startup
load_model()

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None,
        'scaler_loaded': scaler is not None
    })

@app.route('/api/predict', methods=['POST'])
def predict():
    try:
        if model is None or scaler is None:
            return jsonify({
                'error': 'Model or scaler not loaded. Please train the model first.'
            }), 500
        
        data = request.json
        
        # Extract features
        longitude = float(data.get('longitude', 0))
        latitude = float(data.get('latitude', 0))
        housing_median_age = float(data.get('housing_median_age', 0))
        total_rooms = float(data.get('total_rooms', 0))
        total_bedrooms = float(data.get('total_bedrooms', 0))
        population = float(data.get('population', 0))
        households = float(data.get('households', 0))
        median_income = float(data.get('median_income', 0))
        ocean_proximity = data.get('ocean_proximity', 'INLAND')
        
        # Apply log transformations
        total_rooms_log = np.log(total_rooms + 1)
        total_bedrooms_log = np.log(total_bedrooms + 1)
        population_log = np.log(population + 1)
        households_log = np.log(households + 1)
        
        # Calculate derived features
        bedroom_ratio = total_bedrooms_log / total_rooms_log if total_rooms_log > 0 else 0
        household_rooms = total_rooms_log / households_log if households_log > 0 else 0
        
        # Create feature vector
        features = {
            'longitude': longitude,
            'latitude': latitude,
            'housing_median_age': housing_median_age,
            'total_rooms': total_rooms_log,
            'total_bedrooms': total_bedrooms_log,
            'population': population_log,
            'households': households_log,
            'median_income': median_income,
            'bedroom_ratio': bedroom_ratio,
            'household_rooms': household_rooms
        }
        
        # One-hot encode ocean_proximity
        ocean_proximity_options = ['<1H OCEAN', 'INLAND', 'ISLAND', 'NEAR BAY', 'NEAR OCEAN']
        for option in ocean_proximity_options:
            features[f'ocean_proximity_{option}'] = 1 if ocean_proximity == option else 0
        
        # Convert to DataFrame with correct column order
        # We need to match the exact order used during training
        feature_df = pd.DataFrame([features])
        
        # Ensure all columns are present (in case of missing ocean proximity categories)
        expected_columns = [
            'longitude', 'latitude', 'housing_median_age', 'total_rooms',
            'total_bedrooms', 'population', 'households', 'median_income',
            'bedroom_ratio', 'household_rooms',
            'ocean_proximity_<1H OCEAN', 'ocean_proximity_INLAND',
            'ocean_proximity_ISLAND', 'ocean_proximity_NEAR BAY',
            'ocean_proximity_NEAR OCEAN'
        ]
        
        # Add missing columns with 0
        for col in expected_columns:
            if col not in feature_df.columns:
                feature_df[col] = 0
        
        # Reorder columns
        feature_df = feature_df[expected_columns]
        
        # Scale features
        features_scaled = scaler.transform(feature_df)
        
        # Make prediction
        prediction = model.predict(features_scaled)[0]
        
        return jsonify({
            'predicted_price': float(prediction),
            'predicted_price_formatted': f'${prediction:,.2f}'
        })
    
    except Exception as e:
        return jsonify({
            'error': str(e)
        }), 400

if __name__ == '__main__':
    app.run(debug=True, port=5000)
