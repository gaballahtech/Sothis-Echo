import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

/**
 * Day / night mode. The saved choice wins; otherwise the operating system's
 * preference decides, so a visitor who already runs a dark desktop is not
 * greeted with a white page.
 */
const STORAGE_KEY = 'sothis-echo-theme';
const PALETTE_KEY = 'sothis-echo-palette';
const ThemeContext = createContext(null);

function readStored() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'dark' || saved === 'light' ? saved : null;
  } catch {
    return null;
  }
}

function readStoredPalette() {
  try {
    return localStorage.getItem(PALETTE_KEY) === 'cvd' ? 'cvd' : 'default';
  } catch {
    return 'default';
  }
}

export function initialTheme() {
  const stored = readStored();
  if (stored) return stored;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(initialTheme);
  const [palette, setPalette] = useState(readStoredPalette);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    const isDark = theme === 'dark';
    const bg = isDark ? '#151513' : '#f7f6f2';
    // Force the colour scheme and background on the root element itself, so the
    // choice survives mobile browsers that lean on the OS preference or apply
    // their own darkening on top of the page.
    root.style.colorScheme = isDark ? 'dark' : 'light';
    root.style.backgroundColor = bg;
    document.body.style.backgroundColor = bg;
    // Blueprint reads its palette from a theme class on a container, and its
    // portals mount on <body> — so both the shell and body carry it.
    document.body.classList.toggle('bp6-dark', isDark);
    document.body.classList.toggle('bp6-light', !isDark);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', bg);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* storage is optional */
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.palette = palette;
    try {
      localStorage.setItem(PALETTE_KEY, palette);
    } catch {
      /* storage is optional */
    }
  }, [palette]);

  const toggle = useCallback(() => setTheme((current) => (current === 'dark' ? 'light' : 'dark')), []);
  const togglePalette = useCallback(
    () => setPalette((current) => (current === 'cvd' ? 'default' : 'cvd')),
    [],
  );

  const value = useMemo(
    () => ({ theme, isDark: theme === 'dark', toggle, palette, isCvd: palette === 'cvd', togglePalette }),
    [theme, toggle, palette, togglePalette],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
