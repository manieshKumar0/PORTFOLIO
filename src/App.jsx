import { useRef, useState, useEffect } from "react";
import { useTheme } from "./hooks/useTheme";
import { useScrollReveal } from "./hooks/useScrollReveal";
import { useParallax } from "./hooks/useParallax";
import { useMagnet } from "./hooks/useMagnet";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";

const SECTION_IDS = [
  "home",
  "about",
  "skills",
  "projects",
  "education",
  "contact",
];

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
          background: "var(--bg)",
          color: "var(--ink)",
          fontFamily: "'Space Mono', monospace",
          overflowX: "hidden",
          transition: "background 0.6s ease, color 0.6s ease",
        }}
      >
        <Navbar
          themeGlyph={themeGlyph}
          toggleTheme={toggleTheme}
          activeSection={activeSection}
        />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </div>
    </>
  );
}
