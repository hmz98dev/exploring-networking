import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { LessonPage } from "./pages/LessonPage";
import { LanguageProvider } from "./i18n";
import { ThemeProvider } from "./theme";

function AppRoutes() {
  const [completed, setCompletedState] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem("exploring-networking-completed");
      return stored ? (JSON.parse(stored) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "exploring-networking-completed",
      JSON.stringify(completed),
    );
  }, [completed]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/learn/:slug"
        element={
          <LessonPage completed={completed} setCompleted={setCompletedState} />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <AppRoutes />
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}
