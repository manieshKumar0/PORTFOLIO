import { projects } from "../data/portfolioData";
import ScrambleText from "./ScrambleText";
import "./Projects.css";

export default function Projects() {
  return (
    <section id="projects" className="projects">
      {/* Parallax watermark */}
      <div className="projects-watermark watermark" data-parallax="0.04">
        <ScrambleText text="WORKS" initialText="ワークス" delay={400} />
      </div>

      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div className="section-label" data-reveal="0">
          PROJECTS — 作品
        </div>
        <div className="section-heading" data-reveal="100">
          Selected{" "}
          <em>
            <ScrambleText text="works." initialText="ワークス。" delay={700} />
          </em>
        </div>

        <div className="projects-list">
          {projects.map((p) => (
            <div
              key={p.num}
              className={`projects-card ${p.dir === "rtl" ? "rtl" : ""}`}
            >
              {/* Image side */}
              <div className="project-img-wrapper" data-reveal="0">
                <div className="project-img-border" />
                <div className="project-img-slot">
                  <img src={p.image} alt={p.title} />
                </div>
                <div className="project-num-overlay">{p.num}</div>
              </div>

              {/* Content side */}
              <div data-reveal="150">
                <div className="project-tags">
                  <span className="project-tag">{p.tag1}</span>
                  <span className="project-tag">{p.tag2}</span>
                </div>
                <div className="project-title">
                  {p.title}
                  <span className="project-title-dot">.</span>
                </div>
                <div className="project-desc">{p.desc}</div>
                <a href={p.link} className="project-cta" data-mag="1">
                  SEE PROJECT ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
