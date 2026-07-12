import { skills } from "../data/portfolioData";
import React from "react";
import ScrambleText from "./ScrambleText";
import {
  SiPython,
  SiPytorch,
  SiTensorflow,
  SiOpencv,
  SiHuggingface,
  SiScikitlearn,
  SiPostgresql,
  SiDocker,
  SiReact,
  SiGit,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { FaInfinity } from "react-icons/fa6";
import "./Skills.css";

const ICON_MAP = {
  python: SiPython,
  pytorch: SiPytorch,
  tensorflow: SiTensorflow,
  opencv: SiOpencv,
  huggingface: SiHuggingface,
  scikitlearn: SiScikitlearn,
  postgresql: SiPostgresql,
  docker: SiDocker,
  aws: FaAws,
  react: SiReact,
  git: SiGit,
  mlops: FaInfinity,
};

export default function Skills() {
  return (
    <section id="skills" className="skills">
      {/* Parallax watermark */}
      <div className="skills-watermark watermark" data-parallax="0.05">
        武器
      </div>

      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div className="section-label" data-reveal="0">
          SKILLS — 武器庫
        </div>
        <div className="skills-header" data-reveal="100">
          <div className="section-heading">
            The{" "}
            <em>
              <ScrambleText
                text="arsenal."
                initialText="アーセナル。"
                delay={500}
              />
            </em>
          </div>
          <div className="skills-count">12 WEAPONS — TECH STACK</div>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => {
            const Icon = ICON_MAP[skill.icon];
            return (
              <div
                key={skill.num}
                className="skill-card"
                data-reveal={skill.delay}
              >
                <div className="skill-kanji-bg">{skill.kanji}</div>
                <div className="skill-icon">{Icon && <Icon />}</div>
                <div className="skill-name">{skill.name}</div>
                <div className="skill-tag">{skill.tag}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
