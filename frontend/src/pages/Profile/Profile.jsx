import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "../../context/AppContext";
import Icon from "../../components/common/Icon/Icon";
import "./Profile.css";

const ACCEPTED_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);
const ACCEPTED_EXTENSIONS = [".pdf", ".doc", ".docx"];
const MAX_SIZE = 5 * 1024 * 1024;

function isResumeFile(file) {
  if (!file) return false;
  const name = file.name.toLowerCase();
  return (
    ACCEPTED_TYPES.has(file.type) ||
    ACCEPTED_EXTENSIONS.some((ext) => name.endsWith(ext))
  );
}

export default function Profile() {
  const { user, setUser, notify, pushNotification } = useApp();
  const [name, setName] = useState(user?.name || "Candidate");
  const [email, setEmail] = useState(user?.email || "");
  const [headline, setHeadline] = useState(user?.headline || "");
  const [avatar, setAvatar] = useState(user?.avatar || "");
  const avatarInputRef = useRef(null);
  const [avatarDragging, setAvatarDragging] = useState(false);
  const [resume, setResume] = useState(user?.resume || null);
  const [dragging, setDragging] = useState(false);
  const dragDepthRef = useRef(0);
  const [processing, setProcessing] = useState(false);
  const inputRef = useRef(null);
  const profileDraftRef = useRef({ user, name, email, headline });
  profileDraftRef.current = { user, name, email, headline };

  const handleAvatar = (file) => {
    if (!file) return;
    const accepted = ["image/jpeg", "image/png", "image/webp"];
    if (!accepted.includes(file.type))
      return notify("Profile photo must be JPG, PNG or WebP.", "neutral");
    if (file.size > 3 * 1024 * 1024)
      return notify("Profile photo must be smaller than 3 MB.", "neutral");
    const reader = new FileReader();
    reader.onload = () => {
      const next = String(reader.result);
      setAvatar(next);
      const draft = profileDraftRef.current;
      setUser({
        ...(draft.user || {}),
        name: draft.name,
        email: draft.email,
        headline: draft.headline,
        resume,
        avatar: next,
      });
      pushNotification({
        title: "Profile photo updated",
        text: "Your profile photo is now visible on your profile.",
        kind: "success",
      });
      notify("Profile photo updated.", "success");
    };
    reader.readAsDataURL(file);
  };

  const handleFile = (file) => {
    if (!file) return;
    setProcessing(true);
    window.setTimeout(() => {
      const lower = file.name.toLowerCase();
      if (!isResumeFile(file)) {
        setProcessing(false);
        notify("Please upload a PDF, DOC or DOCX resume.", "neutral");
        return;
      }
      if (file.size > MAX_SIZE) {
        setProcessing(false);
        notify("Resume must be smaller than 5 MB.", "neutral");
        return;
      }
      const next = {
        name: file.name,
        size: file.size,
        type: file.type || "application/octet-stream",
        extension: lower.slice(lower.lastIndexOf(".")),
        uploadedAt: new Date().toISOString(),
      };
      const draft = profileDraftRef.current;
      setResume(next);
      setUser({
        ...(draft.user || {}),
        name: draft.name,
        email: draft.email,
        headline: draft.headline,
        resume: next,
      });
      pushNotification({
        title: "Resume uploaded",
        text: `${file.name} is ready for recruiter review.`,
        kind: "success",
      });
      notify(
        "Resume uploaded successfully. Your profile is recruiter-ready.",
        "success"
      );
      setProcessing(false);
    }, 180);
  };

  useEffect(() => {
    const hasFiles = (event) =>
      Array.from(event.dataTransfer?.types || []).includes("Files");

    const onDragEnter = (event) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      event.stopPropagation();
      dragDepthRef.current += 1;
      setDragging(true);
    };

    const onDragOver = (event) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      event.stopPropagation();
      if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
      setDragging(true);
    };

    const onDragLeave = (event) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      event.stopPropagation();
      dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
      if (dragDepthRef.current === 0) setDragging(false);
    };

    const onDrop = (event) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      event.stopPropagation();
      dragDepthRef.current = 0;
      setDragging(false);
      handleFile(event.dataTransfer?.files?.[0]);
    };

    window.addEventListener("dragenter", onDragEnter);
    window.addEventListener("dragover", onDragOver);
    window.addEventListener("dragleave", onDragLeave);
    window.addEventListener("drop", onDrop);

    return () => {
      window.removeEventListener("dragenter", onDragEnter);
      window.removeEventListener("dragover", onDragOver);
      window.removeEventListener("dragleave", onDragLeave);
      window.removeEventListener("drop", onDrop);
    };
  }, []);

  useEffect(() => {
    const onDrag = (event) => {
      const item = event.dataTransfer?.items?.[0];
      const isImage = item?.kind === "file" && item?.type?.startsWith("image/");
      if (!isImage) return;
      event.preventDefault();
      setAvatarDragging(true);
    };
    const onLeave = () => setAvatarDragging(false);
    const onDrop = (event) => {
      const file = event.dataTransfer?.files?.[0];
      if (!file || !file.type.startsWith("image/")) return;
      event.preventDefault();
      setAvatarDragging(false);
      handleAvatar(file);
    };
    window.addEventListener("dragover", onDrag);
    window.addEventListener("dragleave", onLeave);
    window.addEventListener("drop", onDrop);
    return () => {
      window.removeEventListener("dragover", onDrag);
      window.removeEventListener("dragleave", onLeave);
      window.removeEventListener("drop", onDrop);
    };
  }, []);

  const openAvatarPicker = () => avatarInputRef.current?.click();
  const removeAvatar = () => {
    setAvatar("");
    setUser({ ...(user || {}), name, email, headline, resume, avatar: "" });
    notify("Profile photo removed.", "neutral");
  };

  const openPicker = () => inputRef.current?.click();

  const save = () => {
    setUser({ ...(user || {}), name, email, headline, resume, avatar });
    notify("Profile updated successfully.", "success");
    pushNotification({
      title: "Profile updated",
      text: "Your recruiter profile is up to date.",
      kind: "success",
    });
  };

  const strength = resume && avatar ? 100 : resume ? 90 : avatar ? 82 : 72;

  return (
    <div className="page-shell profile">
      <AnimatePresence>
        {dragging && (
          <motion.div
            className="resume-global-drop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="resume-global-card"
              initial={{ scale: 0.94, y: 10 }}
              animate={{ scale: 1, y: 0 }}
            >
              <span className="resume-global-icon">
                <Icon name="upload" />
              </span>
              <strong>Drop your resume anywhere</strong>
              <span>Release to upload • PDF, DOC or DOCX • up to 5 MB</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="profile-head"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div
          className={`profile-avatar profile-avatar-edit ${
            avatarDragging ? "is-dragging" : ""
          }`}
          onClick={openAvatarPicker}
          role="button"
          tabIndex={0}
          onKeyDown={(e) =>
            (e.key === "Enter" || e.key === " ") && openAvatarPicker()
          }
          aria-label="Change profile photo"
        >
          {avatar ? (
            <img src={avatar} alt="Profile" />
          ) : (
            <span>{name[0]?.toUpperCase() || "C"}</span>
          )}
          <span className="avatar-camera">
            <Icon name="upload" size={14} />
          </span>
          <input
            ref={avatarInputRef}
            hidden
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => {
              handleAvatar(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>
        <div>
          <span className="section-kicker">Candidate profile</span>
          <h1>
            Make your profile <span>work for you.</span>
          </h1>
          <p>Keep the details recruiters need close at hand.</p>
        </div>
      </motion.div>

      <div className="profile-grid">
        <motion.section
          className="profile-card glass"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06 }}
        >
          <div className="profile-section-title">
            <div>
              <span className="section-kicker">01 · Identity</span>
              <h2>Professional basics</h2>
            </div>
            <span className="profile-live">
              <i /> Profile live
            </span>
          </div>

          <label>
            Full name
            <input value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label>
            Professional headline
            <input
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder="Frontend Developer · React · JavaScript"
            />
          </label>

          <div className="profile-photo-panel">
            <div className="photo-copy">
              <span className="section-kicker">02 · Profile photo</span>
              <h2>Make the profile yours</h2>
              <p>
                Use a clear, professional image. It is stored locally in your
                profile for this demo.
              </p>
            </div>
            <div className="photo-actions">
              <button
                type="button"
                className="photo-upload-btn"
                onClick={openAvatarPicker}
              >
                <Icon name="upload" size={15} />{" "}
                {avatar ? "Change photo" : "Upload photo"}
              </button>
              {avatar && (
                <button
                  type="button"
                  className="photo-remove-btn"
                  onClick={removeAvatar}
                >
                  Remove
                </button>
              )}
            </div>
          </div>

          <div className="profile-section-title resume-title">
            <div>
              <span className="section-kicker">02 · Resume</span>
              <h2>Drop your latest CV</h2>
            </div>
            {resume && (
              <span className="resume-ready">
                <Icon name="check" /> Ready
              </span>
            )}
          </div>

          <motion.div
            className={`resume-dropzone ${dragging ? "is-dragging" : ""} ${
              processing ? "is-processing" : ""
            }`}
            animate={{ scale: dragging ? 1.012 : 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            onDragEnter={(e) => e.preventDefault()}
            onDragOver={(e) => {
              e.preventDefault();
              if (e.dataTransfer) e.dataTransfer.dropEffect = "copy";
            }}
            onDragLeave={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
            }}
            onClick={openPicker}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openPicker();
              }
            }}
            role="button"
            tabIndex={0}
            aria-label="Upload resume by dragging or browsing"
          >
            <input
              ref={inputRef}
              type="file"
              hidden
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={(e) => {
                handleFile(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            <div className="drop-icon">
              <Icon name="upload" />
            </div>
            {processing ? (
              <>
                <strong>Checking your resume…</strong>
                <span>Validating file type and size</span>
                <small>Please wait a moment.</small>
              </>
            ) : dragging ? (
              <>
                <strong>Release to upload</strong>
                <span>Your resume will be validated instantly</span>
                <small>Drop it here — no extra step required.</small>
              </>
            ) : resume ? (
              <>
                <strong>{resume.name}</strong>
                <span>
                  {(resume.size / 1024 / 1024).toFixed(2)} MB · Ready to share
                </span>
                <small>Drag another file here or click to replace</small>
              </>
            ) : (
              <>
                <strong>Drag & drop your resume here</strong>
                <span>or click to browse from your device</span>
                <small>PDF, DOC or DOCX · Max 5 MB</small>
              </>
            )}
          </motion.div>

          <div className="resume-meta-row">
            <span>
              <Icon name="shield" /> Private by default
            </span>
            <span>
              <Icon name="check" /> File validated locally
            </span>
            <span>
              <Icon name="sparkles" /> Recruiter-ready
            </span>
          </div>

          <button className="profile-save" onClick={save}>
            <Icon name="check" />
            Save profile <Icon name="arrow" size={15} />
          </button>
        </motion.section>

        <motion.aside
          className="profile-side glass"
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.12 }}
        >
          <span className="section-kicker">Profile strength</span>
          <strong>{strength}%</strong>
          <div className="strength">
            <span style={{ width: `${strength}%` }} />
          </div>
          <p>
            {resume && avatar
              ? "Excellent. Your photo and resume are ready — your profile is complete."
              : resume
              ? "Great. Your resume is attached. Add a photo to complete your profile."
              : avatar
              ? "Nice start. Add a resume to make your profile recruiter-ready."
              : "Add a photo and resume to make your profile easier to understand at a glance."}
          </p>
          <div>
            <Icon name="shield" /> Verified-ready profile
          </div>
          <div>
            <Icon name="check" /> Resume parsing ready
          </div>
          <div>
            <Icon name="sparkles" /> Recruiter-friendly profile
          </div>
        </motion.aside>
      </div>
    </div>
  );
}
