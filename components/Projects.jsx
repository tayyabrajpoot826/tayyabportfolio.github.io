"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { CardArrow } from "./Icons";

const VISIBLE = 6;

function ProjectCard({ project, number, isExtra }) {
  const link = { href: project.url, target: "_blank", rel: "noopener noreferrer" };
  const extraIndex = number - VISIBLE - 1;

  return (
    <article
      className={isExtra ? "project-card project-card-extra" : "project-card"}
      style={isExtra ? { animationDelay: `${extraIndex * 0.1}s` } : undefined}
    >
      <span className="project-number" aria-hidden="true">
        {String(number).padStart(2, "0")}
      </span>
      <div className="project-image">
        <Image
          src={project.image}
          alt={`${project.title} website`}
          fill
          sizes="(max-width: 767px) calc(100vw - 30px), (max-width: 1366px) 50vw, 633px"
        />
        <div className="project-overlay">
          <a className="project-visit" {...link}>
            Visit Live Site <CardArrow />
          </a>
        </div>
      </div>
      <div className="project-info">
        <div className="project-header">
          <h3 className="project-title">{project.title}</h3>
          <a className="project-link" aria-label={`Open ${project.title}`} {...link}>
            <CardArrow />
          </a>
        </div>
        <p className="project-description">{project.description}</p>
        <ul className="project-tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Projects({ id, title, projects }) {
  const [isExpanded, setExpanded] = useState(false);
  const container = useRef(null);
  const shown = isExpanded ? projects : projects.slice(0, VISIBLE);

  function toggle() {
    if (isExpanded) container.current.scrollIntoView({ behavior: "smooth", block: "start" });
    setExpanded(!isExpanded);
  }

  return (
    <section className="projects" id={id}>
      <div className="projects-inner" ref={container}>
        <p className="projects-label">MY LATEST PROJECTS</p>
        <h2 className="projects-heading">{title}</h2>
        <div className="projects-grid">
          {shown.map((project, i) => (
            <ProjectCard key={project.url} project={project} number={i + 1} isExtra={i >= VISIBLE} />
          ))}
        </div>
        <button type="button" className="projects-toggle" aria-expanded={isExpanded} onClick={toggle}>
          <span>{isExpanded ? "Show Less" : "View All Projects ↓"}</span>
        </button>
      </div>
    </section>
  );
}
