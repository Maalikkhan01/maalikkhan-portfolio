import { siteConfig } from "../../config/site";
import { Link } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
  Code2,
  Layers,
  Database,
  Terminal,
  GraduationCap,
  Briefcase,
  Target,
  Lightbulb,
  BookOpen,
  MapPin,
} from "lucide-react";

import { aboutProfile, aboutPrinciples } from "../../data/about";

import { experienceData } from "../../data/experience";
import { higherEducation } from "../../data/education";

import { skillGroups, programmingFoundations } from "../../data/skills";

import { projects } from "../../data/projects";

import "./AboutPage.css";

const principleIcons = {
  engineering: Code2,
  "problem-solving": Target,
  learning: Lightbulb,
};

const skillIcons = {
  frontend: Code2,
  backend: Layers,
  database: Database,
  tools: Terminal,
};

const currentFocus = [
  {
    number: "01",
    title: "Full Stack Engineering",
    description:
      "Developing a deeper understanding of frontend architecture, backend services, databases, and application integration.",
  },
  {
    number: "02",
    title: "Business Software",
    description:
      "Exploring practical software solutions for business operations, workflow management, and everyday organizational challenges.",
  },
  {
    number: "03",
    title: "Software Quality",
    description:
      "Improving my understanding of maintainable architecture, security, accessibility, performance, and automated testing.",
  },
  {
    number: "04",
    title: "Product Development",
    description:
      "Learning how to translate practical requirements into useful, intuitive, and sustainable digital products.",
  },
];

function AboutSection({ id, number, label, title, description, children }) {
  return (
    <section
      id={id}
      className="about-page-section"
      aria-labelledby={`${id}-title`}
    >
      <div className="about-page-section-heading">
        <span className="about-page-eyebrow">
          {number} / {label}
        </span>

        <h2 id={`${id}-title`}>{title}</h2>

        {description && <p>{description}</p>}
      </div>

      {children}
    </section>
  );
}

function AboutPage() {
  return (
    <article className="about-page">
      <div className="layout-container">
        {/* Back Navigation */}

        <Link to="/" className="about-page-back">
          <ArrowLeft size={17} aria-hidden="true" />
          Back to homepage
        </Link>

        {/* Hero */}

        <header className="about-page-hero">
          <div className="about-page-hero-content">
            <div className="about-page-eyebrow">
              <span className="about-page-dot" />
              ABOUT / PROFESSIONAL PROFILE
            </div>

            <h1>
              Curiosity drives me.
              <span> Building defines me.</span>
            </h1>

            <div className="about-page-identity">
              <h2>{aboutProfile.name}</h2>
              <p>{aboutProfile.role}</p>
            </div>

            <p className="about-page-intro">
              A developer focused on building practical web applications,
              business software, and meaningful digital products.
            </p>

            <div className="about-page-location">
              <MapPin size={17} aria-hidden="true" />
              Madhya Pradesh, India
            </div>

            <div className="about-page-actions">
              <a
                href={siteConfig.resume.url}
                download
                className="about-page-button about-page-button--primary"
              >
                <Download size={18} aria-hidden="true" />
                Download CV
              </a>

              <Link
                to="/projects"
                className="about-page-button about-page-button--secondary"
              >
                Explore my work
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="about-page-portrait">
            <div className="about-page-portrait-top">
              <span>MAALIK / PROFILE</span>
              <span>01 / 01</span>
            </div>

            <div className="about-page-portrait-image">
              <img
                src={siteConfig.assets.profileImage}
                alt="Abdul Maalik Khan"
                decoding="async"
              />
            </div>

            <div className="about-page-portrait-bottom">
              <div>
                <strong>{aboutProfile.name}</strong>
                <p>{aboutProfile.role}</p>
              </div>

              <Code2 size={23} aria-hidden="true" />
            </div>
          </div>
        </header>

        {/* Professional Summary */}

        <div className="about-page-summary">
          <div className="about-page-summary-item">
            <span>EDUCATION</span>
            <strong>MCA</strong>
            <p>Currently pursuing</p>
          </div>

          <div className="about-page-summary-item">
            <span>SELECTED PROJECTS</span>
            <strong>{String(projects.length).padStart(2, "0")}</strong>
            <p>Full-stack applications</p>
          </div>

          <div className="about-page-summary-item">
            <span>INTERNSHIPS</span>
            <strong>{String(experienceData.length).padStart(2, "0")}</strong>
            <p>Practical learning</p>
          </div>

          <div className="about-page-summary-item">
            <span>DEVELOPMENT FOCUS</span>
            <strong>Full Stack</strong>
            <p>Web & business software</p>
          </div>
        </div>

        {/* My Story */}

        <AboutSection
          id="my-story"
          number="01"
          label="MY STORY"
          title="From curiosity to creation."
        >
          <div className="about-page-story">
            <div className="about-page-story-content">
              {aboutProfile.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <aside className="about-page-story-aside">
              <span className="about-page-eyebrow">PROFESSIONAL FOCUS</span>

              <h3>Building with purpose.</h3>

              <ul className="about-page-focus-list">
                {aboutProfile.focusAreas.map((area) => (
                  <li key={area}>
                    <ArrowUpRight size={17} aria-hidden="true" />
                    {area}
                  </li>
                ))}
              </ul>

              <div className="about-page-study-status">
                <GraduationCap size={24} aria-hidden="true" />

                <div>
                  <strong>{aboutProfile.education.degree}</strong>

                  <p>{aboutProfile.education.institution}</p>

                  <span>{aboutProfile.education.status}</span>
                </div>
              </div>
            </aside>
          </div>
        </AboutSection>

        {/* Development Philosophy */}

        <AboutSection
          id="development-philosophy"
          number="02"
          label="DEVELOPMENT PHILOSOPHY"
          title="How I approach development."
          description="The principles that guide my learning, problem-solving, and software development."
        >
          <div className="about-page-principles">
            {aboutPrinciples.map((principle) => {
              const Icon = principleIcons[principle.id] || Code2;

              return (
                <article key={principle.id} className="about-page-panel">
                  <div className="about-page-panel-top">
                    <div className="about-page-icon">
                      <Icon size={23} aria-hidden="true" />
                    </div>

                    <span>{principle.number}</span>
                  </div>

                  <h3>{principle.title}</h3>

                  <p>{principle.description}</p>
                </article>
              );
            })}
          </div>
        </AboutSection>

        {/* Technical Expertise */}

        <AboutSection
          id="technical-expertise"
          number="03"
          label="TECHNICAL EXPERTISE"
          title="Technologies I work with."
          description="My technical toolkit spans frontend development, backend systems, databases, and deployment workflows."
        >
          <div className="about-page-skills-grid">
            {skillGroups.map((group) => {
              const Icon = skillIcons[group.id] || Code2;

              return (
                <article key={group.id} className="about-page-panel">
                  <div className="about-page-panel-top">
                    <div className="about-page-icon">
                      <Icon size={23} aria-hidden="true" />
                    </div>

                    <span>{group.number}</span>
                  </div>

                  <h3>{group.title}</h3>

                  <p>{group.description}</p>

                  <ul className="about-page-tags">
                    {group.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div className="about-page-foundations">
            <div>
              <BookOpen size={23} aria-hidden="true" />
              <h3>Programming foundations</h3>
            </div>

            <ul className="about-page-tags">
              {programmingFoundations.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </AboutSection>

        {/* Professional Journey */}

        <AboutSection
          id="professional-journey"
          number="04"
          label="PROFESSIONAL JOURNEY"
          title="Learning through experience."
          description="My academic background and practical exposure to software development."
        >
          <div className="about-page-journey">
            <div className="about-page-journey-column">
              <div className="about-page-journey-heading">
                <GraduationCap size={24} aria-hidden="true" />
                <h3>Education</h3>
              </div>

              <div className="about-page-timeline">
                {higherEducation.map((education) => (
                  <article
                    key={education.id}
                    className="about-page-timeline-item"
                  >
                    <span className="about-page-timeline-date">
                      {education.duration}
                    </span>

                    <h4>{education.degree}</h4>

                    <strong>{education.institution}</strong>

                    {education.department && <p>{education.department}</p>}

                    <p>{education.description}</p>

                    <span className="about-page-status">
                      {education.status}
                    </span>
                  </article>
                ))}
              </div>
            </div>

            <div className="about-page-journey-column">
              <div className="about-page-journey-heading">
                <Briefcase size={23} aria-hidden="true" />
                <h3>Experience</h3>
              </div>

              <div className="about-page-timeline">
                {experienceData.map((experience) => (
                  <article
                    key={experience.id}
                    className="about-page-timeline-item"
                  >
                    <span className="about-page-timeline-date">
                      {experience.startDate}

                      {experience.endDate && ` - ${experience.endDate}`}
                    </span>

                    <h4>{experience.role}</h4>

                    <strong>{experience.company}</strong>

                    <p>{experience.description}</p>

                    <ul className="about-page-tags">
                      {experience.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>

                    <span className="about-page-status">
                      {experience.status}
                    </span>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </AboutSection>

        {/* Selected Projects */}

        <AboutSection
          id="selected-projects"
          number="05"
          label="WHAT I'M BUILDING"
          title="Turning knowledge into software."
          description="Selected projects that represent my practical learning and development journey."
        >
          <div className="about-page-project-list">
            {projects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                className="about-page-project"
              >
                <span className="about-page-project-number">
                  {project.number}
                </span>

                <div className="about-page-project-info">
                  <span>{project.category}</span>
                  <h3>{project.name}</h3>
                  <p>{project.tagline}</p>
                </div>

                <div className="about-page-project-arrow">
                  <ArrowUpRight size={23} aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>

          <Link to="/projects" className="about-page-text-link">
            View all projects
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </AboutSection>

        {/* Current Focus */}

        <AboutSection
          id="current-focus"
          number="06"
          label="CURRENT FOCUS"
          title="Always learning. Always building."
          description="The areas where I am currently working to strengthen my knowledge and development capabilities."
        >
          <div className="about-page-current-grid">
            {currentFocus.map((focus) => (
              <article key={focus.number} className="about-page-current-card">
                <span>{focus.number} / FOCUS</span>

                <h3>{focus.title}</h3>

                <p>{focus.description}</p>
              </article>
            ))}
          </div>
        </AboutSection>

        {/* Contact CTA */}

        <section className="about-page-cta" aria-labelledby="about-cta-title">
          <div>
            <span className="about-page-eyebrow">LET'S CONNECT</span>

            <h2 id="about-cta-title">Let's build something meaningful.</h2>

            <p>
              Open to development opportunities, meaningful collaborations, and
              conversations about technology.
            </p>
          </div>

          <Link
            to="/#contact"
            className="about-page-button about-page-button--primary"
          >
            Get in touch
            <ArrowUpRight size={19} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </article>
  );
}

export default AboutPage;
