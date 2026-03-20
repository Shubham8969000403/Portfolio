import { AnimSection, SectionHeader } from "../components/UI.jsx";
import portfolioData from "../data/portfolioData.js";

export default function Certifications() {
  return (
    <section id="certifications" style={{ padding: "100px 24px", background: "rgba(255,255,255,0.018)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionHeader title="Certifications" subtitle="credentials" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
          {portfolioData.certifications.map((cert, i) => (
            <AnimSection key={i} delay={i * 0.07}>
              <a
                href={cert.link || "#"}
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: "none", display: "block" }}
              >
                <div
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 16, padding: 24,
                    display: "flex", gap: 16, alignItems: "flex-start",
                    transition: "all 0.3s", height: "100%", cursor: "none",
                  }}
                  onMouseOver={e => {
                    e.currentTarget.style.borderColor = cert.color + "70";
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = `0 12px 32px ${cert.color}18`;
                  }}
                  onMouseOut={e => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  {/* Badge */}
                  <div style={{
                    width: 54, height: 54, borderRadius: 14, flexShrink: 0,
                    background: cert.color + "15",
                    border: `1px solid ${cert.color}30`,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26,
                  }}>
                    {cert.badge}
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{ fontSize: 14, fontWeight: 600, margin: "0 0 5px", color: "#f1f5f9", lineHeight: 1.4 }}>
                      {cert.title}
                    </h3>
                    <p style={{ margin: "0 0 4px", fontSize: 13, color: "#64748b" }}>{cert.issuer}</p>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 6 }}>
                      <span style={{ fontSize: 12, fontFamily: "'Fira Code',monospace", color: cert.color }}>{cert.date}</span>
                      {cert.grade && (
                        <span style={{ fontSize: 11, padding: "2px 10px", borderRadius: 100, background: cert.color + "15", color: cert.color, border: `1px solid ${cert.color}30`, fontWeight: 600 }}>
                          {cert.grade}
                        </span>
                      )}
                    </div>
                    {/* View link indicator */}
                    <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: cert.color, opacity: 0.8 }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                        <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                      </svg>
                      View Certificate
                    </div>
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
