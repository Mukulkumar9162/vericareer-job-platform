import React from "react";
import { motion } from "framer-motion";
import "./Testimonials.css";
const data = [
  [
    "A",
    "Aarav Mehta",
    "Frontend Engineer",
    "The job context is much cleaner than the usual portals. I can actually compare roles without opening ten tabs.",
  ],
  [
    "S",
    "Sana Khan",
    "Product Designer",
    "The saved jobs and application flow made my search feel organised instead of chaotic.",
  ],
  [
    "R",
    "Rohan Sharma",
    "Data Analyst",
    "I found the interface surprisingly calm. The verified-company focus is a genuinely useful filter.",
  ],
];
export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-kicker">Candidate stories</span>
            <h2>Built for confident moves.</h2>
            <p>
              Realistic feedback from the people the product is designed to
              serve.
            </p>
          </div>
        </div>
        <div className="testimonials-grid">
          {data.map(([a, n, r, q], i) => (
            <motion.article
              className="testimonial-card"
              key={n}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="testimonial-stars">★★★★★</div>
              <p>“{q}”</p>
              <div className="testimonial-person">
                <div className="testimonial-avatar">{a}</div>
                <div>
                  <strong>{n}</strong>
                  <span>{r}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
