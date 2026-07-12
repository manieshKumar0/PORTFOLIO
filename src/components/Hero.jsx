import { useState, useRef, useEffect } from 'react';
import "./Hero.css";
import { socials } from "../data/portfolioData";
import ScrambleText from "./ScrambleText";
import ScrambleLoop from "./ScrambleLoop";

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

export default function Hero({ toggleTheme, themeGlyph }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const audioRef = useRef(null);

  const tracks = [
    { title: 'Track 1', src: '/assets/song1.webm' },
    { title: 'Track 2', src: '/assets/song2.webm' },
    { title: 'Track 3', src: '/assets/song3.webm' }
  ];

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // Drag logic for tone arm
  const toneArmRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragAngle, setDragAngle] = useState(null);

  const handlePointerDown = (e) => {
    setIsDragging(true);
    e.target.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging || !toneArmRef.current) return;
    
    // Calculate angle relative to the pivot (top-right area)
    const rect = toneArmRef.current.getBoundingClientRect();
    const pivotX = rect.left + 25; // 25px is the transform-origin x
    const pivotY = rect.top + 25;  // 25px is the transform-origin y
    
    const dx = e.clientX - pivotX;
    const dy = e.clientY - pivotY;
    
    // atan2 gives angle in radians from positive x-axis. 
    // Downwards is +y, Right is +x.
    let angle = Math.atan2(dy, dx) * (180 / Math.PI);
    // Convert to angle relative to straight down (90 degrees)
    angle = angle - 90;
    
    // Constrain angle between -25 (paused) and +25 (playing)
    if (angle < -25) angle = -25;
    if (angle > 25) angle = 25;
    
    setDragAngle(angle);
  };

  const handlePointerUp = (e) => {
    if (!isDragging) return;
    setIsDragging(false);
    e.target.releasePointerCapture(e.pointerId);
    
    // If dragged past 0 degrees, snap to play, else pause
    if (dragAngle !== null) {
      if (dragAngle > 0 && !isPlaying) {
        togglePlay();
      } else if (dragAngle <= 0 && isPlaying) {
        togglePlay();
      }
    }
    setDragAngle(null);
  };

  const prevTrack = () => {
    const prevIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    setCurrentTrackIndex(prevIndex);
    if (isPlaying) {
      setTimeout(() => {
        if (audioRef.current) audioRef.current.play();
      }, 50);
    }
  };

  const nextTrack = () => {
    const nextIndex = (currentTrackIndex + 1) % tracks.length;
    setCurrentTrackIndex(nextIndex);
    if (isPlaying) {
      setTimeout(() => {
        if (audioRef.current) audioRef.current.play();
      }, 50);
    }
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <section id="home" className="hero">
      {/* Glow orbs */}
      <div className="hero-glow-1" />
      <div className="hero-glow-2" />

      <div className="hero-inner">
        {/* Vinyl record */}
        <div className={`hero-art ${isPlaying ? 'is-playing' : 'is-paused'}`} data-hero-art="1">
          {/* Outer dashed ring */}
          <div className="hero-ring" />

          {/* Spinning vinyl body */}
          <div className="vinyl-body">
            {/* Album art */}
            <img
              src="/assets/katana-girl.jpg"
              alt="katana artwork"
              className="vinyl-art"
            />
            {/* Gradient overlay */}
            <div className="hero-photo-overlay" />

            {/* Vinyl grooves */}
            <div className="vinyl-grooves" />
          </div>

          {/* Theme toggle in the spindle hole */}
          <div className="vinyl-label">
            <button
              className="vinyl-spindle theme-toggle"
              onClick={toggleTheme}
              title="Toggle light / dark"
            >
              {themeGlyph}
            </button>
          </div>

          {/* Tone Arm */}
          <div className="tone-arm-container" ref={toneArmRef}>
            <div 
              className="tone-arm" 
              style={{
                transform: dragAngle !== null ? `rotate(${dragAngle}deg)` : undefined,
                transition: isDragging ? 'none' : 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
            >
              <div className="tone-arm-pivot" />
              <div className="tone-arm-stick">
                <div 
                  className="tone-arm-head" 
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  title="Drag to play/pause"
                />
              </div>
            </div>
          </div>

          <div className="vinyl-controls">
            <button className="vinyl-btn" onClick={prevTrack} title="Previous Track">
              {'⏮'}
            </button>
            <button className="vinyl-btn" onClick={togglePlay} title={isPlaying ? "Pause" : "Play"}>
              {isPlaying ? '⏸' : '▶'}
            </button>
            <button className="vinyl-btn" onClick={nextTrack} title="Next Track">
              {'⏭'}
            </button>
          </div>
        </div>

        <audio 
          ref={audioRef}
          src={tracks[currentTrackIndex].src}
          onEnded={handleEnded}
        />

        {/* Headline */}
        <div className="hero-headline" data-scroll-3d="0.5">
          <div className="hero-subtitle">
            <span className="hero-subtitle-line" />
            <ScrambleText
              text="AI / ML ENGINEER"
              initialText="エーアイ / エムエル エンジニア"
              delay={800}
            />
          </div>
          <div className="hero-name" style={{ fontSize: "150px" }}>
            <ScrambleText
              text="MANIESH"
              initialText="マニーシュ"
              delay={1500}
            />
            <br />
          </div>
          <div className="hero-tagline">
            teaches machines <span className="hero-sheen">to </span>
            <ScrambleLoop
              className="hero-sheen"
              words={[
                "see.",
                "think.",
                "learn.",
                "perceive.",
                "adapt.",
                "evolve.",
              ]}
              interval={5000}
            />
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
    </section>
  );
}
