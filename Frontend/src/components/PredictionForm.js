import React from 'react';
import './PredictionForm.css';

const PredictionForm = ({ formData, handleChange, handleSubmit, handleReset, loading }) => {
  return (
    <form className="prediction-form" onSubmit={handleSubmit}>
      <div className="form-section">
        <h2>Location Information</h2>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="longitude">Longitude</label>
            <input
              type="number"
              id="longitude"
              name="longitude"
              value={formData.longitude}
              onChange={handleChange}
              step="any"
              required
              placeholder="e.g., -122.25"
            />
          </div>
          <div className="form-group">
            <label htmlFor="latitude">Latitude</label>
            <input
              type="number"
              id="latitude"
              name="latitude"
              value={formData.latitude}
              onChange={handleChange}
              step="any"
              required
              placeholder="e.g., 37.85"
            />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="ocean_proximity">Ocean Proximity</label>
          <select
            id="ocean_proximity"
            name="ocean_proximity"
            value={formData.ocean_proximity}
            onChange={handleChange}
            required
          >
            <option value="<1H OCEAN">&lt;1H OCEAN</option>
            <option value="INLAND">INLAND</option>
            <option value="ISLAND">ISLAND</option>
            <option value="NEAR BAY">NEAR BAY</option>
            <option value="NEAR OCEAN">NEAR OCEAN</option>
          </select>
        </div>
      </div>

      <div className="form-section">
        <h2>Property Details</h2>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="housing_median_age">Housing Median Age</label>
            <input
              type="number"
              id="housing_median_age"
              name="housing_median_age"
              value={formData.housing_median_age}
              onChange={handleChange}
              min="0"
              required
              placeholder="e.g., 28"
            />
          </div>
          <div className="form-group">
            <label htmlFor="total_rooms">Total Rooms</label>
            <input
              type="number"
              id="total_rooms"
              name="total_rooms"
              value={formData.total_rooms}
              onChange={handleChange}
              min="0"
              required
              placeholder="e.g., 2127"
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="total_bedrooms">Total Bedrooms</label>
            <input
              type="number"
              id="total_bedrooms"
              name="total_bedrooms"
              value={formData.total_bedrooms}
              onChange={handleChange}
              min="0"
              required
              placeholder="e.g., 434"
            />
          </div>
          <div className="form-group">
            <label htmlFor="households">Households</label>
            <input
              type="number"
              id="households"
              name="households"
              value={formData.households}
              onChange={handleChange}
              min="0"
              required
              placeholder="e.g., 409"
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h2>Area Information</h2>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="population">Population</label>
            <input
              type="number"
              id="population"
              name="population"
              value={formData.population}
              onChange={handleChange}
              min="0"
              required
              placeholder="e.g., 1015"
            />
          </div>
          <div className="form-group">
            <label htmlFor="median_income">Median Income</label>
            <input
              type="number"
              id="median_income"
              name="median_income"
              value={formData.median_income}
              onChange={handleChange}
              min="0"
              step="0.01"
              required
              placeholder="e.g., 8.3252"
            />
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Predicting...' : 'Predict Price'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={handleReset}>
          Reset
        </button>
      </div>
    </form>
  );
};

export default PredictionForm;
