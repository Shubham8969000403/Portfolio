import { AnimSection, SectionHeader } from "../components/UI.jsx";

export default function Internship() {
  return (
    <section id="internship" style={{ padding: "100px 24px", background: "rgba(255,255,255,0.018)" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <SectionHeader title="Internship" subtitle="work experience" />

        {/* LPU Java Maestro — Summer Training */}
        <AnimSection delay={0}>
          <div style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,51,51,0.25)",
            borderRadius: 20, padding: 36, marginBottom: 28,
            position: "relative", overflow: "hidden",
          }}>
            {/* Glow accent */}
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg,#ff3333,#cc2222)" }} />

            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 20 }}>
              <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(255,51,51,0.12)", border: "1px solid rgba(255,51,51,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0 }}>
                  ☕
                </div>
                <div>
                  <h3 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 4px", color: "#f1f5f9" }}>
                    Java Maestro — GUI Application Development
                  </h3>
                  <p style={{ margin: 0, color: "#ff3333", fontWeight: 600, fontSize: 15 }}>
                    Centre for Professional Enhancement · Lovely Professional University
                  </p>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                <span style={{ padding: "5px 14px", borderRadius: 100, background: "rgba(255,51,51,0.1)", color: "#ff3333", fontSize: 13, fontFamily: "'Fira Code',monospace" }}>
                  12 Jun – 13 Jul 2025
                </span>
                <span style={{ padding: "4px 12px", borderRadius: 100, background: "rgba(16,185,129,0.1)", color: "#10b981", fontSize: 12, fontWeight: 600, border: "1px solid rgba(16,185,129,0.2)" }}>
                  O Grade · 90%+
                </span>
              </div>
            </div>

            {/* Summary */}
            <p style={{ fontSize: 15, color: "#94a3b8", lineHeight: 1.85, margin: "0 0 20px" }}>
              Completed an intensive 32-day hands-on skill development program at LPU's Centre for Professional Enhancement.
              The training covered building real-world <strong style={{ color: "#e2e8f0" }}>Java GUI desktop applications</strong> using
              Swing and AWT frameworks — focusing on event-driven programming, layout management,
              component design, and integrating business logic with interactive interfaces.
              Achieved the highest <strong style={{ color: "#ff3333" }}>O Grade (90% and above)</strong> in the program assessment.
            </p>

            {/* What I learned */}
            <div style={{ marginBottom: 20 }}>
              <p style={{ fontSize: 13, color: "#475569", marginBottom: 12, fontFamily: "'Fira Code',monospace" }}>// key learnings</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 10 }}>
                {[
                  "Java Swing & AWT Frameworks",
                  "Event-Driven Programming",
                  "GUI Layout Managers",
                  "Component Design Patterns",
                  "Timer & Animation in Java",
                  "Score Tracking & Game Logic",
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 10, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#ff3333", flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: "#94a3b8" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech + cert link */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {["Java", "Swing", "AWT", "OOP", "GUI Development"].map(t => (
                  <span key={t} style={{ padding: "4px 12px", borderRadius: 6, fontSize: 12, background: "rgba(255,255,255,0.05)", color: "#94a3b8", border: "1px solid rgba(255,255,255,0.08)" }}>{t}</span>
                ))}
              </div>
              <a href="/certificatesummer.pdf" target="_blank" rel="noreferrer" style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "10px 20px", borderRadius: 10,
                border: "1px solid rgba(255,51,51,0.3)",
                background: "rgba(255,51,51,0.08)",
                color: "#ff3333", textDecoration: "none",
                fontSize: 13, fontWeight: 600, transition: "all 0.2s",
              }}
                onMouseOver={e => e.currentTarget.style.background = "rgba(255,51,51,0.18)"}
                onMouseOut={e => e.currentTarget.style.background = "rgba(255,51,51,0.08)"}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                </svg>
                View Certificate
              </a>
            </div>
          </div>
        </AnimSection>

        {/* Seeking more */}
        <AnimSection delay={0.15}>
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 18, padding: 32, textAlign: "center" }}>
            <div style={{ fontSize: 44, marginBottom: 14 }}>🚀</div>
            <h3 style={{ fontSize: 18, fontFamily: "'Playfair Display',serif", fontWeight: 700, margin: "0 0 10px", color: "#f1f5f9" }}>
              Actively Seeking Internship Opportunities
            </h3>
            <p style={{ fontSize: 15, color: "#94a3b8", maxWidth: 480, margin: "0 auto 24px", lineHeight: 1.8 }}>
              Looking for roles in Full-Stack Development, Java Engineering, or Software Development.
              Ready to contribute and grow in a professional environment.
            </p>
            <a href="mailto:sh.ubham8969000403@gmail.com" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "12px 28px", borderRadius: 12,
              background: "linear-gradient(135deg,#ff3333,#cc2222)",
              color: "#fff", fontWeight: 600, fontSize: 14,
              textDecoration: "none", boxShadow: "0 8px 24px rgba(255,51,51,0.25)",
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              Hire Me — sh.ubham8969000403@gmail.com
            </a>
          </div>
        </AnimSection>
      </div>
    </section>
  );
}
