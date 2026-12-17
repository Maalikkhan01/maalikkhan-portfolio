import {
  ArrowUpRight,
  Code2,
  Lightbulb,
  BookOpen,
  GraduationCap,
} from "lucide-react";

import Card from "../../ui/Card/Card";
import Badge from "../../ui/Badge/Badge";

import { aboutProfile, aboutPrinciples } from "../../../data/about";

import "./About.css";

const principleIcons = {
  engineering: Code2,
  "problem-solving": Lightbulb,
  learning: BookOpen,
};

function PrincipleCard({ principle }) {
  const Icon = principleIcons[principle.id] || Code2;

  return (
    <Card as="article" padding="none" className="about-v2-principle">
      <div className="about-v2-icon">
        <Icon size={22} aria-hidden="true" />
      </div>

      <div className="about-v2-principle-content">
        <h3>{principle.title}</h3>

        <p>{principle.description}</p>
      </div>

      <span className="about-v2-number" aria-hidden="true">
        {principle.number}
      </span>
    </Card>
  );
}

function About() {
  return (
    <section
      id="about"
      className="about-v2 layout-section"
      aria-labelledby="about-title"
    >
      <div className="layout-container">
        {/* Section heading */}

        <header className="about-v2-heading">
          <p className="about-v2-eyebrow">
            <span aria-hidden="true" />
            03 / ABOUT ME
          </p>

          <h2 id="about-title" className="about-v2-title">
            Beyond the <span>code.</span>
          </h2>

          <p className="about-v2-intro">
            A little about who I am, what I build, and how I approach software
            development.
          </p>
        </header>

        {/* Main content */}

        <div className="about-v2-grid">
          {/* Professional introduction */}

          <article className="about-v2-story">
            <p className="about-v2-label">MY STORY</p>

            <h3 className="about-v2-headline">{aboutProfile.headline}</h3>

            <div className="about-v2-paragraphs">
              {aboutProfile.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Professional interests */}

            <div className="about-v2-focus">
              <p className="about-v2-label">AREAS OF INTEREST</p>

              <ul className="about-v2-tags" aria-label="Areas of interest">
                {aboutProfile.focusAreas.map((area) => (
                  <li key={area}>
                    <Badge variant="default" size="md">
                      {area}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>

            <a href="#projects" className="about-v2-link">
              Explore my work
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </article>

          {/* Education and principles */}

          <div className="about-v2-sidebar">
            <Card as="article" padding="none" className="about-v2-education">
              <div className="about-v2-education-top">
                <div className="about-v2-icon">
                  <GraduationCap size={24} aria-hidden="true" />
                </div>

                <span className="about-v2-status">
                  <span aria-hidden="true" />

                  {aboutProfile.education.status}
                </span>
              </div>

              <p className="about-v2-label">CURRENT EDUCATION</p>

              <h3>{aboutProfile.education.degree}</h3>

              <p className="about-v2-institution">
                {aboutProfile.education.institution}
              </p>

              <div className="about-v2-education-bottom">
                <span>{aboutProfile.education.duration}</span>

                <a href="#education" className="about-v2-education-link">
                  Education
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </Card>

            <div className="about-v2-principles">
              <p className="about-v2-label">HOW I APPROACH DEVELOPMENT</p>

              {aboutPrinciples.map((principle) => (
                <PrincipleCard key={principle.id} principle={principle} />
              ))}
            </div>
          </div>
        </div>

        {/* Section footer */}

        <div className="about-v2-footer">
          <p>Always curious. Always learning. Always building.</p>

          <a href="#contact" className="about-v2-link">
            Let's connect
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
