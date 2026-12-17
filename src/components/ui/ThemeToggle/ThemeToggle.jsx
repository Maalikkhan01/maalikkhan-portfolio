import { Moon, Sun } from "lucide-react";
import useTheme from "../../../hooks/useTheme";
import "./ThemeToggle.css";

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      className="mk-theme-toggle"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      {isDark ? (
        <Sun size={20} strokeWidth={1.8} aria-hidden="true" />
      ) : (
        <Moon size={20} strokeWidth={1.8} aria-hidden="true" />
      )}
    </button>
  );
}
