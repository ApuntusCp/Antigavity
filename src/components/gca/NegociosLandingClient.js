'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
} from 'lucide-react';
import { trackWhatsAppClick } from '@/utils/analytics-events';
import { hasPlaceholder, migrateNegociosConfig } from '@/utils/negocios-schema';

function sanitizeDisplayText(val, fallback = '') {
  if (typeof val !== 'string') return fallback;
  if (hasPlaceholder(val)) return fallback;
  return val;
}

function buildWhatsAppUrl(phone, message) {
  const digits = String(phone || '573027697935').replace(/\D/g, '') || '573027697935';
  const text = sanitizeDisplayText(message, 'Hola, quiero información para mi negocio.');
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

function formatCOP(raw) {
  const cleaned = String(raw ?? '').replace(/[^0-9.]/g, '');
  const num = Number(cleaned);
  if (!cleaned || !Number.isFinite(num) || num <= 0) return '';
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(num);
}

function resolveHref(href, whatsappNumber, defaultMsg) {
  if (!href || href === '#whatsapp') {
    return buildWhatsAppUrl(whatsappNumber, defaultMsg);
  }
  return href;
}

function BlueprintPlateIllustration({ animateDraw, animateNfc }) {
  return (
    <div className="relative mx-auto w-full max-w-[440px] select-none">
      {/* Cotas técnicas superiores */}
      <div className="mb-2 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--neg-gold)] opacity-80">
        <span>PLACA TECA · 120 × 120 MM</span>
        <span>ESC 1:1 · NFC + QR</span>
      </div>

      <div className="relative border border-[var(--neg-border)] bg-[var(--neg-surface)]/80 p-6 backdrop-blur-sm">
        {/* Esquinas arquitectónicas */}
        <span className="pointer-events-none absolute -top-1 -left-1 h-2.5 w-2.5 border-t-2 border-l-2 border-[var(--neg-gold)]" />
        <span className="pointer-events-none absolute -top-1 -right-1 h-2.5 w-2.5 border-t-2 border-r-2 border-[var(--neg-gold)]" />
        <span className="pointer-events-none absolute -bottom-1 -left-1 h-2.5 w-2.5 border-b-2 border-l-2 border-[var(--neg-gold)]" />
        <span className="pointer-events-none absolute -bottom-1 -right-1 h-2.5 w-2.5 border-b-2 border-r-2 border-[var(--neg-gold)]" />

        <svg
          viewBox="0 0 360 300"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Plano arquitectónico en perspectiva de placa QR y NFC en madera teca"
        >
          {/* Ejes de proyección */}
          <line x1="20" y1="260" x2="340" y2="260" stroke="var(--neg-gold)" strokeOpacity="0.25" strokeDasharray="4 4" />
          <line x1="180" y1="15" x2="180" y2="285" stroke="var(--neg-gold)" strokeOpacity="0.2" strokeDasharray="4 4" />

          {/* Ondas NFC animadas */}
          <g className={animateNfc ? 'neg-nfc-waves' : ''} transform="translate(278, 70)">
            <circle cx="0" cy="0" r="14" fill="none" stroke="var(--neg-lima)" strokeWidth="1.5" strokeOpacity="0.8" />
            <circle cx="0" cy="0" r="24" fill="none" stroke="var(--neg-lima)" strokeWidth="1.2" strokeOpacity="0.5" />
            <circle cx="0" cy="0" r="34" fill="none" stroke="var(--neg-gold)" strokeWidth="1" strokeOpacity="0.35" />
            <text x="-11" y="4" fill="var(--neg-lima)" fontSize="9" fontFamily="monospace" fontWeight="700">
              NFC
            </text>
          </g>

          {/* Base perspectiva de madera teca */}
          <polygon
            points="70,195 190,245 295,180 175,130"
            fill="var(--neg-wood)"
            fillOpacity="0.9"
            stroke="var(--neg-gold)"
            strokeWidth="1.8"
            className={animateDraw ? 'neg-plate-draw' : ''}
          />
          {/* Grosor lateral de la placa */}
          <polygon
            points="70,195 190,245 190,260 70,210"
            fill="var(--neg-wood)"
            fillOpacity="0.65"
            stroke="var(--neg-gold)"
            strokeWidth="1.4"
          />
          <polygon
            points="190,245 295,180 295,195 190,260"
            fill="var(--neg-wood)"
            fillOpacity="0.45"
            stroke="var(--neg-gold)"
            strokeWidth="1.4"
          />

          {/* Cara superior inclinada (plano de trabajo) */}
          <polygon
            points="88,185 186,226 274,172 176,131"
            fill="none"
            stroke="var(--neg-gold)"
            strokeOpacity="0.5"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* 4 módulos lima (QR / Menú / Google / Pago) */}
          <polygon
            points="132,162 162,175 180,163 150,150"
            fill="var(--neg-lima)"
            fillOpacity="0.92"
            stroke="var(--neg-bg)"
            strokeWidth="1"
          />
          <polygon
            points="168,178 198,191 216,179 186,166"
            fill="var(--neg-lima)"
            fillOpacity="0.78"
            stroke="var(--neg-bg)"
            strokeWidth="1"
          />
          <polygon
            points="106,179 136,192 154,180 124,167"
            fill="var(--neg-lima)"
            fillOpacity="0.78"
            stroke="var(--neg-bg)"
            strokeWidth="1"
          />
          <polygon
            points="142,195 172,208 190,196 160,183"
            fill="var(--neg-gold)"
            fillOpacity="0.9"
            stroke="var(--neg-bg)"
            strokeWidth="1"
          />

          {/* Líneas de cota */}
          <line x1="70" y1="226" x2="190" y2="276" stroke="var(--neg-gold)" strokeOpacity="0.7" strokeWidth="1" />
          <text x="98" y="266" fill="var(--neg-gold)" fontSize="10" fontFamily="monospace">
            TECA INMUNIZADA
          </text>
        </svg>
      </div>
    </div>
  );
}

export default function NegociosLandingClient({ config: rawConfig }) {
  const config = useMemo(() => migrateNegociosConfig(rawConfig), [rawConfig]);
  const { global, theme, animations, sections, hero, marqueeText, packagesSection, googleStepsSection, phoneDemo, testimonials, faqs, finalCta } = config;

  const isLight = theme.mode === 'light';
  const animEnabled = animations.enabled && animations.intensity !== 'off';
  const animFull = animEnabled && animations.intensity === 'full';

  const [demoTab, setDemoTab] = useState('tarjeta');
  const [demoCategory, setDemoCategory] = useState('Todos');
  const [stepsVisible, setStepsVisible] = useState(false);
  const stepsRef = useRef(null);

  // Cargar <model-viewer> solo si el dueño subió un modelo GLB
  useEffect(() => {
    if (hero.media?.type !== 'glb' || !hero.media?.url) return;
    if (typeof window === 'undefined' || customElements.get('model-viewer')) return;
    const script = document.createElement('script');
    script.type = 'module';
    script.src = 'https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js';
    document.head.appendChild(script);
  }, [hero.media?.type, hero.media?.url]);

  // Animación de la línea dorada al entrar en pantalla
  useEffect(() => {
    const el = stepsRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setStepsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStepsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const visiblePackages = (packagesSection?.packages || []).filter((p) => p.visible !== false);

  const validTestimonials = (testimonials || []).filter(
    (t) =>
      t.visible !== false &&
      t.quote?.trim() &&
      t.author?.trim() &&
      !hasPlaceholder(t.quote) &&
      !hasPlaceholder(t.author)
  );

  const validFaqs = (faqs || []).filter(
    (f) => f.q?.trim() && f.a?.trim() && !hasPlaceholder(f.q) && !hasPlaceholder(f.a)
  );

  const demoCategories = useMemo(() => {
    const cats = Array.from(new Set((phoneDemo?.menuItems || []).map((i) => i.category).filter(Boolean)));
    return ['Todos', ...cats];
  }, [phoneDemo?.menuItems]);

  const filteredDemoMenu = useMemo(() => {
    const items = phoneDemo?.menuItems || [];
    if (demoCategory === 'Todos') return items;
    return items.filter((i) => i.category === demoCategory);
  }, [phoneDemo?.menuItems, demoCategory]);

  const orderedSections = useMemo(
    () => [...(sections || [])].sort((a, b) => a.order - b.order).filter((s) => s.visible !== false),
    [sections]
  );

  const rootStyle = {
    '--neg-bg': theme.bg || (isLight ? '#f4f0e4' : '#0e100b'),
    '--neg-surface': theme.surface || (isLight ? '#ffffff' : '#161a10'),
    '--neg-text': theme.text || (isLight ? '#141710' : '#f3efe2'),
    '--neg-muted': theme.textMuted || (isLight ? '#555246' : '#a9a591'),
    '--neg-gold': theme.gold || '#e4b62e',
    '--neg-lima': theme.lima || '#c8ff2e',
    '--neg-wood': theme.wood || '#4a3320',
    '--neg-border': isLight ? 'rgba(20, 23, 16, 0.16)' : 'rgba(228, 182, 46, 0.22)',
    fontFamily: 'var(--font-negocios-body), system-ui, sans-serif',
    backgroundColor: 'var(--neg-bg)',
    color: 'var(--neg-text)',
  };

  const gridOpacity = Number.isFinite(theme.gridOpacity) ? theme.gridOpacity : 0.14;

  const handleWhatsAppClick = (label, href) => {
    try {
      trackWhatsAppClick(label, href);
    } catch {
      // No bloquear navegación
    }
  };

  const renderHeroMedia = () => {
    const media = hero.media || { type: 'svg' };
    if (media.type === 'glb' && media.url) {
      return (
        <div className="border border-[var(--neg-border)] bg-[var(--neg-surface)] p-3">
          <model-viewer
            src={media.url}
            poster={media.posterUrl || undefined}
            alt={media.alt || 'Modelo 3D de placa inteligente GCA'}
            auto-rotate
            camera-controls
            style={{ width: '100%', height: '340px', backgroundColor: 'transparent' }}
          />
        </div>
      );
    }
    if (media.type === 'video' && media.url) {
      return (
        <div className="border border-[var(--neg-border)] bg-[var(--neg-surface)] p-2">
          <video
            src={media.url}
            poster={media.posterUrl || undefined}
            controls
            playsInline
            preload="metadata"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      );
    }
    if (media.type === 'image' && media.url) {
      return (
        <div className="border border-[var(--neg-border)] bg-[var(--neg-surface)] p-2">
          <img
            src={media.url}
            alt={media.alt || 'Placa inteligente QR y NFC de GCA'}
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      );
    }
    return (
      <BlueprintPlateIllustration
        animateDraw={animEnabled && animations.plateDraw}
        animateNfc={animEnabled && animations.nfcWaves}
      />
    );
  };

  const renderSection = (sectionId) => {
    switch (sectionId) {
      case 'hero': {
        const primaryHref = resolveHref(hero.primaryCtaHref, global.whatsappNumber, global.whatsappBaseMessage);
        const isPrimaryExternal = primaryHref.startsWith('http');
        return (
          <section key="hero" className="relative px-5 pt-24 pb-16 sm:px-10 lg:pt-28 lg:pb-20">
            <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <span className="inline-flex items-center gap-2 border border-[var(--neg-border)] bg-[var(--neg-surface)] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--neg-gold)]">
                  <Store className="h-3.5 w-3.5" />
                  <span>{sanitizeDisplayText(hero.badge)}</span>
                </span>

                <h1
                  className="text-[clamp(2.6rem,6vw,4.75rem)] font-black uppercase leading-[0.95] tracking-tight"
                  style={{ fontFamily: 'var(--font-negocios-display), sans-serif' }}
                >
                  {sanitizeDisplayText(hero.title)}
                </h1>

                <p className="max-w-[65ch] text-base leading-relaxed text-[var(--neg-muted)] sm:text-lg">
                  {sanitizeDisplayText(hero.subtitle)}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <a
                    href={primaryHref}
                    target={isPrimaryExternal ? '_blank' : undefined}
                    rel={isPrimaryExternal ? 'noopener noreferrer' : undefined}
                    onClick={() => handleWhatsAppClick('negocios_hero_primary', primaryHref)}
                    className="inline-flex min-h-[46px] items-center gap-2 bg-[var(--neg-lima)] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#0e100b] transition hover:brightness-95"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{sanitizeDisplayText(hero.primaryCtaText)}</span>
                  </a>
                  <a
                    href={hero.secondaryCtaHref || '#paquetes'}
                    className="inline-flex min-h-[46px] items-center gap-2 border border-[var(--neg-border)] bg-[var(--neg-surface)] px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-[var(--neg-text)] transition hover:border-[var(--neg-gold)]"
                  >
                    <span>{sanitizeDisplayText(hero.secondaryCtaText)}</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>

                {Array.isArray(hero.trustItems) && hero.trustItems.length > 0 && (
                  <ul className="grid grid-cols-1 gap-2 border-t border-[var(--neg-border)] pt-5 text-xs text-[var(--neg-muted)] sm:grid-cols-3">
                    {hero.trustItems.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--neg-lima)]" />
                        <span>{sanitizeDisplayText(item)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="space-y-3 lg:col-span-5">
                {renderHeroMedia()}
                {hero.caption && (
                  <p className="text-center font-mono text-[11px] uppercase tracking-wider text-[var(--neg-muted)]">
                    {sanitizeDisplayText(hero.caption)}
                  </p>
                )}
              </div>
            </div>
          </section>
        );
      }

      case 'marquee': {
        const shouldAnimate = animEnabled && animations.marquee;
        const cleanMarquee = sanitizeDisplayText(marqueeText);
        if (!cleanMarquee) return null;
        return (
          <section
            key="marquee"
            aria-label="Beneficios principales"
            className="overflow-hidden border-y border-[var(--neg-border)] bg-[var(--neg-surface)] py-3"
          >
            <div className={`flex whitespace-nowrap text-xs font-mono uppercase tracking-[0.18em] text-[var(--neg-gold)] ${shouldAnimate ? 'neg-marquee' : 'justify-center px-5'}`}>
              <span className="mx-6">{cleanMarquee}</span>
              {shouldAnimate && (
                <>
                  <span className="mx-6" aria-hidden="true">• {cleanMarquee}</span>
                  <span className="mx-6" aria-hidden="true">• {cleanMarquee}</span>
                </>
              )}
            </div>
          </section>
        );
      }

      case 'packages': {
        if (visiblePackages.length === 0) return null;
        return (
          <section key="packages" id="paquetes" className="px-5 py-16 sm:px-10 lg:py-20">
            <div className="mx-auto max-w-6xl space-y-10">
              <div className="max-w-2xl space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--neg-gold)]">
                  {sanitizeDisplayText(packagesSection.eyebrow)}
                </p>
                <h2
                  className="text-[clamp(2rem,4vw,3.25rem)] font-black uppercase leading-none"
                  style={{ fontFamily: 'var(--font-negocios-display), sans-serif' }}
                >
                  {sanitizeDisplayText(packagesSection.title)}
                </h2>
                <p className="max-w-[65ch] text-sm text-[var(--neg-muted)] sm:text-base">
                  {sanitizeDisplayText(packagesSection.subtitle)}
                </p>
              </div>

              <div className="grid grid-cols-1 border border-[var(--neg-border)] lg:grid-cols-3">
                {visiblePackages.map((pkg, idx) => {
                  const formattedPrice = formatCOP(pkg.price);
                  const formattedMonthly = formatCOP(pkg.monthlyPrice);
                  const waUrl = buildWhatsAppUrl(global.whatsappNumber, pkg.whatsappMessage);
                  const isFeatured = Boolean(pkg.featured);

                  return (
                    <article
                      key={pkg.id || idx}
                      className={`flex flex-col justify-between border-b border-[var(--neg-border)] p-7 transition lg:border-b-0 lg:border-r last:border-b-0 lg:last:border-r-0 ${
                        isFeatured
                          ? 'relative z-10 bg-[var(--neg-lima)] text-[#0e100b] lg:-my-3 lg:py-10 shadow-2xl'
                          : 'bg-[var(--neg-surface)]/95'
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono text-[11px] font-bold uppercase tracking-widest ${
                              isFeatured ? 'text-[#0e100b]/75' : 'text-[var(--neg-gold)]'
                            }`}
                          >
                            0{idx + 1} · {pkg.billingUnit === 'mes' ? 'Mensualidad' : 'Pago único'}
                          </span>
                          {pkg.tag && (
                            <span
                              className={`px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                                isFeatured
                                  ? 'bg-[#0e100b] text-[var(--neg-lima)]'
                                  : 'border border-[var(--neg-border)] text-[var(--neg-gold)]'
                              }`}
                            >
                              {sanitizeDisplayText(pkg.tag)}
                            </span>
                          )}
                        </div>

                        {pkg.image && (
                          <img
                            src={pkg.image}
                            alt={pkg.imageAlt || pkg.name}
                            className="h-40 w-full object-cover border border-black/10"
                          />
                        )}

                        <h3
                          className="text-3xl font-black uppercase leading-none"
                          style={{ fontFamily: 'var(--font-negocios-display), sans-serif' }}
                        >
                          {sanitizeDisplayText(pkg.name)}
                        </h3>

                        <div className="border-y border-current/15 py-3">
                          <div className="text-3xl font-black tracking-tight">
                            {formattedPrice || 'Precio por confirmar'}
                            {pkg.billingUnit === 'mes' && formattedPrice && (
                              <span className="ml-1 text-sm font-normal opacity-75">/mes</span>
                            )}
                          </div>
                          {formattedMonthly && (
                            <p className="mt-1 text-xs opacity-80">
                              Opción mensual: {formattedMonthly}/mes
                            </p>
                          )}
                        </div>

                        <p className={`text-sm leading-relaxed ${isFeatured ? 'text-[#0e100b]/85' : 'text-[var(--neg-muted)]'}`}>
                          {sanitizeDisplayText(pkg.description)}
                        </p>

                        <ul className="space-y-2 pt-1 text-sm">
                          {(pkg.features || []).map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-2">
                              <Check className={`mt-0.5 h-4 w-4 shrink-0 ${isFeatured ? 'text-[#0e100b]' : 'text-[var(--neg-lima)]'}`} />
                              <span>{sanitizeDisplayText(feat)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-6">
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => handleWhatsAppClick(`negocios_pkg_${pkg.id}`, waUrl)}
                          className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider transition ${
                            isFeatured
                              ? 'bg-[#0e100b] text-[var(--neg-lima)] hover:opacity-90'
                              : 'border border-[var(--neg-gold)] bg-transparent text-[var(--neg-gold)] hover:bg-[var(--neg-gold)] hover:text-[#0e100b]'
                          }`}
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>{sanitizeDisplayText(pkg.ctaText, 'Pedir este paquete')}</span>
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        );
      }

      case 'googleSteps': {
        const steps = googleStepsSection?.steps || [];
        if (steps.length === 0) return null;
        const animateLine = animEnabled && animations.stepsLine;

        return (
          <section key="googleSteps" ref={stepsRef} className="border-t border-[var(--neg-border)] px-5 py-16 sm:px-10 lg:py-20">
            <div className="mx-auto max-w-6xl space-y-10">
              <div className="max-w-2xl space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--neg-gold)]">
                  {sanitizeDisplayText(googleStepsSection.eyebrow)}
                </p>
                <h2
                  className="text-[clamp(2rem,4vw,3.25rem)] font-black uppercase leading-none"
                  style={{ fontFamily: 'var(--font-negocios-display), sans-serif' }}
                >
                  {sanitizeDisplayText(googleStepsSection.title)}
                </h2>
                <p className="max-w-[65ch] text-sm text-[var(--neg-muted)] sm:text-base">
                  {sanitizeDisplayText(googleStepsSection.subtitle)}
                </p>
              </div>

              <div className="relative">
                {/* Línea dorada arquitectónica que se traza al entrar en pantalla */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute top-6 left-0 right-0 h-[2px] bg-[var(--neg-border)] overflow-hidden"
                >
                  <div
                    className="h-full bg-[var(--neg-gold)] transition-transform duration-1000 ease-out origin-left"
                    style={{
                      transform: !animateLine || stepsVisible ? 'scaleX(1)' : 'scaleX(0)',
                    }}
                  />
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                  {steps.map((step, idx) => (
                    <div
                      key={step.id || idx}
                      className="relative border border-[var(--neg-border)] bg-[var(--neg-surface)] p-6 pt-8"
                    >
                      <div className="mb-4 inline-flex h-10 w-10 items-center justify-center border border-[var(--neg-gold)] bg-[var(--neg-bg)] font-mono text-sm font-bold text-[var(--neg-gold)]">
                        {step.step || `0${idx + 1}`}
                      </div>
                      <h3 className="text-lg font-bold">{sanitizeDisplayText(step.title)}</h3>
                      <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[var(--neg-muted)]">
                        {sanitizeDisplayText(step.text)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        );
      }

      case 'phoneDemo': {
        return (
          <section key="phoneDemo" className="border-t border-[var(--neg-border)] bg-[var(--neg-surface)]/40 px-5 py-16 sm:px-10 lg:py-20">
            <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-6">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--neg-gold)]">
                  {sanitizeDisplayText(phoneDemo.eyebrow)}
                </p>
                <h2
                  className="text-[clamp(2rem,4vw,3.25rem)] font-black uppercase leading-none"
                  style={{ fontFamily: 'var(--font-negocios-display), sans-serif' }}
                >
                  {sanitizeDisplayText(phoneDemo.title)}
                </h2>
                <p className="max-w-[65ch] text-sm leading-relaxed text-[var(--neg-muted)] sm:text-base">
                  {sanitizeDisplayText(phoneDemo.subtitle)}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setDemoTab('tarjeta')}
                    className={`min-h-[42px] px-4 py-2 text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                      demoTab === 'tarjeta'
                        ? 'bg-[var(--neg-lima)] text-[#0e100b]'
                        : 'border border-[var(--neg-border)] bg-[var(--neg-surface)] text-[var(--neg-text)]'
                    }`}
                  >
                    Vista Tarjeta
                  </button>
                  <button
                    type="button"
                    onClick={() => setDemoTab('menu')}
                    className={`min-h-[42px] px-4 py-2 text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                      demoTab === 'menu'
                        ? 'bg-[var(--neg-lima)] text-[#0e100b]'
                        : 'border border-[var(--neg-border)] bg-[var(--neg-surface)] text-[var(--neg-text)]'
                    }`}
                  >
                    Vista Menú Digital
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="mx-auto max-w-[340px] border-2 border-[var(--neg-gold)]/50 bg-[#0e100b] p-4 text-[#f3efe2] shadow-2xl">
                  <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2 text-[11px] font-mono text-[#a9a591]">
                    <span className="inline-flex items-center gap-1">
                      <Smartphone className="h-3.5 w-3.5 text-[var(--neg-lima)]" />
                      Demo en vivo
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--neg-lima)]">
                      <QrCode className="h-3.5 w-3.5" /> NFC / QR
                    </span>
                  </div>

                  {demoTab === 'tarjeta' ? (
                    <div className="space-y-4 py-2">
                      <div>
                        <p className="text-[11px] font-mono uppercase text-[var(--neg-gold)]">
                          {sanitizeDisplayText(phoneDemo.businessType)}
                        </p>
                        <h3 className="text-xl font-bold text-white">
                          {sanitizeDisplayText(phoneDemo.businessName)}
                        </h3>
                        <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#a9a591]">
                          <Clock className="h-3.5 w-3.5 text-[var(--neg-lima)]" />
                          <span>{sanitizeDisplayText(phoneDemo.hours)}</span>
                        </p>
                      </div>

                      <div className="space-y-2">
                        {(phoneDemo.buttons || []).map((btn, bIdx) => (
                          <button
                            key={bIdx}
                            type="button"
                            onClick={() => {
                              if (btn.action === 'menu') setDemoTab('menu');
                            }}
                            className={`flex w-full items-center justify-between px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer ${
                              bIdx === 0
                                ? 'bg-[var(--neg-lima)] text-[#0e100b]'
                                : 'border border-white/15 bg-white/5 text-white hover:border-[var(--neg-gold)]'
                            }`}
                          >
                            <span>{sanitizeDisplayText(btn.label)}</span>
                            <MapPin className="h-3.5 w-3.5 opacity-75" />
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3 py-2">
                      <div className="flex flex-wrap gap-1.5">
                        {demoCategories.map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setDemoCategory(cat)}
                            className={`px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                              demoCategory === cat
                                ? 'bg-[var(--neg-gold)] text-[#0e100b]'
                                : 'bg-white/10 text-[#f3efe2]'
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>

                      <ul className="divide-y divide-white/10">
                        {filteredDemoMenu.map((item, mIdx) => (
                          <li key={item.id || mIdx} className="flex items-center justify-between gap-2 py-2.5 text-xs">
                            <div>
                              <p className={`font-semibold ${item.soldOut ? 'line-through opacity-50' : 'text-white'}`}>
                                {sanitizeDisplayText(item.name)}
                              </p>
                              <p className="text-[10px] text-[#a9a591]">{item.category}</p>
                            </div>
                            <div className="text-right">
                              {item.soldOut ? (
                                <span className="bg-red-500/20 px-2 py-0.5 text-[10px] font-bold uppercase text-red-300">
                                  Agotado
                                </span>
                              ) : (
                                <span className="font-mono font-bold text-[var(--neg-lima)]">
                                  {sanitizeDisplayText(item.price)}
                                </span>
                              )}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        );
      }

      case 'testimonials': {
        // Si no hay testimonios reales, ocultamos toda la sección
        if (validTestimonials.length === 0) return null;
        return (
          <section key="testimonials" className="border-t border-[var(--neg-border)] px-5 py-16 sm:px-10 lg:py-20">
            <div className="mx-auto max-w-6xl space-y-8">
              <div className="max-w-2xl space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--neg-gold)]">
                  Negocios reales en Colombia
                </p>
                <h2
                  className="text-[clamp(2rem,4vw,3.25rem)] font-black uppercase leading-none"
                  style={{ fontFamily: 'var(--font-negocios-display), sans-serif' }}
                >
                  Lo que dicen quienes ya lo usan
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {validTestimonials.map((t, idx) => (
                  <article key={t.id || idx} className="flex flex-col justify-between border border-[var(--neg-border)] bg-[var(--neg-surface)] p-6 space-y-4">
                    {t.videoUrl ? (
                      <video
                        src={t.videoUrl}
                        controls
                        playsInline
                        preload="metadata"
                        className="aspect-video w-full object-cover"
                      />
                    ) : t.photoUrl ? (
                      <img
                        src={t.photoUrl}
                        alt={t.photoAlt || `${t.author} - ${t.business}`}
                        className="aspect-video w-full object-cover"
                      />
                    ) : null}
                    <blockquote className="text-sm leading-relaxed text-[var(--neg-text)]">
                      “{sanitizeDisplayText(t.quote)}”
                    </blockquote>
                    <footer className="border-t border-[var(--neg-border)] pt-3">
                      <p className="text-sm font-bold">{sanitizeDisplayText(t.author)}</p>
                      {t.business && (
                        <p className="text-xs text-[var(--neg-muted)]">{sanitizeDisplayText(t.business)}</p>
                      )}
                    </footer>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      }

      case 'faq': {
        if (validFaqs.length === 0) return null;
        return (
          <section key="faq" className="border-t border-[var(--neg-border)] px-5 py-16 sm:px-10 lg:py-20">
            <div className="mx-auto max-w-4xl space-y-8">
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--neg-gold)]">
                  Preguntas frecuentes
                </p>
                <h2
                  className="text-[clamp(2rem,4vw,3.25rem)] font-black uppercase leading-none"
                  style={{ fontFamily: 'var(--font-negocios-display), sans-serif' }}
                >
                  Resolvemos tus dudas sin rodeos
                </h2>
              </div>

              <div className="divide-y divide-[var(--neg-border)] border border-[var(--neg-border)] bg-[var(--neg-surface)]">
                {validFaqs.map((faq, idx) => (
                  <details key={faq.id || idx} className="group p-5" open={idx === 0}>
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold">
                      <span>{sanitizeDisplayText(faq.q)}</span>
                      <ChevronDown className="h-5 w-5 shrink-0 text-[var(--neg-gold)] transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 max-w-[75ch] text-sm leading-relaxed text-[var(--neg-muted)]">
                      {sanitizeDisplayText(faq.a)}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        );
      }

      case 'finalCta': {
        const waUrl = buildWhatsAppUrl(global.whatsappNumber, finalCta.whatsappMessage);
        return (
          <section key="finalCta" className="border-t border-[var(--neg-border)] px-5 py-16 sm:px-10 lg:py-20">
            <div className="mx-auto max-w-5xl border border-[var(--neg-gold)] bg-[var(--neg-surface)] p-8 text-center sm:p-12 space-y-5">
              <Sparkles className="mx-auto h-7 w-7 text-[var(--neg-lima)]" />
              <h2
                className="mx-auto max-w-2xl text-[clamp(2rem,4.5vw,3.5rem)] font-black uppercase leading-none"
                style={{ fontFamily: 'var(--font-negocios-display), sans-serif' }}
              >
                {sanitizeDisplayText(finalCta.title)}
              </h2>
              <p className="mx-auto max-w-[60ch] text-sm text-[var(--neg-muted)] sm:text-base">
                {sanitizeDisplayText(finalCta.subtitle)}
              </p>
              <div className="pt-2">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleWhatsAppClick('negocios_final_cta', waUrl)}
                  className="inline-flex min-h-[48px] items-center gap-2 bg-[var(--neg-lima)] px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-[#0e100b] transition hover:brightness-95"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{sanitizeDisplayText(finalCta.buttonText)}</span>
                </a>
              </div>
            </div>
          </section>
        );
      }

      default:
        return null;
    }
  };

  const floatingWaUrl = buildWhatsAppUrl(global.whatsappNumber, global.whatsappBaseMessage);

  return (
    <div style={rootStyle} className="relative min-h-screen overflow-x-clip">
      {/* Cuadrícula de plano arquitectónico */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          opacity: gridOpacity,
          backgroundImage: `linear-gradient(to right, var(--neg-gold) 1px, transparent 1px), linear-gradient(to bottom, var(--neg-gold) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />

      <style jsx>{`
        .neg-plate-draw {
          stroke-dasharray: 900;
          stroke-dashoffset: 900;
          animation: negDraw 1.4s ease-out forwards;
        }
        .neg-nfc-waves circle {
          animation: negPulse 2.6s ease-in-out infinite;
          transform-origin: center;
        }
        .neg-marquee {
          animation: negMarquee ${animFull ? '18s' : '32s'} linear infinite;
        }
        .neg-marquee:hover {
          animation-play-state: paused;
        }
        @keyframes negDraw {
          to {
            stroke-dashoffset: 0;
          }
        }
        @keyframes negPulse {
          0%, 100% {
            opacity: 0.35;
          }
          50% {
            opacity: 0.95;
          }
        }
        @keyframes negMarquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .neg-plate-draw,
          .neg-nfc-waves circle,
          .neg-marquee {
            animation: none !important;
            stroke-dashoffset: 0 !important;
          }
        }
      `}</style>

      <main className="relative z-10">
        {orderedSections.map((sec) => renderSection(sec.id))}

        {/* Pie legal compacto */}
        <footer className="border-t border-[var(--neg-border)] px-5 py-8 sm:px-10">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 text-xs text-[var(--neg-muted)] sm:flex-row sm:items-center">
            <div>
              <p className="font-semibold text-[var(--neg-text)]">
                {sanitizeDisplayText(global.brandName)} · {sanitizeDisplayText(global.companyName)} (NIT {sanitizeDisplayText(global.nit)})
              </p>
              <p className="mt-1">{sanitizeDisplayText(global.legalText)}</p>
            </div>
            <nav aria-label="Enlaces legales y de tienda" className="flex flex-wrap gap-4">
              {(global.footerLinks || []).map((link, idx) => (
                <Link key={idx} href={link.href || '/'} className="hover:text-[var(--neg-gold)] underline-offset-4 hover:underline">
                  {sanitizeDisplayText(link.label)}
                </Link>
              ))}
            </nav>
          </div>
        </footer>
      </main>

      {/* Botón flotante de WhatsApp en móvil */}
      <a
        href={floatingWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp"
        onClick={() => handleWhatsAppClick('negocios_mobile_fab', floatingWaUrl)}
        className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 bg-[var(--neg-lima)] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#0e100b] shadow-xl sm:hidden"
      >
        <MessageCircle className="h-4 w-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
