import { useMemo, useState } from "react";
import { ArrowUpRight, FolderGit2, Layers, Pin, Search, Star } from "lucide-react";
import { PROJECTS, ProjectCategory, ProjectItem, RoleLens } from "../data/portfolioData";

interface ProjectsSectionProps {
  activeLens: RoleLens;
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects (10)" },
  { id: "pinned", label: "Pinned on GitHub (6)" },
  { id: "ai-agents", label: "AI & Agents" },
  { id: "rag-search", label: "RAG & Search" },
  { id: "fullstack-batch", label: "Full-Stack & Batch" },
];

export function ProjectsSection({ activeLens, onSelectProject }: ProjectsSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>("all");
  const [query, setQuery] = useState("");

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCat = category === "all" || project.categories.includes(category);
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    }).sort((a, b) => {
      if (activeLens !== "all") {
        const aMatch = a.lenses.includes(activeLens) ? 1 : 0;
        const bMatch = b.lenses.includes(activeLens) ? 1 : 0;
        if (aMatch !== bMatch) return bMatch - aMatch;
      }
      return Number(b.pinnedOnGitHub) - Number(a.pinnedOnGitHub);
    });
  }, [category, query, activeLens]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <FolderGit2 size={14} /> Pinned GitHub &amp; Featured Systems
          </span>
          <h2 className="section-title">Projects &amp; Engineering Architecture</h2>
          <p className="section-subtitle">
            All 6 pinned repositories from{" "}
            <a
              href="https://github.com/priyanshu070702"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--accent)", textDecoration: "underline" }}
            >
              github.com/priyanshu070702
            </a>{" "}
            alongside enterprise and full-stack platforms across AI, RAG, Spring Batch, and Next.js.
          </p>
        </div>

        <div className="projects-controls">
          <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={category === tab.id}
                className={`filter-tab ${category === tab.id ? "active" : ""}`}
                onClick={() => setCategory(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="search-box">
            <Search size={15} />
            <input
              type="search"
              placeholder="Search tech or project..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search projects"
            />
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="card" style={{ textAlign: "center", color: "var(--text-secondary)" }}>
            No projects match "{query}".{" "}
            <button
              type="button"
              className="text-btn"
              style={{ marginLeft: 8 }}
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="projects-grid">
            {filteredProjects.map((project) => {
              const lensMatch = activeLens === "all" || project.lenses.includes(activeLens);
              return (
                <article
                  className="project-card"
                  key={project.id}
                  style={{ opacity: lensMatch ? 1 : 0.62 }}
                >
                  <div>
                    <div className="project-top">
                      <div className="project-badges">
                        {project.pinnedOnGitHub ? (
                          <span className="tag accent" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                            <Pin size={11} /> Pinned GitHub
                          </span>
                        ) : (
                          <span className="tag amber">Enterprise / Resume</span>
                        )}
                        {project.language && <span className="tag">{project.language}</span>}
                        {typeof project.stars === "number" && project.stars > 0 && (
                          <span className="tag" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                            <Star size={11} /> {project.stars}
                          </span>
                        )}
                      </div>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.75rem",
                          color: "var(--text-muted)",
                        }}
                      >
                        {project.year}
                      </span>
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                    <p className="project-summary">{project.summary}</p>
                  </div>

                  <div>
                    <div className="tag-row" style={{ marginBottom: 16 }}>
                      {project.techStack.slice(0, 6).map((tech) => (
                        <span className="tag" key={tech}>
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 6 && (
                        <span className="tag">+{project.techStack.length - 6} more</span>
                      )}
                    </div>

                    <div className="project-actions">
                      <button
                        type="button"
                        className="text-btn"
                        onClick={() => onSelectProject(project)}
                      >
                        <Layers size={14} />
                        <span>Architecture &amp; Details</span>
                      </button>

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-btn"
                        >
                          <span>View Repo</span>
                          <ArrowUpRight size={14} />
                        </a>
                      ) : (
                        <span
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.74rem",
                            color: "var(--text-muted)",
                          }}
                        >
                          Internal / Production System
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
