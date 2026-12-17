import { Link } from "react-router-dom";

import { ArrowUpRight, ArrowUp, Mail } from "lucide-react";

import { FaGithub as Github } from "react-icons/fa";

import "./Footer.css";

const currentYear = new Date().getFullYear();

const navigation = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/projects" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/#contact" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Maalikkhan01",
    icon: Github,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:abdulmaalikkhan1010@gmail.com",
    icon: Mail,
    external: false,
  },
];

function Footer() {
  const scrollToTop = (event) => {
    event.preventDefault();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  return (
    <footer className="site-footer">
      <div className="layout-container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="footer-logo" aria-label="Maalik - Home">
              maalik<span>.</span>
            </Link>

            <p className="footer-description">
              Full Stack Developer building practical web applications and
              business software.
            </p>

            <div className="footer-socials" aria-label="Social links">
              {socialLinks.map(({ label, href, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  className="footer-social-link"
                  aria-label={label}
                  title={label}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                >
                  <Icon size={19} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-connect">
            <p className="footer-eyebrow">Let's connect</p>

            <h2 className="footer-heading">Have something in mind?</h2>

            <p className="footer-description">
              Open to opportunities and meaningful collaborations.
            </p>

            <Link to="/#contact" className="footer-contact-link">
              Get in touch
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="footer-navigation">
          <nav aria-label="Footer navigation">
            {navigation.map(({ label, to }) => (
              <Link key={label} to={to}>
                {label}
              </Link>
            ))}
          </nav>

          <div className="footer-availability">
            <span className="footer-status-dot" aria-hidden="true" />
            Open to opportunities
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Abdul Maalik Khan. All rights reserved.</p>

          <p className="footer-credit">Designed & built by Maalik.</p>

          <a
            href="#main-content"
            className="footer-back-top"
            onClick={scrollToTop}
          >
            Back to top
            <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
