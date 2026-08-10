import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useApp } from "../../context/AppContext";
import Icon from "../../components/common/Icon/Icon";
import "./Login.css";

export default function Login() {
  const nav = useNavigate();
  const { setUser, notify, pushNotification } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [forgot, setForgot] = useState(false);
  const [resetEmail, setResetEmail] = useState("");

  const submit = (event) => {
    event.preventDefault();
    setLoading(true);
    window.setTimeout(() => {
      const name =
        email
          .split("@")[0]
          ?.replace(/[._-]+/g, " ")
          .replace(/\b\w/g, (c) => c.toUpperCase()) || "Candidate";
      setUser({ name, email, remember });
      pushNotification({
        title: "Welcome back",
        text: "Your VeriCareer workspace is ready.",
        kind: "success",
      });
      notify("Signed in successfully. Welcome back.", "success");
      nav("/dashboard");
    }, 420);
  };

  const reset = (event) => {
    event.preventDefault();
    notify(`Reset link sent to ${resetEmail || "your email"}.`, "success");
    setForgot(false);
  };

  return (
    <div className="auth-page auth-page-pro">
      <motion.div
        className="auth-art"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <Link to="/" className="brand">
          <span className="brand-mark">V</span>
          <span>
            Veri<span>Career</span>
          </span>
        </Link>
        <div className="auth-story">
          <span className="section-kicker">Welcome back</span>
          <h1>Your next role is closer than it feels.</h1>
          <p>
            Keep your shortlist, applications and career momentum in one calm
            workspace.
          </p>
          <div className="auth-trust-row">
            <span>
              <Icon name="shield" /> Verified roles
            </span>
            <span>
              <Icon name="check" /> Private profile
            </span>
          </div>
        </div>
        <div className="auth-mini">
          <Icon name="sparkles" />
          <span>
            <b>Designed for focus.</b> Less noise. Better career decisions.
          </span>
        </div>
      </motion.div>

      <div className="auth-card-wrap">
        <motion.form
          className="auth-card glass auth-card-pro"
          onSubmit={submit}
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="auth-card-top">
            <span className="section-kicker">Sign in</span>
            <span className="auth-secure">
              <Icon name="shield" size={13} /> Secure workspace
            </span>
          </div>
          <h2>Welcome back.</h2>
          <p>Continue where you left off.</p>

          <label>
            Email
            <div className="auth-input-wrap">
              <Icon name="mail" size={17} />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>
          </label>

          <label>
            Password
            <div className="auth-input-wrap">
              <Icon name="shield" size={17} />
              <input
                required
                minLength={6}
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                <Icon name="eye" size={17} />
              </button>
            </div>
          </label>

          <div className="auth-options">
            <label className="check-row">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <span>Remember me</span>
            </label>
            <button
              type="button"
              className="text-button"
              onClick={() => {
                setResetEmail(email);
                setForgot(true);
              }}
            >
              Forgot password?
            </button>
          </div>

          <button className="auth-submit" disabled={loading}>
            {loading ? (
              <>
                <span className="auth-spinner" /> Signing you in…
              </>
            ) : (
              <>
                Sign in <Icon name="arrow" size={16} />
              </>
            )}
          </button>
          <span className="auth-foot">
            New to VeriCareer? <Link to="/register">Create an account</Link>
          </span>

          {forgot && (
            <motion.div
              className="reset-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
            >
              <div className="reset-head">
                <strong>Reset your password</strong>
                <button type="button" onClick={() => setForgot(false)}>
                  <Icon name="x" size={16} />
                </button>
              </div>
              <p>Enter your email and we'll prepare a reset link.</p>
              <div className="auth-input-wrap">
                <Icon name="mail" size={17} />
                <input
                  type="email"
                  required
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
              <button type="button" className="reset-submit" onClick={reset}>
                Send reset link
              </button>
            </motion.div>
          )}
        </motion.form>
      </div>
    </div>
  );
}
