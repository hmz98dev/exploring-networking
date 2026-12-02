import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe2 } from "lucide-react";
import { useLanguage } from "../i18n";

export function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const selectorRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !selectorRef.current?.contains(event.target)
      )
        setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const focusOption = (index: number) => {
    const options = menuRef.current?.querySelectorAll<HTMLButtonElement>(
      '[role="menuitemradio"]',
    );
    options?.[index]?.focus();
  };

  const chooseLanguage = (nextLanguage: "en" | "de") => {
    setLanguage(nextLanguage);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div className="language-selector" ref={selectorRef}>
      <button
        ref={triggerRef}
        type="button"
        className="language-selector-trigger"
        aria-label={`${t("Change language")}: ${language === "en" ? "English" : "Deutsch"}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            const focusIndex = event.key === "ArrowDown" ? 0 : 1;
            setOpen(true);
            window.requestAnimationFrame(() => focusOption(focusIndex));
          }
        }}
      >
        <Globe2 size={17} aria-hidden="true" />
        <span>{language === "en" ? "English" : "Deutsch"}</span>
        <ChevronDown
          size={14}
          className={`language-selector-chevron ${open ? "is-open" : ""}`}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div
          className="language-selector-menu"
          role="menu"
          aria-label={t("Change language")}
          ref={menuRef}
          onKeyDown={(event) => {
            if (
              event.key !== "ArrowDown" &&
              event.key !== "ArrowUp" &&
              event.key !== "Home" &&
              event.key !== "End"
            )
              return;
            event.preventDefault();
            const currentIndex = Array.from(
              menuRef.current?.querySelectorAll('[role="menuitemradio"]') ?? [],
            ).indexOf(event.target as Element);
            if (event.key === "Home") focusOption(0);
            else if (event.key === "End") focusOption(1);
            else
              focusOption(
                (currentIndex + (event.key === "ArrowDown" ? 1 : -1) + 2) % 2,
              );
          }}
        >
          <span className="language-menu-heading">{t("Change language")}</span>
          <button
            type="button"
            role="menuitemradio"
            aria-checked={language === "en"}
            onClick={() => chooseLanguage("en")}
          >
            <span className="language-option-code">EN</span>
            <span>English</span>
            {language === "en" && <Check size={16} aria-hidden="true" />}
          </button>
          <button
            type="button"
            role="menuitemradio"
            aria-checked={language === "de"}
            onClick={() => chooseLanguage("de")}
          >
            <span className="language-option-code">DE</span>
            <span>Deutsch</span>
            {language === "de" && <Check size={16} aria-hidden="true" />}
          </button>
        </div>
      )}
    </div>
  );
}
