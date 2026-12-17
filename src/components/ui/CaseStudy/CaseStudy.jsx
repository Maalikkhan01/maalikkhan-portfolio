import { Link } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  LayoutDashboard,
  MessageCircle,
  Users,
  Layers,
  Target,
  Lightbulb,
  Code2,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import Badge from "../Badge/Badge";

import "./CaseStudy.css";

const projectIcons = {
  ame: LayoutDashboard,
  twiller: MessageCircle,
  skillxchange: Users,
};

function CaseStudy({ project, nextProject }) {
  const ProjectIcon = projectIcons[project.id] || LayoutDashboard;

  return (
    <article className="case-study">
      <div className="layout-container">
        {/* Breadcrumb */}

        <nav className="case-study-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/projects">Projects</Link>
          <span aria-hidden="true">/</span>

          <span aria-current="page">{project.name}</span>
        </nav>

        <Link to="/projects" className="case-study-back">
          <ArrowLeft size={17} aria-hidden="true" />
          All projects
        </Link>

        {/* Project Header */}

        <header className="case-study-header">
          <div className="case-study-eyebrow">
            <span className="case-study-dot" />
            CASE STUDY / {project.number}
          </div>

          <div className="case-study-badges">
            <Badge variant="accent">{project.category}</Badge>

            <Badge variant="default">{project.type}</Badge>

            {project.featured && (
              <Badge variant="default">Flagship project</Badge>
            )}
          </div>

          <h1>{project.name}</h1>

          <p className="case-study-tagline">{project.tagline}</p>

          <p className="case-study-description">{project.description}</p>

          <div className="case-study-actions">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="case-study-button case-study-button--primary"
              >
                <FaGithub size={18} aria-hidden="true" />
                View source code
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            )}

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="case-study-button"
              >
                Live demo
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            )}
          </div>
        </header>

        {/* Project Cover */}

        <div className="case-study-cover">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.name} application screenshot`}
              decoding="async"
            />
          ) : (
            <div className="case-study-cover-inner">
              <div className="case-study-cover-top">
                <span>MAALIK / SELECTED WORK</span>
                <span>{project.number}</span>
              </div>

              <div className="case-study-cover-center">
                <div className="case-study-cover-icon">
                  <ProjectIcon size={64} aria-hidden="true" />
                </div>

                <p>{project.name}</p>

                <span>{project.tagline}</span>
              </div>

              <div className="case-study-cover-bottom">
                <span>{project.category}</span>
                <span>MK.</span>
              </div>
            </div>
          )}
        </div>

        {/* Project Metadata */}

        <div className="case-study-meta">
          <div className="case-study-meta-item">
            <span>PROJECT TYPE</span>
            <strong>{project.type}</strong>
          </div>

          <div className="case-study-meta-item">
            <span>CATEGORY</span>
            <strong>{project.category}</strong>
          </div>

          <div className="case-study-meta-item">
            <span>TECHNOLOGIES</span>
            <strong>{project.technologies.length}</strong>
          </div>

          <div className="case-study-meta-item">
            <span>PROJECT NUMBER</span>
            <strong>{project.number}</strong>
          </div>
        </div>

        {/* Problem and Solution */}

        <section className="case-study-section">
          <div className="case-study-section-heading">
            <span>01 / PROJECT CONTEXT</span>
            <h2>Understanding the project.</h2>
          </div>

          <div className="case-study-grid">
            <div className="case-study-panel">
              <div className="case-study-panel-icon">
                <Target size={24} aria-hidden="true" />
              </div>

              <h3>The problem</h3>
              <p>{project.problem}</p>
            </div>

            <div className="case-study-panel">
              <div className="case-study-panel-icon">
                <Lightbulb size={24} aria-hidden="true" />
              </div>

              <h3>The solution</h3>
              <p>{project.solution}</p>
            </div>
          </div>
        </section>

        {/* Key Features */}

        <section className="case-study-section">
          <div className="case-study-section-heading">
            <span>02 / FUNCTIONALITY</span>
            <h2>Key features.</h2>
          </div>

          <div className="case-study-features">
            {project.features.map((feature, index) => (
              <div className="case-study-feature" key={feature}>
                <div className="case-study-feature-top">
                  <CheckCircle size={23} aria-hidden="true" />

                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>

                <h3>{feature}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Technology Stack */}

        <section className="case-study-section">
          <div className="case-study-section-heading">
            <span>03 / DEVELOPMENT</span>
            <h2>Technology stack.</h2>
          </div>

          <div className="case-study-tech-grid">
            {project.technologies.map((technology) => (
              <div key={technology} className="case-study-tech">
                <Code2 size={24} aria-hidden="true" />
                <span>{technology}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Project Architecture */}

        {project.architecture?.length > 0 && (
          <section className="case-study-section">
            <div className="case-study-section-heading">
              <span>TECHNICAL ARCHITECTURE</span>
              <h2>How the system is structured.</h2>
            </div>

            {project.objective && (
              <p className="case-study-section-description">
                {project.objective}
              </p>
            )}

            <div className="case-study-architecture">
              {project.architecture.map((layer, index) => (
                <div className="case-study-architecture-step" key={layer.title}>
                  <div className="case-study-architecture-node">
                    <div className="case-study-architecture-number">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className="case-study-architecture-content">
                      <h3>{layer.title}</h3>

                      <p className="case-study-architecture-stack">
                        {layer.technologies}
                      </p>

                      <p>{layer.description}</p>
                    </div>
                  </div>

                  {index < project.architecture.length - 1 && (
                    <div
                      className="case-study-architecture-connector"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Database Models */}

        {project.dataModels?.length > 0 && (
          <section className="case-study-section">
            <div className="case-study-section-heading">
              <span>DATA ARCHITECTURE</span>
              <h2>Database design.</h2>
            </div>

            <p className="case-study-section-description">
              Selected document models that organize application data and
              business relationships.
            </p>

            <div className="case-study-model-grid">
              {project.dataModels.map((model) => (
                <div className="case-study-model" key={model.name}>
                  <div className="case-study-model-header">
                    <Layers size={22} aria-hidden="true" />
                    <span>MODEL</span>
                  </div>

                  <h3>{model.name}</h3>

                  <p>{model.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Business Workflows */}

        {project.workflows?.length > 0 && (
          <section className="case-study-section">
            <div className="case-study-section-heading">
              <span>APPLICATION WORKFLOWS</span>
              <h2>From interaction to execution.</h2>
            </div>

            <div className="case-study-workflow-grid">
              {project.workflows.map((workflow) => (
                <div className="case-study-workflow" key={workflow.title}>
                  <h3>{workflow.title}</h3>

                  <ol className="case-study-workflow-list">
                    {workflow.steps.map((step, index) => (
                      <li key={step}>
                        <span className="case-study-workflow-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <p>{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Optional Engineering Details */}

        {project.engineering?.length > 0 && (
          <section className="case-study-section">
            <div className="case-study-section-heading">
              <span>04 / ENGINEERING</span>
              <h2>Behind the development.</h2>
            </div>

            <div className="case-study-grid">
              {project.engineering.map((item) => (
                <div key={item.title} className="case-study-panel">
                  <div className="case-study-panel-icon">
                    <Layers size={24} aria-hidden="true" />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Optional Learnings */}

        {project.learnings?.length > 0 && (
          <section className="case-study-section">
            <div className="case-study-section-heading">
              <span>05 / REFLECTION</span>
              <h2>What I learned.</h2>
            </div>

            <ul className="case-study-learnings">
              {project.learnings.map((learning) => (
                <li key={learning}>
                  <CheckCircle size={20} aria-hidden="true" />

                  <span>{learning}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Future Improvements */}

        {project.improvements?.length > 0 && (
          <section className="case-study-section">
            <div className="case-study-section-heading">
              <span>FUTURE DEVELOPMENT</span>
              <h2>What's next.</h2>
            </div>

            <p className="case-study-section-description">
              Areas identified for further development, validation, and
              production hardening.
            </p>

            <div className="case-study-grid">
              {project.improvements.map((item) => (
                <div className="case-study-panel" key={item.title}>
                  <div className="case-study-panel-icon">
                    <Target size={24} aria-hidden="true" />
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Project Screenshots */}

        {project.screenshots?.length > 0 && (
          <section className="case-study-section">
            <div className="case-study-section-heading">
              <span>PRODUCT INTERFACE</span>
              <h2>Inside the application.</h2>
            </div>

            <div className="case-study-gallery">
              {project.screenshots.map((screenshot) => (
                <figure className="case-study-screenshot" key={screenshot.src}>
                  <img
                    src={screenshot.src}
                    alt={screenshot.alt}
                    loading="lazy"
                    decoding="async"
                  />

                  <figcaption>{screenshot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Source Code CTA */}

        {project.github && (
          <div className="case-study-source">
            <div>
              <span className="case-study-source-label">
                EXPLORE THE IMPLEMENTATION
              </span>

              <h2>Take a look at the code.</h2>

              <p>
                Explore the project repository and its implementation on GitHub.
              </p>
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="case-study-button case-study-button--primary"
            >
              <FaGithub size={18} aria-hidden="true" />
              GitHub repository
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        )}

        {/* Next Project */}

        {nextProject && (
          <nav className="case-study-next" aria-label="Next project">
            <div>
              <span>NEXT PROJECT</span>
              <h2>{nextProject.name}</h2>
              <p>{nextProject.tagline}</p>
            </div>

            <Link
              to={`/projects/${nextProject.slug}`}
              className="case-study-next-link"
              aria-label={`View ${nextProject.name} case study`}
            >
              <ArrowRight size={28} aria-hidden="true" />
            </Link>
          </nav>
        )}
      </div>
    </article>
  );
}

export default CaseStudy;
