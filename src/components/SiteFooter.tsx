import { useLanguage } from "../i18n";

export function SiteFooter() {
  const { language } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-center sm:flex-row sm:px-8 sm:text-left">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Exploring Networking.
        </p>
        <p className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-teal-700">
          {language === "de"
            ? "Entwickelt von Mohamad Hosein Hamzenejadi"
            : "Developed by Mohamad Hosein Hamzenejadi"}
        </p>
      </div>
    </footer>
  );
}
