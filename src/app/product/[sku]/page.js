import Link from 'next/link';
import { fetchProducts, FALLBACK_PRODUCTS } from '../../../utils/firebase';
import PosterProductClient from '../../../components/gca/PosterProductClient';

export const revalidate = 60;

export async function generateStaticParams() {
  return FALLBACK_PRODUCTS.map((p) => ({ sku: p.sku }));
}

async function getProductBySku(sku) {
  const decodedSku = decodeURIComponent(sku).toLowerCase();
  try {
    const products = await fetchProducts();
    return (
      products.find((p) => p.sku?.toLowerCase() === decodedSku || p.id?.toLowerCase() === decodedSku) ||
      FALLBACK_PRODUCTS.find((p) => p.sku?.toLowerCase() === decodedSku || p.id?.toLowerCase() === decodedSku) ||
      null
    );
  } catch {
    return FALLBACK_PRODUCTS.find((p) => p.sku?.toLowerCase() === decodedSku || p.id?.toLowerCase() === decodedSku) || null;
  }
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const product = await getProductBySku(resolvedParams.sku);

  if (!product) {
    return { title: 'Pieza No Encontrada' };
  }

  const productUrl = `https://lagrancolinaarquitectos.com/product/${encodeURIComponent(product.sku)}`;
  const ogImage = product.images?.[0] || '/brand/umma-logo-gradient.jpg';

  return {
    title: `${product.name || product.title}`,
    description: product.description,
    alternates: {
      canonical: productUrl,
    },
    openGraph: {
      url: productUrl,
      locale: 'es_CO',
      title: `${product.name || product.title} — La Gran Colina Arquitectos`,
      description: product.description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: product.name || product.title }],
      type: 'website',
    },
  };
}

export default async function ProductPage({ params }) {
  const resolvedParams = await params;
  const product = await getProductBySku(resolvedParams.sku);

  if (!product) {
    return (
      <div className="min-h-screen bg-[var(--bg)] flex flex-col items-center justify-center text-center px-6 text-[var(--blanco)]">
        <h1 className="gca-font-display text-5xl text-[var(--lima)] mb-4">PIEZA NO DISPONIBLE</h1>
        <p className="text-[var(--muted)] mb-8 max-w-md">
          No encontramos el producto <span className="font-mono text-[var(--oro)]">{decodeURIComponent(resolvedParams.sku)}</span>.
        </p>
        <Link
          href="/shop"
          className="gca-font-editorial rounded-full bg-[var(--lima)] px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-[var(--tinta)]"
        >
          Volver a la tienda
        </Link>
      </div>
    );
  }

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name || product.title,
    description: product.description,
    sku: product.sku,
    image: product.images?.[0] || 'https://lagrancolinaarquitectos.com/icon.png',
    brand: { '@type': 'Brand', name: 'La Gran Colina Arquitectos — GCA Phygital' },
    offers: {
      '@type': 'Offer',
      url: `https://lagrancolinaarquitectos.com/product/${encodeURIComponent(product.sku)}`,
      priceCurrency: 'COP',
      price: product.discountPrice || product.price || 0,
      availability: (product.stock === undefined || product.stock > 0)
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: 'La Gran Colina Arquitectos',
        legalName: 'APONTE S.A.S.',
      },
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://lagrancolinaarquitectos.com/' },
      { '@type': 'ListItem', position: 2, name: 'Tienda', item: 'https://lagrancolinaarquitectos.com/shop' },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.name || product.title,
        item: `https://lagrancolinaarquitectos.com/product/${encodeURIComponent(product.sku)}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PosterProductClient product={product} />
    </>
  );
}
