import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Copy, ExternalLink, Search, X } from "lucide-react";
import { PROFILE, PROJECTS, ProjectItem, ROLE_LENSES, RoleLens } from "../data/portfolioData";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectLens: (lens: RoleLens) => void;
  onSelectProject: (project: ProjectItem) => void;
  onCopyEmail: () => void;
}

interface ActionEntry {
  id: string;
  label: string;
  hint: string;
  kind: "nav" | "lens" | "project" | "action";
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectLens,
  onSelectProject,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const actions = useMemo<ActionEntry[]>(() => {
    const navEntries: ActionEntry[] = [
      {
        id: "nav-exp",
        label: "Jump to Experience & Awards",
        hint: "Section",
        kind: "nav",
        run: () => {
          document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-projects",
        label: "Jump to Projects Showcase",
        hint: "Section",
        kind: "nav",
        run: () => {
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-skills",
        label: "Jump to Technical Skills",
        hint: "Section",
        kind: "nav",
        run: () => {
          document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-contact",
        label: "Jump to Contact",
        hint: "Section",
        kind: "nav",
        run: () => {
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
    ];

    const lensEntries: ActionEntry[] = ROLE_LENSES.map((lens) => ({
      id: `lens-${lens.id}`,
      label: `Switch Focus Lens: ${lens.label}`,
      hint: "Focus",
      kind: "lens",
      run: () => {
        onSelectLens(lens.id);
        onClose();
      },
    }));

    const quickActions: ActionEntry[] = [
      {
        id: "copy-email",
        label: `Copy Email (${PROFILE.email})`,
        hint: "Action",
        kind: "action",
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "open-github",
        label: "Open GitHub Profile (priyanshu070702)",
        hint: "External",
        kind: "action",
        run: () => {
          window.open(PROFILE.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];

    const projectEntries: ActionEntry[] = PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      label: project.title,
      hint: project.pinnedOnGitHub ? "Pinned Repo" : "Resume Project",
      kind: "project",
      run: () => {
        onSelectProject(project);
        onClose();
      },
    }));

    return [...navEntries, ...quickActions, ...lensEntries, ...projectEntries];
  }, [onClose, onCopyEmail, onSelectLens, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) => item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={onClose}
    >
      <div className="modal-panel palette-panel" onClick={(e) => e.stopPropagation()}>
        <div className="palette-input-wrap">
          <Search size={16} color="var(--text-muted)" />
          <input
            type="text"
            autoFocus
            placeholder="Jump to section, switch role lens, or inspect a project..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close palette">
            <X size={15} />
          </button>
        </div>

        <div className="palette-list">
          {filtered.map((item) => (
            <button key={item.id} type="button" className="palette-item" onClick={item.run}>
              <span>{item.label}</span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.74rem",
                  color: "var(--text-muted)",
                }}
              >
                {item.hint}
                {item.id === "copy-email" ? (
                  <Copy size={13} />
                ) : item.id === "open-github" ? (
                  <ExternalLink size={13} />
                ) : (
                  <ArrowRight size={13} />
                )}
              </span>
            </button>
          ))}
          {filtered.length === 0 && (
            <div style={{ padding: 20, textAlign: "center", color: "var(--text-muted)" }}>
              No matching commands.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
