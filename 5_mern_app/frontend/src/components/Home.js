// src/components/Home.js
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import farmerImage from "../assets/farmer-hal-bel.png";

function Home() {
  return (
    <div className="home-wrapper">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>KrishiSense AI</h1>

          <p>
            Empowering farmers with AI-driven crop prediction, fertilizer guidance,
            and real-time smart irrigation insights.
          </p>

          <Link to="/crop" className="hero-btn">Get Started</Link>
        </div>

        <div className="hero-image">
          <img
            src={farmerImage}
            alt="Farmer using hal with bullocks"
          />
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features-section">
        <h2 className="feature-title">Our Smart Features</h2>

        <div className="features-grid">

          <Link to="/crop" className="feature-card">
            <span className="icon">🌾</span>
            <h3>Crop Recommendation</h3>
            <p>Get the best crop suggestion based on soil, weather & nutrients.</p>
          </Link>

          <Link to="/fertilizer" className="feature-card">
            <span className="icon">🌿</span>
            <h3>Fertilizer Recommendation</h3>
            <p>AI-based fertilizer suggestions to maximize yield & soil health.</p>
          </Link>

          <Link to="/disease" className="feature-card">
            <span className="icon">🍂</span>
            <h3>Disease Detection</h3>
            <p>Upload crop images to detect diseases instantly.</p>
          </Link>

          <Link to="/iot" className="feature-card">
            <span className="icon">💧</span>
            <h3>Smart Irrigation</h3>
            <p>Real-time soil moisture & automated irrigation insights.</p>
          </Link>

        </div>
      </section>
    </div>
  );
}

export default Home;
