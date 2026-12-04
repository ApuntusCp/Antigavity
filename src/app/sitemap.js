import { doc, getDoc } from 'firebase/firestore';
import { db } from '../utils/firebase';

export default async function sitemap() {
  const baseUrl = 'https://lagrancolinaarquitectos.com';

  let productUrls = [];
  try {
    const snap = await getDoc(doc(db, 'operational_data', 'gca_inventory_global_v2'));
    const raw = snap?.exists?.() ? snap.data()?.data : null;
    const items = typeof raw === 'string' ? JSON.parse(raw) : Array.isArray(raw) ? raw : [];
    productUrls = items
      .filter((p) => p?.sku && p.status !== 'descontinuado' && p.status !== 'inactivo')
      .map((product) => ({
        url: `${baseUrl}/product/${encodeURIComponent(product.sku)}`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.8,
      }));
  } catch (error) {
    console.error('Error generating sitemap for M3 products:', error);
  }

  const staticUrls = [
    { url: `${baseUrl}`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/negocios`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/umma-studio`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/shop`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/nosotros`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/contacto`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/terminos-de-servicio`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/habeas-data`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  ];

  return [...staticUrls, ...productUrls];
}
