'use client';

import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem('gca_theme');
        const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
        const resolved = saved || (prefersLight ? 'light' : 'dark');
        setTheme(resolved);
        if (resolved === 'light') {
          document.documentElement.setAttribute('data-theme', 'light');
        } else {
          document.documentElement.removeAttribute('data-theme');
        }
      } catch {}
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const applyTheme = (next) => {
    setTheme(next);
    try {
      localStorage.setItem('gca_theme', next);
    } catch {}
    if (next === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  };

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!reduce && typeof document.startViewTransition === 'function') {
      document.startViewTransition(() => applyTheme(next));
    } else {
      applyTheme(next);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === 'dark' ? 'Cambiar a tema Mármol Caliza y Bronce' : 'Cambiar a tema Obsidiana y Oro'}
      title={theme === 'dark' ? 'Tema Mármol Caliza & Bronce' : 'Tema Obsidiana & Oro'}
      style={{
        backgroundColor: 'var(--moss)',
        borderColor: 'var(--glass-border)',
        color: 'var(--text-primary)',
      }}
      className="inline-flex h-10 w-10 items-center justify-center rounded-none border-2 transition-colors hover:border-[var(--accent-gold)]"
    >
      {theme === 'dark' ? (
        <Sun className="h-4 w-4 text-[var(--accent-gold)]" />
      ) : (
        <Moon className="h-4 w-4 text-[var(--accent-gold)]" />
      )}
    </button>
  );
}
