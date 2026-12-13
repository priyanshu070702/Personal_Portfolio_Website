import { ArrowRight, Check, Copy, Github, Linkedin, Mail, MapPin, Terminal } from "lucide-react";
import { IMPACT_METRICS, PROFILE, ROLE_LENSES, RoleLens } from "../data/portfolioData";

interface HeroProps {
  activeLens: RoleLens;
  onChangeLens: (lens: RoleLens) => void;
  copiedKey: string | null;
  onCopy: (key: string, value: string, label: string) => void;
}

export function Hero({ activeLens, onChangeLens, copiedKey, onCopy }: HeroProps) {
  const currentLens = ROLE_LENSES.find((item) => item.id === activeLens) ?? ROLE_LENSES[0];

  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>
                {PROFILE.role} @ {PROFILE.company} · Pune, India
              </span>
            </div>

            <h1 className="hero-title">
              <span className="hero-name-accent">{PROFILE.name}</span>
            </h1>

            <p className="hero-headline">{currentLens.headline}</p>
            <p className="hero-summary">{currentLens.summary}</p>

            <div className="lens-bar" role="group" aria-label="Filter portfolio focus by role track">
              <span className="lens-label">FOCUS_LENS:</span>
              {ROLE_LENSES.map((lens) => (
                <button
                  key={lens.id}
                  type="button"
                  className={`lens-btn ${activeLens === lens.id ? "active" : ""}`}
                  onClick={() => onChangeLens(lens.id)}
                >
                  {lens.label}
                </button>
              ))}
            </div>

            <div className="hero-cta-row">
              <a href="#projects" className="btn-primary">
                <span>Explore Projects</span>
                <ArrowRight size={16} />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Github size={16} />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>

              <button
                type="button"
                className="btn-secondary"
                onClick={() => onCopy("hero-email", PROFILE.email, "Email")}
              >
                {copiedKey === "hero-email" ? <Check size={16} /> : <Copy size={16} />}
                <span>{copiedKey === "hero-email" ? "Copied Email" : "Copy Email"}</span>
              </button>
            </div>
          </div>

          <aside className="terminal-card" aria-label="Engineering Stack Snapshot">
            <div className="terminal-topbar">
              <div className="terminal-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="terminal-title">{currentLens.terminalTitle}</span>
              <Terminal size={14} color="var(--text-muted)" />
            </div>

            <div className="terminal-body">
              {currentLens.terminalLines.map((line) => (
                <div className="terminal-line" key={line.prefix}>
                  <span className="terminal-key">{line.prefix}</span>
                  <span className={`terminal-val ${line.accent ? "accent" : ""}`}>{line.text}</span>
                </div>
              ))}
            </div>

            <div className="terminal-footer">
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <MapPin size={13} /> {PROFILE.location}
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--accent)" }}
              >
                <Mail size={13} /> Open to high-impact roles
              </a>
            </div>
          </aside>
        </div>

        <div className="metrics-strip">
          {IMPACT_METRICS.map((metric) => (
            <div className="metric-card" key={metric.label}>
              <div className="metric-val">{metric.value}</div>
              <div className="metric-label">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
