// src/components/FertilizerRecommend.js
import React, { useState } from 'react';
import axios from 'axios';

// This is the URL of our Node.js backend
const API_URL = 'http://localhost:3001/api/fertilizer';

function FertilizerRecommend() {
  const [formData, setFormData] = useState({
    temperature: '',
    humidity: '',
    moisture: '',
    soil_type: '', // This is a text input
    crop_type: '', // This is a text input
    N: '',
    P: '',
    K: '',
  });

  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // We don't convert to number here, as some inputs are text
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    // Manually convert the number fields
    const payload = {
      ...formData,
      temperature: Number(formData.temperature),
      humidity: Number(formData.humidity),
      moisture: Number(formData.moisture),
      N: Number(formData.N),
      P: Number(formData.P),
      K: Number(formData.K),
    };

    try {
      // Send data to our Node.js backend
      const response = await axios.post(API_URL, payload);
      setResult(response.data.fertilizer);
    } catch (err) {
      setError('Failed to get prediction. Please check your inputs.');
      console.error(err);
    }
  };

  return (
    <div>
      <h2>🌿 Fertilizer Recommendation</h2>
      <p>Enter the soil and crop details to find the best fertilizer.</p>
      
      <form onSubmit={handleSubmit} className="form-container">
        {/* We'll use the same text inputs for simplicity */}
        {/* For a real app, these would be dropdowns */}
        <div className="form-group">
          <label>Soil Type</label>
          <input
            type="text"
            name="soil_type"
            value={formData.soil_type}
            onChange={handleChange}
            placeholder="e.g., Loamy, Sandy, Clayey"
            required
          />
        </div>
        <div className="form-group">
          <label>Crop Type</label>
          <input
            type="text"
            name="crop_type"
            value={formData.crop_type}
            onChange={handleChange}
            placeholder="e.g., Rice, Maize, Cotton"
            required
          />
        </div>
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
          <label>Soil Moisture</label>
          <input
            type="number"
            name="moisture"
            value={formData.moisture}
            onChange={handleChange}
            placeholder="e.g., 65"
            required
          />
        </div>

        <button type="submit">Recommend Fertilizer</button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {result && (
        <div className="result-box">
          <h3>Recommended Fertilizer</h3>
          <p>{result}</p>
        </div>
      )}
    </div>
  );
}

export default FertilizerRecommend;