// src/App.js
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import Home from './components/Home';
import CropRecommend from './components/CropRecommend';
import FertilizerRecommend from './components/FertilizerRecommend';
import DiseaseDetect from './components/DiseaseDetect';
import IotDashboard from './components/IotDashboard';

import Header from './components/Header';   
import Footer from './components/Footer';

import './App.css';
import './components/Footer.css';

function App() {
  return (
    <Router>

      {/* 🌄 Global Background Wrapper */}
      <div 
        className="App"
        style={{
          backgroundImage: "url('/sunrise-bg.png')",  // public folder image
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
          minHeight: "100vh",
        }}
      >

        {/* NAVBAR */}
        <Header />

        {/* MAIN CONTENT AREA */}
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/crop" element={<CropRecommend />} />
            <Route path="/fertilizer" element={<FertilizerRecommend />} />
            <Route path="/disease" element={<DiseaseDetect />} />
            <Route path="/iot" element={<IotDashboard />} />
          </Routes>
        </div>

        {/* FOOTER */}
        <Footer />

      </div>
    </Router>
  );
}

export default App;
