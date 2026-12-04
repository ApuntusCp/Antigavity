// Limpieza de metadatos residuales en M3 (operational_data/gca_inventory_global_v2)
// para GCA-UMMA-STD-001-1 y GCA-UMMA-STD-001-2.
// Por defecto corre en modo DRY-RUN (solo lectura). Usar `--apply` para guardar cambios.
import { adminDb, isFirebaseAdminReady } from '../src/utils/firebase-admin.js';

const TARGET_SKUS = new Set(['GCA-UMMA-STD-001-1', 'GCA-UMMA-STD-001-2']);
const LEGACY_HARDWARE_KEYS = [
  'is3dPrinted',
  'printTechnology',
  'technologyType',
  'material',
  'filamentColor',
  'dimensionsMm',
  'nfcChip',
];

const apply = process.argv.includes('--apply');

async function main() {
  if (!isFirebaseAdminReady()) {
    console.error('Firebase Admin no configurado (define GOOGLE_APPLICATION_CREDENTIALS).');
    process.exit(1);
  }
  const ref = adminDb.collection('operational_data').doc('gca_inventory_global_v2');
  const snap = await ref.get();
  if (!snap.exists) {
    console.error('No existe operational_data/gca_inventory_global_v2');
    process.exit(1);
  }
  const docData = snap.data() || {};
  const wasString = typeof docData.data === 'string';
  const items = wasString ? JSON.parse(docData.data) : Array.isArray(docData.data) ? [...docData.data] : [];

  const diffs = [];
  for (const item of items) {
    if (!item || !TARGET_SKUS.has(item.sku)) continue;
    const beforeName = item.name;
    const afterName = String(beforeName || '').replace(/usó/gi, 'uso');
    const specsBefore = item.technicalSpecs ? { ...item.technicalSpecs } : null;
    const specsAfter = specsBefore ? { ...specsBefore } : null;
    const removedKeys = [];
    if (specsAfter) {
      for (const k of LEGACY_HARDWARE_KEYS) {
        if (k in specsAfter) {
          delete specsAfter[k];
          removedKeys.push(k);
        }
      }
    }
    diffs.push({
      sku: item.sku,
      nameBefore: beforeName,
      nameAfter: afterName,
      removedSpecKeys: removedKeys,
    });
    if (apply) {
      item.name = afterName;
      if (specsAfter) item.technicalSpecs = specsAfter;
    }
  }

  console.log(JSON.stringify({ mode: apply ? 'APPLY' : 'DRY_RUN', diffs }, null, 2));

  if (apply) {
    await ref.set(
      {
        ...docData,
        data: wasString ? JSON.stringify(items) : items,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
    console.log('Cambios aplicados en operational_data/gca_inventory_global_v2.');
  }
}

main();
