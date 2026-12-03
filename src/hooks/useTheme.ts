import { useCallback, useEffect, useState } from 'react';
import { site } from '../data/data';

type Theme = 'light' | 'dark';
const STORAGE_KEY = 'aaditya-theme';

// index.html sets data-theme before first paint (saved choice, else system preference).
function getInitialTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    // Keep a single theme-color tag that follows the chosen theme.
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.remove());
    const meta = document.createElement('meta');
    meta.name = 'theme-color';
    meta.content = site.themeColor[theme];
    document.head.appendChild(meta);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === 'light' ? 'dark' : 'light';
      try { localStorage.setItem(STORAGE_KEY, next); } catch { /* storage unavailable */ }
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
