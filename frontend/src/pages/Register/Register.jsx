import React, { useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "../../context/AppContext";
import Icon from "../../components/common/Icon/Icon";
import "./Register.css";

const MAX_PHOTO = 3 * 1024 * 1024;
const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function Register() {
  const nav = useNavigate();
  const { setUser, notify, pushNotification } = useApp();
  const photoRef = useRef(null);
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [headline, setHeadline] = useState("");
  const [location, setLocation] = useState("");
  const [skills, setSkills] = useState("");
  const [photo, setPhoto] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const passwordScore = useMemo(() => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  }, [password]);

  const validateStep = () => {
    if (step === 1) {
      if (
        !name.trim() ||
        !email.trim() ||
        password.length < 6 ||
        password !== confirm
      ) {
        notify(
          password !== confirm
            ? "Passwords do not match."
            : "Complete all account fields first.",
          "neutral"
        );
        return false;
      }
    }
    if (step === 2 && !headline.trim()) {
      notify(
        "Add a professional headline so recruiters know what you do.",
        "neutral"
      );
      return false;
    }
    return true;
  };

  const next = () => {
    if (validateStep()) setStep((s) => Math.min(3, s + 1));
  };
  const back = () => setStep((s) => Math.max(1, s - 1));

  const handlePhoto = (file) => {
    if (!file) return;
    if (!PHOTO_TYPES.includes(file.type))
      return notify("Please choose a JPG, PNG or WebP image.", "neutral");
    if (file.size > MAX_PHOTO)
      return notify("Profile photo must be smaller than 3 MB.", "neutral");
    const reader = new FileReader();
    reader.onload = () => setPhoto(String(reader.result));
    reader.readAsDataURL(file);
  };

  const submit = (event) => {
    event.preventDefault();
    if (step < 3) return next();
    setLoading(true);
    window.setTimeout(() => {
      setUser({
        name,
        email,
        headline,
        location,
        skills,
        avatar: photo || "",
        profileComplete: Boolean(photo),
      });
      pushNotification({
        title: "Profile created",
        text: "Your VeriCareer profile is ready to personalize.",
        kind: "success",
      });
      notify("Account created. Welcome to VeriCareer.", "success");
      nav("/profile");
    }, 520);
  };

  return (
    <div className="auth-page auth-page-pro register-page">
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
          <span className="section-kicker">Start smarter</span>
          <h1>Build a profile recruiters can understand in seconds.</h1>
          <p>
            Create your account, add your professional identity and make your
            profile yours from day one.
          </p>
          <div className="auth-mini-points">
            <span>
              <Icon name="check" /> Free candidate profile
            </span>
            <span>
              <Icon name="check" /> Private by default
            </span>
            <span>
              <Icon name="check" /> Ready for applications
            </span>
          </div>
        </div>
        <div className="auth-mini">
          <Icon name="sparkles" />
          <span>
            <b>Small steps.</b> A better profile starts here.
          </span>
        </div>
      </motion.div>

      <div className="auth-card-wrap">
        <motion.form
          className="auth-card glass auth-card-pro register-card"
          onSubmit={submit}
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="auth-card-top">
            <span className="section-kicker">Create account</span>
            <span className="auth-secure">Step {step} of 3</span>
          </div>
          <div className="signup-progress">
            <span style={{ width: `${(step / 3) * 100}%` }} />
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="one"
                className="signup-step"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
              >
                <h2>Make it yours.</h2>
                <p>Start with your account details.</p>
                <label>
                  Full name
                  <div className="auth-input-wrap">
                    <Icon name="user" size={17} />
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      autoComplete="name"
                    />
                  </div>
                </label>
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
                      placeholder="At least 6 characters"
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword((v) => !v)}
                    >
                      <Icon name="eye" size={17} />
                    </button>
                  </div>
                </label>
                <div className="password-meter">
                  <span className={`meter-${passwordScore}`}>
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <small>
                    {passwordScore >= 3
                      ? "Strong password"
                      : passwordScore >= 2
                      ? "Getting stronger"
                      : "Use 8+ chars, a number and a symbol"}
                  </small>
                </div>
                <label>
                  Confirm password
                  <div className="auth-input-wrap">
                    <Icon name="check" size={17} />
                    <input
                      required
                      type={showPassword ? "text" : "password"}
                      value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                      placeholder="Repeat your password"
                      autoComplete="new-password"
                    />
                  </div>
                </label>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="two"
                className="signup-step"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
              >
                <h2>Your professional identity.</h2>
                <p>Give recruiters the right context.</p>
                <label>
                  Professional headline
                  <div className="auth-input-wrap">
                    <Icon name="briefcase" size={17} />
                    <input
                      required
                      value={headline}
                      onChange={(e) => setHeadline(e.target.value)}
                      placeholder="Frontend Developer · React · JavaScript"
                    />
                  </div>
                </label>
                <label>
                  Location
                  <div className="auth-input-wrap">
                    <Icon name="pin" size={17} />
                    <input
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Delhi, India"
                    />
                  </div>
                </label>
                <label>
                  Skills
                  <div className="auth-input-wrap">
                    <Icon name="sparkles" size={17} />
                    <input
                      value={skills}
                      onChange={(e) => setSkills(e.target.value)}
                      placeholder="React, JavaScript, CSS, Node.js"
                    />
                  </div>
                </label>
                <div className="signup-tip">
                  <Icon name="sparkles" />
                  <span>
                    Use a clear headline and 3–6 relevant skills. You can refine
                    these later.
                  </span>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="three"
                className="signup-step"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
              >
                <h2>Add your profile photo.</h2>
                <p>
                  A recognizable photo makes your profile feel complete. You can
                  skip it.
                </p>
                <div
                  className={`signup-avatar-picker ${photo ? "has-photo" : ""}`}
                  onClick={() => photoRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) =>
                    (e.key === "Enter" || e.key === " ") &&
                    photoRef.current?.click()
                  }
                >
                  {photo ? (
                    <img src={photo} alt="Profile preview" />
                  ) : (
                    <>
                      <span className="avatar-upload-icon">
                        <Icon name="upload" />
                      </span>
                      <strong>Upload profile photo</strong>
                      <small>JPG, PNG or WebP · up to 3 MB</small>
                    </>
                  )}
                  {photo && (
                    <span className="avatar-edit">
                      <Icon name="upload" size={14} /> Change photo
                    </span>
                  )}
                  <input
                    ref={photoRef}
                    hidden
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => {
                      handlePhoto(e.target.files?.[0]);
                      e.target.value = "";
                    }}
                  />
                </div>
                <div className="signup-summary">
                  <div>
                    <span>Account</span>
                    <strong>{email}</strong>
                  </div>
                  <div>
                    <span>Headline</span>
                    <strong>{headline || "Not added"}</strong>
                  </div>
                  <div>
                    <span>Location</span>
                    <strong>{location || "Not added"}</strong>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="signup-actions">
            {step > 1 ? (
              <button type="button" className="secondary-auth" onClick={back}>
                Back
              </button>
            ) : (
              <span />
            )}
            {step < 3 ? (
              <button
                type="button"
                className="auth-submit compact"
                onClick={next}
              >
                Continue <Icon name="arrow" size={16} />
              </button>
            ) : (
              <button className="auth-submit compact" disabled={loading}>
                {loading ? (
                  <>
                    <span className="auth-spinner" /> Creating…
                  </>
                ) : (
                  <>
                    Create profile <Icon name="arrow" size={16} />
                  </>
                )}
              </button>
            )}
          </div>
          <span className="auth-foot">
            Already registered? <Link to="/login">Sign in</Link>
          </span>
        </motion.form>
      </div>
    </div>
  );
}
