import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { unstable_noStore as noStore } from 'next/cache';
import { fetchProducts } from '../utils/firebase';
import { getPublishedContent } from '../utils/cms-server-reader';
import { migrateLegacyHomeToInicioConfig } from '../utils/inicio-schema';
import ShopBentoClient from '../components/gca/ShopBentoClient';
import HeroProduct3DLoader from '../components/gca/HeroProduct3DLoader';
import { RevealOnScroll, BlueprintLineDraw } from '../components/gca/MotionPrimitives';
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

export default async function HomePage({ searchParams }) {
  const sp = await searchParams;
  const previewToken = typeof sp?.preview === 'string' ? sp.preview : null;
  const lightDirection =
    sp?.lightDir === 'taller-dorado' ? 'taller-dorado' : sp?.lightDir === 'plano-vivo' ? 'plano-vivo' : null;
  if (previewToken) {
    noStore();
  }

  let products = [];
  let homeCms = {};
  let isPreview = false;
  try {
    const [prods, cmsRes] = await Promise.all([
      fetchProducts(),
      getPublishedContent('home', { previewToken }),
    ]);
    products = prods || [];
    isPreview = Boolean(cmsRes?.isPreview);
    const blocks = Array.isArray(cmsRes?.blocks) ? cmsRes.blocks : [];
    const homeBlock = blocks.find((b) => b.type === 'home_hero')?.content;
    if (homeBlock && typeof homeBlock === 'object') {
      homeCms = homeBlock;
    }
  } catch (error) {
    console.error('[Home] Error cargando datos:', error);
  }

  const inicioConfig = migrateLegacyHomeToInicioConfig(homeCms);
  const { hero, marquee, laminaNegocios, catalogoVivo, portafolio } = inicioConfig.blocks;
  const animIntensity =
    inicioConfig.animations?.preset === 'off' ? 'off' : inicioConfig.animations?.intensity || 'soft';
  const heroBadge = hero.badge;
  const heroTitleTop = hero.titleTop;
  const heroTitleGold = hero.titleGold;
  const heroSubtitle = hero.subtitle;
  const heroSku = hero.heroSku || products[0]?.sku || 'placa-nfc-teca';
  const marqueeText = marquee.text;

  const safeHex = (val, fallback) =>
    typeof val === 'string' && /^#[0-9A-Fa-f]{3,8}$/.test(val.trim()) ? val.trim() : fallback;

  const heroAccent = safeHex(hero.accentColor, '#E8B931');
  const marqueeBg = safeHex(marquee.bgColor, '#C8FF2E');
  const marqueeFg = safeHex(marquee.textColor, '#070907');
  const laminaAccent = safeHex(laminaNegocios.accentColor, '#C8FF2E');
  const catalogoAccent = safeHex(catalogoVivo.accentColor, '#E8B931');
  const portafolioBg = safeHex(portafolio.bgColor, '#E8B931');

  const orderedBlocks = [
    { id: 'hero', orden: hero.orden ?? 1, visible: hero.visibleWeb !== false },
    { id: 'marquee', orden: marquee.orden ?? 2, visible: marquee.visibleWeb !== false },
    { id: 'laminaNegocios', orden: laminaNegocios.orden ?? 3, visible: laminaNegocios.visibleWeb !== false },
    { id: 'catalogoVivo', orden: catalogoVivo.orden ?? 4, visible: catalogoVivo.visibleWeb !== false },
    { id: 'portafolio', orden: portafolio.orden ?? 5, visible: portafolio.visibleWeb !== false },
  ]
    .filter((b) => b.visible)
    .sort((a, b) => a.orden - b.orden);

  return (
    <div
      data-light-direction={lightDirection || undefined}
      className="gca-arch-grid flex flex-col bg-[var(--bg)] text-[var(--blanco)]"
    >
      {isPreview && (
        <div
          role="status"
          data-testid="cms-preview-banner"
          className="fixed bottom-4 left-4 z-50 border-2 border-[#C8FF2E] bg-[#070908] px-4 py-2 font-mono text-xs font-bold text-[#C8FF2E] shadow-lg"
        >
          VISTA PREVIA DE BORRADOR (NO PUBLICADO)
        </div>
      )}
      {orderedBlocks.map((b) => {
        const orderStyle = { order: b.orden };
        if (b.id === 'hero') {
          return (
      <section key="hero" data-block-id="hero" style={{ ...orderStyle, '--hero-accent': heroAccent }} className="gca-hero-surface relative flex min-h-[82svh] flex-col justify-center overflow-hidden border-b-2 border-[#E8B931]/40 px-5 pb-12 pt-24 sm:px-10">
        <div
          aria-hidden="true"
          className="gca-parallax-bg gca-mesh-animated pointer-events-none absolute inset-0"
        />

        <svg
          aria-hidden="true"
          viewBox="0 0 1440 700"
          preserveAspectRatio="xMidYMax slice"
          className="gca-parallax-mid gca-hero-mountains pointer-events-none absolute inset-0 h-full w-full opacity-55"
        >
          <polygon points="0,700 320,340 620,700" fill="#0E140B" stroke="#C8FF2E" strokeOpacity="0.25" strokeWidth="2" />
          <polygon points="480,700 920,210 1440,700" fill="#0A0F06" stroke="#E8B931" strokeOpacity="0.35" strokeWidth="2" />
        </svg>

        <div
          aria-hidden="true"
          className="gca-parallax-fg gca-hero-fg-fade pointer-events-none absolute -bottom-12 left-0 right-0 h-44 bg-gradient-to-t from-[var(--bg)] via-[#070907]/85 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl space-y-6">
          {/* Rótulo técnico de plano */}
          <div className="gca-hero-meta flex flex-wrap items-center justify-between gap-3 border-b pb-3 font-mono text-xs uppercase tracking-[0.12em]">
            <span className="gca-hero-coord inline-flex items-center gap-2 text-[#C8FF2E]">
              <ArchNorthIcon className="h-4 w-4" />
              <span>{hero.coordinatesLabel}</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-2 text-[var(--accent-gold)]">
              <ArchAxisCross className="h-3 w-3" />
              <ArchScaleBar label={hero.scaleLabel} />
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="gca-font-accent inline-flex items-center gap-2 text-xl sm:text-2xl text-[var(--accent-gold)]">
                <ArchCompassIcon className="h-5 w-5" />
                <span>{heroBadge}</span>
              </span>

              <h1 className="gca-font-display gca-hero-title-main mt-3 text-[clamp(2.4rem,5.2vw,4.6rem)]">
                {heroTitleTop} <br />
                <span className="gca-hero-title-accent">{heroTitleGold}</span>
              </h1>

              <p className="gca-hero-subtitle mt-4 max-w-lg text-base">
                {heroSubtitle}
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <Link
                  href={hero.primaryCtaHref}
                  className="gca-magnetic-btn inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#C8FF2E] px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#070907] shadow-[0_8px_24px_rgba(200,255,46,0.28)] hover:bg-[#E8B931]"
                >
                  <ArchCompassIcon className="h-4 w-4" />
                  <span>{hero.primaryCtaText}</span>
                </Link>
                <Link
                  href={hero.secondaryCtaHref}
                  className="gca-hero-btn-secondary inline-flex min-h-[46px] items-center gap-2 rounded-full border px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider hover:border-[#E8B931]"
                >
                  <ArchPlanIcon className="h-4 w-4" />
                  <span>{hero.secondaryCtaText}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroProduct3DLoader
                products={products}
                initialHeroSku={heroSku}
                plateCaption={hero.plateCaption}
                heroModelConfig={{
                  modelUrl: hero.heroModelUrl || '',
                  fileName: hero.heroModelFileName || '',
                  chassisColor: hero.heroCmfBaseColor || '#131714',
                  accentColor: hero.heroCmfLogoColor || '#dfbe7d',
                  rotationX: Number(hero.heroRotationX ?? 0),
                  rotationY: Number(hero.heroRotationY ?? 0),
                  rotationZ: Number(hero.heroRotationZ ?? 0),
                  scale: Number(hero.heroScale ?? 1),
                  offsetY: Number(hero.heroOffsetY ?? 0),
                }}
              />
            </div>
          </div>
        </div>
      </section>
          );
        }

        if (b.id === 'marquee') {
          return (
      <div
        key="marquee"
        data-block-id="marquee"
        style={{
          ...orderStyle,
          backgroundColor: marqueeBg,
          color: marqueeFg,
          '--marquee-bg': marqueeBg,
          '--marquee-fg': marqueeFg,
        }}
        className="gca-marquee-wrapper overflow-hidden border-b-2 border-[#070907] py-4"
      >
        <div className="gca-marquee-track gca-font-display text-2xl sm:text-3xl tracking-wide">
          <span className="mx-6">{marqueeText}</span>
          <span className="mx-6">{marqueeText}</span>
        </div>
      </div>
          );
        }

        if (b.id === 'laminaNegocios') {
          return (
      <section key="laminaNegocios" data-block-id="laminaNegocios" style={{ ...orderStyle, '--lamina-accent': laminaAccent }} className="gca-lamina-band w-full px-5 pt-14 pb-10 sm:px-10">
        <div className="mx-auto max-w-7xl">
        <RevealOnScroll intensity={animIntensity}>
        <div className="gca-arch-cota gca-card-tilt gca-lamina-card flex flex-col justify-between gap-6 rounded-3xl border-2 border-[var(--glass-border)] bg-[var(--bg-2)] p-7 shadow-[var(--glass-shadow)] sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              <ArchSectionCutIcon className="h-4 w-4" />
              <span>{laminaNegocios.eyebrow}</span>
            </span>
            <h2 className="gca-font-display text-3xl sm:text-5xl text-[var(--text-primary)]">
              {laminaNegocios.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              {laminaNegocios.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href={laminaNegocios.ctaHref}
              style={{ backgroundColor: laminaAccent }}
              className="gca-magnetic-btn inline-flex min-h-[46px] items-center gap-2 rounded-none border-2 border-[#070907] px-6 py-3.5 font-mono text-xs sm:text-sm font-black uppercase tracking-wider text-[#070907] shadow-[4px_4px_0px_0px_var(--accent-gold)] hover:bg-[#E8B931]"
            >
              <span>{laminaNegocios.ctaText}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        </RevealOnScroll>
        </div>
      </section>
          );
        }

        if (b.id === 'catalogoVivo') {
          return (
      <section key="catalogoVivo" data-block-id="catalogoVivo" style={{ ...orderStyle, '--catalogo-accent': catalogoAccent }} className="gca-catalogo-band w-full px-5 py-14 sm:px-10">
        <div className="mx-auto max-w-7xl">
        <RevealOnScroll intensity={animIntensity}>
        <div className="mb-8 flex flex-col gap-3 pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              <ArchSetSquareIcon className="h-4 w-4" />
              <span>{catalogoVivo.eyebrow}</span>
            </span>
            <h2 className="gca-font-display mt-1.5 text-3xl sm:text-5xl text-[var(--text-primary)]">
              {catalogoVivo.title}
            </h2>
          </div>
          <Link
            href={catalogoVivo.secondaryLinkHref}
            className="gca-font-editorial inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent-gold)] hover:underline"
          >
            <ArchPlanIcon className="h-4 w-4" />
            <span>{catalogoVivo.secondaryLinkText}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <BlueprintLineDraw className="mb-8" intensity={animIntensity} />

        <ShopBentoClient products={products} />
        </RevealOnScroll>
        </div>
      </section>
          );
        }

        if (b.id === 'portafolio') {
          const galleryItems =
          Array.isArray(portafolio.gallery) && portafolio.gallery.length > 0
            ? portafolio.gallery
            : [
                {
                  id: 'casa-mirador-colina',
                  title: 'Casa Mirador Colina',
                  category: 'Residencial · Bogotá',
                  imageUrl: '',
                  imageAlt: 'Casa Mirador Colina — La Gran Colina Arquitectos',
                  href: '/proyectos/casa-mirador-colina',
                },
                {
                  id: 'bistro-selva-neon',
                  title: 'Bistró Selva Neón',
                  category: 'Comercial Phygital',
                  imageUrl: '',
                  imageAlt: 'Bistró Selva Neón — La Gran Colina Arquitectos',
                  href: '/proyectos/bistro-selva-neon',
                },
                {
                  id: 'pabellon-aponte',
                  title: 'Pabellón Aponte',
                  category: 'Arquitectura Corporativa',
                  imageUrl: '',
                  imageAlt: 'Pabellón Aponte — La Gran Colina Arquitectos',
                  href: '/proyectos/pabellon-aponte',
                },
              ];
        return (
          <section key="portafolio" data-block-id="portafolio" style={{ ...orderStyle, '--portafolio-bg': portafolioBg }} className="gca-perf-section gca-cut-diagonal-top gca-portfolio-band px-5 pb-24 pt-28 sm:px-10">
            <div className="mx-auto max-w-7xl space-y-10">
              <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <span className="gca-font-editorial text-xs font-bold uppercase tracking-[0.3em]">
                    {portafolio.eyebrow}
                  </span>
                  <h2 className="gca-font-display mt-3 text-5xl sm:text-8xl">
                    {portafolio.title}
                  </h2>
                  <p className="mt-4 text-base sm:text-lg font-medium">
                    {portafolio.subtitle}
                  </p>
                </div>
                <Link
                  href={portafolio.ctaHref}
                  className="gca-font-editorial inline-flex items-center gap-2 rounded-full bg-[var(--tinta)] px-7 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--blanco)] hover:bg-[var(--bg-2)]"
                >
                  <span>{portafolio.ctaText}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {galleryItems.map((proj, pIdx) => (
                  <Link
                    key={proj.id || pIdx}
                    href={proj.href || '/proyectos'}
                    className="gca-card-tilt-3d gca-border-sheen gca-portfolio-card group flex flex-col justify-between border-2 p-5 transition hover:border-[#070907]"
                  >
                    <div className="mb-4 aspect-[16/10] w-full overflow-hidden border border-[#E8B931]/30 bg-[#141a10]">
                      {proj.imageUrl ? (
                        <img
                          src={proj.imageUrl}
                          alt={proj.imageAlt || proj.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div
                          className="flex h-full w-full flex-col items-center justify-center gap-2 p-4"
                          style={{
                            backgroundImage:
                              'linear-gradient(to right, rgba(232,185,49,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(232,185,49,0.12) 1px, transparent 1px)',
                            backgroundSize: '24px 24px',
                          }}
                        >
                          <ArchPlanIcon className="h-7 w-7 text-[#E8B931]" />
                          <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#141712] dark:text-[#C8FF2E]">
                            LÁMINA 0{pIdx + 1} · PLANIMETRÍA
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-end justify-between gap-2">
                      <div>
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#7A5C12]">
                          {proj.category}
                        </p>
                        <h3 className="mt-1 text-lg font-bold uppercase tracking-wide text-white group-hover:text-[#C8FF2E]">
                          {proj.title}
                        </h3>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#C8FF2E]" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
          );
        }
        return null;
      })}
    </div>
  );
}
