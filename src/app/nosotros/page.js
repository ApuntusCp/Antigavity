import Link from 'next/link';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Nosotros — La Gran Colina Arquitectos',
  description:
    'Conoce a La Gran Colina Arquitectos — GCA Phygital (APONTE S.A.S., NIT 1001204714-1): estudio de arquitectura y tecnología en Colombia.',
  alternates: {
    canonical: 'https://lagrancolinaarquitectos.com/nosotros',
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: 'https://lagrancolinaarquitectos.com/nosotros',
    title: 'Nosotros — La Gran Colina Arquitectos (APONTE S.A.S.)',
    description:
      'Empresa colombiana (NIT 1001204714-1) creadora de placas QR/NFC, menús digitales y Soluciones Colina.',
    images: [{ url: '/brand/umma-logo-gradient.jpg', width: 1200, height: 630 }],
  },
};

export default function NosotrosPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] px-5 pt-28 pb-24 text-[var(--blanco)] sm:px-10">
      <div className="mx-auto max-w-5xl space-y-12">
        <header className="space-y-4">
          <span className="gca-font-editorial text-xs font-bold uppercase tracking-[0.25em] text-[var(--lima)]">
            Sobre la Firma
          </span>
          <h1 className="gca-font-display text-[clamp(3rem,9vw,7rem)] text-[var(--blanco)]">
            ARQUITECTURA + <span className="text-[var(--oro)]">PHYGITAL</span>
          </h1>
          <p className="text-lg text-[var(--muted)]">
            La Gran Colina Arquitectos (GCA Phygital), operada por <strong className="text-[var(--blanco)]">APONTE S.A.S.</strong> (NIT 1001204714-1),
            une el diseño espacial contemporáneo con hardware NFC/QR y software a la medida.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            { num: '45+', label: 'Proyectos y soluciones diseñadas' },
            { num: '100%', label: 'Operación colombiana en COP' },
            { num: 'NFC/QR', label: 'Integración física y digital' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-3xl border border-white/15 bg-[var(--bg-2)] p-7">
              <span className="gca-font-display text-5xl text-[var(--lima)]">{stat.num}</span>
              <p className="mt-2 text-sm text-[var(--muted)]">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/15 bg-[var(--bg-2)] p-8">
          <div className="flex items-center gap-3 text-sm text-[var(--muted)]">
            <ShieldCheck className="h-5 w-5 text-[var(--oro)]" />
            <span>Bogotá D.C., Colombia · Cumplimiento Ley 1581 de 2012 y Ley 1480 de 2011</span>
          </div>
          <Link
            href="/contacto"
            className="gca-font-editorial inline-flex items-center gap-2 rounded-full bg-[var(--lima)] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[var(--tinta)]"
          >
            <span>Contáctanos</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
