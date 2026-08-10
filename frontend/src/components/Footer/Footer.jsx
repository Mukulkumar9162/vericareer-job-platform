import React from "react";
import "./Footer.css";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaArrowRight,
} from "react-icons/fa";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-grid"></div>
      <div className="footer-blur blur-left"></div>
      <div className="footer-blur blur-right"></div>
      <div className="footer-container">
        <motion.div
          className="footer-content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="footer-brand">
            <div className="footer-logo">VC</div>
            <h2>VeriCareer</h2>
            <p>
              India's trusted AI-powered hiring platform connecting talented
              professionals with verified companies.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="#" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>
              <a href="#" aria-label="GitHub">
                <FaGithub />
              </a>
            </div>
          </div>
          <div className="footer-links">
            <h3>Product</h3>
            <Link to="/jobs">Find Jobs</Link>
            <Link to="/companies">Companies</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/saved-jobs">Saved Jobs</Link>
            <Link to="/profile">Profile</Link>
          </div>
          <div className="footer-links">
            <h3>Resources</h3>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/register">Get Started</Link>
            <Link to="/login">Sign In</Link>
          </div>
          <div className="footer-newsletter">
            <h3>Stay Updated</h3>
            <p>Weekly hiring updates directly in your inbox.</p>
            <div className="footer-input">
              <input
                type="email"
                placeholder="Email Address"
                aria-label="Email Address"
              />
              <button aria-label="Subscribe">
                <FaArrowRight />
              </button>
            </div>
          </div>
        </motion.div>
        <div className="footer-bottom">
          <p>© {year} VeriCareer. All rights reserved.</p>
          <span>Designed with ❤️ for Modern Professionals</span>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
