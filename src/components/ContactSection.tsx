import { FormEvent, useState } from "react";
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

interface ContactSectionProps {
  copiedKey: string | null;
  onCopy: (key: string, value: string, label: string) => void;
}

export function ContactSection({ copiedKey, onCopy }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      name ? `Portfolio Inquiry from ${name}` : "Portfolio Inquiry"
    );
    const body = encodeURIComponent(
      `${message}\n\n---\nFrom: ${name || "Visitor"}${senderEmail ? ` (${senderEmail})` : ""}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Mail size={14} /> Get In Touch
          </span>
          <h2 className="section-title">Let&apos;s Build Reliable Systems Together</h2>
          <p className="section-subtitle">
            Based in {PROFILE.location}. Reach out directly for Software Engineering, Backend
            Microservices, Full-Stack, or AI/LLM Engineering opportunities.
          </p>
        </div>

        <div className="contact-grid">
          <div className="card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div className="contact-item">
              <div className="contact-item-left">
                <Mail size={18} color="var(--accent)" />
                <div style={{ minWidth: 0 }}>
                  <div className="contact-label">Email</div>
                  <div className="contact-value">{PROFILE.email}</div>
                </div>
              </div>
              <button
                type="button"
                className="text-btn"
                onClick={() => onCopy("contact-email", PROFILE.email, "Email")}
              >
                {copiedKey === "contact-email" ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedKey === "contact-email" ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <div className="contact-item">
              <div className="contact-item-left">
                <Phone size={18} color="var(--accent)" />
                <div>
                  <div className="contact-label">Phone</div>
                  <div className="contact-value">{PROFILE.phone}</div>
                </div>
              </div>
              <button
                type="button"
                className="text-btn"
                onClick={() => onCopy("contact-phone", PROFILE.phone, "Phone")}
              >
                {copiedKey === "contact-phone" ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedKey === "contact-phone" ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <div className="contact-item">
              <div className="contact-item-left">
                <MapPin size={18} color="var(--accent)" />
                <div>
                  <div className="contact-label">Location</div>
                  <div className="contact-value">{PROFILE.location}</div>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ flex: 1, justifyContent: "center" }}
              >
                <Github size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ flex: 1, justifyContent: "center" }}
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <form className="card form-grid" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                placeholder="Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Your Email</label>
              <input
                id="contact-email"
                type="email"
                placeholder="jane@company.com"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                placeholder="Share details about the role, project, or collaboration..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-primary" style={{ justifyContent: "center" }}>
              <Send size={15} />
              <span>Compose Email Draft</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
