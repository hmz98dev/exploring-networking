import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Language = "en" | "de";

const translations = {
  en: {
    "Change language": "Change language",
    "Switch to light mode": "Switch to light mode",
    "Switch to dark mode": "Switch to dark mode",
    "Start learning": "Start learning",
    "A practical guide to networking fundamentals":
      "A practical guide to networking fundamentals",
    "Understand the": "Understand the",
    network: "network",
    "behind everything.": "behind everything.",
    "hero description":
      "A clear, hands-on introduction to how computers connect, communicate and share information. Build your networking foundation one concept at a time.",
    "Explore the course": "Explore the course",
    "View learning path": "View learning path",
    "concise lessons": "concise lessons",
    "Beginner-friendly": "Beginner-friendly",
    "Learn at your pace": "Learn at your pace",
    "THE APPROACH": "THE APPROACH",
    "Networking, made approachable.": "Networking, made approachable.",
    "approach description":
      "No assumed experience. Just the essential building blocks, explained in plain language and connected to real IT tasks.",
    "Start with the big picture": "Start with the big picture",
    "big picture description":
      "Understand what a network does before diving into the technical details.",
    "Follow the path of data": "Follow the path of data",
    "path of data description":
      "Connect addressing, switching, routing, protocols and services.",
    "Practise real commands": "Practise real commands",
    "commands description":
      "Meet the tools used to inspect and troubleshoot everyday networks.",
    "THE LEARNING PATH": "THE LEARNING PATH",
    "From first connection to troubleshooting.":
      "From first connection to troubleshooting.",
    "learning path description":
      "Follow the lessons in order, or jump to a topic you want to revisit.",
    "lessons · 4 chapters": "lessons · 4 chapters",
    "Begin with lesson 01": "Begin with lesson 01",
    Home: "Home",
    Source: "Source",
    "Documentation / Fundamentals": "Documentation / Fundamentals",
    "Open lesson navigation": "Open lesson navigation",
    Course: "Course",
    "KEY TAKEAWAYS": "KEY TAKEAWAYS",
    "What you should remember": "What you should remember",
    "Lesson completed": "Lesson completed",
    "Finished this lesson?": "Finished this lesson?",
    "progress saved": "Your progress is saved in this browser.",
    "mark progress": "Mark it complete to keep track of your learning.",
    Completed: "Completed",
    "Mark complete": "Mark complete",
    "PREVIOUS LESSON": "PREVIOUS LESSON",
    "NEXT LESSON": "NEXT LESSON",
    "COURSE FINISHED": "COURSE FINISHED",
    "Back to the overview": "Back to the overview",
    "Course overview": "Course overview",
    "Exploring Networking": "Exploring Networking",
    "Learning path": "Learning path",
    "Close navigation": "Close navigation",
    "Search lessons...": "Search lessons...",
    "Your progress": "Your progress",
    "Course completed. Nice work!": "Course completed. Nice work!",
    "Mark lessons complete as you go.": "Mark lessons complete as you go.",
    "No lessons match": "No lessons match",
    "Course lessons": "Course lessons",
    CHAPTER: "CHAPTER",
    LESSON: "LESSON",
    "Image unavailable": "Image unavailable",
    "Open image source": "Open image source",
    "Copy code": "Copy code",
    Copied: "Copied",
    Copy: "Copy",
    Beginner: "Beginner",
    "Beginner+": "Beginner+",
    Intermediate: "Intermediate",
    "Developed by Mohamad Hosein Hamzenejadi":
      "Developed by Mohamad Hosein Hamzenejadi",
    "THE CONNECTED WORLD": "THE CONNECTED WORLD",
    "Connecting networks": "Connecting networks",
    "DNS lookup": "DNS lookup",
    "Names → addresses": "Names → addresses",
    "Network switch rack with Ethernet cabling":
      "Network switch rack with Ethernet cabling",
  },
  de: {
    "Change language": "Sprache ändern",
    "Switch to light mode": "Zum hellen Design wechseln",
    "Switch to dark mode": "Zum dunklen Design wechseln",
    "Start learning": "Jetzt lernen",
    "A practical guide to networking fundamentals":
      "Ein praxisnaher Leitfaden zu den Grundlagen der Netzwerktechnik",
    "Understand the": "Verstehe das",
    network: "Netzwerk",
    "behind everything.": "hinter allem.",
    "hero description":
      "Ein verständlicher, praxisnaher Einstieg in die Verbindung und Kommunikation von Computern. Baue dein Netzwerk-Wissen Schritt für Schritt auf.",
    "Explore the course": "Kurs entdecken",
    "View learning path": "Lernpfad ansehen",
    "concise lessons": "kompakte Lektionen",
    "Beginner-friendly": "Für Einsteiger geeignet",
    "Learn at your pace": "Lerne in deinem Tempo",
    "THE APPROACH": "DAS KONZEPT",
    "Networking, made approachable.": "Netzwerktechnik verständlich erklärt.",
    "approach description":
      "Du brauchst keine Vorkenntnisse. Die wichtigsten Grundlagen werden einfach erklärt und mit Aufgaben aus der IT-Praxis verknüpft.",
    "Start with the big picture": "Erst den Überblick gewinnen",
    "big picture description":
      "Verstehe zuerst, wozu Netzwerke dienen, bevor du dich mit technischen Einzelheiten beschäftigst.",
    "Follow the path of data": "Dem Weg der Daten folgen",
    "path of data description":
      "Verknüpfe Adressierung, Switching, Routing, Protokolle und Netzwerkdienste.",
    "Practise real commands": "Mit echten Befehlen üben",
    "commands description":
      "Lerne Werkzeuge kennen, mit denen sich Netzwerke untersuchen und Fehler beheben lassen.",
    "THE LEARNING PATH": "DER LERNPFAD",
    "From first connection to troubleshooting.":
      "Von der ersten Verbindung bis zur Fehlersuche.",
    "learning path description":
      "Bearbeite die Lektionen der Reihe nach oder springe direkt zu einem Thema, das du wiederholen möchtest.",
    "lessons · 4 chapters": "Lektionen · 4 Kapitel",
    "Begin with lesson 01": "Mit Lektion 01 beginnen",
    Home: "Startseite",
    Source: "Quellcode",
    "Documentation / Fundamentals": "Dokumentation / Grundlagen",
    "Open lesson navigation": "Lektionsnavigation öffnen",
    Course: "Kurs",
    "KEY TAKEAWAYS": "DAS WICHTIGSTE",
    "What you should remember": "Das solltest du dir merken",
    "Lesson completed": "Lektion abgeschlossen",
    "Finished this lesson?": "Lektion beendet?",
    "progress saved": "Dein Lernfortschritt ist in diesem Browser gespeichert.",
    "mark progress":
      "Markiere die Lektion als abgeschlossen, um deinen Lernfortschritt festzuhalten.",
    Completed: "Abgeschlossen",
    "Mark complete": "Als abgeschlossen markieren",
    "PREVIOUS LESSON": "VORHERIGE LEKTION",
    "NEXT LESSON": "NÄCHSTE LEKTION",
    "COURSE FINISHED": "KURS ABGESCHLOSSEN",
    "Back to the overview": "Zurück zur Übersicht",
    "Course overview": "Kursübersicht",
    "Exploring Networking": "Netzwerktechnik entdecken",
    "Learning path": "Lernpfad",
    "Close navigation": "Navigation schließen",
    "Search lessons...": "Lektionen suchen ...",
    "Your progress": "Dein Lernfortschritt",
    "Course completed. Nice work!": "Kurs abgeschlossen. Gut gemacht!",
    "Mark lessons complete as you go.":
      "Markiere Lektionen während des Lernens als abgeschlossen.",
    "No lessons match": "Keine passenden Lektionen für",
    "Course lessons": "Kurslektionen",
    CHAPTER: "KAPITEL",
    LESSON: "LEKTION",
    "Image unavailable": "Bild nicht verfügbar",
    "Open image source": "Bildquelle öffnen",
    "Copy code": "Code kopieren",
    Copied: "Kopiert",
    Copy: "Kopieren",
    Beginner: "Einsteiger",
    "Beginner+": "Einsteiger+",
    Intermediate: "Mittelstufe",
    "Developed by Mohamad Hosein Hamzenejadi":
      "Entwickelt von Mohamad Hosein Hamzenejadi",
    "THE CONNECTED WORLD": "DIE VERNETZTE WELT",
    "Connecting networks": "Netzwerke verbinden",
    "DNS lookup": "DNS-Abfrage",
    "Names → addresses": "Namen → Adressen",
    "Network switch rack with Ethernet cabling":
      "Netzwerk-Switch mit Ethernet-Verkabelung",
  },
} as const;

type TranslationKey = keyof typeof translations.en;

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      return localStorage.getItem("exploring-networking-language") === "de"
        ? "de"
        : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === "de"
        ? "Netzwerktechnik entdecken – Grundlagen lernen"
        : "Exploring Networking — Learn the foundations";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        language === "de"
          ? "Ein praxisnaher, einsteigerfreundlicher Leitfaden zu den Grundlagen der Computernetzwerke."
          : "A practical, beginner-friendly guide to computer networking fundamentals.",
      );
    try {
      localStorage.setItem("exploring-networking-language", language);
    } catch {
      // Language selection still works for the current session when storage is unavailable.
    }
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: (key) => translations[language][key],
    }),
    [language],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context)
    throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
}
