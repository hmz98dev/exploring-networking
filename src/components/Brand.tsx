import { Network } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n";

export function Brand({ compact = false }: { compact?: boolean }) {
  const { language } = useLanguage();
  return (
    <Link
      to="/"
      className="group inline-flex min-w-0 items-center gap-3"
      aria-label={
        language === "de"
          ? "Startseite Netzwerktechnik entdecken"
          : "Exploring Networking home"
      }
    >
      <span className="brand-mark">
        <Network size={19} strokeWidth={2.1} />
      </span>
      {!compact && (
        <span className="min-w-0 leading-tight">
          <span className="block truncate text-[14px] font-extrabold tracking-tight text-ink">
            Exploring Networking
          </span>
          <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.17em] text-slate-400">
            {language === "de" ? "Grundlagen lernen" : "Learn the foundations"}
          </span>
        </span>
      )}
    </Link>
  );
}
