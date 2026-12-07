// src/components/site/ThemeToggle.tsx

'use client';

import { useEffect, useState } from 'react';
import { LuMoon, LuSun } from 'react-icons/lu';
import { THEME_COLORS, THEME_STORAGE_KEY, type Theme } from '@/lib/theme';

function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute('content', THEME_COLORS[theme]));
}

export default function ThemeToggle({ className = '' }: { className?: string }) {
  // Known only after mount (the <head> script decides it); used for the label.
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(currentTheme());
    // Stay in sync when the OS preference changes the theme.
    const observer = new MutationObserver(() => setTheme(currentTheme()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const next: Theme = currentTheme() === 'light' ? 'dark' : 'light';
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* private mode: the choice just won't persist */
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (document.startViewTransition && !reduceMotion) {
      document.startViewTransition(() => applyTheme(next));
    } else {
      applyTheme(next);
    }
  }

  const label = theme ? `Switch to ${theme === 'light' ? 'dark' : 'light'} theme` : 'Toggle theme';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`grid size-10 place-items-center rounded-full text-fg-muted transition-colors hover:bg-ink/[0.07] hover:text-fg ${className}`}
    >
      {/* Icon visibility is driven by CSS so it is right on first paint, before hydration. */}
      <LuSun size={18} className="light:hidden" aria-hidden />
      <LuMoon size={18} className="hidden light:block" aria-hidden />
    </button>
  );
}
