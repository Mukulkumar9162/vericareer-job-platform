import React, { useState } from "react";
import Icon from "../common/Icon/Icon";
import "./Newsletter.css";
export default function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <section className="newsletter">
      <div className="newsletter-inner">
        <div>
          <span className="section-kicker">Career signal, not spam</span>
          <h2>Get the roles worth knowing about.</h2>
          <p>
            A short weekly drop of fresh jobs, useful career notes and companies
            hiring now.
          </p>
        </div>
        {done ? (
          <div className="newsletter-success">
            <Icon name="check" /> You're on the list.
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
          >
            <div>
              <Icon name="mail" />
              <input required type="email" placeholder="you@example.com" />
            </div>
            <button>Subscribe</button>
          </form>
        )}
      </div>
    </section>
  );
}
