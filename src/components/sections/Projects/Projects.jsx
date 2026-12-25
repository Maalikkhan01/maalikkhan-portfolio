import { siteConfig } from "../../../config/site";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import ProjectCard from "../../ui/ProjectCard/ProjectCard";
import Button from "../../ui/Button/Button";

import { featuredProject, additionalProjects } from "../../../data/projects";

import "./Projects.css";

function Projects() {
  return (
    <section
      id="projects"
      className="projects-section layout-section"
      aria-labelledby="projects-title"
    >
      <div className="layout-container">
        <header className="projects-heading">
          <div className="projects-heading-main">
            <p className="projects-eyebrow">
              <span aria-hidden="true" />
              01 / SELECTED WORK
            </p>

            <h2 id="projects-title" className="projects-title">
              Built with <span>purpose.</span>
            </h2>

            <p className="projects-intro">
              A selection of projects exploring full-stack development, business
              software, and practical solutions to real-world problems.
            </p>
          </div>

          <div className="projects-heading-action">
            <Button
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="md"
              leftIcon={<FaGithub />}
              rightIcon={<ArrowUpRight />}
            >
              Explore GitHub
            </Button>
          </div>
        </header>

        {featuredProject && (
          <div className="projects-flagship">
            <ProjectCard project={featuredProject} />
          </div>
        )}

        <div className="projects-secondary-heading">
          <h3>More selected work</h3>

          <span>02 — 03</span>
        </div>

        <div className="projects-grid">
          {additionalProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="projects-footer">
          <span>Always learning. Always building.</span>

          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="projects-footer-link"
          >
            More on GitHub
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
