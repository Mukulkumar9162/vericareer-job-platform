import React from "react";
import { Link, useParams } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import JobCard from "../../components/FeaturedJobs/JobCard";
import Icon from "../../components/common/Icon/Icon";
import "./Companies.css";
import "../../components/TopCompanies/TopCompanies.css";
import "../../components/FeaturedJobs/FeaturedJobs.css";
export default function CompanyDetails() {
  const { id } = useParams();
  const { companies, jobs, loading } = useApp();
  const company = companies.find((c) => c.id === id);
  if (loading)
    return (
      <div className="page-shell loading-state">
        <span className="spinner" />
        Loading company…
      </div>
    );
  if (!company)
    return (
      <div className="page-shell">
        <Link className="back-link" to="/companies">
          ← Back to companies
        </Link>
        <div className="empty">Company not found.</div>
      </div>
    );
  const open = jobs.filter((j) => j.companyId === company.id);
  return (
    <div className="page-shell company-detail">
      <Link className="back-link" to="/companies">
        ← Back to companies
      </Link>
      <section className="company-detail-hero glass reveal">
        <div className="company-big-logo">{company.logo}</div>
        <div>
          <span className="section-kicker">Verified employer</span>
          <h1>{company.name}</h1>
          <p>{company.industry}</p>
          <div className="company-meta-line">
            <span>
              <Icon name="pin" size={14} /> {company.location}
            </span>
            <span>
              <Icon name="users" size={14} /> {company.employees} employees
            </span>
            <span>
              <Icon name="star" size={14} /> {company.rating}/5
            </span>
          </div>
        </div>
      </section>
      <div className="company-detail-grid">
        <article>
          <h2>About {company.name}</h2>
          <p>{company.about}</p>
          <h2>Open positions</h2>
          {open.length ? (
            <div className="jobs-grid">
              {open.map((job, i) => (
                <JobCard key={job.id} job={job} delay={i} />
              ))}
            </div>
          ) : (
            <div className="empty">No open positions right now.</div>
          )}
        </article>
        <aside className="company-facts">
          <div className="company-fact">
            <Icon name="briefcase" />
            <b>{company.openJobs}</b>
            <span>Open jobs</span>
          </div>
          <div className="company-fact">
            <Icon name="star" />
            <b>{company.rating}/5</b>
            <span>Company rating</span>
          </div>
          <div className="company-fact">
            <Icon name="users" />
            <b>{company.employees}</b>
            <span>Team size</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
