import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Check,
  LayoutDashboard,
  MessageCircle,
  Users,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import Card from "../Card/Card";
import Badge from "../Badge/Badge";
import Button from "../Button/Button";

import "./ProjectCard.css";

const projectIcons = {
  ame: LayoutDashboard,
  twiller: MessageCircle,
  skillxchange: Users,
};

function ProjectCover({ project }) {
  const Icon = projectIcons[project.id] || LayoutDashboard;

  return (
    <div className="mk-project-cover">
      {project.image ? (
        <img
          src={project.image}
          alt={`${project.name} application screenshot`}
          className="mk-project-image"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="mk-project-cover-content">
          <div className="mk-project-cover-top">
            <span>Selected work</span>
            <span>{project.number} / 03</span>
          </div>

          <div className="mk-project-cover-center">
            <div className="mk-project-symbol">
              <Icon size={36} aria-hidden="true" />
            </div>

            <p className="mk-project-cover-name">{project.name}</p>

            <p className="mk-project-cover-tagline">{project.tagline}</p>
          </div>

          <div className="mk-project-cover-bottom">
            <span>{project.category}</span>
            <span>MK.</span>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <Card
      as="article"
      padding="none"
      className={`mk-project-card ${
        project.featured ? "mk-project-card--featured" : ""
      }`}
      aria-labelledby={`project-title-${project.id}`}
    >
      <ProjectCover project={project} />

      <div className="mk-project-content">
        <div className="mk-project-meta">
          <span className="mk-project-number">{project.number} / PROJECT</span>

          <Badge variant={project.featured ? "accent" : "default"} size="sm">
            {project.featured ? "Flagship project" : project.category}
          </Badge>
        </div>

        <p className="mk-project-type">{project.type}</p>

        <h3 id={`project-title-${project.id}`} className="mk-project-title">
          {project.name}
        </h3>

        <p className="mk-project-description">{project.description}</p>

        <div className="mk-project-feature-group">
          <p className="mk-project-label">Key features</p>

          <ul className="mk-project-features">
            {project.features.map((feature) => (
              <li key={feature}>
                <Check size={15} aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mk-project-stack">
          <p className="mk-project-label">Technology stack</p>

          <ul
            className="mk-project-technologies"
            aria-label="Technologies used"
          >
            {project.technologies.map((technology) => (
              <li key={technology}>
                <Badge variant="default" size="sm">
                  {technology}
                </Badge>
              </li>
            ))}
          </ul>
        </div>

        <div className="mk-project-actions">
          <Link
            to={`/projects/${project.slug}`}
            className="mk-project-case-study"
            aria-label={`Read ${project.name} case study`}
          >
            View case study
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          {project.github && (
            <Button
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              variant={project.featured ? "primary" : "secondary"}
              size="md"
              leftIcon={<FaGithub />}
              rightIcon={<ArrowUpRight />}
              aria-label={`View ${project.name} source code on GitHub`}
            >
              Source code
            </Button>
          )}

          {project.demo && (
            <Button
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="md"
              rightIcon={<ArrowUpRight />}
            >
              Live demo
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}

export default ProjectCard;
