import { AnimSection, SectionHeader } from "../components/UI.jsx";
import portfolioData from "../data/portfolioData.js";

export default function Resume() {
  const { personal, experience, education } = portfolioData;

  return (
    <section id="resume" style={{ padding: "100px 24px", background: "rgba(255,255,255,0.018)" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <SectionHeader title="Resume" subtitle="my cv" />

        {/* Download button — opens PDF in new tab AND triggers download */}
        <AnimSection>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <a
              href="/cv.pdf"
              download="Shubham_CV.pdf"
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                padding: "14px 36px", borderRadius: 12,
                background: "linear-gradient(135deg,#ff3333,#cc2222)",
                color: "#fff", fontWeight: 600, fontSize: 16,
                textDecoration: "none",
                boxShadow: "0 8px 32px rgba(255,51,51,0.35)",
                transition: "all 0.3s",
              }}
              onMouseOver={e => e.currentTarget.style.transform = "translateY(-2px)"}
              onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download My CV (PDF)
            </a>
            <p style={{ marginTop: 12, fontSize: 13, color: "rgba(255,255,255,0.25)", fontFamily: "'Fira Code',monospace" }}>
              // only you can download this — the file is served from your own server
            </p>
          </div>

          {/* Inline CV Preview Card */}
          <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: 40 }}>
            {/* Header */}
            <div style={{ borderBottom: "2px solid rgba(255,255,255,0.08)", paddingBottom: 24, marginBottom: 28 }}>
              <h3 style={{ fontSize: 30, fontFamily: "'Playfair Display',serif", margin: "0 0 6px", color: "#f1f5f9" }}>{personal.name}</h3>
              <p style={{ color: "#ff3333", fontWeight: 600, margin: "0 0 14px", fontSize: 16 }}>{personal.title}</p>
              <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
                {[personal.email, personal.phone, personal.location].map((v, i) => (
                  <span key={i} style={{ fontSize: 13, color: "#64748b" }}>{v}</span>
                ))}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36 }} className="cv-grid">
              {/* Skills */}
              <div>
                <h4 style={{ fontSize: 12, fontFamily: "'Fira Code',monospace", color: "#ff3333", letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 }}>// Skills</h4>
                {[
                  { label: "Languages", val: "Java, C++, Python, SQL" },
                  { label: "Frameworks", val: "Node, React, Express" },
                  { label: "Tools", val: "GitHub, MySQL, VS Code" },
                  { label: "Soft Skills", val: "Adaptability, Team Collaboration, Analytical Thinking" },
                ].map((s, i) => (
                  <div key={i} style={{ marginBottom: 10 }}>
                    <span style={{ fontSize: 12, color: "#64748b" }}>{s.label}: </span>
                    <span style={{ fontSize: 13, color: "#e2e8f0" }}>{s.val}</span>
                  </div>
                ))}
              </div>

              {/* Education */}
              <div>
                <h4 style={{ fontSize: 12, fontFamily: "'Fira Code',monospace", color: "#ff3333", letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 }}>// Education</h4>
                {education.map((edu, i) => (
                  <div key={i} style={{ marginBottom: 14, paddingBottom: 14, borderBottom: i < education.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                    <p style={{ fontWeight: 600, margin: 0, color: "#e2e8f0", fontSize: 13 }}>{edu.degree}</p>
                    <p style={{ margin: "2px 0 0", fontSize: 12, color: "#ff3333" }}>{edu.school} · {edu.year}</p>
                    <p style={{ margin: "2px 0 0", fontSize: 12, color: "#475569" }}>{edu.gpa}</p>
                  </div>
                ))}
              </div>

              {/* Projects */}
              <div style={{ gridColumn: "1 / -1" }}>
                <h4 style={{ fontSize: 12, fontFamily: "'Fira Code',monospace", color: "#ff3333", letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 }}>// Projects</h4>
                {portfolioData.projects.map((p, i) => (
                  <div key={i} style={{ marginBottom: 14, paddingBottom: 14, borderBottom: i < portfolioData.projects.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
                      <p style={{ fontWeight: 600, margin: 0, color: "#e2e8f0", fontSize: 13 }}>{p.title}</p>
                      <span style={{ fontSize: 12, color: "#475569", fontFamily: "'Fira Code',monospace" }}>{p.date}</span>
                    </div>
                    <p style={{ margin: "4px 0 0", fontSize: 13, color: "#94a3b8", lineHeight: 1.6 }}>{p.desc}</p>
                    <p style={{ margin: "4px 0 0", fontSize: 12, color: "#64748b" }}>Tech: {p.tech.join(", ")}</p>
                  </div>
                ))}
              </div>

              {/* Certifications */}
              <div>
                <h4 style={{ fontSize: 12, fontFamily: "'Fira Code',monospace", color: "#ff3333", letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 }}>// Certifications</h4>
                {portfolioData.certifications.map((c, i) => (
                  <div key={i} style={{ marginBottom: 8 }}>
                    <p style={{ fontWeight: 600, margin: 0, color: "#e2e8f0", fontSize: 13 }}>{c.title}</p>
                    <p style={{ margin: "2px 0 0", fontSize: 12, color: "#64748b" }}>{c.issuer} · {c.date}</p>
                  </div>
                ))}
              </div>

              {/* Achievements */}
              <div>
                <h4 style={{ fontSize: 12, fontFamily: "'Fira Code',monospace", color: "#ff3333", letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 }}>// Achievements</h4>
                {portfolioData.achievements.map((a, i) => (
                  <div key={i} style={{ marginBottom: 8 }}>
                    <p style={{ fontWeight: 600, margin: 0, color: "#e2e8f0", fontSize: 13 }}>{a.title}</p>
                    <p style={{ margin: "2px 0 0", fontSize: 12, color: "#64748b" }}>{a.org} · {a.year}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimSection>
      </div>
      <style>{`@media(max-width:600px){.cv-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}
