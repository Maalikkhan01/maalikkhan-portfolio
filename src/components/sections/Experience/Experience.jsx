import { siteConfig } from "../../../config/site";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Code2,
  Database,
  Check,
} from "lucide-react";

import Card from "../../ui/Card/Card";
import Badge from "../../ui/Badge/Badge";

import { experienceData } from "../../../data/experience";

import "./Experience.css";

const experienceIcons = {
  elevanceskills: Code2,
  shadowfox: Database,
};

function ExperienceCard({ experience }) {
  const Icon = experienceIcons[experience.id] || BriefcaseBusiness;

  return (
    <li className="experience-v2-item">
      {/* Timeline */}

      <div className="experience-v2-marker" aria-hidden="true">
        <span />
      </div>

      {/* Date and company */}

      <div className="experience-v2-period">
        <span className="experience-v2-number">
          {experience.number} / EXPERIENCE
        </span>

        <p className="experience-v2-date">
          {experience.startDate}

          {experience.endDate && <> - {experience.endDate}</>}
        </p>

        <p className="experience-v2-period-duration">{experience.duration}</p>
      </div>

      {/* Experience details */}

      <Card as="article" padding="none" className="experience-v2-card">
        <div className="experience-v2-card-top">
          <div className="experience-v2-icon">
            <Icon size={24} aria-hidden="true" />
          </div>

          <span className="experience-v2-status">
            <Check size={13} aria-hidden="true" />

            {experience.status}
          </span>
        </div>

        <p className="experience-v2-company">{experience.company}</p>

        <h3 className="experience-v2-role">{experience.role}</h3>

        <div className="experience-v2-meta">
          <span>
            <BriefcaseBusiness size={15} aria-hidden="true" />

            {experience.type}
          </span>

          <span>
            <MapPin size={15} aria-hidden="true" />

            {experience.location}
          </span>

          <span>
            <CalendarDays size={15} aria-hidden="true" />

            {experience.duration}
          </span>
        </div>

        <p className="experience-v2-description">{experience.description}</p>

        {/* Learning areas */}

        <div className="experience-v2-learning">
          <p className="experience-v2-label">KEY LEARNING AREAS</p>

          <ul>
            {experience.learningAreas.map((area) => (
              <li key={area}>
                <Check size={16} aria-hidden="true" />

                <span>{area}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Skills */}

        <div className="experience-v2-skills">
          <p className="experience-v2-label">AREAS OF EXPOSURE</p>

          <ul className="experience-v2-tags" aria-label="Areas of exposure">
            {experience.skills.map((skill) => (
              <li key={skill}>
                <Badge variant="default" size="md">
                  {skill}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </li>
  );
}

function Experience() {
  return (
    <section
      id="experience"
      className="experience-v2 layout-section"
      aria-labelledby="experience-title"
    >
      <div className="layout-container">
        {/* Section heading */}

        <header className="experience-v2-heading">
          <p className="experience-v2-eyebrow">
            <span aria-hidden="true" />
            04 / PROFESSIONAL EXPERIENCE
          </p>

          <h2 id="experience-title" className="experience-v2-title">
            Learning through <span>experience.</span>
          </h2>

          <p className="experience-v2-intro">
            Practical learning, professional exposure, and continuous
            development through internship opportunities.
          </p>
        </header>

        {/* Professional timeline */}

        <ol className="experience-v2-timeline">
          {experienceData.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </ol>

        {/* Section footer */}

        <div className="experience-v2-footer">
          <p>Building experience through learning and practical application.</p>

          <a
            href={siteConfig.resume.url}
            target="_blank"
            rel="noopener noreferrer"
            className="experience-v2-resume"
          >
            View my resume
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Experience;
