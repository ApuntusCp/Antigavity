import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { adminDb, isFirebaseAdminReady } from '@/utils/firebase-admin';
import { requireAdmin, recordServerAuditEvent } from '@/utils/cms-admin-helpers';
import { getEconomyConfig, saveEconomyConfig } from '@/utils/credits-economy';
import { UMMA_LICENSE_SKUS } from '@/utils/umma-plans';

export const dynamic = 'force-dynamic';

const VALID_POLICIES = new Set(['respetar_stock', 'siempre_disponible', 'bajo_pedido']);

async function readInventoryItems() {
  if (!isFirebaseAdminReady()) return [];
  const snap = await adminDb.collection('operational_data').doc('gca_inventory_global_v2').get();
  const raw = snap?.exists ? snap.data()?.data : null;
  return typeof raw === 'string' ? JSON.parse(raw) : Array.isArray(raw) ? raw : [];
}

export async function GET(request) {
  const admin = await requireAdmin(request);
  if (!admin.ok) {
    return NextResponse.json({ ok: false, error: admin.error || 'No autorizado.' }, { status: admin.status || 401 });
  }

  const [config, items] = await Promise.all([getEconomyConfig(), readInventoryItems()]);
  const licensePolicies = UMMA_LICENSE_SKUS.map((sku) => {
    const it = items.find((i) => i && i.sku === sku);
    return {
      sku,
      name: it?.name || sku,
      unit: it?.unit || '',
      salePriceCOP: Number(it?.salePriceCOP || 0),
      discountedPriceCOP: Number(it?.discountedPriceCOP || 0),
      currentStock: Number(it?.currentStock ?? 0),
      availabilityPolicy: it?.availabilityPolicy || 'respetar_stock',
    };
  });

  return NextResponse.json({ ok: true, config, licensePolicies });
}

export async function POST(request) {
  const admin = await requireAdmin(request);
  if (!admin.ok) {
    return NextResponse.json({ ok: false, error: admin.error || 'No autorizado.' }, { status: admin.status || 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON inválido.' }, { status: 400 });
  }

  let savedConfig = null;
  if (body?.config && typeof body.config === 'object') {
    savedConfig = await saveEconomyConfig(body.config, admin.email || 'admin');
  }

  // Actualizar availabilityPolicy por SKU en operational_data/gca_inventory_global_v2 si se envía
  if (body?.skuPolicies && typeof body.skuPolicies === 'object' && isFirebaseAdminReady()) {
    const snap = await adminDb.collection('operational_data').doc('gca_inventory_global_v2').get();
    if (snap.exists) {
      const docData = snap.data() || {};
      const wasString = typeof docData.data === 'string';
      const items = wasString ? JSON.parse(docData.data) : Array.isArray(docData.data) ? [...docData.data] : [];
      let changed = false;
      for (const item of items) {
        if (item && item.sku && Object.prototype.hasOwnProperty.call(body.skuPolicies, item.sku)) {
          const nextPolicy = String(body.skuPolicies[item.sku] || 'respetar_stock');
          if (VALID_POLICIES.has(nextPolicy)) {
            item.availabilityPolicy = nextPolicy;
            changed = true;
          }
        }
      }
      if (changed) {
        await adminDb.collection('operational_data').doc('gca_inventory_global_v2').set(
          {
            ...docData,
            data: wasString ? JSON.stringify(items) : items,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        );
        try { revalidatePath('/umma-studio'); } catch {}
      }
    }
  }

  await recordServerAuditEvent({
    action: 'admin_economy_update',
    actorEmail: admin.email || 'admin',
    detail: 'Actualización de Economía GCA / disponibilidad de licencias',
  }).catch(() => {});

  return NextResponse.json({ ok: true, config: savedConfig || (await getEconomyConfig()) });
}
