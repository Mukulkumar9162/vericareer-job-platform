import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navLinks } from "./NavbarData";
import {
  FaBriefcase,
  FaBell,
  FaMoon,
  FaSun,
  FaUserCircle,
  FaChevronDown,
  FaBars,
  FaTimes,
  FaCheckCircle,
  FaFire,
  FaBriefcase as FaJob,
  FaSearch,
  FaCheck,
  FaArrowRight,
} from "react-icons/fa";
import { useApp } from "../../context/AppContext";
import "./Navbar.css";

const iconMap = { success: FaCheckCircle, fire: FaFire, job: FaJob };

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const {
    notify,
    theme,
    toggleTheme,
    notifications,
    unreadNotifications,
    markNotificationRead,
    markAllNotificationsRead,
  } = useApp();
  const location = useLocation();
  const notificationRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    const onKey = (event) => {
      if (event.key === "Escape") {
        setNotificationsOpen(false);
        setProfileOpen(false);
        setOpen(false);
      }
    };
    const onDown = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      )
        setNotificationsOpen(false);
      if (profileRef.current && !profileRef.current.contains(event.target))
        setProfileOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
    setNotificationsOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  const openCommand = () =>
    window.dispatchEvent(
      new KeyboardEvent("keydown", { key: "k", ctrlKey: true })
    );
  const toggleNotifications = () => {
    setNotificationsOpen((value) => !value);
    setProfileOpen(false);
  };

  const NotificationList = () => (
    <div className="notification-list">
      {notifications.length ? (
        notifications.slice(0, 6).map((item) => {
          const Icon = iconMap[item.kind] || FaCheckCircle;
          return (
            <button
              className={`notification-item ${item.read ? "is-read" : ""}`}
              key={item.id}
              onClick={() => {
                markNotificationRead(item.id);
                notify(item.title, "neutral");
              }}
            >
              <span className="notification-icon">
                <Icon />
              </span>
              <span>
                <b>{item.title}</b>
                <small>{item.text}</small>
                <em>{item.time}</em>
              </span>
              {!item.read && <i />}
            </button>
          );
        })
      ) : (
        <div className="notification-empty">You're all caught up.</div>
      )}
    </div>
  );

  return (
    <header className={`navbar ${scrolled ? "is-scrolled" : ""}`}>
      <div className="nav-container">
        <Link to="/" className="logo" aria-label="VeriCareer home">
          <div className="logo-box">
            <FaBriefcase />
          </div>
          <div className="logo-text">
            <h2>VeriCareer</h2>
            <span>Verified Job Platform</span>
          </div>
        </Link>

        <nav
          className={`nav-menu ${open ? "open" : ""}`}
          aria-label="Primary navigation"
        >
          <div className="mobile-menu-head">
            <span>Explore</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu">
              <FaTimes />
            </button>
          </div>
          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                <Icon className="nav-icon" />
                <span>{item.title}</span>
              </NavLink>
            );
          })}
          <div className="mobile-menu-actions">
            <button onClick={openCommand}>
              <FaSearch />
              <span>Search jobs</span>
              <kbd>⌘ K</kbd>
            </button>
            <button onClick={toggleNotifications}>
              <FaBell />
              <span>Notifications</span>
              {unreadNotifications > 0 && <b>{unreadNotifications}</b>}
            </button>
            {notificationsOpen && (
              <div className="mobile-notification-panel">
                <div className="mobile-notification-head">
                  <span>Latest activity</span>
                  <button onClick={markAllNotificationsRead}>Mark read</button>
                </div>
                {notifications.slice(0, 4).map((item) => {
                  const NotificationIcon = iconMap[item.kind] || FaCheckCircle;
                  return (
                    <button
                      key={item.id}
                      className={`mobile-notification-item ${
                        item.read ? "is-read" : ""
                      }`}
                      onClick={() => {
                        markNotificationRead(item.id);
                        notify(item.title, "neutral");
                      }}
                    >
                      <span className="notification-icon">
                        <NotificationIcon />
                      </span>
                      <span>
                        <b>{item.title}</b>
                        <small>{item.text}</small>
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
            <button onClick={toggleTheme}>
              {theme === "dark" ? <FaSun /> : <FaMoon />}
              <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
            </button>
            <Link className="mobile-profile-link" to="/profile">
              <FaUserCircle />
              <span>Open profile</span>
              <FaArrowRight />
            </Link>
          </div>
        </nav>

        <div className="nav-right">
          <button
            className="nav-command-hint"
            onClick={openCommand}
            aria-label="Open command search"
          >
            <FaSearch />
            <span>Search</span>
            <kbd>⌘ K</kbd>
          </button>
          <div className="notification-menu" ref={notificationRef}>
            <button
              className="icon-btn nav-icon-button notification-trigger"
              onClick={toggleNotifications}
              aria-label="Notifications"
              aria-expanded={notificationsOpen}
            >
              <FaBell />
              {unreadNotifications > 0 && (
                <span className="badge">{unreadNotifications}</span>
              )}
              {unreadNotifications > 0 && (
                <span className="notification-pulse" />
              )}
            </button>
            {notificationsOpen && (
              <div className="notification-dropdown">
                <div className="notification-head">
                  <div>
                    <span>
                      Notifications <b>{unreadNotifications || ""}</b>
                    </span>
                    <small>Fresh signals from your workspace</small>
                  </div>
                  <button onClick={markAllNotificationsRead}>
                    <FaCheck /> Mark all read
                  </button>
                </div>
                <NotificationList />
                <Link to="/dashboard" className="notification-footer">
                  Open activity center <FaArrowRight />
                </Link>
              </div>
            )}
          </div>
          <button
            className="icon-btn nav-icon-button theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </button>
          <Link to="/login" className="login-btn">
            Login
          </Link>
          <Link to="/register" className="register-btn">
            Get started <FaArrowRight />
          </Link>
          <div className="profile-menu" ref={profileRef}>
            <button
              className="profile-btn"
              onClick={() => {
                setProfileOpen((value) => !value);
                setNotificationsOpen(false);
              }}
              aria-label="Open profile menu"
              aria-expanded={profileOpen}
            >
              <FaUserCircle className="profile-icon" />
              <FaChevronDown className="down-icon" />
            </button>
            {profileOpen && (
              <div className="profile-dropdown">
                <div className="profile-dropdown-top">
                  <span>Workspace</span>
                  <strong>Candidate</strong>
                </div>
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/saved-jobs">Saved Jobs</Link>
                <Link to="/applied-jobs">Applied Jobs</Link>
                <Link to="/profile">Profile</Link>
                <Link to="/recruiter">Recruiter Studio</Link>
              </div>
            )}
          </div>
          <button
            className="nav-mobile-toggle"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </header>
  );
}
