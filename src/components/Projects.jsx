import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { portfolioData } from "../portfolioData";
import excelArchitecture from "../assets/projects/excel_data_cleanup_and_validation_architecture_diagram.jpg";

const PROJECT_CATEGORIES = {
  "zurich-ipz-do-renewal": "GenAI",
  "contract-intelligence": "GenAI",
  "ai-guardrail-framework": "GenAI",
  "rag-validation-automation": "Automation",
  "common-ui-accelerator": "UI/Platform",
  "bcbs-edw-modernization": "Data",
  "excel-data-cleanup-sandbox": "Data",
};

const FILTERS = ["All", "GenAI", "Automation", "UI/Platform", "Data"];

export default function Projects() {
  const location = useLocation();
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    document.title = "Projects | Amit Mahajan";
  }, []);

  // Deep link from "Used in" (e.g. /projects#common-ui-accelerator): show all projects, scroll to that tile and highlight it
  useEffect(() => {
    const id = location.hash.replace("#", "");
    if (!id) return;
    setFilter("All");
    const t = setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("tile-flash");
      setTimeout(() => el.classList.remove("tile-flash"), 1800);
    }, 150);
    return () => clearTimeout(t);
  }, [location.hash]);

  // Lock scroll and close on Escape while a case study is open
  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  const list = filter === "All"
    ? portfolioData.projects
    : portfolioData.projects.filter((p) => PROJECT_CATEGORIES[p.id] === filter);

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="container">
        <div className="section-head reveal-on-scroll">
          <div>
            <h2>Projects with measurable impact.</h2>
          </div>
          <p>GenAI platforms, guardrails, test automation and data modernization, each with the problem, the build and the outcome.</p>
        </div>

        <div className="filters">
          {FILTERS.map((f) => (
            <button key={f} className={`exp-tab ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-2">
          {list.map((p, i) => (
            <button id={p.id} key={p.id} className="card project-card reveal-on-scroll" onClick={() => setSelected(p)}>
              <span className="project-num">{String(i + 1).padStart(2, "0")}</span>
              {p.id === "zurich-ipz-do-renewal" && (
                <span className="current-badge"><span className="dot-live" /> Currently building</span>
              )}
              <span className="tag">{PROJECT_CATEGORIES[p.id]} · {p.subtitle}</span>
              <h3>{p.title}</h3>
              <p className="card-body">{p.impact}</p>
              <div className="card-foot">
                {p.tech.map((t) => <span className="chip" key={t}>{t}</span>)}
              </div>
              <span className="open">Read case study →</span>
            </button>
          ))}
        </div>

        {list.length === 0 && <p style={{ color: "var(--muted)", marginTop: 24 }}>No projects found for this filter.</p>}
      </div>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)} role="dialog" aria-modal="true" aria-label={selected.title}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="icon-btn modal-close" onClick={() => setSelected(null)} aria-label="Close case study">✕</button>
            <span className="tag">{selected.subtitle}</span>
            <h3>{selected.title}</h3>
            <div className="card-foot">
              {selected.tech.map((t) => <span className="chip" key={t}>{t}</span>)}
            </div>

            <h4>The problem</h4>
            <p>{selected.problem}</p>

            <h4>The solution</h4>
            <p>{selected.solution}</p>

            <h4>What I built</h4>
            <ul>
              {selected.contributions.map((c, idx) => <li key={idx}>{c}</li>)}
            </ul>

            {selected.architecture && (
              <>
                <h4>Architecture</h4>
                <p>{selected.architecture.description}</p>
                {selected.id === "excel-data-cleanup-sandbox" && (
                  <img className="arch-img" src={excelArchitecture} alt="Excel cleanup architecture diagram" />
                )}
                {selected.architecture.steps && (
                  <ul>
                    {selected.architecture.steps.map((s, idx) => (
                      <li key={idx}><strong style={{ color: "var(--ink)" }}>{s.title}:</strong> {s.detail}</li>
                    ))}
                  </ul>
                )}
              </>
            )}

            <h4>Impact</h4>
            <p style={{ color: "var(--ink)", fontWeight: 500 }}>{selected.impact}</p>

            <div className="split" style={{ gap: 16, marginTop: 24, gridTemplateColumns: "1fr 1fr" }}>
              <div>
                <h4 style={{ marginTop: 0 }}>My role</h4>
                <p>{selected.role}</p>
              </div>
              <div>
                <h4 style={{ marginTop: 0 }}>Stack</h4>
                <p>{selected.linkText}</p>
              </div>
            </div>

            {selected.demoUrl && (
              <a href={selected.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-accent" style={{ marginTop: 26 }}>
                View live demo ↗
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
