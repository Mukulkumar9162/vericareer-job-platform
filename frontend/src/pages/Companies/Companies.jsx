import React, { useMemo, useState } from "react";
import { useApp } from "../../context/AppContext";
import CompanyCard from "../../components/TopCompanies/CompanyCard";
import Icon from "../../components/common/Icon/Icon";
import "./Companies.css";
import "../../components/TopCompanies/TopCompanies.css";
export default function Companies() {
  const { companies, loading } = useApp();
  const [q, setQ] = useState("");
  const list = useMemo(
    () =>
      companies.filter((c) =>
        `${c.name} ${c.industry} ${c.location}`
          .toLowerCase()
          .includes(q.toLowerCase())
      ),
    [companies, q]
  );
  return (
    <div className="page-shell">
      <div className="jobs-page-head reveal">
        <span className="section-kicker">Trusted employers</span>
        <h1>
          Meet the <span>teams.</span>
        </h1>
        <p>
          See who is hiring, what they build and where the opportunities are
          before you apply.
        </p>
      </div>
      <div className="company-search glass">
        <Icon name="search" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search companies, industries or cities..."
        />
        <span>{list.length} companies</span>
      </div>
      {loading ? (
        <div className="loading-state">
          <span className="spinner" />
          Loading companies…
        </div>
      ) : list.length ? (
        <div className="companies-grid">
          {list.map((c, i) => (
            <CompanyCard key={c.id} company={c} delay={i % 8} />
          ))}
        </div>
      ) : (
        <div className="empty">No companies matched your search.</div>
      )}
    </div>
  );
}
