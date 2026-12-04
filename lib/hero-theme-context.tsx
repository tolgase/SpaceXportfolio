"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from "react";

type HeroMode = "night" | "day";

const HeroThemeContext = createContext<{
  mode: HeroMode;
  toggle: () => void;
} | null>(null);

// Remembers the visitor's last chosen day/night mode across visits, so
// toggling it isn't a no-op every time someone comes back to the site.
const THEME_STORAGE_KEY = "hero-theme-mode";

export const HeroThemeProvider = ({ children }: PropsWithChildren) => {
  // Always starts on the black-hole (night) visual for the initial render,
  // matching what the server rendered — a persisted preference, if any, is
  // applied right after mount below instead of read here, since doing it
  // here would make the client's first render diverge from the markup the
  // server sent.
  const [mode, setMode] = useState<HeroMode>("night");

  const toggle = () => {
    setMode((prev) => (prev === "night" ? "day" : "night"));
  };

  // Restore the visitor's last chosen mode, if any, once on mount.
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === "day" || stored === "night") {
        setMode(stored);
      }
    } catch {
      // Storage unavailable (private browsing, disabled, etc.) — stay on
      // the default "night" mode.
    }
  }, []);

  // Mirror the mode onto <html data-theme="..."> so globals.css can re-skin
  // every section's accent colors (navbar, scroll bar, gradients, borders)
  // to a warm palette in day mode without prop-drilling into every component.
  // Also persist the choice so it's remembered on the next visit.
  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch {
      // Storage unavailable — the toggle still works for this visit, it
      // just won't be remembered next time.
    }
  }, [mode]);

  return (
    <HeroThemeContext.Provider value={{ mode, toggle }}>
      {children}
    </HeroThemeContext.Provider>
  );
};

export const useHeroTheme = () => {
  const ctx = useContext(HeroThemeContext);
  if (!ctx) {
    throw new Error("useHeroTheme must be used within HeroThemeProvider");
  }
  return ctx;
};
