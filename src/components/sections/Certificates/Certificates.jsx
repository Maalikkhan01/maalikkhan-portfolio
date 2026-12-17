import { motion, useReducedMotion } from "framer-motion";
import {
  Award,
  ShieldCheck,
  Code2,
  Database,
  Terminal,
  GraduationCap,
  Network,
  BookOpen,
  ArrowUpRight,
  FileText,
} from "lucide-react";

import { certificates } from "../../../data/certificates";

import "./Certificates.css";

const certificateIcons = {
  shield: ShieldCheck,
  code: Code2,
  database: Database,
  terminal: Terminal,
  graduation: GraduationCap,
  network: Network,
  book: BookOpen,
  award: Award,
};

const credentialTypes = {
  certification: "Certification",
  internship: "Internship",
  achievement: "Achievement",
};

const featuredCertificates = certificates.filter((item) => item.featured);

const additionalCertificates = certificates.filter(
  (item) => !item.featured && item.type !== "achievement",
);

const achievements = certificates.filter((item) => item.type === "achievement");

function CredentialCard({ item, index, featured = false }) {
  const reduceMotion = useReducedMotion();
  const Icon = certificateIcons[item.icon] || Award;

  return (
    <motion.article
      className={`mk-credential-card ${
        featured ? "mk-credential-card--featured" : ""
      }`}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        delay: reduceMotion ? 0 : (index % 3) * 0.08,
      }}
    >
      <div className="mk-credential-top">
        <div className="mk-credential-icon">
          <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
        </div>

        <span className="mk-credential-year">{item.year}</span>
      </div>

      <div className="mk-credential-content">
        <span className="mk-credential-category">{item.category}</span>

        <h4>{item.title}</h4>

        <p>{item.organization}</p>
      </div>

      <div className="mk-credential-footer">
        <span className="mk-credential-type">{credentialTypes[item.type]}</span>

        {(item.credentialUrl || item.certificateFile) && (
          <a
            href={item.credentialUrl || item.certificateFile}
            target="_blank"
            rel="noopener noreferrer"
            className="mk-credential-link"
            aria-label={`${
              item.credentialUrl ? "View credential" : "View certificate"
            }: ${item.title} (opens in a new tab)`}
          >
            {item.credentialUrl ? "View credential" : "View certificate"}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        )}
      </div>
    </motion.article>
  );
}

function CredentialGroup({ title, label, items, featured = false }) {
  return (
    <div className="mk-credentials-group">
      <div className="mk-credentials-group-heading">
        <h3>{title}</h3>
        <span>{label}</span>
      </div>

      <div
        className={`mk-credentials-grid ${
          featured ? "mk-credentials-grid--featured" : ""
        }`}
      >
        {items.map((item, index) => (
          <CredentialCard
            key={item.id}
            item={item}
            index={index}
            featured={featured}
          />
        ))}
      </div>
    </div>
  );
}

function Certificates() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="certificates"
      className="mk-credentials layout-section"
      aria-labelledby="mk-credentials-title"
    >
      <div className="layout-container">
        <motion.header
          className="mk-credentials-header"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
        >
          <span className="mk-credentials-eyebrow">
            <span aria-hidden="true" />
            06 / CERTIFICATIONS & ACHIEVEMENTS
          </span>

          <h2 id="mk-credentials-title">
            Learning beyond <span>the classroom.</span>
          </h2>

          <p>
            Professional certifications, practical learning experiences, and
            achievements that complement my technical development.
          </p>
        </motion.header>

        <CredentialGroup
          title="Featured credentials"
          label="01 - 03"
          items={featuredCertificates}
          featured
        />

        <CredentialGroup
          title="Additional certifications"
          label="04 - 07"
          items={additionalCertificates}
        />

        <CredentialGroup
          title="Achievements & participation"
          label="08 - 09"
          items={achievements}
        />

        <div className="mk-credentials-bottom">
          <p>Continuous learning. Practical application.</p>

          <a
            href="/resume/Abdul_Maalik_Khan.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mk-credentials-resume"
            aria-label="View my resume (opens in a new tab)"
          >
            <FileText size={17} aria-hidden="true" />
            View my resume
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Certificates;
