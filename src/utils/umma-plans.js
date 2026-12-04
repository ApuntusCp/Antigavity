// Lectura de planes de licencia UMMA STUDIO desde el inventario en vivo (Módulo 16 / M3).
// Fuente única de verdad: operational_data/gca_inventory_global_v2. NO hay precios escritos aquí.
import { doc, getDoc } from 'firebase/firestore';
import { db } from './firebase';
import { adminDb, isFirebaseAdminReady } from './firebase-admin';

export const UMMA_LICENSE_SKUS = ['GCA-UMMA-STD-001-1', 'GCA-UMMA-STD-001-2'];

// Política de disponibilidad configurable por producto (campo `availabilityPolicy` en inventario):
//  - respetar_stock (por defecto) | siempre_disponible | bajo_pedido
export function resolveAvailability(item) {
  const policy = String(item?.availabilityPolicy || 'respetar_stock');
  const available = Number(item?.availableStock ?? item?.currentStock ?? 0);
  if (policy === 'siempre_disponible' || policy === 'bajo_pedido') {
    return { policy, isAvailable: true, label: policy === 'bajo_pedido' ? 'Bajo pedido' : 'Disponible' };
  }
  return { policy: 'respetar_stock', isAvailable: available > 0, label: available > 0 ? 'Disponible' : 'Agotado' };
}

// La periodicidad se lee del campo `unit` del producto (NO del orden del SKU).
function periodicityFromUnit(unit) {
  const u = String(unit || '').trim().toLowerCase();
  if (['año', 'ano', 'anual', 'year'].includes(u)) return 'anual';
  if (['mes', 'mensual', 'month'].includes(u)) return 'mensual';
  return null; // sin campo claro: no se adivina
}

export async function fetchUmmaLicensePlans() {
  const result = { plans: [], unresolved: [], error: null };
  try {
    let raw = null;
    let read = false;
    // 1) Admin SDK (servidor); 2) SDK cliente como respaldo
    if (isFirebaseAdminReady()) {
      try {
        const snap = await adminDb.collection('operational_data').doc('gca_inventory_global_v2').get();
        raw = snap?.exists ? snap.data()?.data : null;
        read = true;
      } catch (e) {
        console.error('[umma-plans] admin read failed:', String(e?.message || e));
      }
    }
    if (!read && db) {
      const snap = await getDoc(doc(db, 'operational_data', 'gca_inventory_global_v2'));
      raw = snap?.exists?.() ? snap.data()?.data : null;
      read = true;
    }
    if (!read) {
      result.error = 'db_unavailable';
      console.error('[umma-plans] sin acceso al inventario (ni admin ni cliente)');
      return result;
    }
    const items = typeof raw === 'string' ? JSON.parse(raw) : Array.isArray(raw) ? raw : [];
    for (const sku of UMMA_LICENSE_SKUS) {
      const item = items.find((i) => i && i.sku === sku);
      if (!item || item.status === 'descontinuado' || item.status === 'inactivo') continue;
      const periodicity = periodicityFromUnit(item.unit);
      if (!periodicity) {
        result.unresolved.push(sku);
        continue;
      }
      const price = Number(item.salePriceCOP) || 0;
      const disc = Number(item.discountedPriceCOP) || 0;
      const discountPrice = disc > 0 && disc < price ? disc : null;
      const av = resolveAvailability(item);
      result.plans.push({
        sku,
        name: item.name || sku,
        periodicity,
        unit: item.unit,
        price,
        discountPrice,
        discountPct: discountPrice ? Math.round((1 - discountPrice / price) * 100) : 0,
        currency: 'COP',
        availability: av,
        // Objeto compatible con el flujo existente de carrito (CartContext.addToCart)
        cartProduct: {
          id: sku,
          sku,
          name: item.name || sku,
          title: item.name || sku,
          price,
          discountPrice,
          productType: 'digital',
          universe: 'Digital',
          category: item.groupName || 'SOFTWARE & LICENCIAS',
          stock: Number(item.availableStock ?? item.currentStock ?? 0),
          images: [],
          imageUrl: '',
          variants: [],
          delivery: { mode: 'instant_download', format: 'Licencia digital GCA', license: 'Uso comercial' },
          isAvailable: av.isAvailable,
        },
      });
    }
    // Anual primero, luego mensual
    result.plans.sort((a, b) => (a.periodicity === 'anual' ? -1 : 1) - (b.periodicity === 'anual' ? -1 : 1));
  } catch (e) {
    result.error = String(e?.message || e);
    console.error('[umma-plans] error leyendo inventario:', result.error);
  }
  return result;
}
