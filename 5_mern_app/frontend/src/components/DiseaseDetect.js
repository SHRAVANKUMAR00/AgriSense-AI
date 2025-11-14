// src/components/DiseaseDetect.js
import React, { useState } from 'react';

import axios from 'axios';

// This is the URL of our Node.js backend
const API_URL = 'http://localhost:3001/api/disease';

function DiseaseDetect() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setResult(null);
      setError(null);

      // Create a preview of the image
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      setError('Please select an image file first.');
      return;
    }

    // Create a FormData object to send the file
    const formData = new FormData();
    formData.append('image', selectedFile);

    try {
      // Send the FormData to our Node.js backend
      // The headers are set automatically by axios when using FormData
      const response = await axios.post(API_URL, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      setResult(response.data.disease);
    } catch (err) {
      setError('Failed to get prediction. Please try another image.');
      console.error(err);
    }
  };

  return (
    <div>
      <h2>🍂 Plant Disease Detection</h2>
      <p>Upload an image of a plant leaf (Rice, Wheat, or Maize).</p>
      
      <form onSubmit={handleSubmit} className="form-container">
        <div className="form-group">
          <label>Upload Leaf Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            style={{ padding: '10px 0' }}
          />
        </div>

        {/* Show the image preview */}
        {preview && (
          <div style={{ marginTop: '15px' }}>
            <img 
              src={preview} 
              alt="Selected leaf" 
              style={{ maxWidth: '100%', height: 'auto', maxHeight: '300px', borderRadius: '4px' }} 
            />
          </div>
        )}

        <button typeS="submit" disabled={!selectedFile}>
          Detect Disease
        </button>
      </form>

      {error && <p style={{ color: 'red', marginTop: '15px' }}>{error}</p>}

      {result && (
        <div className="result-box">
          <h3>Detected Disease</h3>
          {/* We replace underscores with spaces for a cleaner look */}
          <p>{result.replace(/___/g, ' - ').replace(/_/g, ' ')}</p>
        </div>
      )}
    </div>
  );
}

export default DiseaseDetect;