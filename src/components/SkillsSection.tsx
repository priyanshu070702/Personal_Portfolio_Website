import { Cpu } from "lucide-react";
import { RoleLens, SKILL_GROUPS } from "../data/portfolioData";

interface SkillsSectionProps {
  activeLens: RoleLens;
}

export function SkillsSection({ activeLens }: SkillsSectionProps) {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Cpu size={14} /> Technical Matrix
          </span>
          <h2 className="section-title">Core Engineering Stack</h2>
          <p className="section-subtitle">
            Breadth across modern frontend frameworks, fault-tolerant Java &amp; Python backend
            services, cloud infrastructure, and production LLM/RAG orchestration.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => {
            const isFocused = activeLens === "all" || group.lenses.includes(activeLens);
            const stateClass = activeLens === "all" ? "" : isFocused ? "focused" : "dimmed";
            return (
              <article className={`card skill-card ${stateClass}`} key={group.id}>
                <h3 className="skill-card-title">{group.title}</h3>
                <p className="skill-card-desc">{group.description}</p>
                <div className="tag-row">
                  {group.skills.map((skill) => (
                    <span className={`tag ${activeLens !== "all" && isFocused ? "accent" : ""}`} key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
