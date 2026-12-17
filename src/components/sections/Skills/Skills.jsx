import {
  Code2,
  Server,
  Database,
  Terminal,
  BookOpen,
  ArrowUpRight,
} from "lucide-react";

import Card from "../../ui/Card/Card";
import Badge from "../../ui/Badge/Badge";

import { skillGroups, programmingFoundations } from "../../../data/skills";

import "./Skills.css";

const skillIcons = {
  frontend: Code2,
  backend: Server,
  database: Database,
  tools: Terminal,
};

function SkillCard({ group }) {
  const Icon = skillIcons[group.id] || Code2;

  return (
    <Card
      as="article"
      padding="none"
      className="expertise-card"
      aria-labelledby={`skill-title-${group.id}`}
    >
      <div className="expertise-card-top">
        <div className="expertise-icon">
          <Icon size={25} aria-hidden="true" />
        </div>

        <span className="expertise-number" aria-hidden="true">
          {group.number}
        </span>
      </div>

      <h3 id={`skill-title-${group.id}`} className="expertise-card-title">
        {group.title}
      </h3>

      <p className="expertise-card-description">{group.description}</p>

      <ul className="expertise-tags" aria-label={`${group.title} technologies`}>
        {group.skills.map((skill) => (
          <li key={skill}>
            <Badge variant="default" size="md">
              {skill}
            </Badge>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function Skills() {
  return (
    <section
      id="skills"
      className="skills-section layout-section"
      aria-labelledby="skills-title"
    >
      <div className="layout-container">
        {/* Section heading */}

        <header className="expertise-heading">
          <p className="expertise-eyebrow">
            <span aria-hidden="true" />
            02 / TECHNICAL EXPERTISE
          </p>

          <h2 id="skills-title" className="expertise-title">
            My technical <span>toolkit.</span>
          </h2>

          <p className="expertise-intro">
            Technologies and tools I work with to build practical, maintainable,
            and user-focused software.
          </p>
        </header>

        {/* Technical expertise */}

        <div className="expertise-grid">
          {skillGroups.map((group) => (
            <SkillCard key={group.id} group={group} />
          ))}
        </div>

        {/* Programming foundations */}

        <div className="expertise-foundations">
          <div className="expertise-foundations-main">
            <div className="expertise-icon">
              <BookOpen size={23} aria-hidden="true" />
            </div>

            <div>
              <h3 className="expertise-foundations-title">
                Programming foundations
              </h3>

              <p className="expertise-foundations-description">
                Additional languages and concepts explored through academic
                learning and practice.
              </p>
            </div>
          </div>

          <ul
            className="expertise-foundations-tags"
            aria-label="Programming foundations"
          >
            {programmingFoundations.map((skill) => (
              <li key={skill}>
                <Badge variant="default" size="md">
                  {skill}
                </Badge>
              </li>
            ))}
          </ul>
        </div>

        {/* Section footer */}

        <div className="expertise-footer">
          <div className="expertise-learning">
            <Terminal size={18} aria-hidden="true" />

            <p>Continuously learning, building, and improving.</p>
          </div>

          <a href="#projects" className="expertise-project-link">
            See these skills in action
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Skills;
