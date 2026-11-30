import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { portfolioData } from "../portfolioData";
import amitPhoto from "../assets/amit-cutout.png";
import { CapabilityCard } from "./CapabilityCard";

const ROLE = "Senior AI Engineer";

const HIRE_FOR = ["Generative AI", "Agentic AI", "LangChain / LangGraph", "RAG & Guardrails", "Data & ETL", "UI Development"];

function TypingRole() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[idx];
    let t;
    if (!deleting && text.length < current.length) {
      t = setTimeout(() => setText(current.slice(0, text.length + 1)), 70);
    } else if (!deleting && text.length === current.length) {
      t = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && text.length > 0) {
      t = setTimeout(() => setText(current.slice(0, text.length - 1)), 35);
    } else {
      setDeleting(false);
      setIdx((i) => (i + 1) % ROLES.length);
    }
    return () => clearTimeout(t);
  }, [text, deleting, idx]);

  return <span className="typing-role">{text}</span>;
}

const MARQUEE = [
  "LangChain", "LangGraph", "OpenAI", "Azure AI", "AWS", "RAG", "FastAPI",
  "React.js", "Python", "Snowflake", "Ab Initio", "Teradata", "Guardrails",
];

export default function HomePage() {
  const { personalInfo, contact, projects, skills } = portfolioData;
  const featured = projects.slice(0, 3);
  const photoRef = useRef(null);

  useEffect(() => {
    document.title = "Amit Mahajan | Senior AI Engineer: GenAI, Agentic AI, LangChain & Data/ETL";
  }, []);

  // Track the cursor over the photo and expose it as CSS variables (-0.5 … 0.5)
  const handleMove = (e) => {
    const el = photoRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const handleLeave = () => {
    const el = photoRef.current;
    if (!el) return;
    el.style.setProperty("--mx", "0");
    el.style.setProperty("--my", "0");
  };

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-left">
            <h1 className="hero-title">
              <span className="outline">Building with</span>
              <span className="solid">AI</span>
            </h1>
            <p className="hero-role">{ROLE}</p>
            <div className="hero-cta">
              <Link to="/projects" className="btn btn-primary">See projects →</Link>
              <Link to="/contact" className="btn btn-ghost">Let's talk</Link>
              <Link to="/resume" className="btn btn-ghost">Resume ↓</Link>
            </div>
            <div className="hire-block">
              <span className="eyebrow">Hire me for</span>
              <div className="hire-chips">
                {HIRE_FOR.map((h) => <span className="hire-chip" key={h}>{h}</span>)}
              </div>
            </div>
          </div>

          <div className="hero-photo-wrap" ref={photoRef} onMouseMove={handleMove} onMouseLeave={handleLeave}>
            <div className="hero-disc">
              <img className="hero-photo" src={amitPhoto} alt="Amit Mahajan" />
            </div>
            <div className="hero-float f1">
              <span>Now building</span>
              <strong>AI agents for D&amp;O renewals</strong>
              Zurich IPZ · LangChain
            </div>
            <div className="hero-float f2">
              <span>{personalInfo.subTitle}</span>
              <strong>RAG · Guardrails</strong>
            </div>
          </div>

          <div className="hero-copy">
            <p>
              I'm <strong>{personalInfo.name.split(" ")[0]}</strong>. I help enterprises turn GenAI ideas into
              production systems: agentic workflows, RAG, AI guardrails and the data pipelines that keep them reliable.
            </p>
            <p className="hero-loc">
              <span className="dot-live" /> {personalInfo.location} · {personalInfo.relocationStatus}
            </p>
            <div className="stat-row" style={{ gridTemplateColumns: "repeat(2, 1fr)", marginTop: 40 }}>
              {personalInfo.stats.slice(0, 2).map((s) => (
                <div className="stat" key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i}>{m}<i>✶</i></span>
          ))}
        </div>
      </div>

      {/* CAPABILITIES */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal-on-scroll">
            <div>
              <span className="eyebrow">What I do</span>
              <h2>Capabilities that ship.</h2>
            </div>
            <p>Five areas I deliver in, from GenAI to the data foundations behind it.</p>
          </div>

          <div className="grid grid-3 reveal-on-scroll">
            {skills.map((group, i) => (
              <CapabilityCard key={group.category} group={group} index={i} projects={projects} />
            ))}
            <Link className="card skill-cta" to="/projects">
              <span className="eyebrow">See them in action</span>
              <h3>Every skill above is used in a real project.</h3>
              <p className="card-body">Browse case studies for the problem, the build and the outcome behind each one.</p>
              <span className="arrow-link">View projects →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head reveal-on-scroll">
            <div>
              <span className="eyebrow">Selected work</span>
              <h2>Featured case studies.</h2>
            </div>
            <Link to="/projects" className="arrow-link">All projects →</Link>
          </div>

          <div className="grid grid-3 reveal-on-scroll">
            {featured.map((p, i) => (
              <Link to={`/projects#${p.id}`} className="card featured-card" key={p.id} style={{ display: "flex", flexDirection: "column" }}>
                <span className="project-num">0{i + 1}</span>
                {p.id === "zurich-ipz-do-renewal" && (
                  <span className="current-badge"><span className="dot-live" /> Currently building</span>
                )}
                <span className="tag">{p.subtitle}</span>
                <h3 style={{ marginTop: 14 }}>{p.title}</h3>
                <p className="card-body" style={{ flex: 1 }}>{p.impact}</p>
                <div className="card-foot">
                  {p.tech.map((t) => <span className="chip" key={t}>{t}</span>)}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container reveal-on-scroll">
          <div className="cta-band">
            <div>
              <h2>Have a GenAI problem worth solving?</h2>
              <p>Open to enterprise GenAI roles, agentic workflow projects, and AI guardrail or RAG engagements.</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <a href={`mailto:${contact.email}`} className="btn btn-primary">{contact.email}</a>
              <Link to="/resume" className="btn btn-ghost" style={{ color: "var(--on-accent)", borderColor: "var(--on-accent)" }}>View resume</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
