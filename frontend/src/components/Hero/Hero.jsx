import React from "react";
import "./Hero.css";
import "./HeroAnimation.css";
import "./HeroResponsive.css";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import heroData from "./heroData";

function Hero() {
  const ArrowIcon = heroData.primaryButton.icon;

  return (
    <section className="hero">
      {/* ===============================
              BACKGROUND EFFECTS
      =============================== */}

      <div className="hero-blur blur-1"></div>

      <div className="hero-blur blur-2"></div>

      <div className="hero-blur blur-3"></div>

      <div className="hero-grid"></div>

      <div className="hero-container">
        {/* ===============================
              LEFT SECTION
      =============================== */}

        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}

          <div className="hero-badge">
            <span className="badge-dot"></span>

            <span>{heroData.badge}</span>
          </div>

          {/* Heading */}

          <h1 className="hero-title">
            {heroData.title.normal1}

            <span className="gradient-text">{heroData.title.gradient}</span>

            <br />

            {heroData.title.normal2}
          </h1>

          {/* Description */}

          <p className="hero-description">{heroData.description}</p>

          {/* Features */}

          <div className="hero-features">
            {heroData.features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div key={index} className="feature-item">
                  <div className="feature-icon">
                    <Icon />
                  </div>

                  <span>{feature.title}</span>
                </div>
              );
            })}
          </div>

          {/* Buttons */}

          <div className="hero-buttons">
            <Link to={heroData.primaryButton.link} className="primary-btn">
              <span>{heroData.primaryButton.text}</span>

              <ArrowIcon />
            </Link>

            <Link to={heroData.secondaryButton.link} className="secondary-btn">
              {heroData.secondaryButton.text}
            </Link>
          </div>
          {/* ===============================
                STATS
        =============================== */}

          <div className="hero-stats">
            {heroData.stats.map((item, index) => {
              const StatIcon = item.icon;

              return (
                <motion.div
                  key={index}
                  className="stat-card"
                  whileHover={{
                    y: -8,
                    scale: 1.03,
                  }}
                >
                  <div className="stat-icon">
                    <StatIcon />
                  </div>

                  <div className="stat-content">
                    <h3>{item.value}</h3>

                    <p>{item.label}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* ===============================
              RIGHT SECTION
      =============================== */}

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-image-wrapper">
            <img
              src={heroData.image}
              alt="VeriCareer Hero"
              className="hero-image"
            />

            {/* Floating Cards */}

            {heroData.floatingCards.map((card, index) => (
              <motion.div
                key={index}
                className={`floating-card card-${index + 1}`}
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: index * 0.5,
                }}
              >
                <div className="floating-dot"></div>

                <span>{card.title}</span>
              </motion.div>
            ))}

            {/* Premium Glass Dashboard */}

            <motion.div
              className="glass-card"
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
            >
              <div className="glass-top">
                <div className="glass-avatar"></div>

                <div>
                  <h4>{heroData.dashboard.title}</h4>

                  <span>{heroData.dashboard.subtitle}</span>
                </div>
              </div>

              <div className="glass-progress">
                <div className="progress-bar"></div>
              </div>

              <div className="glass-footer">
                <strong>{heroData.dashboard.percentage}</strong>

                <span>{heroData.dashboard.status}</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
