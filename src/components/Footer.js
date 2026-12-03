import Link from 'next/link';
import Image from 'next/image';
import { Lock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { ArchNorthIcon, ArchCompassIcon, ArchScaleBar } from './gca/ArchSymbols';

const DEFAULT_EXPLORE_LINKS = [
  { href: '/negocios', label: 'Para Negocios' },
  { href: '/Umma_Arquitecta/', label: 'Umma Arquitecta' },
  { href: '/proyectos', label: 'Proyectos' },
  { href: '/shop', label: 'Tienda Phygital' },
  { href: '/catalogos', label: 'Catálogos' },
  { href: '/blog', label: 'Artículos' },
];

const DEFAULT_LEGAL_LINKS = [
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/contacto', label: 'Contacto & WhatsApp' },
  { href: '/terminos-de-servicio', label: 'Términos y Envíos' },
  { href: '/habeas-data', label: 'Habeas Data' },
];

function safeText(val, fallback) {
  return typeof val === 'string' && val.trim().length > 0 ? val.trim() : fallback;
}

function safeHref(val, fallback) {
  if (typeof val !== 'string') return fallback;
  const t = val.trim();
  if (t.startsWith('/') || t.startsWith('#') || t.startsWith('https://') || t.startsWith('http://') || t.startsWith('mailto:') || t.startsWith('tel:')) {
    return t;
  }
  return fallback;
}

export default function Footer({ footerConfig = {} }) {
  if (footerConfig?.visibleWeb === false) return null;
  const year = new Date().getFullYear();

  const brandTitle = safeText(footerConfig?.brandTitle, 'LA GRAN COLINA ARQUITECTOS');
  const brandDescription = safeText(
    footerConfig?.brandDescription,
    'Estudio de arquitectura de autor y tienda phygital en Colombia. Hardware inteligente NFC/QR, menús digitales, planos, plantillas y software.'
  );
  const paymentBadgeText = safeText(footerConfig?.paymentBadgeText, 'Pagos seguros Bold (COP)');
  const legalEntity = safeText(
    footerConfig?.legalEntity || footerConfig?.legalName,
    'APONTE S.A.S. · NIT 1001204714-1'
  );
  const email = safeText(footerConfig?.email, 'GCA@lagrancolinaarquitectos.com');
  const whatsappDisplay = safeText(
    footerConfig?.whatsappDisplay || footerConfig?.phone,
    '+57 302 769 7935'
  );
  const whatsappHref = safeHref(footerConfig?.whatsappHref, 'https://wa.me/573027697935');
  const city = safeText(footerConfig?.city, 'Bogotá D.C., Colombia');
  const copyrightText = safeText(
    footerConfig?.copyrightText || footerConfig?.copyright,
    'La Gran Colina Arquitectos — APONTE S.A.S. · Todos los derechos reservados.'
  );
  const scaleBarLabel = safeText(footerConfig?.scaleBarLabel, 'BOGOTÁ D.C. · PRECIOS EN COP');

  const exploreLinks =
    Array.isArray(footerConfig?.exploreLinks) && footerConfig.exploreLinks.length > 0
      ? footerConfig.exploreLinks
          .filter((l) => l && typeof l.label === 'string' && typeof l.href === 'string' && l.visible !== false)
          .map((l) => ({ href: safeHref(l.href, '/'), label: safeText(l.label, 'Enlace') }))
      : DEFAULT_EXPLORE_LINKS;

  const legalLinks =
    Array.isArray(footerConfig?.legalLinks) && footerConfig.legalLinks.length > 0
      ? footerConfig.legalLinks
          .filter((l) => l && typeof l.label === 'string' && typeof l.href === 'string' && l.visible !== false)
          .map((l) => ({ href: safeHref(l.href, '/'), label: safeText(l.label, 'Enlace') }))
      : DEFAULT_LEGAL_LINKS;

  return (
    <footer
      style={{
        backgroundColor: 'var(--moss)',
        borderColor: 'var(--glass-border)',
        color: 'var(--text-primary)',
      }}
      className="border-t px-5 pt-16 pb-12 sm:px-10"
    >
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/brand/gca-logo-horizontal.png"
                alt="Logo oficial GCA"
                width={130}
                height={42}
                className="h-10 w-auto object-contain"
              />
              <span className="gca-font-display text-xl text-[var(--text-primary)]">
                {brandTitle}
              </span>
            </div>
            <p className="max-w-md text-sm text-[var(--text-secondary)]">
              {brandDescription}
            </p>
            <div className="flex flex-wrap gap-3 pt-2 text-xs text-[var(--text-secondary)]">
              <span
                style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--glass-border)' }}
                className="inline-flex items-center gap-1.5 rounded-none border px-3 py-1.5"
              >
                <Lock className="h-3.5 w-3.5 text-[var(--status-ok)]" />
                {paymentBadgeText}
              </span>
              <span
                style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--glass-border)' }}
                className="inline-flex items-center gap-1.5 rounded-none border-2 px-3 py-1.5 font-mono"
              >
                <ArchCompassIcon className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                {legalEntity}
              </span>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--accent-gold)] mb-4">
                Explorar
              </h3>
              <ul className="space-y-2.5 text-[var(--text-secondary)]">
                {exploreLinks.map((item) => (
                  <li key={`${item.href}-${item.label}`}>
                    <Link href={item.href} className="hover:text-[var(--text-primary)]">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--accent-gold)] mb-4">
                Firma & Legal
              </h3>
              <ul className="space-y-2.5 text-[var(--text-secondary)]">
                {legalLinks.map((item) => (
                  <li key={`${item.href}-${item.label}`}>
                    <Link href={item.href} className="hover:text-[var(--text-primary)]">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--accent-gold)] mb-4">
                Contacto
              </h3>
              <ul className="space-y-2.5 text-[var(--text-secondary)]">
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-[var(--text-primary)]"
                  >
                    <MessageCircle className="h-4 w-4 text-[var(--lima)] shrink-0" />
                    <span>{whatsappDisplay}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-4 w-4 text-[var(--accent-gold)] shrink-0" />
                  <a
                    href={`mailto:${email}`}
                    className="break-all sm:break-normal hover:text-[var(--text-primary)]"
                  >
                    {email}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[var(--accent-gold)] shrink-0" />
                  <span>{city}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          style={{ borderColor: 'var(--glass-border)' }}
          className="flex flex-col gap-3 border-t-2 pt-6 font-mono text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="inline-flex items-center gap-2">
            <ArchNorthIcon className="h-4 w-4 text-[var(--accent-gold)]" />
            <span>© {year} {copyrightText}</span>
          </p>
          <ArchScaleBar label={scaleBarLabel} />
        </div>
      </div>
    </footer>
  );
}
