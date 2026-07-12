import { stats } from "../data/portfolioData";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="about">
      {/* Parallax watermark */}
      <div className="about-watermark watermark" data-parallax="0.06">
        ABOUT
      </div>

      <div className="about-grid">
        {/* Photo column */}
        <div className="about-photo-wrapper" data-reveal="0">
          <div className="about-photo-border" />
          <div className="about-photo-clip">
            <img src="/assets/portrait.png" alt="Profile placeholder" />
          </div>
          <div className="about-photo-badge">FIG.02 — THE ENGINEER</div>
        </div>

        {/* Content column */}
        <div>
          <div className="section-label" data-reveal="0">
            ABOUT — 私について
          </div>
          <div className="about-heading" data-reveal="100">
            The engineer
            <br />
            behind <em>the blade.</em>
          </div>
          <div className="about-bio" data-reveal="200">
            Placeholder bio — two or three sentences about who you are, the
            problems you love cutting through, and what you're building right
            now. Sharp, personal, no fluff.
          </div>

          {/* Stats */}
          <div className="stats-row" data-reveal="300">
            {stats.map((s, i) => (
              <div key={i}>
                <div className="stat-value">
                  <span data-count={s.value}>0</span>+
                </div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
