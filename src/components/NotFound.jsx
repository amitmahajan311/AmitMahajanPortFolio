import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page not found | Amit Mahajan";
  }, []);

  return (
    <section className="section" style={{ minHeight: "100vh", display: "grid", placeItems: "center", paddingTop: 140 }}>
      <div className="container" style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: "clamp(6rem, 22vw, 14rem)", letterSpacing: "-0.06em" }}>404</h1>
        <p style={{ color: "var(--muted)", margin: "16px auto 28px", maxWidth: "40ch", fontFamily: "var(--font-mono)" }}>
          This page does not exist. It may have moved, or the link may be out of date.
        </p>
        <Link to="/" className="btn btn-primary">Back to home</Link>
      </div>
    </section>
  );
}
