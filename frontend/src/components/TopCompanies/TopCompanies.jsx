import React from "react";
import "./TopCompanies.css";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import topCompaniesData from "./topCompaniesData";
import CompanyCard from "./CompanyCard";

function TopCompanies() {
  return (
    <section className="top-companies">
      {/* Background */}

      <div className="companies-bg-grid"></div>

      <div className="companies-blur blur-one"></div>

      <div className="companies-blur blur-two"></div>

      <div className="companies-container">
        {/* ================= HEADER ================= */}

        <motion.div
          className="companies-header"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="companies-badge">{topCompaniesData.badge}</span>

          <h2 className="companies-title">
            {topCompaniesData.title.normal1}

            <span className="gradient-text">
              {" "}
              {topCompaniesData.title.gradient}
            </span>
          </h2>

          <p className="companies-description">
            {topCompaniesData.description}
          </p>
        </motion.div>

        {/* ================= GRID ================= */}

        <div className="companies-grid">
          {topCompaniesData.companies.map((company, index) => (
            <motion.div
              key={company.id}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
            >
              <CompanyCard company={company} />
            </motion.div>
          ))}
        </div>

        {/* ================= FOOTER ================= */}

        <motion.div
          className="companies-bottom"
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
        >
          <Link to="/companies" className="companies-button">
            Explore All Companies
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default TopCompanies;
