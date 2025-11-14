const express = require('express');
const cors = require('cors');
const axios = require('axios');
const multer = require('multer'); // For handling file uploads (images)

const app = express();

// --- Middleware ---
// Enable CORS to allow your React frontend to make requests
app.use(cors());
// Parse JSON bodies (from React)
app.use(express.json());

// Set up multer for file storage (in memory)
const upload = multer({ storage: multer.memoryStorage() });

// Define the base URL of your Python API
const PYTHON_API_URL = 'http://127.0.0.1:5000';

// A simple in-memory "database" to hold the latest IoT data
let latestIotData = {
  moisture: 0,
  temperature: 0, // We'll send a dummy value for now
  recommendation: "NO DATA"
};

// --- API Routes ---

// Route 1: Test Route
app.get('/api', (req, res) => {
  res.json({ message: 'Hello from the Node.js backend!' });
});

// Route 2: Crop Recommendation
// (Receives data from React, sends it to Python)
app.post('/api/crop', async (req, res) => {
  try {
    // 1. Get data from React
    const dataFromReact = req.body;

    // 2. Forward this data to the Python API
    const response = await axios.post(`${PYTHON_API_URL}/predict-crop`, dataFromReact);

    // 3. Send the Python API's response back to React
    res.json(response.data);
  } catch (error) {
    console.error('Error in /api/crop:', error.message);
    res.status(500).json({ error: 'Failed to get crop prediction' });
  }
});

// Route 3: Fertilizer Recommendation
// (Receives data from React, sends it to Python)
app.post('/api/fertilizer', async (req, res) => {
  try {
    const dataFromReact = req.body;
    const response = await axios.post(`${PYTHON_API_URL}/predict-fertilizer`, dataFromReact);
    res.json(response.data);
  } catch (error) {
    console.error('Error in /api/fertilizer:', error.message);
    res.status(500).json({ error: 'Failed to get fertilizer prediction' });
  }
});

// Route 4: Disease Detection
// (Receives an image from React, forwards it to Python)
app.post('/api/disease', upload.single('image'), async (req, res) => {
  try {
    // 1. Get the image file from React
    const imageFile = req.file;
    if (!imageFile) {
      return res.status(400).json({ error: 'No image uploaded.' });
    }

    // 2. We need to send it to Python as 'multipart/form-data'
    // Create a new FormData object
    const formData = new FormData();
    // We must convert the buffer to a Blob to append it
    const imageBlob = new Blob([imageFile.buffer], { type: imageFile.mimetype });
    formData.append('image', imageBlob, imageFile.originalname);

    // 3. Forward the image to the Python API
    const response = await axios.post(`${PYTHON_API_URL}/predict-disease`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    // 4. Send the Python API's response back to React
    res.json(response.data);
  } catch (error) {
    console.error('Error in /api/disease:', error.message);
    res.status(500).json({ error: 'Failed to get disease prediction' });
  }
});

// === IOT ENDPOINTS ===

// 1. This endpoint receives data FROM the ESP32
app.post('/api/iot/data', (req, res) => {
  try {
    const { moisture, temperature } = req.body;
    console.log(`[IoT] Received Data: Moisture=${moisture}`);

    // --- THIS IS YOUR "SMART" LOGIC ---
    const MOISTURE_THRESHOLD = 40; // Turn on pump if moisture is below 40%
    
    let recommendation = "Soil is OK";
    if (moisture < MOISTURE_THRESHOLD) {
      recommendation = "WATER NEEDED";
    }

    // Store the latest data and recommendation
    latestIotData = {
      moisture: moisture,
      temperature: temperature,
      recommendation: recommendation
    };
    
    // Send a simple "OK" back to the ESP32
    res.json({ status: "OK", received: req.body });

  } catch (error) {
    console.error('Error in /api/iot/data:', error.message);
    res.status(500).json({ error: 'Failed to process IoT data' });
  }
});

// 2. This endpoint sends the latest data TO your React Dashboard
app.get('/api/iot/status', (req, res) => {
  res.json(latestIotData);
});


// --- Start the Server ---
const PORT = 3001; // We'll run this on port 3001
app.listen(PORT, () => {
  console.log(`Node.js backend server is running on http://localhost:${PORT}`);
});