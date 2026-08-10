import React from "react";
import "./SavedJobs.css";
import { Link } from "react-router-dom";
import JobCard from "../../components/FeaturedJobs/JobCard";
import { useApp } from "../../context/AppContext";
export default function SavedJobs() {
  const { jobs, saved, loading } = useApp();
  const list = jobs.filter((j) => saved.includes(j.id));
  return (
    <div className="page-shell saved-page">
      <div className="jobs-page-head reveal">
        <span className="section-kicker">Your shortlist</span>
        <h1>
          Saved <span>jobs.</span>
        </h1>
        <p>Keep the roles that caught your attention close by.</p>
      </div>
      {loading ? (
        <div className="loading-state">
          <span className="spinner" />
          Loading shortlist…
        </div>
      ) : list.length ? (
        <div className="jobs-grid">
          {list.map((j, i) => (
            <JobCard key={j.id} job={j} delay={i} />
          ))}
        </div>
      ) : (
        <div className="empty">
          No saved roles yet.{" "}
          <Link className="text-link" to="/jobs">
            Explore jobs →
          </Link>
        </div>
      )}
    </div>
  );
}
