import { AnimSection, SectionHeader } from "../components/UI.jsx";
import portfolioData from "../data/portfolioData.js";

export default function Education() {
  return (
    <section id="education" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <SectionHeader title="Education" subtitle="my learning journey" />
        <div style={{ position: "relative", paddingLeft: 40 }}>
          <div style={{ position: "absolute", left: 16, top: 0, bottom: 0, width: 2, background: "linear-gradient(180deg,#ff3333,#cc2222,transparent)" }} />
          {portfolioData.education.map((edu, i) => (
            <AnimSection key={i} delay={i * 0.12}>
              <div style={{ position: "relative", marginBottom: 40 }}>
                <div style={{ position: "absolute", left: -31, top: 20, width: 14, height: 14, borderRadius: "50%", background: "linear-gradient(135deg,#ff3333,#cc2222)", border: "3px solid #000", boxShadow: "0 0 0 3px rgba(255,51,51,0.3)" }} />
                <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: 28, transition: "all 0.3s" }}
                  onMouseOver={e => { e.currentTarget.style.borderColor = "rgba(255,51,51,0.3)"; e.currentTarget.style.transform = "translateX(4px)"; }}
                  onMouseOut={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.transform = "translateX(0)"; }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                    <div>
                      <span style={{ fontSize: 28 }}>{edu.icon}</span>
                      <h3 style={{ fontSize: 19, fontWeight: 700, margin: "8px 0 4px", color: "#f1f5f9" }}>{edu.degree}</h3>
                      <p style={{ margin: 0, color: "#ff3333", fontWeight: 600, fontSize: 15 }}>{edu.school}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <span style={{ padding: "4px 14px", borderRadius: 100, background: "rgba(255,51,51,0.1)", color: "#ff3333", fontSize: 13, fontFamily: "'Fira Code',monospace" }}>{edu.year}</span>
                      <p style={{ margin: "8px 0 0", fontSize: 13, color: "#64748b" }}>GPA: {edu.gpa}</p>
                    </div>
                  </div>
                  <p style={{ margin: "12px 0 0", color: "#94a3b8", fontSize: 14, lineHeight: 1.7 }}>{edu.desc}</p>
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  );
}
