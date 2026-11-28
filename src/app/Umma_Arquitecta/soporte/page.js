import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Soporte Técnico — Umma Arquitecta',
  alternates: { canonical: 'https://lagrancolinaarquitectos.com/Umma_Arquitecta/soporte/' },
};

export default function UmmaSoportePage() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-28 sm:px-10">
      <nav aria-label="Migas de pan" className="mb-6 flex items-center gap-2 text-xs text-[var(--text-muted)]">
        <Link href="/Umma_Arquitecta/" className="inline-flex items-center gap-1 text-[var(--accent-gold)] hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" /> Umma Arquitecta
        </Link>
        <span>/</span>
        <span>Soporte</span>
      </nav>
      <h1 className="gca-font-display text-4xl sm:text-5xl">SOPORTE TÉCNICO</h1>
      <p className="mt-3 text-sm text-[var(--text-secondary)]">
        Para abrir un ticket de soporte protegido o consultar errores comunes, utiliza el formulario en la sección de Soporte de{' '}
        <Link href="/Umma_Arquitecta/#soporte" className="text-[var(--accent-gold)] underline">Umma Arquitecta</Link>.
        Nunca adjuntes tus claves API ni tokens de licencia en los reportes.
      </p>
    </section>
  );
}
