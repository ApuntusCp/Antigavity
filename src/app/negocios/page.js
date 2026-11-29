import { fetchCMSPage } from '../../utils/firebase';
import { DEFAULT_NEGOCIOS_CONTENT } from '../../utils/negocios-defaults';
import NegociosLandingClient from '../../components/gca/NegociosLandingClient';

export const revalidate = 60;

export const metadata = {
  title: 'Soluciones para Negocios y Tiendas en Bogotá',
  description:
    'Vitrina QR, menús y catálogos digitales, visibilidad en Google y cobro con facturación electrónica DIAN (Soluciones Colina) para tiendas y pequeños negocios.',
  alternates: {
    canonical: 'https://lagrancolinaarquitectos.com/negocios',
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: 'https://lagrancolinaarquitectos.com/negocios',
    title: 'Que tus clientes te encuentren, vean tu carta y te paguen desde el celular',
    description:
      'Tarjetas QR/NFC, menú digital, perfil en Google y caja con facturación electrónica para negocios de Bogotá.',
    images: [
      {
        url: '/brand/umma-logo-gradient.jpg',
        width: 1200,
        height: 630,
        alt: 'La Gran Colina Arquitectos — Soluciones para Negocios',
      },
    ],
  },
};

export default async function NegociosPage() {
  let cmsContent = null;
  try {
    const res = await fetchCMSPage('negocios');
    const blocks = Array.isArray(res?.blocks) ? res.blocks : [];
    const mainBlock = blocks.find((b) => b.type === 'negocios_landing')?.content;
    if (mainBlock && typeof mainBlock === 'object') {
      cmsContent = mainBlock;
    }
  } catch {
    cmsContent = null;
  }

  const faqs = Array.isArray(cmsContent?.faqs) && cmsContent.faqs.length > 0
    ? cmsContent.faqs
    : DEFAULT_NEGOCIOS_CONTENT.faqs;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://lagrancolinaarquitectos.com/' },
      { '@type': 'ListItem', position: 2, name: 'Para Negocios', item: 'https://lagrancolinaarquitectos.com/negocios' },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <NegociosLandingClient cmsContent={cmsContent} />
    </>
  );
}
