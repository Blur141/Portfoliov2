"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";

const LIGHT_VARS: Record<string, string> = {
  "--background": "#f5f5f5",    // neutral light gray — no color tint
  "--foreground": "#0a0a0a",
  "--surface": "#ffffff",        // white cards pop cleanly
  "--elevated": "#ededed",
  "--border": "#d4d4d4",
  "--border-hover": "#a3a3a3",
  "--muted": "#525252",         // neutral-600 true gray (not blue-gray)
  "--dim": "#737373",           // neutral-500 true gray
  "--dimmer": "#a3a3a3",        // neutral-400 true gray
  "--accent": "#059669",
  "--accent-hover": "#047857",
  "--accent-vivid": "#10b981",
  "--accent-vivid-hover": "#059669",
  "--accent-on-vivid": "#ffffff",
  "--accent-05": "rgba(5,150,105,0.05)",
  "--accent-10": "rgba(5,150,105,0.10)",
  "--accent-20": "rgba(5,150,105,0.20)",
  "--accent-30": "rgba(5,150,105,0.30)",
};

function applyTheme(t: Theme) {
  const el = document.documentElement;
  el.setAttribute("data-theme", t);
  if (t === "light") {
    Object.entries(LIGHT_VARS).forEach(([k, v]) => el.style.setProperty(k, v));
  } else {
    Object.keys(LIGHT_VARS).forEach((k) => el.style.removeProperty(k));
  }
}

const ThemeContext = createContext<{ theme: Theme; toggle: () => void }>({
  theme: "dark",
  toggle: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const saved = (localStorage.getItem("theme") as Theme | null) ?? "dark";
    setTheme(saved);
    applyTheme(saved);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
    localStorage.setItem("theme", next);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}
