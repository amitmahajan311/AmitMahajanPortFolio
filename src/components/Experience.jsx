import React, { useState, useEffect } from "react";
import { portfolioData } from "../portfolioData";

const PILLARS = [
  { key: "all", label: "All", match: () => true },
  {
    key: "genai",
    label: "GenAI & LLMs",
    match: (a) =>
      a.includes("Azure AI") || a.includes("OpenAI") || a.includes("Contract Intelligence") ||
      a.includes("Generative AI proof-of-concept") || a.includes("20+ enterprise Generative AI") ||
      a.includes("Agentic AI") || a.includes("LangChain") || a.includes("LLM-powered"),
  },
  {
    key: "platforms",
    label: "Platforms & Accelerators",
    match: (a) =>
      a.includes("Common UI") || a.includes("standards") || a.includes("developer productivity") ||
      a.includes("reusable AI accelerators") || a.includes("RAG workflows, document parsing"),
  },
  {
    key: "governance",
    label: "Governance & Guardrails",
    match: (a) =>
      a.includes("Guardrail") || a.includes("moderation") || a.includes("validation workflows") || a.includes("reliability"),
  },
  {
    key: "data",
    label: "Data & Cloud",
    match: (a) =>
      a.includes("BCBS") || a.includes("Ab Initio") || a.includes("Snowflake") || a.includes("migration") ||
      a.includes("ETL") || a.includes("Teradata") || a.includes("reconciliation") || a.includes("tuning"),
  },
];

// Bold the key technology terms inside each bullet
const HIGHLIGHT_TERMS = [
  "Azure AI Services", "OpenAI LLMs", "LangChain", "LangGraph", "FastAPI", "Streamlit", "React.js",
  "RAG", "AWS Guardrails", "Guardrail", "Selenium", "Pytest", "Snowflake", "Ab Initio", "Teradata",
];

function highlight(text) {
  let out = text;
  HIGHLIGHT_TERMS.forEach((term) => {
    const esc = term.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
    out = out.replace(new RegExp(`\\b(${esc})\\b`, "g"), "<strong>$1</strong>");
  });
  return out;
}

export default function Experience() {
  const [active, setActive] = useState("all");
  const role = portfolioData.experience[0];

  useEffect(() => {
    document.title = "Experience | Amit Mahajan";
  }, []);

  const pillar = PILLARS.find((p) => p.key === active);
  const items = role.achievements.filter(pillar.match);

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="container">
        <div className="section-head reveal-on-scroll">
          <div>
            <h2>Shipping enterprise AI.</h2>
          </div>
          <p>Leading technical execution for GenAI capabilities inside enterprise platforms, from architecture to production support.</p>
        </div>

        <div className="card reveal-on-scroll" style={{ padding: "clamp(22px, 4vw, 44px)" }}>
          <div className="exp-header">
            <div>
              <h3 style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}>{role.role}</h3>
              <p style={{ color: "var(--muted)", marginTop: 8 }}>
                <strong style={{ color: "var(--ink)" }}>{role.company}</strong> · {role.location}
              </p>
            </div>
            <span className="chip">{role.timeline}</span>
          </div>

          {role.promotionNote && <p className="tag" style={{ marginTop: 16 }}>{role.promotionNote}</p>}

          <div className="exp-tabs" role="tablist" aria-label="Filter achievements">
            {PILLARS.map((p) => (
              <button
                key={p.key}
                role="tab"
                aria-selected={active === p.key}
                className={`exp-tab ${active === p.key ? "active" : ""}`}
                onClick={() => setActive(p.key)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="bullets" role="tabpanel">
            {items.map((b, i) => (
              <div className="bullet" key={i}>
                <span className="bullet-dot">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                </span>
                <p dangerouslySetInnerHTML={{ __html: highlight(b) }} />
              </div>
            ))}
          </div>
        </div>

        <div className="prev-roles reveal-on-scroll">
          <h3>Earlier roles</h3>
          <div className="prev-grid">
            {portfolioData.previousRoles.map((r) => (
              <div className="card prev-card" key={r.team}>
                <span className="tag">{r.company}</span>
                <h4>{r.role}</h4>
                <p className="cap-meta" style={{ margin: 0 }}>{r.team}</p>
                <p>{r.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
