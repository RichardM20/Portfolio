import { createContext, useContext } from "react";

export const ThemeContext = createContext<
  { isDark: boolean; toggleTheme: () => void } | undefined
>(undefined);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme requires ThemeProvider");
  return context;
}
