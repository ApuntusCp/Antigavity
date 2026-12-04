import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Providers from "../components/Providers";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ArchitecturalCursorClick from "../components/gca/ArchitecturalCursorClick";
import CartDrawer from "../components/CartDrawer";
import Analytics from "../components/Analytics";
import CookieBanner from "../components/gca/CookieBanner";
import MaintenancePage from "../components/MaintenancePage";
import { getPublishedContent } from "../utils/cms-server-reader";
import { cache } from "react";

const getCachedGlobalCMS = cache(() => getPublishedContent('global'));
const getCachedHomeCMS = cache(() => getPublishedContent('home'));

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500", "700"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL('https://lagrancolinaarquitectos.com'),
  title: {
    default: "La Gran Colina Arquitectos — GCA Phygital | Portafolio y Tienda",
    template: "%s | La Gran Colina Arquitectos",
  },
  description:
    "Estudio de arquitectura de autor y tienda phygital en Colombia: placas inteligentes NFC/QR en madera y acrílico, menús digitales, planos, plantillas y software.",
  keywords: [
    "La Gran Colina Arquitectos",
    "GCA Phygital",
    "UMMA STUDIO",
    "placas NFC QR Colombia",
    "menús digitales",
    "arquitectura tropical Colombia",
  ],
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "https://lagrancolinaarquitectos.com",
    siteName: "La Gran Colina Arquitectos — GCA Phygital",
    title: "La Gran Colina Arquitectos — GCA Phygital",
    description:
      "Portafolio arquitectónico y tienda phygital: hardware NFC/QR, menús digitales, software y planos en Colombia.",
    images: [
      {
        url: "/brand/umma-logo-gradient.jpg",
        width: 1200,
        height: 630,
        alt: "La Gran Colina Arquitectos — GCA Phygital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "La Gran Colina Arquitectos — GCA Phygital",
    description: "Portafolio arquitectónico y tienda phygital en Colombia.",
    images: ["/brand/umma-logo-gradient.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: [
      { url: '/brand/gca-logo-horizontal.png', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [{ url: '/brand/umma-logo-gradient.jpg', sizes: '180x180', type: 'image/jpeg' }],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "name": "La Gran Colina Arquitectos — GCA Phygital",
  "legalName": "APONTE S.A.S.",
  "taxID": "1001204714-1",
  "url": "https://lagrancolinaarquitectos.com",
  "logo": "https://lagrancolinaarquitectos.com/brand/gca-logo-horizontal.png",
  "image": "https://lagrancolinaarquitectos.com/brand/umma-logo-gradient.jpg",
  "description":
    "Soluciones digitales y tarjetas QR/NFC para negocios en Bogotá, menús digitales, visibilidad en Google y facturación electrónica con Soluciones Colina. Arquitectura y tienda en Colombia.",
  "email": "GCA@lagrancolinaarquitectos.com",
  "telephone": "+57 302 769 7935",
  "priceRange": "$$",
  "areaServed": "Bogotá D.C., Colombia",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Bogotá D.C.",
    "addressRegion": "Cundinamarca",
    "addressCountry": "CO"
  }
};

export default async function RootLayout({ children }) {
  const [globalConfig, homeConfig] = await Promise.all([
    getCachedGlobalCMS().catch(() => null),
    getCachedHomeCMS().catch(() => null),
  ]);
  const blocks = globalConfig?.blocks || [];
  const homeBlocks = Array.isArray(homeConfig?.blocks) ? homeConfig.blocks : [];
  const homeHeader = homeBlocks.find((b) => b.type === 'home_hero')?.content?.blocks?.header || {};
  const homeFooter = homeBlocks.find((b) => b.type === 'home_hero')?.content?.blocks?.footer || {};

  const maintenanceBlock = blocks.find(b => b.type === 'maintenance')?.content || {};
  const inMaintenance = maintenanceBlock.active || false;

  const headerBlock = { ...(blocks.find(b => b.type === 'header_config')?.content || {}), ...homeHeader };
  const footerBlock = { ...(blocks.find(b => b.type === 'footer_config')?.content || {}), ...homeFooter };
  const designTokens = blocks.find(b => b.type === 'design_tokens')?.content || null;
  const contentVersionMeta = homeConfig
    ? `v${homeConfig.cmsVersion || 1}|${homeConfig.publishedAt || 'default'}|${homeConfig.contentHash || 'init'}`
    : 'v0|default|fallback';

  const customTokensCss = designTokens
    ? (() => {
        const d = designTokens.dark || {};
        const l = designTokens.light || {};
        const radius = Number.isFinite(Number(designTokens.radiusPx)) ? `${Number(designTokens.radiusPx)}px` : null;
        const darkVars = [
          d.bgBase ? `--bg-base:${d.bgBase};` : '',
          d.surface ? `--moss:${d.surface};--glass-surface:${d.surface};` : '',
          d.surfaceAlt ? `--canopy:${d.surfaceAlt};` : '',
          d.textPrimary ? `--text-primary:${d.textPrimary};` : '',
          d.textSecondary ? `--text-secondary:${d.textSecondary};` : '',
          d.accentPrimary ? `--accent-gold:${d.accentPrimary};` : '',
          d.accentSecondary ? `--lima:${d.accentSecondary};` : '',
          radius !== null ? `--radius-card:${radius};` : '',
        ].join('');
        const lightVars = [
          l.bgBase ? `--bg-base:${l.bgBase};` : '',
          l.surface ? `--moss:${l.surface};--glass-surface:${l.surface};` : '',
          l.surfaceAlt ? `--canopy:${l.surfaceAlt};` : '',
          l.textPrimary ? `--text-primary:${l.textPrimary};` : '',
          l.textSecondary ? `--text-secondary:${l.textSecondary};` : '',
          l.accentPrimary ? `--accent-gold:${l.accentPrimary};` : '',
          l.accentSecondary ? `--lima:${l.accentSecondary};` : '',
        ].join('');
        return `:root{${darkVars}}[data-theme="light"]{${lightVars}}`;
      })()
    : '';

  return (
    <html
      lang="es-CO"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="gca-content-version" content={contentVersionMeta} />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('gca_theme');var l=window.matchMedia('(prefers-color-scheme: light)').matches;if((s==='light')||(!s&&l)){document.documentElement.setAttribute('data-theme','light');}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {customTokensCss && (
          <style id="gca-cms-design-tokens" dangerouslySetInnerHTML={{ __html: customTokensCss }} />
        )}
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-base)] text-[var(--text-primary)] antialiased">
        <ArchitecturalCursorClick />
        <Analytics />
        {inMaintenance ? (
          <MaintenancePage customMessage={maintenanceBlock.message} />
        ) : (
          <Providers>
            <div
              aria-hidden="true"
              className="gca-scroll-progress fixed top-0 left-0 right-0 z-50 h-1 bg-[var(--accent-gold)]"
            />
            <Header headerConfig={headerBlock} />
            <main className="flex-grow">{children}</main>
            <CartDrawer />
            <CookieBanner />
            <Footer footerConfig={footerBlock} />
          </Providers>
        )}
      </body>
    </html>
  );
}
