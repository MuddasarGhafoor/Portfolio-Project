// src/lib/theme.ts

export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'theme';

/** Browser chrome color per theme (matches --color-bg). */
export const THEME_COLORS: Record<Theme, string> = {
  dark: '#09090b',
  light: '#fafafa',
};

/**
 * Runs inline in <head> before first paint so the page never flashes the
 * wrong theme. Uses the saved choice, otherwise the OS preference, and keeps
 * following the OS until the visitor picks a theme explicitly.
 */
export const themeInitScript = `(() => {
  const root = document.documentElement;
  const colors = ${JSON.stringify(THEME_COLORS)};
  const media = window.matchMedia('(prefers-color-scheme: light)');
  const stored = () => {
    try { return localStorage.getItem('${THEME_STORAGE_KEY}'); } catch { return null; }
  };
  const apply = (theme) => {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', colors[theme]));
  };
  const saved = stored();
  apply(saved === 'light' || saved === 'dark' ? saved : media.matches ? 'light' : 'dark');
  media.addEventListener('change', (e) => {
    const s = stored();
    if (s !== 'light' && s !== 'dark') apply(e.matches ? 'light' : 'dark');
  });
})();`;
