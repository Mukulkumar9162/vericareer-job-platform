import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import Icon from "../common/Icon/Icon";
import "./FeaturedJobs.css";
export default function JobCard({ job, delay = 0 }) {
  const { saved, toggleSaved } = useApp();
  const isSaved = saved.includes(job.id);
  return (
    <article
      className="job-card reveal"
      style={{ animationDelay: `${delay * 70}ms` }}
    >
      <div className="job-card-top">
        <div className="company-logo">{job.company?.[0]}</div>
        <button
          className={`icon-btn ${isSaved ? "saved" : ""}`}
          onClick={() => toggleSaved(job.id)}
          aria-label={isSaved ? "Remove saved job" : "Save job"}
        >
          <Icon name="bookmark" size={17} />
        </button>
      </div>
      <div className="job-card-tag">
        <span>{job.category}</span>
        {job.featured && <b>Featured</b>}
      </div>
      <h3>{job.title}</h3>
      <p className="job-company">{job.company}</p>
      <div className="job-meta">
        <span>
          <Icon name="pin" size={14} />
          {job.location}
        </span>
        <span>
          <Icon name="briefcase" size={14} />
          {job.workMode}
        </span>
      </div>
      <div className="job-bottom">
        <strong>{job.salary}</strong>
        <Link to={`/jobs/${job.id}`}>
          View role <Icon name="arrowUp" size={15} />
        </Link>
      </div>
    </article>
  );
}
