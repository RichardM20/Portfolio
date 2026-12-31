import { useLanguage } from "@/contexts/LanguageContext";

export function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  return (
    <div
      className="language-switch"
      data-selected={language}
      role="group"
      aria-label={language === "es" ? "Idioma" : "Language"}
    >
      {(["es", "en"] as const).map((lang) => (
        <button
          key={lang}
          lang={lang}
          aria-label={lang === "es" ? "Español" : "English"}
          aria-pressed={language === lang}
          onClick={() => setLanguage(lang)}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
