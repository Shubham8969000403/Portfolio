import { AnimSection, SectionHeader } from "../components/UI.jsx";

const platforms = [
  {
    name: "HackerRank",
    handle: "@sh_ubham89690001",
    url: "https://www.hackerrank.com/sh_ubham89690001",
    color: "#1ba94c",
    bg: "rgba(27,169,76,0.1)",
    border: "rgba(27,169,76,0.3)",
    logo: "HR",
    stats: [
      { label: "C++ Rating", value: "5 Stars ⭐⭐⭐⭐⭐" },
      { label: "Java Rating", value: "4 Stars ⭐⭐⭐⭐" },
    ],
  },
  {
    name: "LeetCode",
    handle: "@Shubham7637",
    url: "https://leetcode.com/u/Shubham7637/",
    color: "#ffa116",
    bg: "rgba(255,161,22,0.1)",
    border: "rgba(255,161,22,0.3)",
    logo: "LC",
    stats: [
      { label: "Problems Solved", value: "70+ Solved" },
    ],
  },
];

export default function Competitive() {
  return (
    <section id="competitive" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <SectionHeader title="Competitive Programming" subtitle="coding platforms" />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
          {platforms.map((p, i) => (
            <AnimSection key={i} delay={i * 0.1}>
              <a href={p.url} target="_blank" rel="noreferrer" style={{ textDecoration: "none", display: "block" }}>
                <div style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 20, padding: 28, height: "100%",
                  transition: "all 0.3s", cursor: "none",
                }}
                  onMouseOver={e => { e.currentTarget.style.borderColor = p.border; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 14px 40px ${p.color}18`; }}
                  onMouseOut={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  {/* Header */}
                  <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
                    <div style={{ width: 52, height: 52, borderRadius: 14, background: p.bg, border: `1px solid ${p.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 700, color: p.color, fontFamily: "'Fira Code',monospace", flexShrink: 0 }}>
                      {p.logo}
                    </div>
                    <div>
                      <h3 style={{ fontSize: 17, fontWeight: 700, margin: 0, color: "#f1f5f9" }}>{p.name}</h3>
                      <p style={{ fontSize: 13, margin: "2px 0 0", color: p.color, fontFamily: "'Fira Code',monospace" }}>{p.handle}</p>
                    </div>
                  </div>

                  {/* Stats */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                    {p.stats.map((s, si) => (
                      <div key={si} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 14px", borderRadius: 10, background: p.bg, border: `1px solid ${p.border}` }}>
                        <span style={{ fontSize: 12, color: "#94a3b8" }}>{s.label}</span>
                        <span style={{ fontSize: 13, fontWeight: 600, color: p.color }}>{s.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Link indicator */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "10px", borderRadius: 10, border: `1px solid ${p.border}`, color: p.color, fontSize: 13, fontWeight: 600, background: p.bg }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                    View Profile →
                  </div>
                </div>
              </a>
            </AnimSection>
          ))}
        </div>

        {/* Summary */}
        <AnimSection delay={0.25}>
          <div style={{ marginTop: 40, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: 32 }}>
            <h3 style={{ fontSize: 13, fontFamily: "'Fira Code',monospace", color: "#ff3333", letterSpacing: 2, textTransform: "uppercase", marginBottom: 24 }}>// highlights</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 16 }}>
              {[
                { label: "C++ Stars",  value: "5 ⭐",    sub: "HackerRank" },
                { label: "Java Stars", value: "4 ⭐",    sub: "HackerRank" },
                { label: "Focus",      value: "DSA",     sub: "Data Structures & Algorithms" },
                { label: "Top Skills", value: "Java, C++", sub: "Competitive Focus" },
              ].map((s, i) => (
                <div key={i} style={{ textAlign: "center", padding: 16, background: "rgba(255,255,255,0.03)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{ fontSize: 20, fontWeight: 700, color: "#ff3333", fontFamily: "'Playfair Display',serif", marginBottom: 4 }}>{s.value}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0" }}>{s.label}</div>
                  <div style={{ fontSize: 11, color: "#475569", marginTop: 2 }}>{s.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </AnimSection>
      </div>
    </section>
  );
}
