import React from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBookmark,
  FaCheckCircle,
  FaStar,
  FaMapMarkerAlt,
  FaUsers,
  FaBriefcase,
  FaBolt,
  FaCrown,
} from "react-icons/fa";

function CompanyCard({ company }) {
  const Logo = company.logo;
  const link = company.link || `/companies/${company.id}`;
  return (
    <article className="company-card">
      {company.topEmployer && (
        <div className="top-employer">
          <FaCrown />
          <span>Top Employer</span>
        </div>
      )}
      <div className="company-header">
        <div className="verified-tag">
          <FaCheckCircle />
          <span>Verified</span>
        </div>
        <button
          type="button"
          className="save-company"
          aria-label={`Save ${company.name}`}
        >
          <FaBookmark />
        </button>
      </div>
      <div className="company-logo-box">
        <div className="company-logo">
          {typeof Logo === "function" ? (
            <Logo />
          ) : (
            <span>{Logo || company.name?.[0]}</span>
          )}
        </div>
      </div>
      <h3 className="company-name">{company.name}</h3>
      <div className="company-rating">
        <FaStar />
        <span>{company.rating}</span>
      </div>
      <div className="company-details">
        <div className="detail">
          <FaMapMarkerAlt />
          <span>{company.location}</span>
        </div>
        <div className="detail">
          <FaUsers />
          <span>{company.employees}</span>
        </div>
        <div className="detail">
          <FaBriefcase />
          <span>{company.jobs || `${company.openJobs || 0} Open Jobs`}</span>
        </div>
      </div>
      <div className="growth-chip">
        <FaBolt />
        <span>{company.growth || "Actively hiring"}</span>
      </div>
      <div className="recruiter-status">
        <span className="live-dot"></span>
        <span>{company.recruiter || "Recruiters online"}</span>
      </div>
      <div className="company-footer">
        <Link to={link} className="company-btn">
          Explore Company <FaArrowRight />
        </Link>
      </div>
    </article>
  );
}
export default CompanyCard;
