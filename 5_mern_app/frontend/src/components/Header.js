// src/components/Header.js
import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <nav className="main-navbar">

      {/* Logo + Title */}
      <div className="navbar-left">
        <span className="navbar-icon">🌱</span>
        <h3 className="navbar-title">KrishiSense</h3>
      </div>

      {/* Navigation Links */}
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/crop">Crop</Link>
        <Link to="/fertilizer">Fertilizer</Link>
        <Link to="/disease">Disease</Link>
        <Link to="/iot">Irrigation</Link>
      </div>

    </nav>
  );
}

export default Header;
