import { Anton, Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Providers from "../components/Providers";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CartDrawer from "../components/CartDrawer";
import Analytics from "../components/Analytics";
import CookieBanner from "../components/gca/CookieBanner";
import MaintenancePage from "../components/MaintenancePage";
import { fetchCMSPage } from "../utils/firebase";
import { cache } from "react";

const getCachedGlobalCMS = cache(() => fetchCMSPage('global'));

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-jakarta",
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
    "placas NFC QR Colombia",
    "menús digitales",
    "arquitectura tropical Colombia",
    "planos arquitectónicos",
  ],
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "https://lagrancolinaarquitectos.com",
    siteName: "La Gran Colina Arquitectos — GCA Phygital",
    title: "La Gran Colina Arquitectos — GCA Phygital",
    description:
      "Portafolio arquitectónico y tienda phygital: hardware NFC/QR, menús digitales, software y planos en Colombia.",
  },
  twitter: {
    card: "summary_large_image",
    title: "La Gran Colina Arquitectos — GCA Phygital",
    description:
      "Portafolio arquitectónico y tienda phygital en Colombia.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: [
      { url: '/icon.png', sizes: '512x512', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "La Gran Colina Arquitectos — GCA Phygital",
  "legalName": "APONTE S.A.S.",
  "taxID": "100120471-4",
  "url": "https://lagrancolinaarquitectos.com",
  "logo": "https://lagrancolinaarquitectos.com/icon.png",
  "description":
    "Firma de arquitectura contemporánea y estudio phygital en Colombia. Proyectos arquitectónicos, placas inteligentes NFC/QR, menús digitales y productos digitales.",
  "email": "contacto@lagrancolinaarquitectos.com",
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "availableLanguage": "Spanish",
    "email": "contacto@lagrancolinaarquitectos.com"
  },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Bogotá D.C.",
    "addressCountry": "CO"
  }
};

export default async function RootLayout({ children }) {
  const globalConfig = await getCachedGlobalCMS();
  const blocks = globalConfig?.blocks || [];

  const maintenanceBlock = blocks.find(b => b.type === 'maintenance')?.content || {};
  const inMaintenance = maintenanceBlock.active || false;

  const headerBlock = blocks.find(b => b.type === 'header_config')?.content || {};
  const footerBlock = blocks.find(b => b.type === 'footer_config')?.content || {};

  return (
    <html
      lang="es-CO"
      className={`${anton.variable} ${spaceGrotesk.variable} ${plusJakarta.variable} h-full scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--blanco)] antialiased">
        <Analytics />
        {inMaintenance ? (
          <MaintenancePage customMessage={maintenanceBlock.message} />
        ) : (
          <Providers>
            <div
              aria-hidden="true"
              className="gca-scroll-progress fixed top-0 left-0 right-0 z-50 h-1 bg-[var(--lima)]"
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
