import React from "react";
import { Link } from "react-router-dom";
import { portfolioData } from "../portfolioData";

const PAGES = [
  { label: "About", to: "/about" },
  { label: "Experience", to: "/experience" },
  { label: "Projects", to: "/projects" },
  { label: "Skills", to: "/skills" },
  { label: "Certifications", to: "/certifications" },
  { label: "Resume", to: "/resume" },
  { label: "Contact", to: "/contact" },
];

export default function Footer() {
  const { name, title, location } = portfolioData.personalInfo;
  const { contact } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="diamond" aria-hidden="true" />
              {name}
            </div>
            <p className="footer-role">{title}</p>
            <p className="footer-small">Generative AI · Agentic AI · Enterprise Data · {location}</p>
            <Link to="/contact" className="btn btn-accent footer-cta">Let's talk →</Link>
          </div>

          <nav className="footer-col" aria-label="Footer navigation">
            <span className="footer-heading">Explore</span>
            {PAGES.map((p) => (
              <Link key={p.to} to={p.to}>{p.label}</Link>
            ))}
          </nav>

          <div className="footer-col">
            <span className="footer-heading">Connect</span>
            <a href={`mailto:${contact.email}`}>Email</a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={contact.website} target="_blank" rel="noopener noreferrer">Website ↗</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-small">© {year} {name}. Built with React.</p>
          <button type="button" className="footer-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top ↑</button>
        </div>
      </div>
    </footer>
  );
}
