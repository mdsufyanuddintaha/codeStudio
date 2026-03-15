"use client";
import { useState, useEffect } from "react";
import { THEMES, ThemeKey } from "@/lib/themes";

export function useTheme() {
  const [themeKey, setThemeKey] = useState<ThemeKey>("noir");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("cs-theme") as ThemeKey | null;
      if (saved && THEMES[saved]) setThemeKey(saved);
    } catch {}
  }, []);

  const setTheme = (key: ThemeKey) => {
    setThemeKey(key);
    try { localStorage.setItem("cs-theme", key); } catch {}
  };

  return { themeKey, theme: THEMES[themeKey], setTheme };
}
