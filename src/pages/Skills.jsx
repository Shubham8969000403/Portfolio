import { AnimSection, SectionHeader, SkillBar } from "../components/UI.jsx";
import portfolioData from "../data/portfolioData.js";

export default function Skills() {
  return (
    <section id="skills" style={{ padding: "100px 24px", background: "rgba(255,255,255,0.018)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionHeader title="Skills" subtitle="my expertise" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
          {portfolioData.skills.map((cat, ci) => (
            <AnimSection key={ci} delay={ci * 0.1}>
              <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: 28 }}>
                <h3 style={{ fontSize: 13, fontFamily: "'Fira Code',monospace", color: "#ff3333", letterSpacing: 2, textTransform: "uppercase", marginBottom: 24 }}>// {cat.category}</h3>
                {cat.items.map((skill, si) => (
                  <SkillBar key={si} name={skill.name} level={skill.level} delay={si * 0.1} />
                ))}
              </div>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  );
}
