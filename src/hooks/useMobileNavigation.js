import { useCallback, useEffect, useRef, useState } from "react";

export default function useMobileNavigation({ desktopBreakpoint = 1024 } = {}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    setMenuOpen((current) => !current);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
        menuButtonRef.current?.focus();
      }
    };

    const handleOutsideClick = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        closeMenu();
      }
    };

    const desktopQuery = window.matchMedia(
      `(min-width: ${desktopBreakpoint}px)`,
    );

    const handleBreakpointChange = (event) => {
      if (event.matches) {
        closeMenu();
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
  }, [menuOpen, closeMenu, desktopBreakpoint]);

  return {
    menuOpen,
    headerRef,
    menuButtonRef,
    closeMenu,
    toggleMenu,
  };
}
