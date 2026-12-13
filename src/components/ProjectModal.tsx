import { Fragment, useEffect } from "react";
import { ArrowUpRight, Pin, X } from "lucide-react";
import { ProjectItem } from "../data/portfolioData";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 16,
            marginBottom: 14,
          }}
        >
          <div>
            <div className="project-badges" style={{ marginBottom: 10 }}>
              {project.pinnedOnGitHub ? (
                <span className="tag accent" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  <Pin size={11} /> Pinned GitHub Repo
                </span>
              ) : (
                <span className="tag amber">Enterprise / Resume Highlight</span>
              )}
              <span className="tag">{project.year}</span>
              {project.language && <span className="tag">{project.language}</span>}
            </div>

            <h3 id="project-modal-title" className="project-title" style={{ fontSize: "1.4rem" }}>
              {project.title}
            </h3>
            <p className="project-subtitle" style={{ marginBottom: 0 }}>
              {project.subtitle}
            </p>
          </div>

          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        <p style={{ color: "var(--text-secondary)", marginBottom: 18 }}>{project.summary}</p>

        <div
          style={{
            padding: 16,
            borderRadius: "var(--radius-md)",
            background: "var(--bg-subtle)",
            border: "1px solid var(--border)",
            marginBottom: 20,
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.74rem",
              color: "var(--accent)",
              textTransform: "uppercase",
              marginBottom: 6,
            }}
          >
            Engineering Problem Solved
          </div>
          <div style={{ fontSize: "0.92rem", color: "var(--text-primary)" }}>
            {project.problemSolved}
          </div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.74rem",
              color: "var(--text-muted)",
              textTransform: "uppercase",
            }}
          >
            Architecture Pipeline
          </div>
          <div className="flow-steps">
            {project.architectureFlow.map((step, index) => (
              <Fragment key={step}>
                <span className="flow-chip">{step}</span>
                {index < project.architectureFlow.length - 1 && (
                  <span className="flow-arrow" aria-hidden="true">
                    -&gt;
                  </span>
                )}
              </Fragment>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.74rem",
              color: "var(--text-muted)",
              textTransform: "uppercase",
              marginBottom: 10,
            }}
          >
            Key Implementation Highlights
          </div>
          <ul className="bullet-list" style={{ marginBottom: 0 }}>
            {project.highlights.map((item) => (
              <li className="bullet-item highlighted" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="tag-row" style={{ marginBottom: 22 }}>
          {project.techStack.map((tech) => (
            <span className="tag" key={tech}>
              {tech}
            </span>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
          <button type="button" className="btn-secondary" onClick={onClose}>
            Close
          </button>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <span>Open on GitHub</span>
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
