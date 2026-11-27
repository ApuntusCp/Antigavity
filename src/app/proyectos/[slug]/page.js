import Link from 'next/link';
import { ArrowLeft, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { GCA_PROJECTS_DATA } from '../page';

export function generateStaticParams() {
  return GCA_PROJECTS_DATA.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = GCA_PROJECTS_DATA.find((p) => p.slug === slug);
  if (!project) return { title: 'Proyecto No Encontrado' };
  return {
    title: `${project.title} — Reportaje`,
    description: project.summary,
  };
}

export default async function ProyectoReportajePage({ params }) {
  const { slug } = await params;
  const project = GCA_PROJECTS_DATA.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen bg-[var(--bg)] flex flex-col items-center justify-center px-6 text-center text-[var(--blanco)]">
        <h1 className="gca-font-display text-5xl text-[var(--lima)]">PROYECTO NO ENCONTRADO</h1>
        <Link href="/proyectos" className="mt-6 rounded-full bg-[var(--lima)] px-6 py-3 text-xs font-bold uppercase text-[var(--tinta)]">
          Volver al portafolio
        </Link>
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-[var(--bg)] px-5 pt-28 pb-24 text-[var(--blanco)] sm:px-10">
      <div className="mx-auto max-w-5xl space-y-12">
        <Link
          href="/proyectos"
          className="gca-font-editorial inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--muted)] hover:text-[var(--lima)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Volver a proyectos</span>
        </Link>

        <header className="space-y-5">
          <span className="gca-font-editorial text-xs font-bold uppercase tracking-[0.25em] text-[var(--oro)]">
            {project.category} · {project.location}
          </span>
          <h1 className="gca-font-display text-[clamp(2.8rem,8vw,6.5rem)] text-[var(--blanco)]">
            {project.title}
          </h1>
          <p className="text-lg text-[var(--muted)]">{project.summary}</p>
        </header>

        <div className="grid grid-cols-3 gap-4 rounded-3xl border border-white/15 bg-[var(--bg-2)] p-6 text-center">
          <div>
            <span className="gca-font-display block text-3xl sm:text-4xl text-[var(--lima)]">{project.area}</span>
            <span className="text-xs uppercase tracking-widest text-[var(--muted)]">Área construida</span>
          </div>
          <div>
            <span className="gca-font-display block text-3xl sm:text-4xl text-[var(--oro)]">{project.year}</span>
            <span className="text-xs uppercase tracking-widest text-[var(--muted)]">Año</span>
          </div>
          <div>
            <span className="gca-font-display block text-3xl sm:text-4xl text-[var(--blanco)]">COL</span>
            <span className="text-xs uppercase tracking-widest text-[var(--muted)]">País</span>
          </div>
        </div>

        <section className="space-y-6 rounded-3xl border border-white/15 bg-[var(--bg-2)] p-8">
          <h2 className="gca-font-display text-3xl text-[var(--lima)]">MEMORIA DESCRIPTIVA</h2>
          <p className="text-base leading-relaxed text-[var(--blanco)]">{project.narrative}</p>
          <ul className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-2">
            {project.specs.map((spec) => (
              <li key={spec} className="flex items-center gap-2 text-sm text-[var(--muted)]">
                <CheckCircle2 className="h-4 w-4 text-[var(--lima)]" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[var(--lima)] p-8 text-[var(--tinta)]">
          <div>
            <h3 className="gca-font-display text-3xl">¿QUIERES UN PROYECTO O SOLUCIÓN PHYGITAL?</h3>
            <p className="text-sm font-medium">Explora nuestras piezas en tienda o agenda una asesoría directa.</p>
          </div>
          <Link
            href="/shop"
            className="gca-font-editorial inline-flex items-center gap-2 rounded-full bg-[var(--tinta)] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[var(--blanco)]"
          >
            <span>Ir a la tienda</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
