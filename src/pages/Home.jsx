import Icons from "../components/Icons.jsx";
import { AnimSection } from "../components/UI.jsx";
import { useTypewriter } from "../hooks/index.js";
import portfolioData from "../data/portfolioData.js";

export default function Home() {
  const typeText = useTypewriter(portfolioData.personal.taglines);
  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const { name, bio, social } = portfolioData.personal;

  return (
    <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", padding: "120px 24px 80px" }}>
      {/* BG glows + grid */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <div style={{ position: "absolute", top: "10%", right: "5%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,51,51,0.12) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: "5%", left: "5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(204,34,34,0.1) 0%, transparent 70%)" }} />
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.03 }} xmlns="http://www.w3.org/2000/svg">
          <defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="#fff" strokeWidth="1"/></pattern></defs>
          <rect width="100%" height="100%" fill="url(#grid)"/>
        </svg>
      </div>

      <div style={{ maxWidth: 900, width: "100%", textAlign: "center", position: "relative", zIndex: 1 }}>
        <AnimSection delay={0}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 20px", borderRadius: 100, border: "1px solid rgba(255,51,51,0.3)", background: "rgba(255,51,51,0.1)", marginBottom: 32 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981", display: "inline-block", animation: "pulse 2s infinite" }} />
            <span style={{ fontSize: 14, color: "#94a3b8" }}>Available for opportunities</span>
          </div>
        </AnimSection>

        <AnimSection delay={0.1}>
          <h1 style={{ fontSize: "clamp(42px,8vw,88px)", fontFamily: "'Playfair Display', serif", fontWeight: 700, lineHeight: 1.05, marginBottom: 16, letterSpacing: "-2px", color: "#f1f5f9" }}>
            {name}
          </h1>
        </AnimSection>

        <AnimSection delay={0.2}>
          <div style={{ fontSize: "clamp(18px,3vw,28px)", fontFamily: "'Fira Code', monospace", fontWeight: 500, marginBottom: 32, height: 40, color: "#ff3333" }}>
            <span style={{ color: "#475569" }}>&lt;</span>
            {typeText}
            <span style={{ animation: "blink 1s infinite" }}>|</span>
            <span style={{ color: "#475569" }}>/&gt;</span>
          </div>
        </AnimSection>

        <AnimSection delay={0.3}>
          <p style={{ fontSize: "clamp(15px,2vw,18px)", color: "#94a3b8", maxWidth: 600, margin: "0 auto 48px", lineHeight: 1.8 }}>{bio}</p>
        </AnimSection>

        <AnimSection delay={0.4}>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => scrollTo("projects")} style={{ padding: "14px 32px", borderRadius: 12, border: "none", cursor: "none", fontSize: 16, fontWeight: 600, background: "linear-gradient(135deg, #ff3333, #cc2222)", color: "#fff", boxShadow: "0 8px 32px rgba(255,51,51,0.3)", transition: "all 0.3s" }}
              onMouseOver={e => e.currentTarget.style.transform = "translateY(-2px)"}
              onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}>
              View Projects →
            </button>
            <button onClick={() => scrollTo("contact")} style={{ padding: "14px 32px", borderRadius: 12, cursor: "none", fontSize: 16, fontWeight: 600, background: "transparent", color: "#e2e8f0", border: "2px solid rgba(255,255,255,0.15)", transition: "all 0.3s" }}
              onMouseOver={e => { e.currentTarget.style.borderColor = "#ff3333"; e.currentTarget.style.color = "#ff3333"; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; e.currentTarget.style.color = "#e2e8f0"; }}>
              Contact Me
            </button>
          </div>
        </AnimSection>

        <AnimSection delay={0.5}>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 40 }}>
            {[["github", social.github], ["linkedin", social.linkedin], ["email", social.email]].map(([type, url]) => (
              <a key={type} href={url} target="_blank" rel="noreferrer" style={{ width: 44, height: 44, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(255,255,255,0.1)", color: "#94a3b8", background: "rgba(255,255,255,0.03)", transition: "all 0.2s", textDecoration: "none" }}
                onMouseOver={e => { e.currentTarget.style.borderColor = "#ff3333"; e.currentTarget.style.color = "#ff3333"; e.currentTarget.style.background = "rgba(255,51,51,0.1)"; }}
                onMouseOut={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#94a3b8"; e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}>
                {type === "github" ? <Icons.GitHub /> : type === "linkedin" ? <Icons.LinkedIn /> : <Icons.Mail />}
              </a>
            ))}
          </div>
        </AnimSection>
      </div>
      <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(16,185,129,0.4)}70%{box-shadow:0 0 0 10px transparent}100%{box-shadow:0 0 0 0 transparent}}`}</style>
    </section>
  );
}
