import { siteConfig, navigationLinks } from "../../../config/site";

import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

import useMobileNavigation from "../../../hooks/useMobileNavigation";

import ThemeToggle from "../../ui/ThemeToggle/ThemeToggle";

import "./Navbar.css";

function Navbar() {
  const { pathname, hash } = useLocation();

  const { menuOpen, headerRef, menuButtonRef, closeMenu, toggleMenu } =
    useMobileNavigation();

  const isLinkActive = (to) => {
    if (to === "/") {
      return pathname === "/" && hash !== "#contact";
    }

    if (to === "/projects") {
      return pathname === "/projects" || pathname.startsWith("/projects/");
    }

    if (to === "/about") {
      return pathname === "/about";
    }

    if (to === "/#contact") {
      return pathname === "/" && hash === "#contact";
    }

    return false;
  };

  return (
    <header className="navbar" ref={headerRef}>
      <nav
        className="nav-container layout-container"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          className="nav-logo"
          aria-label="Maalik - Home"
          onClick={closeMenu}
        >
          maalik<span>.</span>
        </Link>

        <div className="nav-actions">
          <ThemeToggle />

          <a
            href={siteConfig.resume.url}
            download={siteConfig.resume.filename}
            className="nav-resume nav-resume-desktop"
          >
            Resume
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            className="mobile-menu"
            onClick={toggleMenu}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="nav-menu"
          >
            {menuOpen ? (
              <X size={24} aria-hidden="true" />
            ) : (
              <Menu size={24} aria-hidden="true" />
            )}
          </button>
        </div>

        <ul id="nav-menu" className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navigationLinks.map((link) => {
            const isActive = isLinkActive(link.to);

            return (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`nav-link ${isActive ? "is-active" : ""}`}
                  aria-current={
                    isActive
                      ? link.to.includes("#")
                        ? "location"
                        : "page"
                      : undefined
                  }
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}

          <li className="nav-mobile-resume">
            <a
              href={siteConfig.resume.url}
              download={siteConfig.resume.filename}
              className="nav-resume"
              onClick={closeMenu}
            >
              Download Resume
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
