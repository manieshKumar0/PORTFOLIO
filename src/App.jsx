import { useRef, useState, useEffect } from "react";
import { useTheme } from "./hooks/useTheme";
import { useScrollReveal } from "./hooks/useScrollReveal";
import { useParallax } from "./hooks/useParallax";
import { useMagnet } from "./hooks/useMagnet";

import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

const SECTION_IDS = ["home", "about", "skills", "projects", "contact"];

export default function App() {
  const rootRef = useRef(null);
  const { toggleTheme, themeGlyph } = useTheme();
  const [activeSection, setActiveSection] = useState("home");

  useScrollReveal(rootRef);
  useParallax(rootRef);
  useMagnet(rootRef);

  useEffect(() => {
    const observers = [];
    const visibleSections = new Map();

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            visibleSections.set(id, entry.intersectionRatio);
          } else {
            visibleSections.delete(id);
          }

          // Pick the first visible section in DOM order
          for (const sId of SECTION_IDS) {
            if (visibleSections.has(sId)) {
              setActiveSection(sId);
              break;
            }
          }
        },
        { threshold: 0.2 },
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <>
      <div
        ref={rootRef}
        style={{
          position: "relative",
          zIndex: 1,
          background: "transparent",
          color: "var(--ink)",
          fontFamily: "'Space Mono', monospace",
          overflowX: "hidden",
          transition: "color 0.6s ease",
        }}
      >
        <Hero toggleTheme={toggleTheme} themeGlyph={themeGlyph} />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>
    </>
  );
}
