import { useEffect, useState, type ReactNode } from "react";
import { LanguageContext } from "./LanguageContext";
import { translations, type Language } from "@/lib/translations";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() =>
    localStorage.getItem("language") === "en" ? "en" : "es"
  );

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("language", language);
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, copy: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}
