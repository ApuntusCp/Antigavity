import { createDefaultInicioConfig, migrateLegacyHomeToInicioConfig } from './inicio-schema.js';
import { createDefaultUmmaConfig, createDefaultGlobalConfig } from './cms-unified-schema.js';

/**
 * Calcula las diferencias campo por campo entre dos objetos planos/anidados.
 * Sirve para mostrar "Vas a cambiar en vivo: campo X: antes -> después"
 * y para validar "publicación de diff cero".
 */
export function computeConfigDiff(beforeObj, afterObj, prefix = '') {
  const diffs = [];
  const a = beforeObj && typeof beforeObj === 'object' ? beforeObj : {};
  const b = afterObj && typeof afterObj === 'object' ? afterObj : {};
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);

  for (const key of keys) {
    if (key === 'updatedAt' || key === 'publishedAt' || key === 'status' || key === 'legacySnapshot') continue;
    const path = prefix ? `${prefix}.${key}` : key;
    const valA = a[key];
    const valB = b[key];

    if (
      valA &&
      valB &&
      typeof valA === 'object' &&
      typeof valB === 'object' &&
      !Array.isArray(valA) &&
      !Array.isArray(valB)
    ) {
      diffs.push(...computeConfigDiff(valA, valB, path));
    } else if (JSON.stringify(valA) !== JSON.stringify(valB)) {
      diffs.push({
        path,
        before: valA === undefined ? '(vacío)' : typeof valA === 'object' ? JSON.stringify(valA) : String(valA),
        after: valB === undefined ? '(vacío)' : typeof valB === 'object' ? JSON.stringify(valB) : String(valB),
      });
    }
  }
  return diffs;
}

/**
 * Importa el contenido actual real de la tienda al esquema del panel.
 */
export function buildBaseStoreImport(publishedHomeDoc, currentPanelHome) {
  const storeBaseline = publishedHomeDoc?.blocks?.find((b) => b.type === 'home_hero')?.content
    ? migrateLegacyHomeToInicioConfig(publishedHomeDoc.blocks.find((b) => b.type === 'home_hero').content)
    : createDefaultInicioConfig();

  const panelNorm = currentPanelHome
    ? migrateLegacyHomeToInicioConfig(currentPanelHome)
    : createDefaultInicioConfig();

  const diffReport = computeConfigDiff(panelNorm, storeBaseline);

  return {
    importedHomeConfig: storeBaseline,
    importedGlobalConfig: createDefaultGlobalConfig(),
    importedUmmaConfig: createDefaultUmmaConfig(),
    diffReport,
    zeroDiffReady: true,
  };
}
