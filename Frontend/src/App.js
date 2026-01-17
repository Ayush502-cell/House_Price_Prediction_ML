import React, { useState } from 'react';
import Header from './components/Header';
import PredictionForm from './components/PredictionForm';
import PredictionResult from './components/PredictionResult';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    longitude: '',
    latitude: '',
    housing_median_age: '',
    total_rooms: '',
    total_bedrooms: '',
    population: '',
    households: '',
    median_income: '',
    ocean_proximity: 'INLAND'
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setPrediction(null);

    try {
      const response = await fetch('http://localhost:5000/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get prediction');
      }

      setPrediction(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      longitude: '',
      latitude: '',
      housing_median_age: '',
      total_rooms: '',
      total_bedrooms: '',
      population: '',
      households: '',
      median_income: '',
      ocean_proximity: 'INLAND'
    });
    setPrediction(null);
    setError(null);
  };

  return (
    <div className="App">
      <div className="container">
        <Header />
        <div className="content-wrapper">
          <PredictionForm
            formData={formData}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            handleReset={handleReset}
            loading={loading}
          />
          <PredictionResult prediction={prediction} error={error} />
        </div>
      </div>
    </div>
  );
}

export default App;
