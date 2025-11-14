// src/components/Footer.js
import React from "react";
import { Link } from "react-router-dom";
import {
  FaGithub,
  FaFacebook,
  FaLinkedin,
  FaTelegram,
  FaPhoneAlt,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <div className="footer-content">

        {/* About */}
        <div className="footer-section">
          <h3>KrishiSense AI</h3>

          <p>
            Smart agriculture platform using AI + IoT to improve productivity,
            monitor crops, and support farmers with real-time insights.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/crop">Crop Recommendation</Link></li>
            <li><Link to="/fertilizer">Fertilizer Recommendation</Link></li>
            <li><Link to="/disease">Disease Detection</Link></li>
            <li><Link to="/iot">IoT Irrigation Monitor</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact Us</h3>

          <p><FaPhoneAlt /> 7827072277</p>
          <p><MdEmail /> kingkohli400@gmail.com</p>

          <div className="social-icons">
            <a
              href="https://github.com/SHRAVANKUMAR00/AgriSense-AI"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebook />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://telegram.org"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaTelegram />
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © {currentYear} KrishiSense AI. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
