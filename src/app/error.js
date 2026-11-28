'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RefreshCw, Home } from 'lucide-react';

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error('[AppErrorBoundary]', error?.message || 'Error inesperado');
  }, [error]);

  return (
    <section className="flex min-h-[70svh] items-center justify-center px-5 py-24 sm:px-10">
      <div
        style={{
          backgroundColor: 'var(--glass-surface)',
          borderColor: 'var(--glass-border)',
        }}
        className="mx-auto max-w-lg rounded-2xl border p-8 text-center backdrop-blur-xl"
      >
        <span className="gca-font-accent block text-lg text-[var(--accent-gold)]">
          Recuperación de Error
        </span>
        <h1 className="gca-font-display mt-2 text-3xl text-[var(--text-primary)]">
          ALGO SALIÓ MAL
        </h1>
        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          Ocurrió un inconveniente temporal al cargar esta vista. Puedes intentar recargar de forma segura.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset?.()}
            style={{ backgroundColor: 'var(--web-cta-bg)', color: 'var(--web-cta-text)' }}
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Reintentar</span>
          </button>
          <Link
            href="/"
            style={{ borderColor: 'var(--glass-border)', color: 'var(--text-primary)' }}
            className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-wider"
          >
            <Home className="h-4 w-4" />
            <span>Inicio</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
