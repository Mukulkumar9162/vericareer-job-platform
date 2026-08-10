import React from "react";
import { Link } from "react-router-dom";
import { FaShieldAlt, FaUsers, FaRocket } from "react-icons/fa";
import "./About.css";
const items = [
  [
    "Trust first",
    "Verified-company context is at the heart of every search experience.",
    FaShieldAlt,
  ],
  [
    "Candidate focused",
    "Shortlists, applications and profile tools keep the experience centred on the professional.",
    FaUsers,
  ],
  [
    "Built to move",
    "Fast search, useful filters and focused role pages help candidates act with confidence.",
    FaRocket,
  ],
];
export default function About() {
  return (
    <div className="page-shell about-page">
      <section className="about-hero">
        <span className="section-kicker">About VeriCareer</span>
        <h1>
          A modern career platform designed around <span>clarity.</span>
        </h1>
        <p>
          VeriCareer brings verified opportunities, useful employer context and
          a focused candidate workspace into one premium experience.
        </p>
        <Link to="/jobs">Explore verified jobs →</Link>
      </section>
      <section className="about-cards">
        {items.map(([t, d, I]) => (
          <article className="about-card" key={t}>
            <div>
              <I />
            </div>
            <h2>{t}</h2>
            <p>{d}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
