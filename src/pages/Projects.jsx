import { useState } from "react";
import { AnimSection, SectionHeader } from "../components/UI.jsx";
import portfolioData from "../data/portfolioData.js";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const allTech = ["All", ...new Set(portfolioData.projects.flatMap(p => p.tech))].slice(0, 10);
  const filtered = filter === "All"
    ? portfolioData.projects
    : portfolioData.projects.filter(p => p.tech.includes(filter));

  return (
    <section id="projects" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionHeader title="Projects" subtitle="what i've built" />

        {/* Filter pills */}
        <AnimSection>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", marginBottom: 48 }}>
            {allTech.map(tech => (
              <button key={tech} onClick={() => setFilter(tech)} style={{
                padding: "8px 20px", borderRadius: 100, cursor: "none", fontSize: 13,
                border: `1px solid ${filter === tech ? "#ff3333" : "rgba(255,255,255,0.1)"}`,
                background: filter === tech ? "#ff3333" : "transparent",
                color: filter === tech ? "#fff" : "#94a3b8",
                fontWeight: filter === tech ? 600 : 400,
                transition: "all 0.2s", fontFamily: "'DM Sans',sans-serif",
              }}>{tech}</button>
            ))}
          </div>
        </AnimSection>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24 }}>
          {filtered.map((proj, i) => (
            <AnimSection key={proj.id} delay={i * 0.07}>
              <div style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 20, overflow: "hidden",
                height: "100%", transition: "all 0.3s",
                display: "flex", flexDirection: "column",
              }}
                onMouseOver={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.borderColor = proj.color + "55"; e.currentTarget.style.boxShadow = `0 20px 48px ${proj.color}18`; }}
                onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                {/* Card header */}
                <div style={{ height: 110, background: `linear-gradient(135deg, ${proj.color}18, ${proj.color}06)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 54, position: "relative", borderBottom: `1px solid ${proj.color}20` }}>
                  {proj.featured && (
                    <span style={{ position: "absolute", top: 12, right: 12, padding: "3px 12px", borderRadius: 100, background: proj.color, color: "#fff", fontSize: 11, fontWeight: 600 }}>Featured</span>
                  )}
                  <span style={{ position: "absolute", bottom: 10, left: 14, fontSize: 11, fontFamily: "'Fira Code',monospace", color: proj.color + "99" }}>{proj.date}</span>
                  {proj.emoji}
                </div>

                {/* Body */}
                <div style={{ padding: 24, flex: 1, display: "flex", flexDirection: "column" }}>
                  <h3 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 10px", color: "#f1f5f9" }}>{proj.title}</h3>
                  <p style={{ fontSize: 14, color: "#94a3b8", lineHeight: 1.7, margin: "0 0 16px", flex: 1 }}>{proj.desc}</p>

                  {/* Tech tags */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                    {proj.tech.map(t => (
                      <span key={t} style={{ padding: "3px 10px", borderRadius: 6, fontSize: 12, background: "rgba(255,255,255,0.05)", color: "#94a3b8", border: "1px solid rgba(255,255,255,0.08)" }}>{t}</span>
                    ))}
                  </div>

                  {/* GitHub button only — no demo */}
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                      padding: "10px 20px", borderRadius: 10,
                      border: `1px solid ${proj.color}40`,
                      background: `${proj.color}10`,
                      color: proj.color, textDecoration: "none",
                      fontSize: 14, fontWeight: 600, transition: "all 0.2s",
                    }}
                    onMouseOver={e => { e.currentTarget.style.background = proj.color + "25"; }}
                    onMouseOut={e => { e.currentTarget.style.background = proj.color + "10"; }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                    </svg>
                    View on GitHub
                  </a>
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  );
}
