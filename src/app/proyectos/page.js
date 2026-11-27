import Link from 'next/link';
import { ArrowUpRight, Compass, Layers } from 'lucide-react';

export const metadata = {
  title: 'Proyectos & Portafolio',
  description:
    'Portafolio editorial de La Gran Colina Arquitectos: arquitectura tropical contemporánea, diseño interior y espacios phygital en Colombia.',
};

export const GCA_PROJECTS_DATA = [
  {
    slug: 'casa-mirador-colina',
    title: 'CASA MIRADOR COLINA',
    category: 'Residencial · Tropical',
    location: 'Cundinamarca, Colombia',
    area: '420 m²',
    year: '2026',
    summary:
      'Vivienda unifamiliar en concreto pigmentado, madera teca certificada y ventilación cruzada pasiva con control phygital integrado.',
    narrative:
      'Concebida sobre una ladera con vista panorámica, la casa articula tres volúmenes escalonados que protegen del sol de tarde mientras enmarcan el paisaje andino.',
    specs: ['Concreto visto ocre', 'Madera teca inmunizada', 'Control de acceso NFC', 'Captación pluvial'],
  },
  {
    slug: 'bistro-selva-neon',
    title: 'BISTRÓ SELVA PHYGITAL',
    category: 'Hospitalidad · Phygital',
    location: 'Bogotá D.C., Colombia',
    area: '260 m²',
    year: '2026',
    summary:
      'Restaurante insignia equipado con placas inteligentes de mesa NFC/QR en madera teca y carta digital instantánea.',
    narrative:
      'La experiencia espacial fusiona vegetación interior de gran porte, iluminación cálida lineal y puntos de contacto phygital en cada mesa para ordenar sin fricciones.',
    specs: ['24 placas NFC + QR', 'Menú Digital GCA', 'Acústica en listones', 'Iluminación escénica'],
  },
  {
    slug: 'pabellon-aponte',
    title: 'PABELLÓN CORPORATIVO APONTE',
    category: 'Comercial · Showroom',
    location: 'Medellín, Colombia',
    area: '640 m²',
    year: '2025',
    summary:
      'Showroom arquitectónico modular con exhibición de materiales y fichas técnicas accesibles por proximidad NFC.',
    narrative:
      'Un contenedor de acero y vidrio de baja emisividad donde cada muestra física enlaza con su ficha técnica, planimetría y cotización en tiempo real.',
    specs: ['Estructura metálica liviana', 'Placas acrílico negro + oro', 'Planimetría BIM', 'Eficiencia energética'],
  },
];

export default function ProyectosPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] px-5 pt-28 pb-24 text-[var(--blanco)] sm:px-10">
      <div className="mx-auto max-w-7xl space-y-14">
        <header className="max-w-3xl space-y-4">
          <span className="gca-font-editorial inline-flex items-center gap-2 rounded-full border border-[var(--lima)]/40 bg-[var(--bg-2)] px-4 py-1 text-xs font-bold uppercase tracking-[0.25em] text-[var(--lima)]">
            <Compass className="h-3.5 w-3.5" />
            <span>Portafolio Editorial</span>
          </span>
          <h1 className="gca-font-display text-[clamp(3rem,9vw,7.5rem)] text-[var(--blanco)]">
            OBRAS & <span className="text-[var(--oro)]">REPORTAJES</span>
          </h1>
          <p className="text-base sm:text-lg text-[var(--muted)]">
            Cada proyecto se documenta como una edición de gran formato: contexto, planimetría,
            materialidad y soluciones phygital.
          </p>
        </header>

        <div className="space-y-8">
          {GCA_PROJECTS_DATA.map((project, idx) => (
            <article
              key={project.slug}
              className="gca-reveal-view grid grid-cols-1 overflow-hidden rounded-3xl border border-white/15 bg-[var(--bg-2)] lg:grid-cols-12"
            >
              <div
                className="relative flex min-h-[280px] flex-col justify-between p-8 lg:col-span-5"
                style={{
                  background:
                    idx % 2 === 0
                      ? 'radial-gradient(circle at 80% 20%, rgba(200,255,46,0.24), transparent 55%), linear-gradient(155deg, #101A0C, #070907)'
                      : 'radial-gradient(circle at 80% 20%, rgba(232,185,49,0.24), transparent 55%), linear-gradient(155deg, #171308, #070907)',
                }}
              >
                <span className="gca-font-editorial text-xs font-bold uppercase tracking-widest text-[var(--lima)]">
                  0{idx + 1} · {project.category}
                </span>
                <div>
                  <p className="gca-font-display text-4xl sm:text-5xl text-[var(--blanco)]">
                    {project.area}
                  </p>
                  <p className="text-xs uppercase tracking-widest text-[var(--muted)]">
                    {project.location} · {project.year}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between p-8 lg:col-span-7">
                <div>
                  <h2 className="gca-font-display text-4xl sm:text-5xl text-[var(--blanco)]">
                    {project.title}
                  </h2>
                  <p className="mt-4 text-base text-[var(--muted)]">{project.summary}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.specs.map((s) => (
                      <span
                        key={s}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs text-[var(--blanco)]"
                      >
                        <Layers className="h-3 w-3 text-[var(--oro)]" />
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <Link
                    href={`/proyectos/${project.slug}`}
                    className="gca-magnetic-btn gca-font-editorial inline-flex items-center gap-2 rounded-full bg-[var(--lima)] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[var(--tinta)] hover:bg-[var(--oro)]"
                  >
                    <span>Leer reportaje completo</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
