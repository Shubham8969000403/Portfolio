import { AnimSection, SectionHeader } from "../components/UI.jsx";
import portfolioData from "../data/portfolioData.js";

const card = {
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 16,
  padding: 24,
};

export default function About() {
  const { about } = portfolioData;
  return (
    <section id="about" style={{ padding: "100px 24px", maxWidth: 900, margin: "0 auto" }}>
      <SectionHeader title="About Me" subtitle="who i am" />
      <AnimSection delay={0}>
        <p style={{ fontSize: 17, lineHeight: 1.9, color: "#94a3b8", marginBottom: 36 }}>
          {about.description}
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 36 }}>
          {about.highlights.map((h, i) => (
            <div key={i} style={{ ...card, textAlign: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: "#ff3333", fontFamily: "'Playfair Display', serif" }}>
                {h.split(" ")[0]}
              </div>
              <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>
                {h.split(" ").slice(1).join(" ")}
              </div>
            </div>
          ))}
        </div>
        <div>
          <p style={{ fontSize: 14, color: "#64748b", marginBottom: 12, fontFamily: "'Fira Code', monospace" }}>
            // interests
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {about.interests.map((int, i) => (
              <span key={i} style={{
                padding: "6px 16px", borderRadius: 100, fontSize: 13,
                background: "rgba(255,51,51,0.1)", color: "#ff3333",
                border: "1px solid rgba(255,51,51,0.2)",
              }}>{int}</span>
            ))}
          </div>
        </div>
      </AnimSection>
    </section>
  );
}
