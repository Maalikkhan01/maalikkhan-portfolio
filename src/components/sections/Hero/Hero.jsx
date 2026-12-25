import { siteConfig } from "../../../config/site";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import Button from "../../ui/Button/Button";

import "./Hero.css";

const focusAreas = [
  "Web Applications",
  "Business Software",
  "Product Development",
];

const socialLinks = [
  {
    name: "GitHub",
    href: siteConfig.social.github,
    Icon: FaGithub,
  },
  {
    name: "LinkedIn",
    href: siteConfig.social.linkedin,
    Icon: FaLinkedin,
  },
];

function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="layout-container">
        <div className="hero-layout">
          {/* Main content */}
          <div className="hero-content">
            <div className="hero-availability hero-reveal hero-reveal--1">
              <span className="hero-status-dot" aria-hidden="true" />
              Open to opportunities
            </div>

            <p className="hero-intro hero-reveal hero-reveal--2">
              Hello, I'm {siteConfig.name}.
            </p>

            <h1
              id="hero-title"
              className="hero-title hero-reveal hero-reveal--2"
            >
              Building software that <span>solves real problems.</span>
            </h1>

            <p className="hero-role hero-reveal hero-reveal--3">
              {siteConfig.title}
            </p>

            <p className="hero-description hero-reveal hero-reveal--3">
              I build practical web applications, business software, and digital
              products with a focus on clean architecture, thoughtful design,
              and real-world usability.
            </p>

            {/* Primary actions */}
            <div className="hero-actions hero-reveal hero-reveal--4">
              <Button
                href="#projects"
                variant="primary"
                size="lg"
                rightIcon={<ArrowUpRight size={18} />}
              >
                Explore my work
              </Button>

              <Button
                href={siteConfig.resume.url}
                download={siteConfig.resume.filename}
                variant="secondary"
                size="lg"
                leftIcon={<Download size={18} />}
              >
                Download CV
              </Button>
            </div>

            {/* Social profiles */}
            <div className="hero-socials hero-reveal hero-reveal--4">
              <span className="hero-social-label">Find me on</span>

              <div className="hero-social-links">
                {socialLinks.map(({ name, href, Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-social-link"
                    aria-label={`${name} profile (opens in a new tab)`}
                  >
                    <Icon size={19} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Profile visual */}
          <div className="hero-visual hero-reveal hero-reveal--3">
            <figure className="hero-profile-card">
              <div className="hero-profile-header">
                <span>Developer profile</span>
                <span>01 / 01</span>
              </div>

              <div className="hero-profile-media">
                <img
                  src={siteConfig.assets.profileImage}
                  alt={`Portrait of ${siteConfig.name}`}
                  className="hero-profile-image"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>

              <figcaption className="hero-profile-caption">
                <div>
                  <p className="hero-profile-name">{siteConfig.name}</p>

                  <p className="hero-profile-role">{siteConfig.title}</p>
                </div>

                <span className="hero-profile-mark" aria-hidden="true">
                  MK.
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Bottom information bar */}
        <div className="hero-bottom hero-reveal hero-reveal--5">
          <ul className="hero-focus-list" aria-label="Professional focus areas">
            {focusAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>

          <a href="#projects" className="hero-scroll-link">
            Scroll to explore
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
