import { marqueeItems } from "../data/portfolioData";
import "./Hero.css";

const EMBERS = [
  {
    left: "52%",
    bottom: "10%",
    size: 4,
    color: "var(--accent)",
    dur: "6.5s",
    delay: ".5s",
  },
  {
    left: "66%",
    bottom: "8%",
    size: 3,
    color: "#ff6b4a",
    dur: "8s",
    delay: "2.2s",
  },
  {
    left: "82%",
    bottom: "12%",
    size: 5,
    color: "var(--accent)",
    dur: "5.8s",
    delay: "1.1s",
  },
  {
    left: "12%",
    bottom: "9%",
    size: 3,
    color: "#ff8f70",
    dur: "7.2s",
    delay: "3.4s",
  },
  {
    left: "28%",
    bottom: "12%",
    size: 4,
    color: "#ffb59e",
    dur: "9s",
    delay: "4.6s",
  },
];

export default function Hero() {
  return (
    <section id="home" className="hero">
      {/* Glow orbs */}
      <div className="hero-glow-1" />
      <div className="hero-glow-2" />

      <div className="hero-inner">
        {/* Art: ring + photo */}
        <div className="hero-art" data-hero-art="1">
          <div className="hero-ring" />
          <div className="hero-photo-wrap">
            <img src="/assets/katana-girl.jpg" alt="katana artwork" />
            <div className="hero-photo-overlay" />
          </div>
        </div>

        {/* Headline */}
        <div className="hero-headline">
          <div className="hero-subtitle">
            <span className="hero-subtitle-line" />
            AI / ML ENGINEER
          </div>
          <div className="hero-name" style={{ fontSize: "150px" }}>
            MANIESH
          </div>
          <div className="hero-tagline">
            teaches machines <span className="hero-sheen">to see.</span>
          </div>
          <div className="hero-desc">
            Crafting state-of-the-art computer vision models, scalable
            architectures, and intelligent systems to bridge the gap between
            human intuition and machine perception.
          </div>
          <div className="hero-cta-row">
            <a href="#projects" className="hero-btn-primary" data-mag="1">
              SEE PROJECTS ↗
            </a>
            <a href="#contact" className="hero-btn-secondary" data-mag="1">
              CONTACT
            </a>
            <a
              href="/assets/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn-secondary"
              data-mag="1"
            >
              DOWNLOAD RESUME
            </a>
          </div>
        </div>

        {/* Embers */}
        {EMBERS.map((em, i) => (
          <div
            key={i}
            className="ember"
            style={{
              left: em.left,
              bottom: em.bottom,
              width: em.size,
              height: em.size,
              background: em.color,
              boxShadow: `0 0 ${em.size * 2}px ${em.color}`,
              animation: `emberUp ${em.dur} ${em.delay} linear infinite`,
            }}
          />
        ))}
      </div>

      {/* Vertical kanji rail */}
      <div className="kanji-rail">
        <div className="kanji-rail-line" />
        <div className="kanji-rail-text">機械学習・深層学習</div>
        <div className="kanji-rail-line" />
      </div>

      {/* Marquee */}
      <div className="marquee-strip">
        <div className="marquee-track">
          {[0, 1].map((setIdx) => (
            <div className="marquee-set" key={setIdx}>
              {marqueeItems.map((item, i) => (
                <span key={i}>
                  {item}
                  {i < marqueeItems.length - 1 && (
                    <span className="marquee-diamond"> ◆ </span>
                  )}
                  {i === marqueeItems.length - 1 && (
                    <span className="marquee-diamond"> ◆</span>
                  )}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
