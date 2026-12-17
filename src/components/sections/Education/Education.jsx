import { motion, useReducedMotion } from "framer-motion";

import {
  GraduationCap,
  BookOpen,
  MapPin,
  CalendarDays,
  Check,
  ArrowUpRight,
} from "lucide-react";

import { higherEducation, schoolEducation } from "../../../data/education";

import "./Education.css";

function Education() {
  const reduceMotion = useReducedMotion();

  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 20 },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.1,
    },

    transition: {
      duration: reduceMotion ? 0 : 0.45,
    },
  };

  return (
    <section
      className="mk-education layout-section"
      id="education"
      aria-labelledby="education-heading"
    >
      <div className="layout-container">
        {/* Section heading */}

        <motion.header className="mk-education__header" {...reveal}>
          <span className="mk-education__eyebrow">
            <span aria-hidden="true" />
            05 / EDUCATION
          </span>

          <h2 id="education-heading">
            A foundation for <span>building.</span>
          </h2>

          <p>
            My academic journey in computer applications, software development,
            and continuous technical learning.
          </p>
        </motion.header>

        {/* Higher education */}

        <div className="mk-education__group-heading">
          <h3>Higher education</h3>
          <span>01 - 02</span>
        </div>

        <ol className="mk-education__timeline">
          {higherEducation.map((item, index) => (
            <motion.li
              key={item.id}
              className="mk-education__entry"
              {...reveal}
            >
              <div className="mk-education__period">
                <span className="mk-education__marker" aria-hidden="true" />

                <span className="mk-education__index">
                  {String(index + 1).padStart(2, "0")}
                  {" / "}
                  DEGREE
                </span>

                <p>{item.duration}</p>

                <span className="mk-education__qualification">
                  {item.shortName}
                </span>
              </div>

              <article
                className={[
                  "mk-education__card",
                  item.current ? "mk-education__card--current" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <div className="mk-education__card-top">
                  <div className="mk-education__icon">
                    <GraduationCap size={25} aria-hidden="true" />
                  </div>

                  <span
                    className={[
                      "mk-education__status",
                      item.current ? "mk-education__status--current" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {item.current ? (
                      <span
                        className="mk-education__status-dot"
                        aria-hidden="true"
                      />
                    ) : (
                      <Check size={14} aria-hidden="true" />
                    )}

                    {item.status}
                  </span>
                </div>

                <p className="mk-education__institution">{item.institution}</p>

                <h3>{item.degree}</h3>

                {item.department && (
                  <p className="mk-education__department">{item.department}</p>
                )}

                <div className="mk-education__metadata">
                  <span>
                    <MapPin size={16} aria-hidden="true" />
                    {item.location}
                  </span>

                  <span>
                    <CalendarDays size={16} aria-hidden="true" />
                    {item.duration}
                  </span>
                </div>

                <p className="mk-education__description">{item.description}</p>

                <div className="mk-education__focus">
                  <p>AREAS OF STUDY</p>

                  <ul className="mk-education__tags">
                    {item.focusAreas.map((area) => (
                      <li key={area}>{area}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </motion.li>
          ))}
        </ol>

        {/* School education */}

        <motion.div className="mk-education__school" {...reveal}>
          <div className="mk-education__group-heading">
            <h3>Academic foundations</h3>
            <span>03 - 04</span>
          </div>

          <div className="mk-education__school-grid">
            {schoolEducation.map((item) => (
              <article className="mk-education__school-card" key={item.id}>
                <div className="mk-education__school-top">
                  <div className="mk-education__icon">
                    <BookOpen size={21} aria-hidden="true" />
                  </div>

                  <span className="mk-education__school-date">
                    {item.duration}
                  </span>
                </div>

                <span className="mk-education__school-label">
                  {item.qualification}
                </span>

                <h4>{item.degree}</h4>

                <p>{item.institution}</p>

                <span className="mk-education__board">{item.board}</span>
              </article>
            ))}
          </div>
        </motion.div>

        {/* Section footer */}

        <div className="mk-education__footer">
          <p>Learning today. Building for tomorrow.</p>

          <a href="#skills">
            Explore my technical skills
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Education;
