import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Newsletter from "../../components/Newsletter/Newsletter";
import Footer from "../../components/Footer/Footer";
import Toast from "../../components/common/Toast/Toast";
import GlobalUX from "../../components/common/GlobalUX/GlobalUX";
import ErrorBoundary from "../../components/common/ErrorBoundary";
import "./MainLayout.css";

export default function MainLayout() {
  const location = useLocation();
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    const label = location.pathname.startsWith("/jobs")
      ? "Jobs"
      : location.pathname.startsWith("/companies")
      ? "Companies"
      : location.pathname.startsWith("/dashboard")
      ? "Dashboard"
      : location.pathname.startsWith("/profile")
      ? "Profile"
      : location.pathname.startsWith("/recruiter")
      ? "Recruiter Studio"
      : "Home";
    document.title = `${label} · VeriCareer`;
  }, [location.pathname]);
  return (
    <>
      <Navbar />
      <main id="main">
        <ErrorBoundary>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              className="route-stage"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </ErrorBoundary>
      </main>
      <Newsletter />
      <Footer />
      <Toast />
      <GlobalUX />
    </>
  );
}
