import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "../../context/AppContext";
import SearchBar from "../../components/SearchBar/SearchBar";
import JobCard from "../../components/FeaturedJobs/JobCard";
import Icon from "../../components/common/Icon/Icon";
import "./Jobs.css";

export default function Jobs() {
  const [params, setParams] = useSearchParams();
  const { jobs, loading } = useApp();
  const [query, setQuery] = useState(params.get("q") || "");
  const [location, setLocation] = useState(params.get("location") || "");
  const [category, setCategory] = useState("");
  const [mode, setMode] = useState("");
  const [sort, setSort] = useState("latest");
  const [page, setPage] = useState(1);
  const perPage = 6;
  const categories = [...new Set(jobs.map((j) => j.category))];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase(),
      l = location.trim().toLowerCase();
    const out = jobs.filter((j) => {
      const text = `${j.title} ${j.company} ${(j.skills || []).join(
        " "
      )}`.toLowerCase();
      return (
        (!q || text.includes(q)) &&
        (!l || j.location.toLowerCase().includes(l)) &&
        (!category || j.category === category) &&
        (!mode || j.workMode === mode)
      );
    });
    return out.sort((a, b) =>
      sort === "title"
        ? a.title.localeCompare(b.title)
        : sort === "salary"
        ? b.salary.localeCompare(a.salary, undefined, { numeric: true })
        : a.posted.localeCompare(b.posted)
    );
  }, [jobs, query, location, category, mode, sort]);

  useEffect(() => {
    setPage(1);
    setParams(
      (prev) => {
        if (query) prev.set("q", query);
        else prev.delete("q");
        if (location) prev.set("location", location);
        else prev.delete("location");
        return prev;
      },
      { replace: true }
    );
  }, [query, location, setParams]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const visible = filtered.slice((page - 1) * perPage, page * perPage);
  const reset = () => {
    setQuery("");
    setLocation("");
    setCategory("");
    setMode("");
    setSort("latest");
    setPage(1);
    setParams({});
  };
  return (
    <div className="page-shell jobs-page-shell">
      <div className="jobs-page-head reveal">
        <span className="section-kicker">Career marketplace</span>
        <h1>
          Explore <span>verified work.</span>
        </h1>
        <p>
          Search high-signal roles from trusted companies, then compare the
          details that matter.
        </p>
      </div>
      <SearchBar
        query={query}
        setQuery={setQuery}
        location={location}
        setLocation={setLocation}
      />
      <div className="filter-row glass">
        <div className="filter-title">
          <Icon name="filter" /> Filters
        </div>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select value={mode} onChange={(e) => setMode(e.target.value)}>
          <option value="">Any work mode</option>
          <option>Remote</option>
          <option>Hybrid</option>
          <option>On-site</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="latest">Sort: Latest</option>
          <option value="salary">Sort: Salary</option>
          <option value="title">Sort: A–Z</option>
        </select>
        <button className="filter-reset" onClick={reset}>
          <Icon name="refresh" size={15} /> Reset
        </button>
      </div>
      <div className="results-line">
        <span>
          <b>{filtered.length}</b> roles found
        </span>
        <span>
          <Icon name="shield" size={13} /> Verified listings
        </span>
      </div>
      {loading ? (
        <div className="loading-state">
          <span className="spinner" />
          Loading opportunities…
        </div>
      ) : filtered.length ? (
        <>
          <motion.div layout className="jobs-grid">
            {visible.map((job, i) => (
              <motion.div
                layout
                key={job.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, delay: i * 0.045 }}
              >
                <JobCard job={job} delay={0} />
              </motion.div>
            ))}
          </motion.div>
          <AnimatePresence mode="wait">
            <motion.div
              className="pagination"
              key={page}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
              >
                Previous
              </button>
              <div>
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    className={page === i + 1 ? "active" : ""}
                    onClick={() => setPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </button>
            </motion.div>
          </AnimatePresence>
        </>
      ) : (
        <div className="empty">
          <strong>No roles matched those filters.</strong>
          <p>Try a broader search or clear one of the filters.</p>
          <button className="filter-reset" onClick={reset}>
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
