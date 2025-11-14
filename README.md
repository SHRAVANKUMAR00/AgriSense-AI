<p align="center">
<img src="https://www.google.com/search?q=https://img.icons8.com/color/96/000000/leaf.png" alt="KrishiSense-AI Logo" width="80" />
</p>

<h1 align="center">🌾 KrishiSense-AI</h1>
<p align="center"><b>AI-Powered Smart Agriculture Platform</b>




<i>A full-stack MERN & Python application with live IoT sensor integration.</i>
</p>

<p align="center">
<!-- IMPORTANT: Record a demo and replace this link! -->
<a href="https://www.google.com/search?q=https://youtu.be/YOUR_YOUTUBE_DEMO_LINK"><img src="https://img.shields.io/badge/YouTube%20Demo-Watch%20Now-red?style=for-the-badge&logo=youtube" /></a>
<a href="https://www.google.com/search?q=https://github.com/SHRAVANKUMAR00/KrishiSense-AI/issues"><img src="https://www.google.com/search?q=https://img.shields.io/github/issues/SHRAVANKUMAR00/KrishiSense-AI%3Fstyle%3Dfor-the-badge" /></a>
<a href="https://www.google.com/search?q=https://github.com/SHRAVANKUMAR00/KrishiSense-AI/stargazers"><img src="https://www.google.com/search?q=https://img.shields.io/github/stars/SHRAVANKUMAR00/KrishiSense-AI%3Fstyle%3Dfor-the-badge" /></a>
<!-- IMPORTANT: Add your Telegram group link here -->
<a href="https://t.me/YOUR_TELEGRAM_LINK"><img src="https://img.shields.io/badge/Telegram-Join%20Now-blue?style=for-the-badge&logo=telegram" /></a>
</p>

🚀 Overview

KrishiSense-AI is a modern, decoupled web application that brings the power of machine learning and real-time data to farming. It provides farmers with instant, data-driven recommendations for crop selection, fertilization, and disease detection. The platform also integrates with live IoT hardware (Arduino UNO) to display real-time soil moisture levels on a web dashboard.

✨ Core Features

🌱 Crop Recommendation: Recommends the ideal crop based on soil nutrients ($N, P, K$) and environmental factors (temperature, humidity, pH, rainfall).

🌿 Fertilizer Recommendation: Suggests the correct fertilizer type for a specific crop based on soil properties.

🍂 Plant Disease Detection: Utilizes a Convolutional Neural Network (CNN) to identify plant diseases (supporting Rice, Wheat, and Maize) from an uploaded leaf image.

💧 Live Irrigation Monitor: A real-time dashboard that displays live soil moisture data captured from an Arduino UNO and provides instant recommendations like "WATER NEEDED" or "Soil is OK".

🖥️ Decoupled Architecture: A robust system built with a React frontend, a Node.js API gateway, and a separate Python/Flask backend for all ML computation.

🖥️ Tech Stack

Frontend

Web Backend

ML Backend

Hardware & Bridge

React.js

Node.js

Python 3.10+

Arduino UNO

React Router

Express.js

Flask

Soil Moisture Sensor

Axios

CORS

TensorFlow / Keras

Python pyserial

CSS3

Multer

Scikit-learn

Python requests

Architecture & Data Flow

This project runs on a 4-component decoupled architecture.

Prediction Data Flow (ML):
React UI → Node.js Backend (Port 3001) → Python/Flask API (Port 5000) → Node.js Backend → React UI

IoT Data Flow (Live Sensor):
Arduino UNO → USB Serial Port (COM3) → Python Bridge Script → HTTP POST → Node.js Backend (Port 3001) → React UI (Polling)

🛠️ Getting Started & How to Run

This project requires 4 separate terminals to run simultaneously.

Prerequisites

Node.js (v18+)

Python (v3.10+)

Arduino IDE

Python libraries: pip install flask flask-cors tensorflow scikit-learn pandas numpy pyserial requests

An Arduino UNO with a soil moisture sensor.

1. Clone the Repository

git clone [https://github.com/SHRAVANKUMAR00/KrishiSense-AI.git](https://github.com/SHRAVANKUMAR00/KrishiSense-AI.git)
cd KrishiSense-AI


2. (Hardware Setup) Program Your Arduino

Open the arduino_serial_bridge.ino file (from the 6_iot_bridge folder) in your Arduino IDE.

Connect your Arduino UNO (wired to the sensor: A0, 5V, GND).

Select Board: Arduino Uno and the correct Port (e.g., COM3).

Click Upload.

Close the Arduino IDE completely to free up the COM port.

3. (Terminal 1) Run the Python ML API

This server hosts the ML models.

cd 4_api_server
python app.py


(Leave this running. It will serve on http://localhost:5000)

4. (Terminal 2) Run the Node.js Backend

This server acts as the main API gateway.

cd 5_mern_app/backend
npm install
node server.js


(Leave this running. It will serve on http://localhost:3001)

5. (Terminal 3) Run the React Frontend

This starts the website.

cd 5_mern_app/frontend
npm install
npm start


(This will open your browser to http://localhost:3000)

6. (Terminal 4) Run the Python IoT Bridge

This is the final script that connects your hardware to your website.

IMPORTANT: You must edit the serial_bridge.py file first.

Change ARDUINO_COM_PORT = 'COM3' to your correct COM port.

Calibrate DRY_VALUE and WET_VALUE based on your sensor's readings.

cd 6_iot_bridge
python serial_bridge.py
