import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { portfolioData } from "../portfolioData";
import { CapabilityCard } from "./CapabilityCard";

export default function Skills() {
  const groups = portfolioData.skills;
  const totalSkills = groups.reduce((n, g) => n + g.items.length, 0);

  useEffect(() => {
    document.title = "Skills | Amit Mahajan";
  }, []);

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="container">
        <div className="section-head reveal-on-scroll">
          <div>
            <h2>Tools I build with.</h2>
          </div>
          <p>From LLM orchestration and RAG to Ab Initio, Teradata and Snowflake, the full stack of an enterprise AI engineer.</p>
        </div>

        <div className="skill-stats reveal-on-scroll">
          <div className="stat">
            <strong>{totalSkills}</strong>
            <span>Skills across {groups.length} areas</span>
          </div>
          <div className="stat">
            <strong>{portfolioData.certifications.length}</strong>
            <span>Certifications</span>
          </div>
          <div className="stat">
            <strong>{portfolioData.projects.length}</strong>
            <span>Case studies</span>
          </div>
          <div className="stat">
            <strong>{portfolioData.personalInfo.stats[0].value}</strong>
            <span>Years of experience</span>
          </div>
        </div>

        <div className="grid grid-3">
          {groups.map((g, i) => (
            <CapabilityCard key={g.category} group={g} index={i} projects={portfolioData.projects} />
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
  );
}
