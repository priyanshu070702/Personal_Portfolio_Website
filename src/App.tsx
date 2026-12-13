import { useCallback, useEffect, useState } from "react";
import { Check } from "lucide-react";
import { CommandPalette } from "./components/CommandPalette";
import { ContactSection } from "./components/ContactSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { ProjectModal } from "./components/ProjectModal";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";
import { PROFILE, ProjectItem, RoleLens } from "./data/portfolioData";

export function App() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = window.localStorage.getItem("pd-portfolio-theme");
    return saved === "light" ? "light" : "dark";
  });
  const [activeLens, setActiveLens] = useState<RoleLens>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("pd-portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 2400);
  }, []);

  const handleCopy = useCallback(
    async (key: string, value: string, label: string) => {
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const input = document.createElement("input");
        input.value = value;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setCopiedKey(key);
      showToast(`${label} copied to clipboard`);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    },
    [showToast]
  );

  return (
    <div className="app-shell">
      <div className="ambient-backdrop" aria-hidden="true" />

      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main>
        <Hero
          activeLens={activeLens}
          onChangeLens={setActiveLens}
          copiedKey={copiedKey}
          onCopy={handleCopy}
        />

        <ExperienceSection activeLens={activeLens} />

        <ProjectsSection activeLens={activeLens} onSelectProject={setSelectedProject} />

        <SkillsSection activeLens={activeLens} />

        <ContactSection copiedKey={copiedKey} onCopy={handleCopy} />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React &amp; TypeScript.
          </span>
          <span>
            {PROFILE.role} @ {PROFILE.company} ·{" "}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--accent)" }}
            >
              @{PROFILE.githubHandle}
            </a>
          </span>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectLens={setActiveLens}
        onSelectProject={setSelectedProject}
        onCopyEmail={() => handleCopy("palette-email", PROFILE.email, "Email")}
      />

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          <Check size={15} />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
