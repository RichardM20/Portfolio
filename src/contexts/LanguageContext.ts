import { createContext, useContext } from "react";
import type { translations } from "@/lib/translations";
import type { Language } from "@/lib/types";

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  copy: typeof translations.es;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage requires LanguageProvider");
  return context;
}
