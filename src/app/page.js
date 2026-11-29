import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { fetchProducts, fetchCMSPage } from '../utils/firebase';
import ShopBentoClient from '../components/gca/ShopBentoClient';
import HeroProduct3DLoader from '../components/gca/HeroProduct3DLoader';
import {
  ArchNorthIcon,
  ArchCompassIcon,
  ArchSetSquareIcon,
  ArchPlanIcon,
  ArchSectionCutIcon,
  ArchAxisCross,
  ArchScaleBar,
} from '../components/gca/ArchSymbols';

export const revalidate = 60;

export const metadata = {
  alternates: {
    canonical: 'https://lagrancolinaarquitectos.com/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: 'https://lagrancolinaarquitectos.com/',
    title: 'La Gran Colina Arquitectos — Vitrina QR, Menús y Soluciones para Negocios',
    description:
      'Tarjetas QR/NFC, menús digitales, visibilidad en Google y facturación electrónica con Soluciones Colina en Bogotá.',
    images: [
      {
        url: '/brand/umma-logo-gradient.jpg',
        width: 1200,
        height: 630,
        alt: 'La Gran Colina Arquitectos',
      },
    ],
  },
};

export default async function HomePage() {
  let products = [];
  let homeCms = {};
  try {
    const [prods, cmsRes] = await Promise.all([fetchProducts(), fetchCMSPage('home')]);
    products = prods || [];
    const blocks = Array.isArray(cmsRes?.blocks) ? cmsRes.blocks : [];
    const homeBlock = blocks.find((b) => b.type === 'home_hero')?.content;
    if (homeBlock && typeof homeBlock === 'object') {
      homeCms = homeBlock;
    }
  } catch (error) {
    console.error('[Home] Error cargando datos:', error);
  }

  const heroBadge = homeCms.badge || 'La Gran Colina Arquitectos · Soluciones para Negocios';
  const heroTitleTop = homeCms.titleTop || 'TU NEGOCIO';
  const heroTitleGold = homeCms.titleGold || 'EN EL CELULAR';
  const heroSubtitle =
    homeCms.subtitle ||
    'Tarjetas QR y NFC para tu mostrador o mesas, menús y catálogos digitales, más clientes desde Google y sistema de pago con facturación electrónica (Soluciones Colina).';
  const heroSku = homeCms.heroSku || products[0]?.sku || 'placa-nfc-teca';
  const marqueeText =
    homeCms.marqueeText ||
    '● TARJETAS QR Y NFC PARA TU NEGOCIO ● MENÚS Y CATÁLOGOS DIGITALES ● VISIBILIDAD EN GOOGLE ● COBRA Y FACTURA CON SOLUCIONES COLINA ● ENVÍOS EN COLOMBIA';

  return (
    <div className="gca-arch-grid bg-[var(--bg)] text-[var(--blanco)]">
      {/* 1. PORTADA HÉROE A PANTALLA COMPLETA CON CAPAS PARALLAX Y RETÍCULA TÉCNICA */}
      <section className="relative flex min-h-[82svh] flex-col justify-center overflow-hidden border-b-2 border-[#E8B931]/40 px-5 pb-12 pt-24 sm:px-10">
        <div
          aria-hidden="true"
          className="gca-parallax-bg pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 78% 22%, rgba(232,185,49,0.28), transparent 45%), radial-gradient(circle at 22% 68%, rgba(200,255,46,0.18), transparent 50%), linear-gradient(180deg, #0E140B 0%, #070907 100%)',
          }}
        />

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

        <div
          aria-hidden="true"
          className="gca-parallax-fg pointer-events-none absolute -bottom-12 left-0 right-0 h-44 bg-gradient-to-t from-[var(--bg)] via-[#070907]/85 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl space-y-6">
          {/* Rótulo técnico de plano */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#CBD3C6]">
            <span className="inline-flex items-center gap-2 text-[#C8FF2E]">
              <ArchNorthIcon className="h-4 w-4" />
              <span>N 4°36&apos;35&quot; · W 74°04&apos;54&quot; · BOGOTÁ D.C.</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-2 text-[#E8B931]">
              <ArchAxisCross className="h-3 w-3" />
              <ArchScaleBar label="LÁMINA 00 // ESC. 1:100" />
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="gca-font-accent inline-flex items-center gap-2 text-xl sm:text-2xl text-[#E8B931]">
                <ArchCompassIcon className="h-5 w-5" />
                <span>{heroBadge}</span>
              </span>

              <h1 className="gca-font-display mt-3 text-[clamp(2.4rem,5.2vw,4.6rem)] text-[#F6F4EA]">
                {heroTitleTop} <br />
                <span className="text-[#E8B931]">{heroTitleGold}</span>
              </h1>

              <p className="mt-4 max-w-lg text-sm sm:text-base text-[#CBD3C6]">
                {heroSubtitle}
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <Link
                  href="/negocios"
                  className="gca-magnetic-btn inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#C8FF2E] px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#070907] shadow-[0_8px_24px_rgba(200,255,46,0.28)] hover:bg-[#E8B931]"
                >
                  <ArchCompassIcon className="h-4 w-4" />
                  <span>Soluciones para tu negocio</span>
                </Link>
                <Link
                  href="/shop"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#F6F4EA] hover:border-[#E8B931] hover:text-[#E8B931]"
                >
                  <ArchPlanIcon className="h-4 w-4" />
                  <span>Ver tienda</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroProduct3DLoader products={products} initialHeroSku={heroSku} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. CINTA DE NOVEDADES (LIMA PLENO CON TEXTO OSCURO NÍTIDO) */}
      <div className="gca-marquee-wrapper overflow-hidden border-b-2 border-[#070907] bg-[#C8FF2E] py-4 text-[#070907]">
        <div className="gca-marquee-track gca-font-display text-2xl sm:text-3xl tracking-wide">
          <span className="mx-6">{marqueeText}</span>
          <span className="mx-6">{marqueeText}</span>
        </div>
      </div>

      {/* 2B. BLOQUE DESTACADO PARA NEGOCIOS DE BARRIO Y EMPRESARIOS */}
      <section className="mx-auto max-w-7xl px-5 pt-14 sm:px-10">
        <div className="gca-arch-cota flex flex-col justify-between gap-6 rounded-3xl border-2 border-[var(--glass-border)] bg-[var(--bg-2)] p-7 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              <ArchSectionCutIcon className="h-4 w-4" />
              <span>Lámina 01 // Para tiendas, restaurantes y negocios en Bogotá</span>
            </span>
            <h2 className="gca-font-display text-3xl sm:text-5xl text-[var(--text-primary)]">
              QUE TUS CLIENTES TE ENCUENTREN, VEAN TU CARTA Y TE PAGUEN DESDE EL CELULAR
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              Vitrina QR, menú o catálogo digital, perfil en Google y caja con facturación electrónica (Soluciones Colina). Todo claro y sin enredos.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/negocios"
              className="gca-magnetic-btn inline-flex min-h-[46px] items-center gap-2 rounded-none border-2 border-[#070907] bg-[#C8FF2E] px-6 py-3.5 font-mono text-xs sm:text-sm font-black uppercase tracking-wider text-[#070907] shadow-[4px_4px_0px_0px_var(--accent-gold)] hover:bg-[#E8B931]"
            >
              <span>Ver paquetes para negocios</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. TIENDA EDITORIAL EN HOME */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-10">
        <div className="mb-8 flex flex-col gap-3 border-b-2 border-[var(--glass-border)] pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              <ArchSetSquareIcon className="h-4 w-4" />
              <span>Lámina 02 // Catálogo en Vivo</span>
            </span>
            <h2 className="gca-font-display mt-1.5 text-3xl sm:text-5xl text-[var(--text-primary)]">
              TIENDA DE ARQUITECTURA & NEGOCIOS
            </h2>
          </div>
          <Link
            href="/catalogos"
            className="gca-font-editorial inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent-gold)] hover:underline"
          >
            <ArchPlanIcon className="h-4 w-4" />
            <span>Explorar catálogos interactivos</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <ShopBentoClient products={products} />
      </section>

      {/* 4. BLOQUE EDITORIAL ORO PLENO: PORTAFOLIO */}
      <section className="gca-cut-diagonal-top bg-[var(--oro)] px-5 pb-24 pt-28 text-[var(--tinta)] sm:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="gca-font-editorial text-xs font-bold uppercase tracking-[0.3em]">
              Portafolio de Firma
            </span>
            <h2 className="gca-font-display mt-3 text-5xl sm:text-8xl">
              ARQUITECTURA DE AUTOR
            </h2>
            <p className="mt-4 text-base sm:text-lg font-medium">
              Reportajes visuales de nuestras obras residenciales, comerciales y espacios phygital
              en Colombia: planimetría, materialidad y tecnología integrada.
            </p>
          </div>
          <Link
            href="/proyectos"
            className="gca-font-editorial inline-flex items-center gap-2 rounded-full bg-[var(--tinta)] px-7 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--blanco)] hover:bg-[var(--bg-2)]"
          >
            <span>Abrir portafolio completo</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
