import { Big_Shoulders, Archivo } from 'next/font/google';
import { fetchCMSPage } from '../../utils/firebase';
import { hasPlaceholder, migrateNegociosConfig } from '../../utils/negocios-schema';
import NegociosLandingClient from '../../components/gca/NegociosLandingClient';

export const revalidate = 60;

const bigShoulders = Big_Shoulders({
  subsets: ['latin', 'latin-ext'],
  weight: ['700', '800', '900'],
  variable: '--font-negocios-display',
  display: 'swap',
});

const archivo = Archivo({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-negocios-body',
  display: 'swap',
});

async function loadNegociosConfig() {
  try {
    const res = await fetchCMSPage('negocios');
    const blocks = Array.isArray(res?.blocks) ? res.blocks : [];
    const mainBlock = blocks.find((b) => b.type === 'negocios_landing')?.content;
    if (mainBlock && typeof mainBlock === 'object') {
      return migrateNegociosConfig(mainBlock);
    }
  } catch {
    // Fallback al esquema migrado por defecto
  }
  return migrateNegociosConfig(null);
}

export async function generateMetadata() {
  const config = await loadNegociosConfig();
  const seo = config.seo;
  const ogImage = seo.ogImage || '/brand/umma-logo-gradient.jpg';

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: 'https://lagrancolinaarquitectos.com/negocios',
    },
    openGraph: {
      type: 'website',
      locale: 'es_CO',
      url: 'https://lagrancolinaarquitectos.com/negocios',
      title: seo.title,
      description: seo.description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: seo.ogImageAlt || seo.title,
        },
      ],
    },
  };
}

function parseNumericPrice(raw) {
  const cleaned = String(raw ?? '').replace(/[^0-9.]/g, '');
  const num = Number(cleaned);
  return cleaned && Number.isFinite(num) && num > 0 ? num : null;
}

export default async function NegociosPage() {
  const config = await loadNegociosConfig();

  const validFaqs = (config.faqs || []).filter(
    (f) => f.q?.trim() && f.a?.trim() && !hasPlaceholder(f.q) && !hasPlaceholder(f.a)
  );

  const visiblePricedPackages = (config.packagesSection?.packages || []).filter(
    (p) => p.visible !== false && parseNumericPrice(p.price) !== null
  );

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: config.global.brandName,
    legalName: config.global.companyName,
    url: 'https://lagrancolinaarquitectos.com/negocios',
    telephone: `+${String(config.global.whatsappNumber || '573027697935').replace(/\D/g, '')}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bogotá',
      addressCountry: 'CO',
    },
    ...(visiblePricedPackages.length > 0
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: config.packagesSection.title,
            itemListElement: visiblePricedPackages.map((pkg) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Product',
                name: pkg.name,
                description: pkg.description,
              },
              price: parseNumericPrice(pkg.price),
              priceCurrency: config.global.currency || 'COP',
              availability: 'https://schema.org/InStock',
            })),
          },
        }
      : {}),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: validFaqs.map((f) => ({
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
    <div className={`${bigShoulders.variable} ${archivo.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      {validFaqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <NegociosLandingClient config={config} />
    </div>
  );
}
