import React, { useEffect, useState } from "react";
import { portfolioData } from "../portfolioData";

export default function Certifications() {
  const certs = portfolioData.certifications;
  const viewable = certs.filter((c) => c.file);
  const [index, setIndex] = useState(null); // index into `viewable`, null when closed

  useEffect(() => {
    document.title = "Certifications | Amit Mahajan";
  }, []);

  const open = index !== null;
  const current = open ? viewable[index] : null;
  const count = viewable.length;
  const next = () => setIndex((i) => (i + 1) % count);
  const prev = () => setIndex((i) => (i - 1 + count) % count);

  // Keyboard: Escape closes, arrows move between certificates; lock page scroll while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % count);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, count]);

  const isPdf = (file) => file.toLowerCase().endsWith(".pdf");
  const viewIndexOf = (cert) => viewable.indexOf(cert);

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="container">
        <div className="section-head reveal-on-scroll">
          <div>
            <h2>Credentials & training.</h2>
          </div>
          <p>{certs.length} certifications across Azure AI, AWS GenAI, Snowflake and Python automation.</p>
        </div>

        <div className="grid grid-3">
          {certs.map((c) => {
            const i = viewIndexOf(c);
            const clickable = i !== -1;
            return (
              <article className="card cert-card reveal-on-scroll" key={c.title}>
                {c.thumb && (
                  <button
                    className="cert-thumb"
                    onClick={() => setIndex(i)}
                    aria-label={`View ${c.title}`}
                  >
                    <img src={c.thumb} alt="" loading="lazy" />
                    <span className="cert-thumb-hint">View certificate</span>
                  </button>
                )}
                <div className="cert-row">
                  <div className="cert-badge">{c.badge}</div>
                  <div>
                    <h3 style={{ fontSize: "1.125rem" }}>{c.title}</h3>
                    <p className="cert-issuer">{c.issuer}</p>
                    {clickable && (
                      <button className="cert-view" onClick={() => setIndex(i)}>View certificate →</button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {open && current && (
        <div className="modal-backdrop" onClick={() => setIndex(null)} role="dialog" aria-modal="true" aria-label={current.title}>
          <div className="modal cert-modal" onClick={(e) => e.stopPropagation()}>
            <button className="icon-btn modal-close" onClick={() => setIndex(null)} aria-label="Close certificate">✕</button>
            <span className="tag">{current.issuer} · {index + 1} of {count}</span>
            <h3 className="cert-modal-title">{current.title}</h3>

            {isPdf(current.file) ? (
              <iframe className="cert-frame" src={current.file} title={current.title} />
            ) : (
              <img className="cert-img" src={current.file} alt={current.title} />
            )}

            {count > 1 && (
              <div className="cert-nav">
                <button className="btn btn-ghost" onClick={prev} aria-label="Previous certificate">← Previous</button>
                <button className="btn btn-ghost" onClick={next} aria-label="Next certificate">Next →</button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
