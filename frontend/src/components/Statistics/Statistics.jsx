import React from "react";
import { motion } from "framer-motion";
import { FaBriefcase, FaBuilding, FaUsers, FaChartLine } from "react-icons/fa";
import "./Statistics.css";
const stats = [
  ["50K+", "Active Jobs", FaBriefcase],
  ["10K+", "Verified Companies", FaBuilding],
  ["1M+", "Professionals", FaUsers],
  ["95%", "Placement Success", FaChartLine],
];
export default function Statistics() {
  return (
    <section className="statistics">
      <div className="container">
        <div className="statistics-grid">
          {stats.map(([n, l, I], i) => (
            <motion.div
              key={l}
              className="statistics-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="statistics-icon">
                <I />
              </div>
              <strong>{n}</strong>
              <span>{l}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
