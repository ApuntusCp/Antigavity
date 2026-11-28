import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Novedades y Changelog — Umma Arquitecta',
  alternates: { canonical: 'https://lagrancolinaarquitectos.com/Umma_Arquitecta/novedades/' },
};

export default function UmmaNovedadesPage() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-28 sm:px-10">
      <nav aria-label="Migas de pan" className="mb-6 flex items-center gap-2 text-xs text-[var(--text-muted)]">
        <Link href="/Umma_Arquitecta/" className="inline-flex items-center gap-1 text-[var(--accent-gold)] hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" /> Umma Arquitecta
        </Link>
        <span>/</span>
        <span>Novedades</span>
      </nav>
      <h1 className="gca-font-display text-4xl sm:text-5xl">NOVEDADES Y VERSIONES</h1>
      <div className="mt-8 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-surface)] p-6">
        <span className="font-mono text-xs font-bold text-[var(--lima)]">v1.0.0 (Blender 4.2 LTS) · v2.1.0 (Fusion)</span>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[var(--text-secondary)]">
          <li>Interfaz unificada de 5 pestañas: Chat, Editor 3D, Biblioteca, Configuración y Exportar.</li>
          <li>Validador AST endurecido con lista blanca, timeout y límite de polígonos.</li>
          <li>Exportación gratuita en mm a OBJ, STL, 3MF y DXF con verificación post-exportación.</li>
          <li>Módulo de licenciamiento con gracia offline de 7 días y gestión de activaciones.</li>
        </ul>
      </div>
    </section>
  );
}
