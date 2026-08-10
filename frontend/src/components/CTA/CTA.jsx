import React from "react";
import "./CTA.css";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";

function CTA() {
  return (
    <section className="cta">
      <div className="cta-card">
        <span className="cta-tag">🚀 START YOUR CAREER</span>
        <h2>
          Land Your Dream Job
          <br />
          With VeriCareer
        </h2>
        <p>
          Join thousands of professionals discovering verified jobs, top
          companies and exciting career opportunities.
        </p>
        <div className="cta-stats">
          <div>
            <FaCheckCircle />
            <span>50K+ Jobs</span>
          </div>
          <div>
            <FaCheckCircle />
            <span>10K+ Companies</span>
          </div>
          <div>
            <FaCheckCircle />
            <span>1M+ Users</span>
          </div>
        </div>
        <div className="cta-buttons">
          <Link className="cta-primary" to="/register">
            Get Started <FaArrowRight />
          </Link>
          <Link className="cta-secondary" to="/jobs">
            Browse Jobs
          </Link>
        </div>
      </div>
    </section>
  );
}
export default CTA;
