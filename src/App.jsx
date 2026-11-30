import React, { useState, useEffect, Suspense, lazy } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import HomePage from "./components/HomePage";
import Chatbot from "./components/Chatbot";

// Pages other than home load on demand, so the first visit downloads less
const About = lazy(() => import("./components/About"));
const Experience = lazy(() => import("./components/Experience"));
const Projects = lazy(() => import("./components/Projects"));
const Skills = lazy(() => import("./components/Skills"));
const Certifications = lazy(() => import("./components/Certifications"));
const Contact = lazy(() => import("./components/Contact"));
const ResumePage = lazy(() => import("./components/ResumePage"));
const NotFound = lazy(() => import("./components/NotFound"));

const THEME_KEY = "theme-v2";

export default function App() {
  const location = useLocation();
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) || "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* storage unavailable: theme still applies for this view */
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  // Scroll-reveal: watch every .reveal-on-scroll element, including ones that appear later
  // (pages load on demand, so on a refresh their content is added after this runs)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("revealed");
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -40px 0px" }
    );
    const watch = () => {
      document.querySelectorAll(".reveal-on-scroll:not(.revealed)").forEach((el) => observer.observe(el));
    };
    watch();
    const mutations = new MutationObserver(watch);
    mutations.observe(document.getElementById("main-content") || document.body, { childList: true, subtree: true });
    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, [location.pathname]);

  return (
    <div className="app-root">
      <ScrollToTop />
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main id="main-content">
        <Suspense fallback={<div className="section" style={{ paddingTop: 140 }} />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </main>

      <Footer />
      <Chatbot />
    </div>
  );
}
