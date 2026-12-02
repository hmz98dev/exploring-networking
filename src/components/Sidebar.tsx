import { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Command,
  Search,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { getLessonSections } from "../data/lessons";
import { useLanguage } from "../i18n";

export function Sidebar({
  activeSlug,
  completed,
  open,
  onClose,
}: {
  activeSlug?: string;
  completed: string[];
  open: boolean;
  onClose: () => void;
}) {
  const { language, t } = useLanguage();
  const lessonSections = useMemo(() => getLessonSections(language), [language]);
  const [query, setQuery] = useState("");
  const [collapsed, setCollapsed] = useState<string[]>([]);
  const searchInput = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInput.current?.focus();
      }
      if (
        event.key === "Escape" &&
        document.activeElement === searchInput.current
      ) {
        setQuery("");
        searchInput.current?.blur();
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);
  const filteredSections = useMemo(
    () =>
      lessonSections
        .map((section) => ({
          ...section,
          lessons: section.lessons.filter((lesson) =>
            `${lesson.title} ${lesson.description}`
              .toLowerCase()
              .includes(query.toLowerCase().trim()),
          ),
        }))
        .filter((section) => section.lessons.length > 0),
    [lessonSections, query],
  );
  const totalLessons = lessonSections.reduce(
    (sum, section) => sum + section.lessons.length,
    0,
  );
  const progress = Math.round((completed.length / totalLessons) * 100);

  const content = (
    <>
      <div className="sidebar-top flex items-center justify-between px-5 pb-4 pt-5">
        <div className="flex items-center gap-2.5">
          <span className="sidebar-book">
            <BookOpen size={15} />
          </span>
          <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-500">
            {t("Learning path")}
          </span>
        </div>
        <button
          className="icon-button md:hidden"
          onClick={onClose}
          aria-label={t("Close navigation")}
        >
          <X size={18} />
        </button>
      </div>
      <div className="px-4 pb-5">
        <div className="search-field">
          <Search size={15} />
          <input
            ref={searchInput}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("Search lessons...")}
            aria-label={t("Search lessons...")}
          />
          <kbd>
            <Command size={10} /> K
          </kbd>
        </div>
        <div className="mt-5 rounded-xl bg-slate-50 px-3.5 py-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-[0.13em] text-slate-400">
              {t("Your progress")}
            </span>
            <span className="font-mono text-xs font-medium text-teal-700">
              {completed.length}/{totalLessons}
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-teal-500 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] leading-4 text-slate-400">
            {progress === 100
              ? t("Course completed. Nice work!")
              : t("Mark lessons complete as you go.")}
          </p>
        </div>
      </div>
      <nav className="sidebar-nav px-3 pb-8" aria-label={t("Course lessons")}>
        {filteredSections.length === 0 && (
          <p className="px-3 py-5 text-sm text-slate-400">
            {t("No lessons match")} “{query}”.
          </p>
        )}
        {filteredSections.map((section) => {
          const isCollapsed = collapsed.includes(section.title) && !query;
          return (
            <div className="mb-5" key={section.title}>
              <button
                className="section-toggle"
                onClick={() =>
                  setCollapsed((current) =>
                    current.includes(section.title)
                      ? current.filter((item) => item !== section.title)
                      : [...current, section.title],
                  )
                }
              >
                <span>
                  <span className="block text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400">
                    {section.title}
                  </span>
                  <span className="mt-0.5 block text-[10px] text-slate-400/80">
                    {section.description}
                  </span>
                </span>
                {isCollapsed ? (
                  <ChevronRight size={14} />
                ) : (
                  <ChevronDown size={14} />
                )}
              </button>
              {!isCollapsed && (
                <div className="mt-2 space-y-1">
                  {section.lessons.map((lesson) => {
                    const isComplete = completed.includes(lesson.slug);
                    return (
                      <NavLink
                        key={lesson.slug}
                        to={`/learn/${lesson.slug}`}
                        onClick={onClose}
                        className={({ isActive }) =>
                          `lesson-nav-link ${isActive || activeSlug === lesson.slug ? "lesson-nav-active" : ""}`
                        }
                      >
                        <span className="lesson-nav-number">
                          {String(
                            lessonSections
                              .flatMap((s) => s.lessons)
                              .findIndex((item) => item.slug === lesson.slug) +
                              1,
                          ).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 flex-1 truncate">
                          {lesson.title}
                        </span>
                        {isComplete ? (
                          <CheckCircle2
                            size={14}
                            className="shrink-0 text-teal-600"
                          />
                        ) : (
                          <Circle
                            size={12}
                            className="shrink-0 text-slate-300"
                          />
                        )}
                      </NavLink>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </>
  );

  return (
    <>
      {open && (
        <button
          aria-label="Close navigation overlay"
          className="mobile-scrim md:hidden"
          onClick={onClose}
        />
      )}
      <aside className={`course-sidebar ${open ? "sidebar-open" : ""}`}>
        {content}
      </aside>
    </>
  );
}
