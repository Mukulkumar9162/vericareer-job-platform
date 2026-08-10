import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaArrowUp, FaSearch, FaTimes, FaWifi, FaCloud } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./GlobalUX.css";

const COMMANDS = [
  ["Search jobs", "/jobs", "⌘ J"],
  ["Explore companies", "/companies", ""],
  ["Dashboard", "/dashboard", ""],
  ["Saved jobs", "/saved-jobs", ""],
  ["Applied jobs", "/applied-jobs", ""],
  ["Profile", "/profile", ""],
  ["Recruiter Studio", "/recruiter", ""],
];

export default function GlobalUX() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [command, setCommand] = useState(false);
  const [query, setQuery] = useState("");
  const [online, setOnline] = useState(navigator.onLine);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      setShowTop(window.scrollY > 520);
    };
    const onKey = (e) => {
      const key = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && key === "k") {
        e.preventDefault();
        setCommand(true);
        return;
      }
      if ((e.ctrlKey || e.metaKey) && key === "j") {
        e.preventDefault();
        navigate("/jobs");
        return;
      }
      if (e.key === "Escape") setCommand(false);
    };
    let frame = 0;
    const onMove = (e) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        document.documentElement.style.setProperty(
          "--spot-x",
          `${e.clientX}px`
        );
        document.documentElement.style.setProperty(
          "--spot-y",
          `${e.clientY}px`
        );
        frame = 0;
      });
    };
    const onOnline = () => setOnline(true),
      onOffline = () => setOnline(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, [navigate]);

  const go = (path) => {
    setCommand(false);
    setQuery("");
    navigate(path);
  };
  const matches = COMMANDS.filter(
    ([label]) => !query || label.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <>
      <div className="cursor-spotlight" aria-hidden="true" />
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      {!online && (
        <motion.div
          className="offline-pill"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <FaWifi /> You're offline — changes will resume when connection
          returns.
        </motion.div>
      )}
      <AnimatePresence>
        {showTop && (
          <motion.button
            className="back-top"
            initial={{ opacity: 0, scale: 0.7, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 15 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
          >
            <FaArrowUp />
          </motion.button>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {command && (
          <motion.div
            className="command-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={() => setCommand(false)}
          >
            <motion.div
              className="command-box"
              initial={{ y: -24, scale: 0.97 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: -18, scale: 0.98 }}
              onMouseDown={(e) => e.stopPropagation()}
            >
              <div className="command-input">
                <FaSearch />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search VeriCareer…"
                />
                <kbd>ESC</kbd>
                <button
                  onClick={() => setCommand(false)}
                  aria-label="Close command palette"
                >
                  <FaTimes />
                </button>
              </div>
              <div className="command-hints">
                {matches.map(([label, path, shortcut]) => (
                  <button key={path} onClick={() => go(path)}>
                    <span>
                      <b>{label}</b>
                      {path === "/jobs" && (
                        <small> Find your next opportunity</small>
                      )}
                    </span>
                    <small>{shortcut || "Open"}</small>
                  </button>
                ))}
                {!matches.length && (
                  <div className="command-no-results">
                    <FaCloud />
                    <b>No matching command</b>
                    <span>Try “jobs”, “companies”, or “dashboard”.</span>
                  </div>
                )}
              </div>
              <div className="command-foot">
                <span>Navigate</span>
                <b>↵</b>
                <span>Close</span>
                <b>ESC</b>
                <span>Search anywhere</span>
                <b>⌘ K</b>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
