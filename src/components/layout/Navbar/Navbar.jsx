import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

import ThemeToggle from "../../ui/ThemeToggle/ThemeToggle";
import "./Navbar.css";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Work", href: "#projects" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

const resumeUrl = "/resume/Abdul_Maalik_Khan.pdf";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  const frameRef = useRef(0);

  const closeMenu = () => setMenuOpen(false);

  // Active section tracking
  useEffect(() => {
    const sections = navLinks
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter(Boolean);

    const updateActiveSection = () => {
      const offset = (headerRef.current?.offsetHeight ?? 80) + 40;

      let current = "";

      for (const section of sections) {
        const rect = section.getBoundingClientRect();

        if (rect.top <= offset && rect.bottom > offset) {
          current = section.id;
          break;
        }
      }

      setActiveSection(current);
    };

    const handleScroll = () => {
      cancelAnimationFrame(frameRef.current);

      frameRef.current = requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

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
        <a
          href="#home"
          className="nav-logo"
          aria-label="Maalik - Home"
          onClick={closeMenu}
        >
          maalik<span>.</span>
        </a>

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
            const isActive = activeSection === link.href.slice(1);

            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`nav-link ${isActive ? "is-active" : ""}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={closeMenu}
                >
                  {link.name}
                </a>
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
