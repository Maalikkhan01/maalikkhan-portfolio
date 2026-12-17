import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

import ThemeToggle from "../../ui/ThemeToggle/ThemeToggle";

import "./Navbar.css";

const navLinks = [
  { name: "Home", to: "/" },
  { name: "Work", to: "/projects" },
  { name: "About", to: "/about" },
  { name: "Contact", to: "/#contact" },
];

const resumeUrl = "/resume/Abdul_Maalik_Khan.pdf";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { pathname, hash } = useLocation();

  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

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

  // Mobile navigation interactions
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleOutsideClick = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    const handleBreakpointChange = (event) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    document.addEventListener("pointerdown", handleOutsideClick);

    desktopQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);

      document.removeEventListener("pointerdown", handleOutsideClick);

      desktopQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, [menuOpen]);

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
            href={resumeUrl}
            download="Abdul_Maalik_Khan.pdf"
            className="nav-resume nav-resume-desktop"
          >
            Resume
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            className="mobile-menu"
            onClick={() => setMenuOpen((current) => !current)}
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
          {navLinks.map((link) => {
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
                  {link.name}
                </Link>
              </li>
            );
          })}

          <li className="nav-mobile-resume">
            <a
              href={resumeUrl}
              download="Abdul_Maalik_Khan.pdf"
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
