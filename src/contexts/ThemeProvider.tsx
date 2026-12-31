import { useEffect, useState, type ReactNode } from "react";
import { ThemeContext } from "./ThemeContext";

const storageKey = "theme-choice";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem(storageKey) === "dark",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  function toggleTheme() {
    localStorage.setItem(storageKey, isDark ? "light" : "dark");
    setIsDark(!isDark);
  }

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
