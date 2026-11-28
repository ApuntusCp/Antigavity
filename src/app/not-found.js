import Link from 'next/link';
import { ArrowLeft, Compass, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'Página no encontrada (404)',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[75svh] items-center justify-center px-5 py-24 sm:px-10">
      <div
        style={{
          backgroundColor: 'var(--glass-surface)',
          borderColor: 'var(--glass-border)',
        }}
        className="mx-auto max-w-xl rounded-2xl border p-8 text-center backdrop-blur-xl sm:p-12"
      >
        <span className="gca-font-accent block text-lg text-[var(--accent-gold)]">
          Error 404 · La Gran Colina Arquitectos
        </span>
        <h1 className="gca-font-display mt-3 text-4xl sm:text-5xl text-[var(--text-primary)]">
          RUTA NO ENCONTRADA
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[var(--text-secondary)]">
          La página que buscas no existe o fue movida. Puedes volver al inicio o explorar
          nuestro hub de Umma Arquitecta y la tienda phygital.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            style={{ backgroundColor: 'var(--web-cta-bg)', color: 'var(--web-cta-text)' }}
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Ir al inicio</span>
          </Link>
          <Link
            href="/Umma_Arquitecta/"
            style={{ borderColor: 'var(--glass-border)', color: 'var(--text-primary)' }}
            className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-xs font-bold uppercase tracking-wider hover:border-[var(--accent-gold)]"
          >
            <Sparkles className="h-4 w-4 text-[var(--accent-gold)]" />
            <span>Umma Arquitecta</span>
          </Link>
          <Link
            href="/shop"
            style={{ borderColor: 'var(--glass-border)', color: 'var(--text-primary)' }}
            className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-xs font-bold uppercase tracking-wider hover:border-[var(--accent-gold)]"
          >
            <Compass className="h-4 w-4" />
            <span>Tienda</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
