import { Moon, Sun } from "lucide-react";
import { useLanguage } from "../i18n";
import { useTheme } from "../theme";

export function ThemeToggle() {
  const { t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const label = t(theme === "dark" ? "Switch to light mode" : "Switch to dark mode");

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      {theme === "dark" ? (
        <Sun size={17} aria-hidden="true" />
      ) : (
        <Moon size={17} aria-hidden="true" />
      )}
    </button>
  );
}
