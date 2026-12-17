import { useState } from "react";
import { Link } from "react-router-dom";

import { ArrowLeft, ArrowUpRight, Layers } from "lucide-react";

import ProjectCard from "../../components/ui/ProjectCard/ProjectCard";

import { projects } from "../../data/projects";

import "./ProjectsPage.css";

const categories = [
  "All",
  ...new Set(projects.map((project) => project.category)),
];

function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section className="projects-page">
      <div className="layout-container">
        {/* Page Header */}

        <header className="projects-page-header">
          <Link to="/" className="projects-page-back">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to home
          </Link>

          <div className="projects-page-eyebrow">
            <span className="projects-page-dot" />
            PORTFOLIO / SELECTED WORK
          </div>

          <h1 className="projects-page-title">
            Building ideas into
            <span> real software.</span>
          </h1>

          <p className="projects-page-description">
            A collection of web applications, business software, and development
            projects exploring practical problems through technology.
          </p>

          <div className="projects-page-summary">
            <div className="projects-page-summary-item">
              <Layers size={20} aria-hidden="true" />

              <div>
                <strong>{String(projects.length).padStart(2, "0")}</strong>

                <span>Selected projects</span>
              </div>
            </div>

            <div className="projects-page-summary-item">
              <div>
                <strong>
                  {String(categories.length - 1).padStart(2, "0")}
                </strong>

                <span>Project categories</span>
              </div>
            </div>

            <div className="projects-page-summary-item">
              <div>
                <strong>Full Stack</strong>
                <span>Development focus</span>
              </div>
            </div>
          </div>
        </header>

        {/* Project Filters */}

        <div className="projects-page-toolbar">
          <div
            className="projects-page-filters"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`projects-page-filter ${
                  activeCategory === category ? "is-active" : ""
                }`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <p className="projects-page-count" aria-live="polite">
            Showing {filteredProjects.length} of {projects.length} projects
          </p>
        </div>

        {/* Project Grid */}

        <div className="projects-page-grid">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`projects-page-item ${
                project.featured ? "projects-page-item--featured" : ""
              }`}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {/* Contact CTA */}

        <div className="projects-page-cta">
          <div>
            <p className="projects-page-cta-label">HAVE A PROJECT IN MIND?</p>

            <h2>Let's build something meaningful.</h2>

            <p>
              Open to development opportunities, collaborations, and practical
              software projects.
            </p>
          </div>

          <Link to="/#contact" className="projects-page-cta-button">
            Get in touch
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProjectsPage;
