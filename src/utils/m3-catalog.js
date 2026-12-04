// Fuente única de verdad del catálogo GCA: operational_data/gca_inventory_global_v2 (M3)
import { doc, getDoc } from 'firebase/firestore';

export const PRODUCTION_LEAD_TIME =
  process.env.NEXT_PUBLIC_PRODUCTION_LEAD_TIME || '3 a 5 días hábiles colombianos';

export function resolveItemAvailability(item) {
  const policy = String(item?.availabilityPolicy || 'respetar_stock');
  const stock = Number(item?.availableStock ?? item?.currentStock ?? 0);
  if (policy === 'siempre_disponible' || policy === 'bajo_pedido') {
    return { policy, stock, isAvailable: true };
  }
  return { policy: 'respetar_stock', stock, isAvailable: stock > 0 };
}

export function mapM3ItemToProduct(item) {
  const sku = String(item?.sku || item?.id || '').trim();
  const isDigital =
    item?.productType === 'suscripcion' ||
    item?.productType === 'digital' ||
    item?.groupId === 'grp-suscripciones-digitales' ||
    sku.toUpperCase().includes('UMMA') ||
    sku.toUpperCase().includes('SUB');
  const isPack =
    item?.productType === 'pack' ||
    String(item?.groupName || '').toUpperCase().includes('PACK') ||
    String(item?.groupName || '').toUpperCase().includes('KIT');

  const productType = isDigital ? 'digital' : isPack ? 'pack' : 'physical';
  const universe = productType === 'digital' ? 'Digital' : productType === 'pack' ? 'Pack' : 'Físico';
  const basePrice = Number(item?.salePriceCOP ?? item?.price) || 0;
  const discRaw = Number(item?.discountedPriceCOP ?? item?.discountPrice) || 0;
  const discountPrice = discRaw > 0 && discRaw < basePrice ? discRaw : null;
  const { stock, isAvailable, policy } = resolveItemAvailability(item);
  const images = Array.isArray(item?.images) && item.images.length > 0
    ? item.images
    : item?.imageUrl
      ? [item.imageUrl]
      : [];

  return {
    id: sku,
    sku,
    name: item?.name || sku,
    title: item?.name || sku,
    price: basePrice,
    discountPrice,
    productType,
    universe,
    category: item?.groupName || (isDigital ? 'SOFTWARE & LICENCIAS' : 'HARDWARE PHYGITAL'),
    categoryGroup: item?.groupName || 'COLECCIÓN GCA',
    stock,
    availabilityPolicy: policy,
    images,
    imageUrl: images[0] || '',
    modelGlbUrl: item?.modelGlbUrl || '',
    variants: Array.isArray(item?.variants) ? item.variants : [],
    delivery: isDigital
      ? { mode: 'instant_download', format: 'Licencia digital GCA', license: 'Uso comercial' }
      : { mode: 'shipping', productionTime: PRODUCTION_LEAD_TIME, eta: 'Envío nacional Colombia' },
    nfcDemo: Boolean(
      (item?.name || '').toLowerCase().includes('nfc') ||
      (item?.name || '').toLowerCase().includes('qr') ||
      (item?.name || '').toLowerCase().includes('placa')
    ),
    catalogRef: item?.catalogRef || null,
    description: item?.notes || item?.description || `${item?.name || sku} — ${item?.groupName || 'Catálogo oficial GCA'}.`,
    benefits: Array.isArray(item?.benefits) ? item.benefits : null,
    isAvailable,
    createdAt: 0,
  };
}

export async function fetchM3Catalog(dbClient) {
  let raw = null;
  if (typeof window === 'undefined') {
    try {
      const { adminDb, isFirebaseAdminReady } = await import('./firebase-admin');
      if (isFirebaseAdminReady()) {
        const snap = await adminDb.collection('operational_data').doc('gca_inventory_global_v2').get();
        raw = snap?.exists ? snap.data()?.data : null;
      }
    } catch {
      // Fallback a SDK cliente abajo
    }
  }
  if (raw === null && dbClient) {
    const snap = await getDoc(doc(dbClient, 'operational_data', 'gca_inventory_global_v2'));
    raw = snap?.exists?.() ? snap.data()?.data : null;
  }
  const items = typeof raw === 'string' ? JSON.parse(raw) : Array.isArray(raw) ? raw : [];
  return items
    .filter((item) => item && item.sku && item.status !== 'descontinuado' && item.status !== 'inactivo')
    .map(mapM3ItemToProduct);
}
