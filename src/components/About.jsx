import { stats, aboutData } from "../data/portfolioData";
import ScrambleText from "./ScrambleText";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="about">
      {/* Background embers */}
      <div className="about-ember about-ember-1" />
      <div className="about-ember about-ember-2" />
      <div className="about-ember about-ember-3" />

      {/* Large kanji watermark */}
      <div className="about-kanji-bg" data-parallax="0.04">
        侍
      </div>

      <div className="about-container">
        {/* ── TOP: Bento grid layout ── */}
        <div className="about-bento">
          {/* Cell 1: Section title card */}
          <div className="bento-cell bento-title" data-reveal="0">
            <div className="bento-cell-corner bento-cell-corner-tl" />
            <div className="bento-cell-corner bento-cell-corner-br" />
            <div className="section-label">
              <ScrambleText text="ABOUT" initialText="アバウト" delay={500} /> —
              私について
            </div>
            <div className="about-heading">
              Architecting
              <br />
              intelligence,
              <br />
              <em>
                <ScrambleText
                  text="automating reality."
                  initialText="オートメーティング リアリティ。"
                  delay={900}
                />
              </em>
            </div>
            <p className="bento-bio-text" style={{ marginTop: "24px" }}>
              I am Maniesh Kumar, an AI/ML Engineer driven by the challenge of
              bridging human intuition and machine perception. I am deeply
              passionate about optimization—taking complex tasks that require
              hours of manual effort and engineering intelligent systems that
              solve them in minutes.
            </p>
          </div>

          {/* Cell 2: Photo */}
          <div className="bento-cell bento-photo" data-reveal="100">
            <div className="bento-photo-inner">
              <img src="/assets/portrait.png" alt="Profile" />
              <div className="bento-photo-overlay" />
              <div className="bento-photo-scanline" />
            </div>
            <div className="bento-photo-tag">FIG.02</div>
          </div>

          {/* Cell 4: Education card */}
          <div className="bento-cell bento-edu" data-reveal="200">
            <div className="bento-edu-icon">
              <span className="bento-edu-diamond">◆</span>
              <span className="bento-edu-diamond-ring" />
            </div>
            <div className="bento-edu-label">EDUCATION</div>
            <div className="bento-edu-degree">{aboutData.degree}</div>
            <div className="bento-edu-meta">{aboutData.college}</div>
            <div className="bento-edu-years">{aboutData.years}</div>
          </div>

          {/* Cell 5: Stats row */}
          {stats.map((s, i) => (
            <div
              key={i}
              className="bento-cell bento-stat"
              data-reveal={250 + i * 80}
            >
              <div className="bento-stat-value">
                <span data-count={s.value}>0</span>
                <span className="bento-stat-plus">+</span>
              </div>
              <div className="bento-stat-label">{s.label}</div>
              <div className="bento-stat-line" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
