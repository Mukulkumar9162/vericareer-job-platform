import React from "react";
import "./AppliedJobs.css";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
export default function AppliedJobs() {
  const { applications, loading, user } = useApp();
  const mine = applications.filter((a) => !user || a.candidate === user.name);
  return (
    <div className="page-shell applied-page">
      <div className="jobs-page-head reveal">
        <span className="section-kicker">Application tracker</span>
        <h1>
          Your <span>pipeline.</span>
        </h1>
        <p>One place to see what you applied to and what is moving.</p>
      </div>
      {loading ? (
        <div className="loading-state">
          <span className="spinner" />
          Loading applications…
        </div>
      ) : mine.length ? (
        <div className="application-table glass">
          {mine
            .slice()
            .reverse()
            .map((a) => (
              <div className="application-row" key={a.id}>
                <div>
                  <b>{a.jobTitle}</b>
                  <span>
                    {a.company} · {new Date(a.appliedAt).toLocaleDateString()}
                  </span>
                </div>
                <strong>{a.status}</strong>
              </div>
            ))}
        </div>
      ) : (
        <div className="empty">
          No applications yet.{" "}
          <Link className="text-link" to="/jobs">
            Find your next role →
          </Link>
        </div>
      )}
    </div>
  );
}
