import React, { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useApp } from "../../context/AppContext";
import { api } from "../../services/api";
import Icon from "../../components/common/Icon/Icon";
import "./JobDetails.css";

export default function JobDetails() {
  const { id } = useParams();
  const {
    jobs,
    saved,
    toggleSaved,
    user,
    applications,
    notify,
    refresh,
    pushNotification,
  } = useApp();
  const job = jobs.find((x) => x.id === id);
  const [submitting, setSubmitting] = useState(false);
  const alreadyApplied = useMemo(
    () =>
      applications.some(
        (a) =>
          a.jobId === id && a.candidate === (user?.name || "Guest candidate")
      ),
    [applications, id, user]
  );
  if (!job)
    return (
      <div className="page-shell">
        <Link className="back-link" to="/jobs">
          ← Back to jobs
        </Link>
        <div className="empty">Job not found.</div>
      </div>
    );
  const apply = async () => {
    if (alreadyApplied) {
      notify("You have already applied to this role.", "neutral");
      return;
    }
    setSubmitting(true);
    try {
      await api.applications.create({
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        candidate: user?.name || "Guest candidate",
        email: user?.email || "guest@example.com",
        status: "Applied",
        appliedAt: new Date().toISOString(),
      });
      await refresh();
      pushNotification({
        title: "Application submitted",
        text: `${job.title} at ${job.company} is now in your pipeline.`,
        kind: "job",
      });
      notify(
        "Application sent — the company can now review your profile.",
        "success"
      );
    } catch (e) {
      notify(e.message || "Could not submit application.", "neutral");
    } finally {
      setSubmitting(false);
    }
  };
  const isSaved = saved.includes(job.id);
  return (
    <div className="page-shell detail">
      <Link className="back-link" to="/jobs">
        ← Back to jobs
      </Link>
      <div className="detail-grid">
        <motion.article
          className="detail-main glass reveal"
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="detail-head">
            <div className="detail-logo">{job.company[0]}</div>
            <div>
              <span className="job-card-tag">
                <span>{job.category}</span>
                {job.featured && <b>Featured</b>}
              </span>
              <h1>{job.title}</h1>
              <p>{job.company}</p>
            </div>
          </div>
          <div className="detail-meta">
            <span>
              <Icon name="pin" /> {job.location}
            </span>
            <span>
              <Icon name="briefcase" /> {job.workMode}
            </span>
            <span>
              <Icon name="clock" /> {job.experience}
            </span>
          </div>
          <div className="detail-divider" />
          <h2>About the role</h2>
          <p className="detail-copy">{job.description}</p>
          <h2>What you'll work with</h2>
          <div className="skill-list">
            {job.skills.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <h2>Why this role stands out</h2>
          <div className="role-points">
            <span>
              <Icon name="shield" /> Verified employer
            </span>
            <span>
              <Icon name="check" /> Clear role expectations
            </span>
            <span>
              <Icon name="heart" /> Candidate-first application flow
            </span>
          </div>
        </motion.article>
        <motion.aside
          className="apply-card glass reveal"
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
        >
          <span className="section-kicker">Compensation</span>
          <strong>{job.salary}</strong>
          <span className="apply-muted">
            {job.type} · {job.workMode}
          </span>
          <button
            className="primary-action"
            onClick={apply}
            disabled={submitting || alreadyApplied}
          >
            {submitting
              ? "Sending…"
              : alreadyApplied
              ? "Application sent"
              : "Apply now"}{" "}
            <Icon name="arrow" size={16} />
          </button>
          <button
            className="secondary-action"
            onClick={() => toggleSaved(job.id)}
          >
            <Icon name="bookmark" size={16} />
            {isSaved ? "Saved to shortlist" : "Save job"}
          </button>
          <div className="trust-list">
            <span>
              <Icon name="shield" /> Verified company
            </span>
            <span>
              <Icon name="check" /> Listing checked
            </span>
            <span>
              <Icon name="send" /> Direct application
            </span>
          </div>
        </motion.aside>
      </div>
    </div>
  );
}
