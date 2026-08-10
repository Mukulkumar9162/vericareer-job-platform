import React from "react";
import { motion } from "framer-motion";
import { FaShieldAlt, FaBolt, FaHeart, FaChartLine } from "react-icons/fa";
import "./WhyChooseUs.css";
const items = [
  [
    "Verified by design",
    "Every listing is structured to make the employer, role and expectations clearer.",
    FaShieldAlt,
  ],
  [
    "Faster decisions",
    "Search, filters and role details are designed to reduce noise and comparison time.",
    FaBolt,
  ],
  [
    "Candidate-first",
    "Save roles, track applications and keep your career search in one workspace.",
    FaHeart,
  ],
  [
    "Built for momentum",
    "Your dashboard turns scattered applications into a simple, visible pipeline.",
    FaChartLine,
  ],
];
export default function WhyChooseUs() {
  return (
    <section className="why-section">
      <div className="container why-grid">
        <motion.div
          className="why-copy"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-kicker">Why VeriCareer</span>
          <h2>A calmer way to find work that actually fits.</h2>
          <p>
            VeriCareer combines verified opportunities, useful context and a
            focused candidate workspace into one premium experience.
          </p>
        </motion.div>
        <div className="why-cards">
          {items.map(([t, d, I], i) => (
            <motion.article
              className="why-card"
              key={t}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="why-icon">
                <I />
              </div>
              <h3>{t}</h3>
              <p>{d}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
