import { useState, useEffect } from "react";
import Icons from "./Icons.jsx";

export const navLinks = [
  { id: "home",                label: "Home"                  },
  { id: "about",               label: "About"                 },
  { id: "resume",              label: "Resume"                },
  { id: "education",           label: "Education"             },
  { id: "skills",              label: "Skills"                },
  { id: "projects",            label: "Projects"              },
  { id: "certifications",      label: "Certifications"        },
  { id: "achievements",        label: "Achievements"          },
  { id: "internship",          label: "Internship"            },
  { id: "competitive",         label: "Competitive"           },
  { id: "contact",             label: "Contact"               },
];

export default function Navbar({ active }) {
  const [open, setOpen]         = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <>
      <nav style={{
        position: "fixed", top: 3, left: 0, right: 0, zIndex: 1000, padding: "0 24px",
        background: scrolled ? "rgba(0,0,0,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "all 0.3s",
      }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <button onClick={() => go("home")} style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 700, color: "#ff3333", background: "none", border: "none", cursor: "none", letterSpacing: "-0.5px" }}>
            Shubham
          </button>

          {/* Desktop */}
          <div className="desk-nav" style={{ display: "flex", gap: 2, alignItems: "center", flexWrap: "wrap" }}>
            {navLinks.map(l => (
              <button key={l.id} onClick={() => go(l.id)} style={{
                padding: "5px 10px", borderRadius: 8, border: "none", cursor: "none", fontSize: 12,
                fontWeight: active === l.id ? 600 : 400,
                color: active === l.id ? "#ff3333" : "#94a3b8",
                background: active === l.id ? "rgba(255,51,51,0.12)" : "transparent",
                transition: "all 0.2s", fontFamily: "'DM Sans',sans-serif",
              }}>{l.label}</button>
            ))}
          </div>

          {/* Mobile */}
          <div className="mob-nav" style={{ display: "none" }}>
            <button onClick={() => setOpen(o => !o)} style={{ padding: 8, borderRadius: 10, border: "1px solid rgba(255,255,255,0.1)", background: "transparent", cursor: "none", color: "#e2e8f0", display: "flex" }}>
              {open ? <Icons.X /> : <Icons.Menu />}
            </button>
          </div>
        </div>

        {open && (
          <div style={{ background: "rgba(0,0,0,0.98)", backdropFilter: "blur(20px)", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "16px 24px 24px", display: "flex", flexDirection: "column", gap: 4 }}>
            {navLinks.map(l => (
              <button key={l.id} onClick={() => go(l.id)} style={{
                padding: "10px 16px", textAlign: "left", borderRadius: 10, border: "none", cursor: "none", fontSize: 15,
                fontWeight: active === l.id ? 600 : 400,
                color: active === l.id ? "#ff3333" : "#94a3b8",
                background: active === l.id ? "rgba(255,51,51,0.15)" : "transparent",
                fontFamily: "'DM Sans',sans-serif",
              }}>{l.label}</button>
            ))}
          </div>
        )}
      </nav>
      <style>{`.desk-nav{display:flex!important}.mob-nav{display:none!important}@media(max-width:1000px){.desk-nav{display:none!important}.mob-nav{display:flex!important}}`}</style>
    </>
  );
}
