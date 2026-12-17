import { Link } from "react-router-dom";

import { ArrowUpRight, Home, Compass, Code2 } from "lucide-react";

import "./NotFoundPage.css";

const quickLinks = [
  {
    label: "Home",
    to: "/",
  },
  {
    label: "Projects",
    to: "/projects",
  },
  {
    label: "About",
    to: "/about",
  },
  {
    label: "Contact",
    to: "/#contact",
  },
];

function NotFoundPage() {
  return (
    <section className="not-found-page" aria-labelledby="not-found-title">
      <div className="layout-container">
        <div className="not-found-content">
          {/* Error Label */}

          <div className="not-found-eyebrow">
            <span className="not-found-dot" aria-hidden="true" />
            ERROR / PAGE NOT FOUND
          </div>

          {/* Error Illustration */}

          <div className="not-found-visual" aria-hidden="true">
            <div className="not-found-grid" />

            <span className="not-found-coordinate not-found-coordinate--top">
              ERR / 404
            </span>

            <span className="not-found-coordinate not-found-coordinate--bottom">
              ROUTE_NOT_FOUND
            </span>

            <div className="not-found-number">404</div>

            <div className="not-found-visual-icon">
              <Compass size={26} />
            </div>
          </div>

          {/* Main Content */}

          <h1 id="not-found-title">
            Looks like you've
            <span> lost your way.</span>
          </h1>

          <p className="not-found-description">
            The page you're looking for doesn't exist or may have been moved.
            Let's get you back on the right track.
          </p>

          {/* Main Actions */}

          <div className="not-found-actions">
            <Link to="/" className="not-found-button not-found-button--primary">
              <Home size={18} aria-hidden="true" />
              Back to homepage
            </Link>

            <Link
              to="/projects"
              className="not-found-button not-found-button--secondary"
            >
              Explore projects
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>

          {/* Quick Navigation */}

          <nav
            className="not-found-navigation"
            aria-label="Alternative page navigation"
          >
            <span>QUICK NAVIGATION</span>

            <ul>
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>
                    {link.label}

                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Technical Signature */}

          <div className="not-found-signature">
            <Code2 size={17} aria-hidden="true" />

            <span>Every wrong turn is a chance to find something new.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotFoundPage;
