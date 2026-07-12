import { education } from '../data/portfolioData';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="education">
      {/* Parallax watermark */}
      <div className="education-watermark watermark" data-parallax="0.05">
        道場
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div className="section-label" data-reveal="0">
          EDUCATION — 道場
        </div>
        <div className="section-heading" data-reveal="100">
          The <em>training.</em>
        </div>

        <div className="timeline">
          <div className="timeline-line" />
          <div className="timeline-items">
            {education.map((e, i) => (
              <div
                key={i}
                className="timeline-entry"
                data-reveal={e.delay}
              >
                <div className="timeline-diamond" />
                <div className="timeline-years">{e.years}</div>
                <div className="timeline-title">{e.title}</div>
                <div className="timeline-place">{e.place}</div>
                <div className="timeline-desc">{e.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
