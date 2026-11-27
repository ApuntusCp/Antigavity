'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowDownRight, Sparkles, Compass, ShoppingBag, Eye } from 'lucide-react';
import GcaProductCard from '@/components/prototipo/GcaProductCard';

const DEMO_PRODUCTS = [
  {
    sku: 'placa-nfc-teca',
    name: 'Placa Mesa NFC + QR Teca',
    universe: 'Físico',
    category: 'Hardware Phygital',
    price: 89000,
    tagline: 'Madera teca inmunizada con chip NFC NTAG215 y QR grabado en láser de alta precisión.',
    featured: true,
  },
  {
    sku: 'menu-digital-pro',
    name: 'Menú Digital Interactivo',
    universe: 'Digital',
    category: 'Software Web',
    price: 240000,
    tagline: 'Carta autoadministrable en tiempo real optimizada para lectura instantánea por QR y NFC.',
    featured: false,
  },
  {
    sku: 'kit-restaurante-gca',
    name: 'Kit Restaurante Phygital',
    universe: 'Pack',
    category: 'Colección Completa',
    price: 590000,
    tagline: '10 placas inteligentes de mesa + menú digital + landing page con dominio propio.',
    featured: false,
  },
  {
    sku: 'planos-pabellon-tropical',
    name: 'Planos Pabellón Tropical',
    universe: 'Digital',
    category: 'Planos & BIM',
    price: 420000,
    tagline: 'Paquete arquitectónico completo en DWG, RVT y PDF listo para licencia y obra.',
    featured: false,
  },
];

export default function PrototipoHomePage() {
  const [showIntro, setShowIntro] = useState(true);
  const [universe, setUniverse] = useState('Todo');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => setShowIntro(false), reduced ? 0 : 1100);
    return () => clearTimeout(timer);
  }, []);

  const filteredProducts =
    universe === 'Todo' ? DEMO_PRODUCTS : DEMO_PRODUCTS.filter((p) => p.universe === universe);

  return (
    <div className="relative">
      {/* Barra de progreso superior */}
      <div
        aria-hidden="true"
        className="gca-scroll-progress fixed top-0 left-0 right-0 z-50 h-1 bg-[var(--lima)]"
      />

      {/* Intro breve omitible (máx 1.1s) */}
      {showIntro && (
        <div
          role="dialog"
          aria-label="Introducción La Gran Colina Arquitectos"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg)] px-6 text-center"
        >
          <span className="gca-font-editorial text-xs font-bold uppercase tracking-[0.35em] text-[var(--lima)]">
            GCA PHYGITAL · BOGOTÁ / COLOMBIA
          </span>
          <p className="gca-font-display mt-3 text-6xl sm:text-8xl text-[var(--blanco)]">
            LA GRAN COLINA
          </p>
          <button
            type="button"
            onClick={() => setShowIntro(false)}
            className="mt-8 rounded-full border border-white/25 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-[var(--blanco)] hover:border-[var(--lima)] hover:text-[var(--lima)]"
          >
            Omitir intro
          </button>
        </div>
      )}

      {/* Navbar minimalista de prototipo */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070907]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link href="/prototipo" className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--lima)] font-black text-[var(--tinta)]">
              GCA
            </span>
            <span className="gca-font-editorial text-sm font-bold uppercase tracking-widest text-[var(--blanco)]">
              La Gran Colina
            </span>
          </Link>

          <nav aria-label="Navegación prototipo" className="hidden md:flex items-center gap-7 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
            <a href="#tienda-bento" className="hover:text-[var(--lima)]">Tienda</a>
            <a href="#proyectos-editorial" className="hover:text-[var(--lima)]">Proyectos</a>
            <Link href="/prototipo/producto" className="hover:text-[var(--lima)]">Vista Producto Póster</Link>
          </nav>

          <span className="rounded-full bg-[var(--oro)] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--tinta)]">
            Prototipo Fase B
          </span>
        </div>
      </header>

      {/* 1. PORTADA HÉROE A PANTALLA COMPLETA CON CAPAS PARALLAX */}
      <section className="relative flex min-h-[92svh] flex-col justify-end overflow-hidden px-5 pb-14 pt-24 sm:px-10">
        {/* Capa BG: Atardecer dorado + trópico */}
        <div
          aria-hidden="true"
          className="gca-parallax-bg pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 78% 22%, rgba(232,185,49,0.28), transparent 45%), radial-gradient(circle at 22% 68%, rgba(200,255,46,0.18), transparent 50%), linear-gradient(180deg, #0E140B 0%, #070907 100%)',
          }}
        />

        {/* Capa MID: Silueta arquitectónica */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 700"
          preserveAspectRatio="xMidYMax slice"
          className="gca-parallax-mid pointer-events-none absolute inset-0 h-full w-full opacity-55"
        >
          <polygon points="0,700 320,340 620,700" fill="#0E140B" stroke="#C8FF2E" strokeOpacity="0.25" strokeWidth="2" />
          <polygon points="480,700 920,210 1440,700" fill="#0A0F06" stroke="#E8B931" strokeOpacity="0.35" strokeWidth="2" />
          <rect x="780" y="370" width="340" height="220" fill="none" stroke="#C8FF2E" strokeOpacity="0.35" strokeWidth="2" />
        </svg>

        {/* Capa FG: Follaje neón */}
        <div
          aria-hidden="true"
          className="gca-parallax-fg pointer-events-none absolute -bottom-12 left-0 right-0 h-44 bg-gradient-to-t from-[var(--bg)] via-[#070907]/85 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--lima)]/40 bg-black/60 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--lima)] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Arquitectura · Hardware NFC/QR · Software</span>
          </div>

          <h1 className="gca-font-display mt-5 text-[clamp(3.3rem,13vw,11rem)] text-[var(--blanco)]">
            ESPACIOS QUE <br />
            <span className="text-[var(--lima)]">SE CONECTAN</span>
          </h1>

          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl text-base sm:text-lg text-[var(--muted)]">
              Diseñamos arquitectura tropical contemporánea y fabricamos piezas phygital en madera,
              acrílico y código para marcas y espacios inolvidables en Colombia.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#tienda-bento"
                className="gca-magnetic-btn gca-font-editorial inline-flex items-center gap-2 rounded-full bg-[var(--lima)] px-7 py-4 text-sm font-bold uppercase tracking-wider text-[var(--tinta)]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Ver tienda</span>
              </a>
              <a
                href="#proyectos-editorial"
                className="gca-font-editorial inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/50 px-7 py-4 text-sm font-bold uppercase tracking-wider text-[var(--blanco)] hover:border-[var(--oro)] hover:text-[var(--oro)]"
              >
                <Compass className="h-4 w-4" />
                <span>Ver proyectos</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CINTA DE NOVEDADES (BLOQUE LIMA PLENO CON TEXTO --TINTA) */}
      <div className="gca-marquee-wrapper overflow-hidden bg-[var(--lima)] py-4 text-[var(--tinta)]">
        <div className="gca-marquee-track gca-font-display text-2xl sm:text-3xl tracking-wide">
          <span className="mx-6">● NUEVA COLECCIÓN PLACAS NFC + QR TECA</span>
          <span className="mx-6">● MENÚS DIGITALES INSTANTÁNEOS</span>
          <span className="mx-6">● PLANOS Y PLANTILLAS BIM</span>
          <span className="mx-6">● ENVÍOS A TODA COLOMBIA EN COP</span>
          <span className="mx-6">● NUEVA COLECCIÓN PLACAS NFC + QR TECA</span>
          <span className="mx-6">● MENÚS DIGITALES INSTANTÁNEOS</span>
          <span className="mx-6">● PLANOS Y PLANTILLAS BIM</span>
          <span className="mx-6">● ENVÍOS A TODA COLOMBIA EN COP</span>
        </div>
      </div>

      {/* 3. TIENDA PHYGITAL CON SELECTOR DE UNIVERSO Y CUADRÍCULA BENTO */}
      <section id="tienda-bento" className="mx-auto max-w-7xl px-5 py-20 sm:px-10">
        <div className="gca-reveal-view flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="gca-font-editorial text-xs font-bold uppercase tracking-[0.3em] text-[var(--oro)]">
              Colección GCA Phygital
            </span>
            <h2 className="gca-font-display mt-2 text-5xl sm:text-7xl text-[var(--blanco)]">
              TIENDA DE AUTOR
            </h2>
          </div>

          {/* Selector de universo: Todo · Físico · Digital */}
          <div role="tablist" aria-label="Universo de productos" className="inline-flex rounded-full border border-white/15 bg-[var(--bg-2)] p-1.5">
            {['Todo', 'Físico', 'Digital'].map((tab) => {
              const active = universe === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setUniverse(tab)}
                  className={`gca-font-editorial rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                    active
                      ? 'bg-[var(--lima)] text-[var(--tinta)]'
                      : 'text-[var(--blanco)] hover:text-[var(--lima)]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cuadrícula Bento variable */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {filteredProducts.map((product, idx) => (
            <GcaProductCard
              key={product.sku}
              product={product}
              featured={idx === 0 && universe === 'Todo'}
            />
          ))}
        </div>
      </section>

      {/* 4. BLOQUE EDITORIAL ORO PLENO (PORTAFOLIO REPORTAJE) */}
      <section id="proyectos-editorial" className="gca-cut-diagonal-top bg-[var(--oro)] px-5 pb-24 pt-28 text-[var(--tinta)] sm:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="gca-font-editorial text-xs font-bold uppercase tracking-[0.3em]">
              Portafolio Editorial
            </span>
            <h2 className="gca-font-display mt-3 text-5xl sm:text-8xl">
              OBRAS & REPORTAJES
            </h2>
            <p className="mt-5 max-w-xl text-base sm:text-lg font-medium">
              Cada proyecto se documenta como una edición especial: planimetría, materialidad local,
              integración paisajística y tecnología invisible al servicio de la experiencia humana.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/prototipo/producto"
                className="gca-font-editorial inline-flex items-center gap-2 rounded-full bg-[var(--tinta)] px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--blanco)] hover:bg-[var(--bg-2)]"
              >
                <Eye className="h-4 w-4" />
                <span>Ver ficha producto póster</span>
                <ArrowDownRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[var(--tinta)] p-8 text-[var(--blanco)] shadow-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[var(--lima)]">
                Proyecto Destacado 01
              </span>
              <h3 className="gca-font-display mt-2 text-4xl">CASA MIRADOR COLINA</h3>
              <p className="mt-3 text-sm text-[var(--muted)]">
                420 m² · Concreto pigmentado, madera teca certificada y sistema phygital de control de acceso.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/15 pt-5 text-center">
                <div>
                  <span className="gca-font-display block text-2xl text-[var(--lima)]">420 m²</span>
                  <span className="text-[11px] uppercase text-[var(--muted)]">Área</span>
                </div>
                <div>
                  <span className="gca-font-display block text-2xl text-[var(--oro)]">2026</span>
                  <span className="text-[11px] uppercase text-[var(--muted)]">Año</span>
                </div>
                <div>
                  <span className="gca-font-display block text-2xl text-[var(--blanco)]">COL</span>
                  <span className="text-[11px] uppercase text-[var(--muted)]">Ubicación</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
