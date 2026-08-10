import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "../../services/api";
import { useApp } from "../../context/AppContext";
import Icon from "../../components/common/Icon/Icon";
import "./Recruiter.css";

const emptyForm = {
  title: "",
  companyId: "",
  company: "",
  location: "",
  type: "Full-time",
  workMode: "Hybrid",
  salary: "",
  experience: "",
  category: "Engineering",
  description: "",
  skills: "",
  featured: false,
};

export default function Recruiter() {
  const {
    jobs,
    companies,
    applications,
    loading,
    refresh,
    notify,
    pushNotification,
  } = useApp();
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState("jobs");
  const [query, setQuery] = useState("");

  const filteredJobs = useMemo(
    () =>
      jobs.filter((job) => {
        const text =
          `${job.title} ${job.company} ${job.location}`.toLowerCase();
        return !query.trim() || text.includes(query.trim().toLowerCase());
      }),
    [jobs, query]
  );

  const startEdit = (job) => {
    setEditing(job.id);
    setForm({ ...job, skills: (job.skills || []).join(", ") });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const reset = () => {
    setEditing(null);
    setForm(emptyForm);
  };
  const change = (key, value) =>
    setForm((current) => ({ ...current, [key]: value }));

  const submit = async (event) => {
    event.preventDefault();
    if (!form.title.trim() || !form.companyId || !form.location.trim())
      return notify("Add a role title, company and location first.", "neutral");
    setBusy(true);
    try {
      const company = companies.find((item) => item.id === form.companyId);
      const payload = {
        ...form,
        company: company?.name || form.company,
        skills: form.skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        featured: Boolean(form.featured),
        posted: editing ? form.posted : "just now",
      };
      if (editing) await api.jobs.update(editing, payload);
      else await api.jobs.create(payload);
      await refresh();
      notify(
        editing ? "Job updated successfully." : "Job published successfully.",
        "success"
      );
      pushNotification({
        title: editing ? "Job updated" : "New role published",
        text: `${payload.title} is now live in your hiring workspace.`,
        kind: "job",
      });
      reset();
    } catch (error) {
      notify(error.message || "Could not save this job.", "neutral");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (job) => {
    if (!window.confirm(`Delete “${job.title}”?`)) return;
    try {
      await api.jobs.remove(job.id);
      await refresh();
      notify("Job removed from the marketplace.", "neutral");
    } catch (error) {
      notify(error.message || "Could not delete the job.", "neutral");
    }
  };

  const updateApplication = async (application, status) => {
    try {
      await api.applications.update(application.id, { status });
      await refresh();
      notify(`Application moved to ${status}.`, "success");
    } catch (error) {
      notify(error.message || "Could not update application.", "neutral");
    }
  };

  return (
    <div className="page-shell recruiter-page">
      <div className="recruiter-hero">
        <div>
          <span className="section-kicker">Recruiter workspace</span>
          <h1>
            Build a hiring pipeline that feels <span>clear.</span>
          </h1>
          <p>
            Publish roles, keep them fresh, and move candidates through a
            focused application workflow.
          </p>
        </div>
        <div className="recruiter-metrics">
          <div className="metric glass">
            <span>Live roles</span>
            <strong>{jobs.length}</strong>
          </div>
          <div className="metric glass">
            <span>Applicants</span>
            <strong>{applications.length}</strong>
          </div>
          <div className="metric glass">
            <span>Companies</span>
            <strong>{companies.length}</strong>
          </div>
        </div>
      </div>
      <div className="recruiter-tabs glass">
        <button
          className={tab === "jobs" ? "active" : ""}
          onClick={() => setTab("jobs")}
        >
          <Icon name="briefcase" /> Roles
        </button>
        <button
          className={tab === "applications" ? "active" : ""}
          onClick={() => setTab("applications")}
        >
          <Icon name="users" /> Applicants <b>{applications.length}</b>
        </button>
      </div>
      {tab === "jobs" ? (
        <div className="recruiter-grid">
          <motion.form
            className="recruiter-form glass"
            onSubmit={submit}
            layout
          >
            <div className="panel-top">
              <div>
                <span className="section-kicker">
                  {editing ? "Edit role" : "Create role"}
                </span>
                <h2>
                  {editing ? "Refine the opening." : "Publish a new opening."}
                </h2>
              </div>
              {editing && (
                <button type="button" className="ghost-icon" onClick={reset}>
                  <Icon name="x" />
                </button>
              )}
            </div>
            <div className="form-grid">
              <label>
                Role title
                <input
                  value={form.title}
                  onChange={(e) => change("title", e.target.value)}
                  placeholder="Senior Product Designer"
                />
              </label>
              <label>
                Company
                <select
                  value={form.companyId}
                  onChange={(e) => change("companyId", e.target.value)}
                >
                  <option value="">Select company</option>
                  {companies.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Location
                <input
                  value={form.location}
                  onChange={(e) => change("location", e.target.value)}
                  placeholder="Bengaluru, India"
                />
              </label>
              <label>
                Salary
                <input
                  value={form.salary}
                  onChange={(e) => change("salary", e.target.value)}
                  placeholder="₹18–28 LPA"
                />
              </label>
              <label>
                Work mode
                <select
                  value={form.workMode}
                  onChange={(e) => change("workMode", e.target.value)}
                >
                  <option>Remote</option>
                  <option>Hybrid</option>
                  <option>On-site</option>
                </select>
              </label>
              <label>
                Employment
                <select
                  value={form.type}
                  onChange={(e) => change("type", e.target.value)}
                >
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                  <option>Internship</option>
                </select>
              </label>
              <label>
                Experience
                <input
                  value={form.experience}
                  onChange={(e) => change("experience", e.target.value)}
                  placeholder="3–6 years"
                />
              </label>
              <label>
                Category
                <select
                  value={form.category}
                  onChange={(e) => change("category", e.target.value)}
                >
                  <option>Engineering</option>
                  <option>Design</option>
                  <option>Data</option>
                  <option>Marketing</option>
                  <option>Human Resources</option>
                  <option>Operations</option>
                </select>
              </label>
            </div>
            <label>
              Skills
              <input
                value={form.skills}
                onChange={(e) => change("skills", e.target.value)}
                placeholder="React, TypeScript, Figma"
              />
            </label>
            <label>
              Description
              <textarea
                rows="5"
                value={form.description}
                onChange={(e) => change("description", e.target.value)}
                placeholder="Describe the role, impact and expectations."
              />
            </label>
            <label className="check-line">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => change("featured", e.target.checked)}
              />
              <span>Feature this role in the marketplace</span>
            </label>
            <button className="primary-action" disabled={busy}>
              {busy ? "Saving…" : editing ? "Save changes" : "Publish role"}
              <Icon name="arrow" size={16} />
            </button>
          </motion.form>
          <section className="recruiter-list">
            <div className="list-toolbar glass">
              <div>
                <span className="section-kicker">Marketplace</span>
                <h2>Live roles</h2>
              </div>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search roles…"
              />
            </div>
            <div className="role-list">
              {loading ? (
                <div className="loading-state">
                  <span className="spinner" />
                  Loading roles…
                </div>
              ) : (
                filteredJobs.map((job, i) => (
                  <motion.article
                    layout
                    key={job.id}
                    className="role-row glass"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.035 }}
                  >
                    <div className="role-avatar">{job.company?.[0]}</div>
                    <div className="role-copy">
                      <b>{job.title}</b>
                      <span>
                        {job.company} · {job.location}
                      </span>
                      <small>
                        {job.workMode} · {job.salary} · {job.posted}
                      </small>
                    </div>
                    <span className="role-status">
                      <i /> Live
                    </span>
                    <div className="role-actions">
                      <button
                        onClick={() => startEdit(job)}
                        aria-label={`Edit ${job.title}`}
                      >
                        <Icon name="eye" />
                      </button>
                      <button
                        onClick={() => remove(job)}
                        aria-label={`Delete ${job.title}`}
                      >
                        <Icon name="x" />
                      </button>
                    </div>
                  </motion.article>
                ))
              )}
            </div>
          </section>
        </div>
      ) : (
        <section className="applicant-board glass">
          <div className="panel-top">
            <div>
              <span className="section-kicker">Candidate pipeline</span>
              <h2>Move applicants forward.</h2>
            </div>
          </div>
          <div className="applicant-list">
            <AnimatePresence initial={false}>
              {applications.length ? (
                applications
                  .slice()
                  .reverse()
                  .map((app) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="applicant-row"
                      key={app.id}
                    >
                      <div className="applicant-avatar">
                        {app.candidate?.[0]?.toUpperCase() || "C"}
                      </div>
                      <div>
                        <b>{app.candidate || "Candidate"}</b>
                        <span>
                          {app.jobTitle} · {app.company}
                        </span>
                      </div>
                      <select
                        value={app.status || "Applied"}
                        onChange={(e) => updateApplication(app, e.target.value)}
                      >
                        <option>Applied</option>
                        <option>Reviewing</option>
                        <option>Interview</option>
                        <option>Offer</option>
                        <option>Rejected</option>
                      </select>
                    </motion.div>
                  ))
              ) : (
                <div className="empty">
                  No applications yet. Once candidates apply, they will appear
                  here.
                </div>
              )}
            </AnimatePresence>
          </div>
        </section>
      )}
    </div>
  );
}
