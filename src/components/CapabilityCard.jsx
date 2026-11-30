import React, { useId, useState } from "react";
import { Link } from "react-router-dom";

// Icons per capability (one per card, in order)
const CAPABILITY_ICONS = [
  <path key="a" d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />,
  <g key="b"><polyline points="8 6 3 12 8 18" /><polyline points="16 6 21 12 16 18" /></g>,
  <path key="c" d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1 0 9z" />,
  <g key="d"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></g>,
  <g key="e"><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" /><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></g>,
];

// Projects that list one of this capability's skills as a tech tag (exact match, so "RAG" never matches "RAG Testing")
function projectsFor(group, projects) {
  const skills = new Set(group.items.map((i) => i.toLowerCase()));
  return projects.filter((p) => p.tech.some((t) => skills.has(t.toLowerCase())));
}

export function CapabilityCard({ group, index, projects }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const used = projectsFor(group, projects);
  // The first card previews a few skills; the rest appear when the card is opened
  const PREVIEW = 5;
  const collapsible = index === 0 && group.items.length > PREVIEW && !open;
  const visible = collapsible ? group.items.slice(0, PREVIEW) : group.items;
  const hiddenCount = collapsible ? group.items.length - PREVIEW : 0;
  const toggle = () => setOpen((o) => !o);

  return (
    // Clicking anywhere on the card toggles it for mouse users; the button below is the keyboard and screen-reader control
    <article className={`card capability ${open ? "open" : ""}`} onClick={toggle}>
      <div className="cap-top">
        <span className="cap-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {CAPABILITY_ICONS[index % CAPABILITY_ICONS.length]}
          </svg>
        </span>
        <span className="cap-num">0{index + 1}</span>
      </div>
      <h3 className="cap-title">{group.category}</h3>
      <p className="cap-meta">{group.items.length} skills</p>
      <div className="card-foot">
        {visible.map((item) => (
          <span className="chip" key={item}>{item}</span>
        ))}
        {hiddenCount > 0 && <span className="chip chip-more">+{hiddenCount}</span>}
      </div>

      <button
        type="button"
        className="cap-toggle"
        aria-expanded={open}
        aria-controls={panelId}
      >
        {open ? "Hide projects ↑" : "See where it's used →"}
      </button>

      <div className="cap-used" id={panelId} hidden={!open}>
        <p className="cap-used-label">Used in</p>
        {used.length > 0 ? (
          <ul>
            {used.map((p) => (
              <li key={p.id}>
                <Link to={`/projects#${p.id}`} onClick={(e) => e.stopPropagation()}>{p.title} →</Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="cap-used-empty">Explore the full set of projects.</p>
        )}
      </div>
    </article>
  );
}
