import { Award, Briefcase, GraduationCap } from "lucide-react";
import { ACHIEVEMENTS, EXPERIENCES, PROFILE, RoleLens } from "../data/portfolioData";

interface ExperienceSectionProps {
  activeLens: RoleLens;
}

export function ExperienceSection({ activeLens }: ExperienceSectionProps) {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Briefcase size={14} /> Experience &amp; Recognition
          </span>
          <h2 className="section-title">Production Engineering Track Record</h2>
          <p className="section-subtitle">
            From enterprise financial microservices and multilingual React frameworks at Fiserv to
            full-stack web delivery at Brainvire. Switch the focus lens above to highlight
            role-specific impact.
          </p>
        </div>

        <div className="experience-layout">
          <div className="timeline">
            {EXPERIENCES.map((exp) => (
              <article className="card" key={exp.id}>
                <div className="exp-header">
                  <div>
                    <h3 className="exp-company">{exp.company}</h3>
                    <div className="exp-role">{exp.role}</div>
                  </div>
                  <div className="exp-meta">
                    <span className="exp-badge">{exp.badge}</span>
                    <div>{exp.period}</div>
                    <div>{exp.location}</div>
                  </div>
                </div>

                <p className="exp-summary">{exp.summary}</p>

                <ul className="bullet-list">
                  {exp.bullets.map((bullet) => {
                    const isRelevant = activeLens === "all" || bullet.lenses.includes(activeLens);
                    const stateClass =
                      activeLens === "all" ? "" : isRelevant ? "highlighted" : "dimmed";
                    return (
                      <li key={bullet.text} className={`bullet-item ${stateClass}`}>
                        {bullet.text}
                      </li>
                    );
                  })}
                </ul>

                <div className="tag-row">
                  {exp.stack.map((tech) => (
                    <span className="tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="side-column">
            <article className="card">
              <span className="section-eyebrow" style={{ marginBottom: 10 }}>
                <GraduationCap size={14} /> Education
              </span>
              <h3 className="exp-company" style={{ fontSize: "1.12rem" }}>
                {PROFILE.education.institution}
              </h3>
              <div className="exp-role" style={{ fontSize: "0.92rem", marginBottom: 6 }}>
                {PROFILE.education.degree}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.78rem",
                  color: "var(--text-muted)",
                  marginBottom: 14,
                }}
              >
                {PROFILE.education.period} · CGPA: {PROFILE.education.cgpa}
              </div>
              <div className="tag-row">
                {PROFILE.education.coursework.map((course) => (
                  <span className="tag" key={course}>
                    {course}
                  </span>
                ))}
              </div>
            </article>

            <article className="card">
              <span className="section-eyebrow" style={{ marginBottom: 4 }}>
                <Award size={14} /> Honors &amp; Awards
              </span>
              <div className="award-list">
                {ACHIEVEMENTS.map((award) => (
                  <div className="award-item" key={award.id}>
                    <div className="award-title">{award.title}</div>
                    <div className="award-issuer">{award.issuer}</div>
                    <p className="award-desc">{award.description}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
