import React, { useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import projects from "../data/projects";

const pad = (n) => String(n).padStart(2, "0");

const hostOf = (url) => {
  try {
    return new URL(url).host;
  } catch {
    return "preview";
  }
};

/* ---------- building blocks ---------- */

const Media = ({ project }) => {
  const frame = (
    <div className="media">
      <div className="media-bar">
        <span />
        <span />
        <span />
        <em>{project.live ? hostOf(project.live) : "preview"}</em>
      </div>
      <div className="media-frame">
        <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
      </div>
    </div>
  );

  return project.live ? (
    <a
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.title}`}
      className="media-link"
    >
      {frame}
    </a>
  ) : (
    frame
  );
};

const Chips = ({ items }) => (
  <ul className="chips">
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
);

const Actions = ({ project }) => (
  <div className="project-btn">
    {project.live && (
      <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
        Live demo <FaExternalLinkAlt size={13} />
      </a>
    )}
    {project.code && (
      <a href={project.code} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
        <FaGithub size={16} /> Code
      </a>
    )}
  </div>
);

/* ---------- showcase ---------- */

const Showcase = ({ items }) => {
  const [active, setActive] = useState(0);
  const idx = Math.min(active, items.length - 1);
  const current = items[idx];

  return (
    <div className="showcase">
      <ul className="showcase-nav">
        {items.map((p, i) => (
          <li key={p.id}>
            <button
              className={i === idx ? "on" : ""}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <span className="num">{pad(i + 1)}</span>
              <span className="name">{p.title}</span>
              <span className="tag">{p.tagline}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="showcase-stage" key={current.id}>
        <Media project={current} />
        <div className="showcase-info">
          <p className="p-desc">{current.description}</p>
          <Chips items={current.tech} />
          <Actions project={current} />
        </div>
      </div>
    </div>
  );
};

/* ---------- section ---------- */

const Project = () => {
  return (
    <section className="project" id="project">
      <div className="project-content">
        <div className="section-head" data-aos="fade-up" data-aos-duration="800">
          <span className="eyebrow">02 / Work</span>
          <h2>Projects</h2>
          <p>From concept to completion, explore the highlights of my project journey.</p>
        </div>

        <div className="view-area">
          <Showcase items={projects} />
        </div>

        <p className="more">
          Want more? Visit my{" "}
          <a href="https://github.com/yvrjbhatiya" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>{" "}
          for more projects…
        </p>
      </div>
    </section>
  );
};

export default Project;