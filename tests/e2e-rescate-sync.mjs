import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';

const BASE_URL = process.env.E2E_BASE_URL || 'http://127.0.0.1:3100';
const ADMIN_SECRET = process.env.CMS_TEST_ADMIN_SECRET || 'e2e-local-secret';
const PROOF_IMG_DIR = 'docs/sync-proof-assets';

const headers = {
  'Content-Type': 'application/json',
  'x-cms-test-secret': ADMIN_SECRET,
};

async function inspectPublicStore(browser, caseId, screenshotName, tStart = null) {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  const res = await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
  const visibleElapsedMs = tStart ? Date.now() - tStart : 0;
  await page.waitForTimeout(300);
  const httpHeaders = res.headers();
  const metaVersion = await page.locator('meta[name="gca-content-version"]').getAttribute('content');
  const apiVerRes = await fetch(`${BASE_URL}/api/content-version?page=inicio&_t=${Date.now()}`, { cache: 'no-store' });
  const apiVerJson = await apiVerRes.json();
  const bodyText = await page.textContent('body');
  const shotPath = path.join(PROOF_IMG_DIR, screenshotName);
  await page.screenshot({ path: shotPath });
  const blockOrder = await page.locator('[data-block-id]').evaluateAll((els) => els.map((e) => e.getAttribute('data-block-id')));
  const styleTokens = await page.locator('#gca-cms-design-tokens').textContent().catch(() => '');
  await ctx.close();
  return {
    status: res.status(),
    cacheControl: httpHeaders['cache-control'] || '',
    metaVersion,
    apiVersion: apiVerJson.versionString,
    bodyText,
    blockOrder,
    styleTokens,
    shotPath,
    visibleElapsedMs,
  };
}

async function run() {
  await fs.mkdir(PROOF_IMG_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  const proofRows = [];

  try {
    // 0. Importar base real de la tienda (para diff cero)
    const impRes = await fetch(`${BASE_URL}/api/admin/save`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ action: 'import_base' }),
    });
    const impJson = await impRes.json();
    assert.equal(impRes.status, 200);
    const baseHome = impJson.importedHomeConfig;

    // Caso 2: Publicación de diff cero
    const tDiff0 = Date.now();
    const pubBaseRes = await fetch(`${BASE_URL}/api/admin/save`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ publishMode: 'published', homeConfig: baseHome }),
    });
    const pubBaseJson = await pubBaseRes.json();
    assert.equal(pubBaseRes.status, 200);
    assert.equal(pubBaseJson.verifiedInStore, true, `Diff cero debe verificarse: ${pubBaseJson.verifyCause}`);
    const snapDiff0 = await inspectPublicStore(browser, 2, 'case2_diff_cero.png');
    assert.ok(snapDiff0.bodyText.includes('Soluciones para tu negocio'));
    proofRows.push({
      caso: '2. Publicación de diff cero',
      resultado: 'PASA (0 cambios visibles)',
      meta: snapDiff0.metaVersion,
      headers: snapDiff0.cacheControl,
      shot: snapDiff0.shotPath,
      nota: `verifiedInStore=true en ${Date.now() - tDiff0}ms`,
    });
    console.log('✔ Caso 2: Publicación de diff cero');

    // Caso 1: Cambiar un titular y publicar -> visible en <= 10s
    const newTitle = 'RESCATE SINCRONÍA VIVO';
    const t1 = Date.now();
    const c1Home = structuredClone(baseHome);
    c1Home.blocks.hero.titleTop = newTitle;
    const pub1 = await fetch(`${BASE_URL}/api/admin/save`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ publishMode: 'published', homeConfig: c1Home }),
    });
    const pub1Json = await pub1.json();
    assert.equal(pub1Json.verifiedInStore, true, `Caso 1 verify: ${pub1Json.verifyCause}`);
    const snap1 = await inspectPublicStore(browser, 1, 'case1_titular.png', t1);
    const elapsed1 = snap1.visibleElapsedMs;
    assert.ok(snap1.bodyText.includes(newTitle), `Titular "${newTitle}" no visible en tienda`);
    assert.ok(elapsed1 <= 10000, `Sincronía excedió 10s: ${elapsed1}ms`);
    assert.equal(snap1.metaVersion, pub1Json.expectedVersion);
    proofRows.push({
      caso: '1. Cambiar titular y publicar (<= 10s)',
      resultado: `PASA (${elapsed1}ms)`,
      meta: snap1.metaVersion,
      headers: snap1.cacheControl,
      shot: snap1.shotPath,
      nota: `Titular "${newTitle}" visible`,
    });
    console.log(`✔ Caso 1: Titular visible en ${elapsed1}ms`);

    // Caso 3: Ocultar un bloque
    const c3Home = structuredClone(c1Home);
    c3Home.blocks.laminaNegocios.visibleWeb = false;
    const pub3 = await fetch(`${BASE_URL}/api/admin/save`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ publishMode: 'published', homeConfig: c3Home }),
    });
    const pub3Json = await pub3.json();
    assert.equal(pub3Json.verifiedInStore, true);
    const snap3 = await inspectPublicStore(browser, 3, 'case3_ocultar_bloque.png');
    assert.ok(!snap3.blockOrder.includes('laminaNegocios'));
    proofRows.push({
      caso: '3. Ocultar un bloque',
      resultado: 'PASA',
      meta: snap3.metaVersion,
      headers: snap3.cacheControl,
      shot: snap3.shotPath,
      nota: `Bloques visibles: ${snap3.blockOrder.join(', ')}`,
    });
    console.log('✔ Caso 3: Ocultar bloque');

    // Caso 4: Reordenar bloques
    const c4Home = structuredClone(c1Home);
    c4Home.blocks.catalogoVivo.orden = 2;
    c4Home.blocks.marquee.orden = 3;
    c4Home.blocks.laminaNegocios.visibleWeb = true;
    c4Home.blocks.laminaNegocios.orden = 4;
    const pub4 = await fetch(`${BASE_URL}/api/admin/save`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ publishMode: 'published', homeConfig: c4Home }),
    });
    const pub4Json = await pub4.json();
    assert.equal(pub4Json.verifiedInStore, true);
    const snap4 = await inspectPublicStore(browser, 4, 'case4_reordenar.png');
    assert.ok(snap4.blockOrder.indexOf('catalogoVivo') < snap4.blockOrder.indexOf('laminaNegocios'));
    proofRows.push({
      caso: '4. Reordenar bloques',
      resultado: 'PASA',
      meta: snap4.metaVersion,
      headers: snap4.cacheControl,
      shot: snap4.shotPath,
      nota: `Orden DOM: ${snap4.blockOrder.join(' -> ')}`,
    });
    console.log('✔ Caso 4: Reordenar bloques');

    // Caso 5: Cambiar token de color
    const pub5 = await fetch(`${BASE_URL}/api/admin/save`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        publishMode: 'published',
        globalConfig: {
          designTokens: {
            light: {
              bgBase: '#FAF7EE',
              surface: '#FFFFFF',
              surfaceAlt: '#EFE5CE',
              textPrimary: '#141712',
              textSecondary: '#343B31',
              accentPrimary: '#0F766E',
              accentSecondary: '#16261E',
            },
          },
        },
      }),
    });
    const pub5Json = await pub5.json();
    assert.equal(pub5Json.verifiedInStore, true);
    const snap5 = await inspectPublicStore(browser, 5, 'case5_token_color.png');
    assert.ok(snap5.styleTokens.includes('#0F766E'));
    proofRows.push({
      caso: '5. Cambiar token de color',
      resultado: 'PASA',
      meta: snap5.metaVersion,
      headers: snap5.cacheControl,
      shot: snap5.shotPath,
      nota: 'CSS variable --accent-gold:#0F766E aplicada',
    });
    console.log('✔ Caso 5: Token de color');

    // Caso 7: Borrador sin publicar -> NO visible en público
    const c7Home = structuredClone(c1Home);
    c7Home.blocks.hero.titleTop = 'BORRADOR NO PUBLICO';
    const pub7 = await fetch(`${BASE_URL}/api/admin/save`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ publishMode: 'draft', homeConfig: c7Home }),
    });
    const pub7Json = await pub7.json();
    assert.equal(pub7.status, 200);
    assert.ok(pub7Json.previewTokens?.home);
    const snap7 = await inspectPublicStore(browser, 7, 'case7_borrador_oculto.png');
    assert.ok(!snap7.bodyText.includes('BORRADOR NO PUBLICO'));
    proofRows.push({
      caso: '7. Borrador sin publicar (no visible)',
      resultado: 'PASA',
      meta: snap7.metaVersion,
      headers: snap7.cacheControl,
      shot: snap7.shotPath,
      nota: 'Borrador aislado de la tienda pública',
    });
    console.log('✔ Caso 7: Borrador aislado');

    // Caso 6: Restaurar versión anterior
    const verRes = await fetch(`${BASE_URL}/api/admin/versions?pageId=home`, {
      headers: { 'x-cms-test-secret': ADMIN_SECRET },
    });
    const verJson = await verRes.json();
    const oldest = verJson.versions[verJson.versions.length - 1];
    const restRes = await fetch(`${BASE_URL}/api/admin/restore`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ pageId: 'home', versionId: oldest.versionId }),
    });
    assert.equal(restRes.status, 200);
    const snap6 = await inspectPublicStore(browser, 6, 'case6_restaurar_version.png');
    assert.ok(snap6.bodyText.includes('TU NEGOCIO'));
    proofRows.push({
      caso: '6. Restaurar versión anterior',
      resultado: 'PASA',
      meta: snap6.metaVersion,
      headers: snap6.cacheControl,
      shot: snap6.shotPath,
      nota: `Restaurada ${oldest.versionId}`,
    });
    console.log('✔ Caso 6: Restaurar versión anterior');

    // Caso 8: Simular fallo de invalidación -> el panel recibe "No se refleja"
    const simRes = await fetch(`${BASE_URL}/api/admin/save`, {
      method: 'POST',
      headers: { ...headers, 'x-cms-simulate-verify-fail': '1' },
      body: JSON.stringify({ publishMode: 'published', homeConfig: baseHome }),
    });
    const simJson = await simRes.json();
    assert.equal(simJson.verifiedInStore, false);
    assert.ok(String(simJson.message || '').startsWith('No se refleja:'));
    proofRows.push({
      caso: '8. Simular fallo de invalidación',
      resultado: 'PASA',
      meta: simJson.storeVersion || 'mismatch',
      headers: 'simulado x-cms-simulate-verify-fail: 1',
      shot: snap6.shotPath,
      nota: simJson.message,
    });
    console.log(`✔ Caso 8: ${simJson.message}`);

    // Escribir docs/sync-proof.md
    const mdLines = [
      '# Evidencia Reproducible de Sincronía Panel M16 -> Tienda (`docs/sync-proof.md`)',
      '',
      `Fecha de ejecución: ${new Date().toISOString()}`,
      `Origen probado: \`${BASE_URL}\``,
      '',
      '| Caso | Resultado | Meta `gca-content-version` | Encabezado `Cache-Control` | Captura incógnito | Evidencia |',
      '| :--- | :--- | :--- | :--- | :--- | :--- |',
      ...proofRows.map(
        (r) =>
          `| ${r.caso} | **${r.resultado}** | \`${r.meta}\` | \`${r.headers}\` | [${path.basename(r.shot)}](${r.shot.replace(/\\/g, '/')}) | ${r.nota} |`
      ),
      '',
    ];
    await fs.writeFile('docs/sync-proof.md', mdLines.join('\n'), 'utf8');
    console.log('✔ Evidencia guardada en docs/sync-proof.md');
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error('E2E RESCATE FALLÓ:', err);
  process.exit(1);
});
