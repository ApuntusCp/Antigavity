import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Soporte Técnico — UMMA STUDIO',
  alternates: { canonical: 'https://lagrancolinaarquitectos.com/umma-studio/soporte/' },
};

export default function UmmaSoportePage() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-28 sm:px-10">
      <nav aria-label="Migas de pan" className="mb-6 flex items-center gap-2 text-xs text-[var(--text-muted)]">
        <Link href="/umma-studio/" className="inline-flex items-center gap-1 text-[var(--accent-gold)] hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" /> UMMA STUDIO
        </Link>
        <span>/</span>
        <span>Soporte</span>
      </nav>
      <h1 className="gca-font-display text-4xl sm:text-5xl">SOPORTE TÉCNICO</h1>
      <p className="mt-3 text-sm text-[var(--text-secondary)]">
        Para abrir un ticket de soporte protegido o consultar errores comunes, utiliza el formulario en la sección de Soporte de{' '}
        <Link href="/umma-studio/#soporte" className="text-[var(--accent-gold)] underline">UMMA STUDIO</Link>.
        Nunca adjuntes tus claves API ni tokens de licencia en los reportes.
      </p>
    </section>
  );
}
