import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useApp } from "../../context/AppContext";
import Icon from "../../components/common/Icon/Icon";
import "./Dashboard.css";

export default function Dashboard() {
  const { jobs, saved, applications, companies, user, loading, notifications } =
    useApp();
  const mine = applications.filter(
    (a) => a.candidate === (user?.name || "Guest candidate")
  );
  const statusCount = useMemo(
    () =>
      ["Applied", "Reviewing", "Interview", "Offer"].map((status) => ({
        status,
        count: mine.filter(
          (a) => (a.status || "Applied").toLowerCase() === status.toLowerCase()
        ).length,
      })),
    [mine]
  );
  const cards = [
    ["briefcase", jobs.length, "Available jobs", "Live marketplace"],
    ["bookmark", saved.length, "Saved jobs", "Your shortlist"],
    ["send", mine.length, "Applications", "Your pipeline"],
    ["building", companies.length, "Companies", "Trusted teams"],
  ];
  const profile = user?.resume ? 90 : 72;
  return (
    <div className="page-shell dashboard">
      <div className="dashboard-head">
        <div>
          <span className="section-kicker">Your workspace</span>
          <h1>
            Good to see you, <span>{user?.name || "Candidate"}.</span>
          </h1>
          <p>Everything you need to keep your search focused and moving.</p>
        </div>
        <Link className="dash-primary" to="/jobs">
          Find jobs <Icon name="arrow" size={15} />
        </Link>
      </div>
      <div className="dash-cards">
        {cards.map(([icon, n, label, sub], i) => (
          <motion.div
            whileHover={{ y: -6 }}
            className="dash-card glass reveal"
            style={{ animationDelay: `${i * 80}ms` }}
            key={label}
          >
            <div className="dash-icon">
              <Icon name={icon} />
            </div>
            <strong>{loading ? "—" : n}</strong>
            <b>{label}</b>
            <span>{sub}</span>
          </motion.div>
        ))}
      </div>
      <div className="dashboard-panels">
        <section className="dash-panel glass">
          <div className="panel-top">
            <div>
              <span className="section-kicker">Profile signal</span>
              <h2>Recruiter readiness</h2>
            </div>
            <strong>{profile}%</strong>
          </div>
          <div className="readiness-track">
            <span style={{ width: `${profile}%` }} />
          </div>
          <p>
            {profile === 90
              ? "Your resume is attached. Add a stronger headline and recent skills to push this even further."
              : "Add a resume to unlock a stronger recruiter-ready profile."}
          </p>
          <Link className="panel-link" to="/profile">
            Improve profile <Icon name="arrow" size={14} />
          </Link>
        </section>
        <section className="dash-panel glass">
          <div className="panel-top">
            <div>
              <span className="section-kicker">Application pipeline</span>
              <h2>Keep momentum.</h2>
            </div>
            <span className="live-chip">
              <i /> Live
            </span>
          </div>
          <div className="pipeline">
            {statusCount.map((item, i) => (
              <div className="pipeline-step" key={item.status}>
                <div className="pipeline-bar">
                  <motion.span
                    initial={{ width: 0 }}
                    animate={{
                      width: `${Math.max(
                        8,
                        item.count ? item.count * 18 : 5
                      )}%`,
                    }}
                    transition={{ duration: 0.7, delay: i * 0.08 }}
                  />
                </div>
                <div>
                  <b>{item.count}</b>
                  <span>{item.status}</span>
                </div>
              </div>
            ))}
          </div>
          <Link className="panel-link" to="/applied-jobs">
            View applications <Icon name="arrow" size={14} />
          </Link>
        </section>
      </div>
      <div className="dashboard-panels lower">
        <section className="dash-panel glass">
          <span className="section-kicker">Shortcuts</span>
          <h2>Keep moving.</h2>
          <Link to="/jobs">
            Search verified jobs <Icon name="arrow" size={14} />
          </Link>
          <Link to="/companies">
            Explore companies <Icon name="arrow" size={14} />
          </Link>
          <Link to="/saved-jobs">
            Review saved jobs <Icon name="arrow" size={14} />
          </Link>
          <Link to="/recruiter">
            Open Recruiter Studio <Icon name="arrow" size={14} />
          </Link>
        </section>
        <section className="dash-panel glass">
          <div className="panel-top">
            <div>
              <span className="section-kicker">Activity</span>
              <h2>Recent signals</h2>
            </div>
            <span className="activity-count">
              {notifications.filter((n) => !n.read).length} unread
            </span>
          </div>
          {mine.length ? (
            mine
              .slice(-4)
              .reverse()
              .map((a) => (
                <div className="application-row" key={a.id}>
                  <div>
                    <b>{a.jobTitle}</b>
                    <span>{a.company}</span>
                  </div>
                  <strong>{a.status}</strong>
                </div>
              ))
          ) : (
            <div className="empty compact">
              No applications yet.{" "}
              <Link to="/jobs">Find your first role →</Link>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
