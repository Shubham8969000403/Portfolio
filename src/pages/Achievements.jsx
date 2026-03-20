import { AnimSection, SectionHeader } from "../components/UI.jsx";
import portfolioData from "../data/portfolioData.js";

export default function Achievements() {
  return (
    <section id="achievements" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <SectionHeader title="Achievements" subtitle="milestones" />
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {portfolioData.achievements.map((ach, i) => (
            <AnimSection key={i} delay={i * 0.1}>
              <a
                href={ach.link || "#"}
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: "none", display: "block" }}
              >
                <div
                  style={{
                    display: "flex", gap: 20, alignItems: "flex-start",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 16, padding: 24, transition: "all 0.3s", cursor: "none",
                  }}
                  onMouseOver={e => {
                    e.currentTarget.style.borderColor = "rgba(255,51,51,0.4)";
                    e.currentTarget.style.transform = "translateX(4px)";
                    e.currentTarget.style.boxShadow = "0 8px 28px rgba(255,51,51,0.1)";
                  }}
                  onMouseOut={e => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                    e.currentTarget.style.transform = "translateX(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div style={{ fontSize: 36, flexShrink: 0 }}>{ach.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 6 }}>
                      <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#f1f5f9" }}>{ach.title}</h3>
                      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <span style={{ fontSize: 13, color: "#ff3333", fontWeight: 600 }}>{ach.org}</span>
                        <span style={{ fontSize: 12, fontFamily: "'Fira Code',monospace", color: "#475569", padding: "2px 10px", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 100 }}>{ach.year}</span>
                      </div>
                    </div>
                    <p style={{ margin: "0 0 10px", fontSize: 14, color: "#94a3b8", lineHeight: 1.7 }}>{ach.desc}</p>
                    {ach.link && (
                      <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: "#ff3333", opacity: 0.8 }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                          <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                        </svg>
                        View on HackerRank
                      </div>
                    )}
                  </div>
                </div>
              </a>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  );
}
