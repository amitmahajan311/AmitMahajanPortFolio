import React, { useState, useEffect } from "react";
import { portfolioData } from "../portfolioData";

function CopyEmail({ value }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: the address is still selectable on the page */
    }
  };
  return (
    <button type="button" className="copy-btn" onClick={copy} aria-label="Copy email address">
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export default function Contact() {
  const { contact } = portfolioData;
  const [form, setForm] = useState({ name: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    document.title = "Contact | Amit Mahajan";
  }, []);

  useEffect(() => {
    if (!submitted) return;
    const t = setTimeout(() => setSubmitted(false), 7000);
    return () => clearTimeout(t);
  }, [submitted]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");
    try {
      const subject = encodeURIComponent(`[Portfolio Inquiry] ${form.subject.trim()}`);
      const body = encodeURIComponent(`${form.message.trim()}\n\nRegards,\n${form.name.trim()}`);
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

      if (isMobile) {
        window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      } else {
        window.open(
          `https://mail.google.com/mail/?view=cm&fs=1&to=${contact.email}&su=${subject}&body=${body}`,
          "_blank",
          "noopener,noreferrer"
        );
      }
      setSubmitted(true);
      setForm({ name: "", subject: "", message: "" });
    } catch (err) {
      console.error("Redirection error:", err);
      setErrorMsg(`Could not open your mail app. Please email ${contact.email} directly.`);
    }
  };

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="container">
        <div className="section-head reveal-on-scroll">
          <div>
            <h2>Let's build something useful.</h2>
          </div>
          <p>Enterprise GenAI projects, agentic workflow roles, or a conversation about AI guardrails and RAG. Send a note and it opens straight in your mail app.</p>
        </div>

        <div className="contact-grid">
          <div className="card reveal-on-scroll">
            <span className="tag">Direct</span>
            <div style={{ marginTop: 12 }}>
              <div className="contact-line"><span>Email</span><span><a href={`mailto:${contact.email}`}>{contact.email}</a><CopyEmail value={contact.email} /></span></div>
              <div className="contact-line"><span>Phone</span><a href={`tel:${contact.phone}`}>{contact.phone}</a></div>
              <div className="contact-line"><span>Website</span><a href={contact.website} target="_blank" rel="noopener noreferrer">amitmahajan.in</a></div>
              <div className="contact-line"><span>LinkedIn</span><a href={contact.linkedin} target="_blank" rel="noopener noreferrer">Profile ↗</a></div>
              <div className="contact-line"><span>GitHub</span><a href={contact.github} target="_blank" rel="noopener noreferrer">Repositories ↗</a></div>
            </div>
          </div>

          <form className="card reveal-on-scroll" onSubmit={handleSubmit}>
            {submitted && (
              <div className="notice" role="alert" id="contact-form-success">
                Your mail draft is open. Hit send there and I will get back to you.
              </div>
            )}
            {errorMsg && <div className="notice" role="alert">{errorMsg}</div>}

            <div className="field">
              <label htmlFor="cf-name">Your name</label>
              <input id="cf-name" name="name" required value={form.name} onChange={handleChange} placeholder="Jane Doe" />
            </div>
            <div className="field">
              <label htmlFor="cf-subject">Subject</label>
              <input id="cf-subject" name="subject" required value={form.subject} onChange={handleChange} placeholder="Role, project or question" />
            </div>
            <div className="field">
              <label htmlFor="cf-message">Message</label>
              <textarea id="cf-message" name="message" required value={form.message} onChange={handleChange} placeholder="Tell me a bit about the problem you are solving" />
            </div>
            <button type="submit" className="btn btn-accent" style={{ width: "100%" }}>Send message →</button>
          </form>
        </div>
      </div>
    </section>
  );
}
