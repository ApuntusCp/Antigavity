import Link from 'next/link';
import { ArrowLeft, Lock } from 'lucide-react';

export const metadata = {
  title: 'Descargas para Licenciados — Umma Arquitecta',
  robots: { index: false, follow: false },
};

export default function UmmaDescargasPage() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-28 sm:px-10">
      <nav aria-label="Migas de pan" className="mb-6 flex items-center gap-2 text-xs text-[var(--text-muted)]">
        <Link href="/Umma_Arquitecta/" className="inline-flex items-center gap-1 text-[var(--accent-gold)] hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" /> Umma Arquitecta
        </Link>
        <span>/</span>
        <span>Descargas</span>
      </nav>
      <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--moss)] p-8 text-center">
        <Lock className="mx-auto h-8 w-8 text-[var(--accent-gold)]" />
        <h1 className="gca-font-display mt-3 text-3xl sm:text-4xl">ÁREA PRIVADA DE LICENCIADOS</h1>
        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          Por seguridad, los instaladores de Umma Arquitecta se entregan mediante enlaces firmados temporales
          únicamente tras iniciar sesión con una licencia activa.
        </p>
        <p className="mt-3 break-all font-mono text-xs text-[var(--accent-gold)]">
          SHA-256 Blender 1.0.0: EC85B4F56D2E24B71F993FEC9F05C155DF9A858D4C3265D8B4AD01BF00FC2C43
        </p>
        <Link
          href="/login"
          style={{ backgroundColor: 'var(--web-cta-bg)', color: 'var(--web-cta-text)' }}
          className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider"
        >
          Iniciar sesión para descargar
        </Link>
      </div>
    </section>
  );
}
