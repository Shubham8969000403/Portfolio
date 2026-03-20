import { useState, useEffect, useRef } from "react";
import { useInView } from "../hooks/index.js";

// Animated fade-in wrapper
export function AnimSection({ children, className = "", delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(40px)",
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
    }}>
      {children}
    </div>
  );
}

// Section title + underline
export function SectionHeader({ title, subtitle }) {
  return (
    <AnimSection>
      <div style={{ textAlign: "center", marginBottom: 64 }}>
        <p style={{ fontSize: 13, fontFamily: "'Fira Code', monospace", color: "#ff3333", marginBottom: 12, letterSpacing: 2, textTransform: "uppercase" }}>
          // {subtitle}
        </p>
        <h2 style={{ fontSize: "clamp(32px,5vw,52px)", fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "#f1f5f9", margin: 0 }}>
          {title}
        </h2>
        <div style={{ width: 60, height: 4, background: "linear-gradient(90deg, #ff3333, #cc2222)", borderRadius: 2, margin: "20px auto 0" }} />
      </div>
    </AnimSection>
  );
}

// Red scroll progress bar at top
export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      setProgress((el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "3px", zIndex: 9999, background: "#1a1a1a" }}>
      <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg, #ff3333, #cc2222)", transition: "width 0.1s" }} />
    </div>
  );
}

// Back-to-top button
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      style={{
        position: "fixed", bottom: 32, right: 32, width: 48, height: 48,
        borderRadius: 14, border: "1px solid rgba(255,255,255,0.1)",
        background: "rgba(255,255,255,0.05)", color: "#fff", cursor: "none",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 998, backdropFilter: "blur(10px)", transition: "all 0.3s",
      }}
      onMouseOver={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.borderColor = "#ff3333"; }}
      onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>
      </svg>
    </button>
  );
}

// Animated skill bar
export function SkillBar({ name, level, delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: 14, fontWeight: 500, color: "#e2e8f0" }}>{name}</span>
        <span style={{ fontSize: 13, color: "#64748b", fontFamily: "'Fira Code', monospace" }}>{level}%</span>
      </div>
      <div style={{ height: 6, borderRadius: 6, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
        <div style={{
          height: "100%", borderRadius: 6,
          background: "linear-gradient(90deg, #ff3333, #cc2222)",
          width: inView ? `${level}%` : "0%",
          transition: `width 1.2s ease ${delay}s`,
        }} />
      </div>
    </div>
  );
}
