import React, { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { portfolioData } from "../portfolioData";

const NAV_LINKS = [
  { label: "About", to: "/about" },
  { label: "Experience", to: "/experience" },
  { label: "Projects", to: "/projects" },
  { label: "Skills", to: "/skills" },
  { label: "Certifications", to: "/certifications" },
  { label: "Contact", to: "/contact" },
  { label: "Resume", to: "/resume" },
];

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const { name } = portfolioData.personalInfo;
  const [first, last] = [name.split(" ")[0], name.split(" ").slice(-1)[0]];

  // Close the mobile drawer on Escape
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className="nav-wrap">
      <div className="nav-pill" style={{ position: "relative" }}>
        <Link to="/" className="nav-logo" onClick={close}>
          <span className="diamond" aria-hidden="true" />
          {first} <span>{last.charAt(0)}.</span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-right">
          <button className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
            {theme === "light" ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="5" /><path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" /></svg>
            )}
          </button>
          <Link to="/contact" className="btn btn-accent nav-cta" onClick={close}>
            Let's talk
          </Link>
          <button className="icon-btn menu-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Toggle menu">
            {open ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12" /></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18" /></svg>
            )}
          </button>
        </div>

        <nav className={`nav-drawer ${open ? "open" : ""}`} aria-label="Mobile navigation">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} onClick={close} className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
