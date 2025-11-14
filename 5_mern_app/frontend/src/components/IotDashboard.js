// src/components/IotDashboard.js
import React, { useState, useEffect, useCallback } from 'react'; // Added useCallback
import axios from 'axios';

const API_URL = 'http://localhost:3001/api/iot/status';

function IotDashboard() {
  const [iotData, setIotData] = useState({
    moisture: null, // Start with null for safe loading state
    temperature: null,
    recommendation: 'Loading...'
  });
  const [error, setError] = useState(null);

  // useCallback memoizes the function to prevent issues inside useEffect
  const fetchData = useCallback(async () => {
    try {
      // 1. Fetch data from the Node.js server
      const response = await axios.get(API_URL);
      
      const rawMoisture = response.data.moisture;
      
      // 2. CRITICAL FIX: Ensure moisture is always a clean number before storing.
      // This solves the problem where the raw data from Python (0.1383...) 
      // sometimes comes as a string and crashes the UI when using .toFixed(1).
      const safeMoisture = typeof rawMoisture === 'string' 
                            ? parseFloat(rawMoisture) 
                            : rawMoisture;
      
      // 3. Update state with the safely converted number
      setIotData({
        moisture: safeMoisture,
        temperature: response.data.temperature,
        recommendation: response.data.recommendation
      });
      
      setError(null);
    } catch (error) {
      console.error('Failed to fetch IoT data', error);
      // If fetching fails, show a server error
      setError('Could not connect to Node.js server.');
      setIotData((prev) => ({ 
        moisture: null,
        temperature: null,
        recommendation: 'SERVER OFFLINE' 
      }));
    }
  }, []); // Empty dependency array means this function definition is stable

  useEffect(() => {
    // Fetch data immediately
    fetchData(); 
    
    // Polls the Node.js server every 5 seconds
    const interval = setInterval(() => {
      fetchData();
    }, 5000); 
    
    // Cleanup function runs when component unmounts
    return () => clearInterval(interval);
  }, [fetchData]); // Dependency array ensures effect uses the stable fetchData function

  // Helper function to safely display numbers, showing '—' during load/error
  const safeMoistureDisplay = 
    (iotData.moisture !== null && !isNaN(iotData.moisture)) 
    ? iotData.moisture.toFixed(1) // Finally apply the formatting
    : '—';
  
  const getMoistureColor = (moisture) => {
    if (moisture === null || isNaN(moisture)) return '#888';
    if (moisture < 40) return '#d9534f'; // Red (Dry)
    if (moisture < 70) return '#f0ad4e'; // Yellow (Good)
    return '#5cb85c'; // Green (Wet)
  };
  
  const getRecommendationColor = (rec) => {
    if (rec === 'WATER NEEDED') return '#d9534f'; 
    if (rec === 'Soil is OK') return '#5cb85c'; 
    return '#888'; 
  };


  return (
    <div>
      <h2>💧 Smart Irrigation Dashboard</h2>
      <p>Displaying live data from your soil moisture sensor.</p>
      
      {error && <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>}
      
      <div className="iot-grid">
        <div className="iot-card">
          <h3>Soil Moisture</h3>
          <p className="iot-value" style={{ color: getMoistureColor(iotData.moisture) }}>
            {safeMoistureDisplay} %
          </p>
        </div>
        <div className="iot-card">
          <h3>Recommendation</h3>
          <p className="iot-value" style={{ color: getRecommendationColor(iotData.recommendation), fontSize: '2rem' }}>
            {iotData.recommendation}
          </p>
        </div>
      </div>
    </div>
  );
}

export default IotDashboard;