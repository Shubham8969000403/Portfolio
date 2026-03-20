import { useState, useEffect } from "react";
import "./styles/global.css";

// Components
import ThreadCursor                    from "./components/ThreadCursor.jsx";
import Navbar, { navLinks }           from "./components/Navbar.jsx";
import { ScrollProgress, BackToTop }  from "./components/UI.jsx";

// Pages — exact order as requested
import Home           from "./pages/Home.jsx";
import About          from "./pages/About.jsx";
import Resume         from "./pages/Resume.jsx";
import Education      from "./pages/Education.jsx";
import Skills         from "./pages/Skills.jsx";
import Projects       from "./pages/Projects.jsx";
import Certifications from "./pages/Certifications.jsx";
import Achievements   from "./pages/Achievements.jsx";
import Internship     from "./pages/Internship.jsx";
import Competitive    from "./pages/Competitive.jsx";
import Contact        from "./pages/Contact.jsx";

function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "32px 24px", textAlign: "center" }}>
      <p style={{ margin: 0, fontSize: 14, color: "rgba(255,255,255,0.3)" }}>
        Designed & Built by{" "}
        <span style={{ color: "#ff3333", fontWeight: 600 }}>Shubham</span>
        {" "}· {new Date().getFullYear()}
      </p>
      <p style={{ margin: "8px 0 0", fontSize: 12, color: "rgba(255,255,255,0.15)", fontFamily: "'Fira Code',monospace" }}>
        &lt;made with ❤️ and React /&gt;
      </p>
    </footer>
  );
}

export default function App() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks
        .map(l => ({ id: l.id, el: document.getElementById(l.id) }))
        .filter(s => s.el);
      const scrollY = window.scrollY + 100;
      let curr = "home";
      for (const s of sections) {
        if (s.el.offsetTop <= scrollY) curr = s.id;
      }
      setActive(curr);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Fira+Code:wght@400;500&family=DM+Sans:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <ThreadCursor />
      <ScrollProgress />
      <Navbar active={active} />

      <main>
        <Home />
        <About />
        <Resume />
        <Education />
        <Skills />
        <Projects />
        <Certifications />
        <Achievements />
        <Internship />
        <Competitive />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
