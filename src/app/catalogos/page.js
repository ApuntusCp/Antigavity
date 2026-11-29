import Link from 'next/link';
import { BookOpen, ArrowUpRight, Layers, Cpu, Sparkles } from 'lucide-react';
import { fetchProducts } from '../../utils/firebase';

export const revalidate = 60;

export const metadata = {
  title: 'Catálogos Interactivos',
  description:
    'Biblioteca interactiva de catálogos físicos y digitales de La Gran Colina Arquitectos — GCA Phygital.',
  alternates: {
    canonical: 'https://lagrancolinaarquitectos.com/catalogos',
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: 'https://lagrancolinaarquitectos.com/catalogos',
    title: 'Catálogos Interactivos — La Gran Colina Arquitectos',
    description:
      'Explora nuestros catálogos de placas QR/NFC, menús digitales y planos en COP.',
    images: [{ url: '/brand/umma-logo-gradient.jpg', width: 1200, height: 630 }],
  },
};

const CATALOGS = [
  {
    id: 'catalogo-phygital-2026',
    title: 'CATÁLOGO HARDWARE PHYGITAL 2026',
    type: 'Físico + NFC/QR',
    description: 'Placas inteligentes de mesa y escritorio en madera teca y acrílico negro mate con grabado láser.',
    accent: 'var(--lima)',
  },
  {
    id: 'catalogo-software-2026',
    title: 'CATÁLOGO SOFTWARE & MENÚS DIGITALES',
    type: 'Digital',
    description: 'Menús interactivos autoadministrables, landing pages editoriales y kits completos para restaurantes.',
    accent: 'var(--oro)',
  },
  {
    id: 'catalogo-arquitectura-2026',
    title: 'CATÁLOGO PLANOS & PLANTILLAS BIM',
    type: 'Arquitectura Digital',
    description: 'Planos arquitectónicos ejecutivos en DWG, RVT y PDF listos para adaptar a tu lote.',
    accent: 'var(--blanco)',
  },
];

export default async function CatalogosPage() {
  const products = await fetchProducts();

  return (
    <div className="min-h-screen bg-[var(--bg)] px-5 pt-28 pb-24 text-[var(--blanco)] sm:px-10">
      <div className="mx-auto max-w-7xl space-y-14">
        <header className="max-w-3xl space-y-4">
          <span className="gca-font-editorial inline-flex items-center gap-2 rounded-none border border-[var(--oro)]/40 bg-[var(--bg-2)] px-4 py-1 text-xs font-bold uppercase tracking-[0.25em] text-[var(--oro)]">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Biblioteca de Catálogos</span>
          </span>
          <h1 className="gca-font-display text-[clamp(3rem,9vw,7rem)] text-[var(--blanco)]">
            CATÁLOGOS <span className="text-[var(--lima)]">VIVOS</span>
          </h1>
          <p className="text-base sm:text-lg text-[var(--muted)]">
            Vista previa interactiva conectada directamente con nuestra tienda: cada ítem del catálogo
            enlaza a su ficha técnica y compra inmediata en COP.
          </p>
        </header>

        <div className="space-y-10">
          {CATALOGS.map((cat) => {
            const linkedProducts = products.filter((p) => p.catalogRef === cat.id);
            const displayItems = linkedProducts.length > 0 ? linkedProducts : products.slice(0, 2);

            return (
              <section
                key={cat.id}
                className="rounded-3xl border border-white/15 bg-[var(--bg-2)] p-6 sm:p-10 space-y-6"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div>
                    <span className="gca-font-editorial text-xs font-bold uppercase tracking-widest" style={{ color: cat.accent }}>
                      {cat.type}
                    </span>
                    <h2 className="gca-font-display mt-2 text-3xl sm:text-5xl text-[var(--blanco)]">
                      {cat.title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--muted)]">
                      {cat.description}
                    </p>
                  </div>
                  <Link
                    href="/shop"
                    className="gca-font-editorial inline-flex items-center gap-2 rounded-none border border-white/20 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--blanco)] hover:border-[var(--lima)] hover:text-[var(--lima)]"
                  >
                    <span>Ver todos en tienda</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {displayItems.map((item) => (
                    <Link
                      key={item.sku}
                      href={`/product/${encodeURIComponent(item.sku)}`}
                      className="group flex items-center justify-between gap-4 rounded-none border border-white/10 bg-black/40 p-5 transition-colors hover:border-[var(--lima)]"
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-1 text-[var(--lima)]">
                          {item.productType === 'digital' ? <Cpu size={18} /> : item.productType === 'pack' ? <Sparkles size={18} /> : <Layers size={18} />}
                        </span>
                        <div>
                          <h3 className="font-bold text-[var(--blanco)] group-hover:text-[var(--lima)]">
                            {item.name || item.title}
                          </h3>
                          <p className="text-xs text-[var(--muted)] line-clamp-1">{item.description}</p>
                        </div>
                      </div>
                      <span className="gca-font-editorial shrink-0 text-sm font-bold text-[var(--oro)]">
                        {new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(item.discountPrice || item.price || 0)}
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
