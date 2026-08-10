import React, { useState } from "react";
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import "./Contact.css";
export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div className="page-shell contact-page">
      <div className="contact-head">
        <span className="section-kicker">Contact</span>
        <h1>
          Let's build your next <span>career move.</span>
        </h1>
        <p>
          Have a product question, partnership idea or hiring request? Send a
          note.
        </p>
      </div>
      <div className="contact-grid">
        <form
          className="contact-card glass"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <label>
            Name
            <input required placeholder="Your name" />
          </label>
          <label>
            Email
            <input required type="email" placeholder="you@example.com" />
          </label>
          <label>
            Message
            <textarea required rows="6" placeholder="How can we help?" />
          </label>
          <button>{sent ? "Message sent ✓" : "Send message →"}</button>
        </form>
        <aside className="contact-side">
          <div>
            <FaEnvelope />
            <span>
              <b>Email</b>hello@vericareer.local
            </span>
          </div>
          <div>
            <FaMapMarkerAlt />
            <span>
              <b>Base</b>Bengaluru · India
            </span>
          </div>
          <div>
            <FaPhone />
            <span>
              <b>Response time</b>Usually within 1 business day
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}
