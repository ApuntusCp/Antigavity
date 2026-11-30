import UmmaHubClient from '../../components/umma/UmmaHubClient';
import { fetchCMSPage } from '../../utils/cms-server-reader';
import { unstable_noStore as noStore } from 'next/cache';

export const revalidate = 60;

export const metadata = {
  title: 'Umma Arquitecta — Extensión con IA para Blender y Autodesk Fusion',
  description:
    'Hub oficial de Umma Arquitecta (GCA): genera modelos paramétricos precisos y editables en milímetros con chat de IA y scripts Python validados por AST para Blender 4.2 LTS y Autodesk Fusion.',
  alternates: {
    canonical: 'https://lagrancolinaarquitectos.com/Umma_Arquitecta/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: 'https://lagrancolinaarquitectos.com/Umma_Arquitecta/',
    title: 'Umma Arquitecta — Habla. Umma Modela.',
    description:
      'Extensión con IA para Autodesk Fusion y Blender 4.2 LTS. Modelos paramétricos editables en mm, Editor 3D a 0 tokens, validación AST y exportación multi-formato.',
    images: [
      {
        url: '/brand/umma-logo-gradient.jpg',
        width: 1200,
        height: 630,
        alt: 'Umma Arquitecta — Gran Colina Arquitectos',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Umma Arquitecta — Extensión IA para Fusion y Blender',
    description: 'Modelos paramétricos precisos y editables en mm con validación AST.',
    images: ['/brand/umma-logo-gradient.jpg'],
  },
};

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Umma Arquitecta (GCA)',
  applicationCategory: 'DesignApplication',
  operatingSystem: 'Windows 10, Windows 11',
  softwareVersion: '1.0.0',
  publisher: {
    '@type': 'Organization',
    name: 'APONTE S.A.S. — La Gran Colina Arquitectos',
  },
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'COP',
    availability: 'https://schema.org/InStock',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://lagrancolinaarquitectos.com/' },
    { '@type': 'ListItem', position: 2, name: 'Umma Arquitecta', item: 'https://lagrancolinaarquitectos.com/Umma_Arquitecta/' },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Qué necesito para usar Umma Arquitecta?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Windows 10 u 11 (x64) con Blender 4.2 LTS o Autodesk Fusion vigente. Para modo remoto requiere API Key propia (BYOK) o créditos activos.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Puedo trabajar sin internet o sin gastar tokens?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí. El modo Local, el Editor 3D con parámetros en mm (0 tokens), la Biblioteca y Exportar funcionan localmente.',
      },
    },
  ],
};

export default async function UmmaArquitectaPage({ searchParams }) {
  const sp = await searchParams;
  const previewToken = typeof sp?.preview === 'string' ? sp.preview : null;
  if (previewToken) {
    noStore();
  }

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
      <UmmaHubClient cmsData={cmsData} />
    </>
  );
}
