import UmmaHubClient from '../../components/umma/UmmaHubClient';
import { fetchCMSPage } from '../../utils/cms-server-reader';
import { fetchUmmaLicensePlans } from '../../utils/umma-plans';
import { unstable_noStore as noStore } from 'next/cache';

export const revalidate = 60;

const SITE = 'https://lagrancolinaarquitectos.com';
const URL_PRODUCT = `${SITE}/umma-studio/`;

export const metadata = {
  title: 'UMMA STUDIO — Diseño generativo con IA para Fusion y Blender',
  description:
    'UMMA STUDIO (GCA): software de diseño generativo con asistencia de IA que se conecta a Autodesk Fusion y Blender 4.2 LTS para crear modelos paramétricos editables en milímetros, validados antes de ejecutarse.',
  alternates: { canonical: URL_PRODUCT },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: URL_PRODUCT,
    title: 'UMMA STUDIO — Diseño generativo con IA',
    description:
      'Software de diseño generativo con IA de Gran Colina Arquitectos. Conectores para Autodesk Fusion y Blender 4.2 LTS, modo local sin tokens y exportación multi-formato.',
    images: [{ url: '/brand/umma-logo-gradient.jpg', width: 1200, height: 630, alt: 'UMMA STUDIO — Gran Colina Arquitectos' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UMMA STUDIO — Diseño generativo con IA',
    description: 'Diseño generativo con IA para Fusion y Blender, modelos paramétricos editables en mm.',
    images: ['/brand/umma-logo-gradient.jpg'],
  },
};

function buildSoftwareSchema(plans) {
  const offers = (plans || []).map((p) => ({
    '@type': 'Offer',
    sku: p.sku,
    name: p.name,
    priceCurrency: 'COP',
    price: String(p.discountPrice || p.price),
    availability: p.availability?.isAvailable ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    url: `${URL_PRODUCT}#planes`,
  }));
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'UMMA STUDIO',
    applicationCategory: 'DesignApplication',
    operatingSystem: 'Windows 10, Windows 11',
    publisher: { '@type': 'Organization', name: 'APONTE S.A.S. — La Gran Colina Arquitectos' },
    ...(offers.length ? { offers } : {}),
  };
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name: 'UMMA STUDIO', item: URL_PRODUCT },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Qué necesito para usar UMMA STUDIO?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Windows 10 u 11 (x64), y Autodesk Fusion o Blender 4.2 LTS con el conector de UMMA. Para IA remota se requiere clave API propia (BYOK); el modo local no consume tokens. Los créditos GCA están en desarrollo.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Puedo trabajar sin gastar tokens?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí. El modo local y la edición directa de parámetros en mm no consumen tokens de IA.',
      },
    },
  ],
};

export default async function UmmaStudioProductPage({ searchParams }) {
  const sp = await searchParams;
  const previewToken = typeof sp?.preview === 'string' ? sp.preview : null;
  if (previewToken) {
    noStore();
  }

  const licensePlans = await fetchUmmaLicensePlans();
  const softwareSchema = buildSoftwareSchema(licensePlans.plans);

  let cmsData = {};
  let isPreview = false;
  try {
    const res = await fetchCMSPage('umma_arquitecta', { previewToken });
    isPreview = Boolean(res?.isPreview);
    const blocks = Array.isArray(res?.blocks) ? res.blocks : [];
    const mainBlock = blocks.find((b) => b.type === 'umma_hub')?.content;
    if (mainBlock && typeof mainBlock === 'object') {
      cmsData = mainBlock;
    }
  } catch {
    cmsData = {};
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      {isPreview && (
        <div
          role="status"
          data-testid="cms-preview-banner"
          className="fixed bottom-4 left-4 z-50 border-2 border-[#C8FF2E] bg-[#070908] px-4 py-2 font-mono text-xs font-bold text-[#C8FF2E] shadow-lg"
        >
          VISTA PREVIA DE BORRADOR (NO PUBLICADO)
        </div>
      )}
      <UmmaHubClient cmsData={cmsData} licensePlans={licensePlans} />
    </>
  );
}
