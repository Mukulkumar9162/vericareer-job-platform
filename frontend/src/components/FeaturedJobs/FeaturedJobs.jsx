import React from "react";
import { Link } from "react-router-dom";
import JobCard from "./JobCard";
import { useApp } from "../../context/AppContext";
import "./FeaturedJobs.css";
export default function FeaturedJobs() {
  const { jobs, loading } = useApp();
  return (
    <section className="section">
      <div className="section-head">
        <div>
          <span className="section-kicker">Handpicked for you</span>
          <h2>Roles worth a closer look.</h2>
          <p>
            Fresh, verified opportunities with enough context to make a
            confident decision.
          </p>
        </div>
        <Link to="/jobs" className="text-link">
          View all jobs <span>→</span>
        </Link>
      </div>
      {loading ? (
        <div className="skeleton-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <div className="skeleton-card" key={i} />
          ))}
        </div>
      ) : (
        <div className="jobs-grid">
          {jobs
            .filter((j) => j.featured)
            .slice(0, 6)
            .map((j, i) => (
              <JobCard key={j.id} job={j} delay={i} />
            ))}
        </div>
      )}
    </section>
  );
}
