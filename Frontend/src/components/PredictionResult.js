import React from 'react';
import './PredictionResult.css';

const PredictionResult = ({ prediction, error }) => {
  if (!prediction && !error) return null;

  return (
    <div className="result-card">
      {error && (
        <div className="error-message">
          <h3>⚠️ Error</h3>
          <p>{error}</p>
        </div>
      )}
      {prediction && (
        <div className="prediction-result">
          <h3>💰 Predicted House Price</h3>
          <div className="price-display">
            {prediction.predicted_price_formatted}
          </div>
          <p className="price-note">Based on the provided features</p>
        </div>
      )}
    </div>
  );
};

export default PredictionResult;
