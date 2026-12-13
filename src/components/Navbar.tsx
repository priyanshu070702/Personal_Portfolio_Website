import { Command, Moon, Sun } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onOpenPalette: () => void;
}

export function Navbar({ theme, onToggleTheme, onOpenPalette }: NavbarProps) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand" aria-label="Priyanshu Dhapodkar Home">
          <span className="brand-mark">{PROFILE.initials}</span>
          <span>Priyanshu Dhapodkar</span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          <a href="#experience" className="nav-link">
            Experience
          </a>
          <a href="#projects" className="nav-link">
            Projects
          </a>
          <a href="#skills" className="nav-link">
            Skills
          </a>
          <a href="#contact" className="nav-link">
            Contact
          </a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onOpenPalette}
            aria-label="Open quick command palette"
            title="Quick Jump (Cmd/Ctrl + K)"
          >
            <Command size={15} />
            <span>Quick Jump</span>
            <span className="kbd-pill">⌘K</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
}
