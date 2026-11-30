import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { portfolioData } from "../portfolioData";

const FOCUS = [
  "Generative AI & LLMs", "LangChain & LangGraph", "Azure AI Services", "OpenAI Models",
  "AWS Ecosystem", "Retrieval-Augmented Generation", "AI Guardrails & Governance",
  "Python & FastAPI", "React.js & Streamlit", "Snowflake & SQL", "Ab Initio ETL", "Data Validation",
];

const DOMAINS = [
  {
    title: "Insurance AI",
    desc: "Automating Directors & Officers (D&O) renewals with AI agents, business validation and guardrails.",
  },
  {
    title: "Enterprise AI Solutions",
    desc: "Agentic workflows, document intelligence, and reusable accelerators that move GenAI from prototype to production.",
  },
  {
    title: "Healthcare Data",
    desc: "Ab Initio ETL graphs for a major US health insurer's enterprise data warehouse: integration, historical migration, performance tuning and production support across Ab Initio, Teradata and Snowflake.",
  },
];

export default function About() {
  const { personalInfo, education } = portfolioData;

  useEffect(() => {
    document.title = "About | Amit Mahajan";
  }, []);

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="container">
        <div className="split">
          <div className="reveal-on-scroll">
            <h2 className="big-quote" style={{ marginTop: 18 }}>
              Production AI, <span className="outline">built to last.</span>
            </h2>
            <p className="lead-text" style={{ marginTop: 28 }}>{personalInfo.headline}.</p>
            <div className="prose">
              <p>{personalInfo.summary}</p>
              <p>
                Based in {personalInfo.location}, I work where GenAI meets enterprise data: prompt design and
                RAG pipelines on one side, validation, guardrails and data engineering on the other.
              </p>
            </div>
            <div className="hero-cta">
              <Link to="/experience" className="btn btn-primary">See experience →</Link>
              <Link to="/resume" className="btn btn-ghost">Resume</Link>
            </div>
          </div>

          <div className="reveal-on-scroll" style={{ display: "grid", gap: 16 }}>
            {DOMAINS.map((d, i) => (
              <div className={`card ${d.title === "Insurance AI" ? "feature" : ""}`} key={d.title}>
                <span className="service-num">0{i + 1}</span>
                <h3 style={{ marginTop: 14, fontSize: "1.375rem" }}>{d.title}</h3>
                <p className="card-body">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="section-head reveal-on-scroll" style={{ marginTop: 80 }}>
          <div>
            <span className="eyebrow">Focus areas</span>
            <h2>What I return to.</h2>
          </div>
        </div>
        <div className="card-foot reveal-on-scroll" style={{ marginTop: 0 }}>
          {FOCUS.map((f) => <span className="chip" key={f} style={{ fontSize: 15, padding: "10px 16px" }}>{f}</span>)}
        </div>

        <div className="card reveal-on-scroll" style={{ marginTop: 40 }}>
          <span className="tag">Education</span>
          <h3 style={{ marginTop: 12 }}>{education.degree}</h3>
          <p className="card-body">{education.school} · {education.timeline}</p>
        </div>
      </div>
    </section>
  );
}
