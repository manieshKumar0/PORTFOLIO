import { socials } from "../data/portfolioData";
import ScrambleText from "./ScrambleText";
import {
  FaGithub,
  FaInstagram,
  FaRedditAlien,
  FaLinkedinIn,
  FaDiscord,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiGmail, SiLeetcode, SiHackerrank } from "react-icons/si";
import "./Contact.css";

const ICON_MAP = {
  github: FaGithub,
  instagram: FaInstagram,
  reddit: FaRedditAlien,
  gmail: SiGmail,
  linkedin: FaLinkedinIn,
  twitter: FaXTwitter,
  discord: FaDiscord,
  leetcode: SiLeetcode,
  hackerrank: SiHackerrank,
};

export default function Contact() {
  return (
    <section id="contact" className="contact">
      {/* Glow orb */}
      <div className="contact-glow" />

      <div className="contact-inner">
        <div className="contact-label" data-reveal="0">
          <span className="contact-label-line" />
          CONTACT — 連絡
          <span className="contact-label-line" />
        </div>
        <div className="contact-cta-big" data-reveal="100">
          LET'S BUILD
        </div>
        <div className="contact-cta-italic" data-reveal="200">
          something{" "}
          <span style={{ color: "var(--accent)" }}>
            <ScrambleText
              text="together."
              initialText="トゥギャザー。"
              delay={500}
            />
          </span>
        </div>

        {/* Buttons */}
        <div className="contact-buttons" data-reveal="300">
          <a
            href="mailto:manieshkumarr0@gmail.com"
            className="contact-btn-primary"
            data-mag="1"
          >
            manieshkumarr0@gmail.com ↗
          </a>
          <a
            href="tel:+917261064996"
            className="contact-btn-secondary"
            data-mag="1"
          >
            +91-7261064996
          </a>
        </div>

        {/* Socials */}
        <div className="contact-socials" data-reveal="400">
          {socials.map((s) => {
            const Icon = ICON_MAP[s.icon];
            return (
              <a
                key={s.icon}
                href={s.href}
                className="social-circle"
                data-mag="1"
                title={s.label}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
              >
                {Icon && <Icon />}
              </a>
            );
          })}
        </div>

        {/* Footer */}
        <div className="footer-bar">
          <span className="footer-logo">© 2026 — 真 MANIESH</span>
          <span className="footer-status">
            <span className="footer-dot" />
            OPEN TO WORK
          </span>
          <a href="#home" data-mag="1">
            BACK TO TOP ↑
          </a>
        </div>
      </div>
    </section>
  );
}
