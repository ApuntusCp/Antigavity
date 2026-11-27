'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem('gca_cookie_consent');
        if (!saved) setVisible(true);
      } catch {
        setVisible(true);
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const handleChoice = (choice) => {
    try {
      localStorage.setItem('gca_cookie_consent', choice);
      window.dispatchEvent(new CustomEvent('gca-consent-updated', { detail: choice }));
    } catch {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-label="Preferencias de cookies y analítica"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-4xl rounded-3xl border border-[var(--lima)]/40 bg-[var(--bg-2)] p-5 text-[var(--blanco)] shadow-2xl backdrop-blur-xl sm:flex sm:items-center sm:justify-between sm:gap-6"
    >
      <div className="space-y-1 text-xs sm:text-sm">
        <p className="font-bold text-[var(--lima)] uppercase tracking-wider">
          Privacidad y Cookies (Ley 1581 de 2012)
        </p>
        <p className="text-[var(--muted)]">
          Usamos cookies esenciales para el carrito y, solo con tu permiso, analítica (GA4 / Meta). Consulta nuestra{' '}
          <Link href="/habeas-data" className="underline text-[var(--blanco)] hover:text-[var(--lima)]">
            Política de Habeas Data
          </Link>.
        </p>
      </div>

      <div className="mt-4 flex shrink-0 flex-wrap gap-2.5 sm:mt-0">
        <button
          type="button"
          onClick={() => handleChoice('essential')}
          className="rounded-full border border-white/25 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--blanco)] hover:border-[var(--oro)]"
        >
          Solo esenciales
        </button>
        <button
          type="button"
          onClick={() => handleChoice('accepted')}
          className="rounded-full bg-[var(--lima)] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[var(--tinta)] hover:bg-[var(--oro)]"
        >
          Aceptar analítica
        </button>
      </div>
    </aside>
  );
}
