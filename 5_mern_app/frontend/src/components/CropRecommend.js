// src/components/CropRecommend.js
import React, { useState } from 'react';
import axios from 'axios';

// This is the URL of our Node.js backend
const API_URL = 'http://localhost:3001/api/crop';

function CropRecommend() {
  const [formData, setFormData] = useState({
    N: '',
    P: '',
    K: '',
    temperature: '',
    humidity: '',
    ph: '',
    rainfall: '',
  });

  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: Number(value), // Convert input to number
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    try {
      // Send data to our Node.js backend
      const response = await axios.post(API_URL, formData);
      // The backend forwards it to Python and returns the result
      setResult(response.data.crop);
    } catch (err) {
      setError('Failed to get prediction. Please check your inputs.');
      console.error(err);
    }
  };

  return (
    <div>
      <h2>🌾 Crop Recommendation</h2>
      <p>Enter the soil metrics to find the best crop to plant.</p>
      
      <form onSubmit={handleSubmit} className="form-container">
        <div className="form-group">
          <label>Nitrogen (N)</label>
          <input
            type="number"
            name="N"
            value={formData.N}
            onChange={handleChange}
            placeholder="e.g., 90"
            required
          />
        </div>
        <div className="form-group">
          <label>Phosphorous (P)</label>
          <input
            type="number"
            name="P"
            value={formData.P}
            onChange={handleChange}
            placeholder="e.g., 42"
            required
          />
        </div>
        <div className="form-group">
          <label>Potassium (K)</label>
          <input
            type="number"
            name="K"
            value={formData.K}
            onChange={handleChange}
            placeholder="e.g., 43"
            required
          />
        </div>
        <div className="form-group">
          <label>Temperature (°C)</label>
          <input
            type="number"
            name="temperature"
            value={formData.temperature}
            onChange={handleChange}
            placeholder="e.g., 20.8"
            step="0.1"
            required
          />
        </div>
        <div className="form-group">
          <label>Humidity (%)</label>
          <input
            type="number"
            name="humidity"
            value={formData.humidity}
            onChange={handleChange}
            placeholder="e.g., 82"
            step="0.1"
            required
          />
        </div>
        <div className="form-group">
          <label>pH Value</label>
          <input
            type="number"
            name="ph"
            value={formData.ph}
            onChange={handleChange}
            placeholder="e.g., 6.5"
            step="0.1"
            required
          />
        </div>
        <div className="form-group">
          <label>Rainfall (mm)</label>
          <input
            type="number"
            name="rainfall"
            value={formData.rainfall}
            onChange={handleChange}
            placeholder="e.g., 202.9"
            step="0.1"
            required
          />
        </div>

        <button type="submit">Recommend Crop</button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {result && (
        <div className="result-box">
          <h3>Recommended Crop</h3>
          <p>{result}</p>
        </div>
      )}
    </div>
  );
}

export default CropRecommend;