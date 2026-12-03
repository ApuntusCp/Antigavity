import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execSync } from 'node:child_process';

const storeDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gca-fase7-e2e-'));
const port = 3097;
const secret = 'test-secret-fase7';
const baseUrl = `http://127.0.0.1:${port}`;

const server = spawn('node', ['node_modules/next/dist/bin/next', 'start', '-p', String(port)], {
  cwd: 'X:\\Aponte SAS\\GranColinos\\Pagina Web\\Antigavity',
  env: {
    ...process.env,
    CMS_LOCAL_STORE_DIR: storeDir,
    CMS_TEST_ADMIN_SECRET: secret,
    CMS_VERIFY_ORIGIN: baseUrl,
  },
  stdio: 'pipe',
});

async function waitForServer() {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`${baseUrl}/api/content-version?page=inicio`);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('Timeout esperando next start en Fase 7');
}

try {
  await waitForServer();

  // 1. Guardar borrador (no debe verse en público) y probar vista previa con token
  const draftRes = await fetch(`${baseUrl}/api/admin/save`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-cms-test-secret': secret },
    body: JSON.stringify({
      publishMode: 'draft',
      homeConfig: {
        schemaVersion: 1,
        status: 'draft',
        blocks: {
          header: { visibleWeb: true, visibleMobile: true, orden: 0, logoLabel: 'GCA_BORRADOR' },
          hero: { visibleWeb: true, visibleMobile: true, orden: 1, titleTop: 'SOLO_BORRADOR_NO_PUBLICO', titleGold: 'TEST' },
          marquee: { visibleWeb: true, visibleMobile: true, orden: 2 },
          laminaNegocios: { visibleWeb: true, visibleMobile: true, orden: 3 },
          catalogoVivo: { visibleWeb: true, visibleMobile: true, orden: 4 },
          portafolio: { visibleWeb: true, visibleMobile: true, orden: 5 },
          footer: { visibleWeb: true, visibleMobile: true, orden: 6 },
        },
      },
    }),
  });
  const draftJson = await draftRes.json();
  assert.equal(draftRes.ok, true);
  assert.ok(draftJson.previewTokens?.home, 'Debe emitir token de vista previa para borrador');

  const publicBeforeHtml = await (await fetch(`${baseUrl}/`)).text();
  assert.equal(publicBeforeHtml.includes('SOLO_BORRADOR_NO_PUBLICO'), false, 'Borrador nunca debe verse en público');

  const previewHtml = await (await fetch(`${baseUrl}/?preview=${encodeURIComponent(draftJson.previewTokens.home)}`)).text();
  assert.ok(previewHtml.includes('SOLO_BORRADOR_NO_PUBLICO'), 'Vista previa con token debe mostrar el borrador');

  // 2. Publicar v1 en vivo y verificar en tienda
  const pub1Res = await fetch(`${baseUrl}/api/admin/save`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-cms-test-secret': secret },
    body: JSON.stringify({
      publishMode: 'published',
      homeConfig: {
        schemaVersion: 1,
        status: 'published',
        blocks: {
          header: { visibleWeb: true, visibleMobile: true, orden: 0, logoLabel: 'GCA_V1', accentColor: '#C8FF2E' },
          hero: { visibleWeb: true, visibleMobile: true, orden: 1, titleTop: 'TITULAR_V1_E2E', titleGold: 'TIENDA' },
          marquee: { visibleWeb: true, visibleMobile: true, orden: 2, text: 'MARQUESINA_V1_E2E' },
          laminaNegocios: { visibleWeb: true, visibleMobile: true, orden: 3 },
          catalogoVivo: { visibleWeb: true, visibleMobile: true, orden: 4 },
          portafolio: { visibleWeb: true, visibleMobile: true, orden: 5 },
          footer: { visibleWeb: true, visibleMobile: true, orden: 6, brandTitle: 'FOOTER_V1_E2E' },
        },
      },
      globalConfig: {
        schemaVersion: 2,
        header: { logoLabel: 'GCA_V1' },
        footer: { brandTitle: 'FOOTER_V1_E2E' },
      },
    }),
  });
  const pub1Json = await pub1Res.json();
  assert.equal(pub1Json.verifiedInStore, true);

  const htmlV1 = await (await fetch(`${baseUrl}/`)).text();
  assert.ok(htmlV1.includes('TITULAR_V1_E2E'));
  assert.ok(htmlV1.includes('FOOTER_V1_E2E'));

  // 3. Publicar v2 y restaurar v1 desde /api/admin/versions + /api/admin/restore
  const pub2Res = await fetch(`${baseUrl}/api/admin/save`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-cms-test-secret': secret },
    body: JSON.stringify({
      publishMode: 'published',
      homeConfig: {
        schemaVersion: 1,
        status: 'published',
        blocks: {
          header: { visibleWeb: true, visibleMobile: true, orden: 0, logoLabel: 'GCA_V2' },
          hero: { visibleWeb: true, visibleMobile: true, orden: 1, titleTop: 'TITULAR_V2_E2E', titleGold: 'TIENDA' },
          marquee: { visibleWeb: true, visibleMobile: true, orden: 2 },
          laminaNegocios: { visibleWeb: true, visibleMobile: true, orden: 3 },
          catalogoVivo: { visibleWeb: true, visibleMobile: true, orden: 4 },
          portafolio: { visibleWeb: true, visibleMobile: true, orden: 5 },
          footer: { visibleWeb: true, visibleMobile: true, orden: 6 },
        },
      },
    }),
  });
  assert.equal((await pub2Res.json()).verifiedInStore, true);

  const versionsRes = await fetch(`${baseUrl}/api/admin/versions?pageId=home&includeData=1`, {
    headers: { 'x-cms-test-secret': secret },
  });
  const versionsJson = await versionsRes.json();
  assert.equal(versionsJson.ok, true);
  assert.ok(versionsJson.versions.length >= 1);
  const v1Item = versionsJson.versions.find(
    (v) => v.content?.blocks?.hero?.titleTop === 'TITULAR_V1_E2E'
  );
  assert.ok(v1Item, 'El historial debe incluir el respaldo de v1 para comparar y restaurar');

  const restoreRes = await fetch(`${baseUrl}/api/admin/restore`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-cms-test-secret': secret },
    body: JSON.stringify({ pageId: 'home', versionId: v1Item.versionId }),
  });
  assert.equal((await restoreRes.json()).ok, true);

  const htmlRestored = await (await fetch(`${baseUrl}/`)).text();
  assert.ok(htmlRestored.includes('TITULAR_V1_E2E'), 'Restaurar v1 debe reflejarse inmediatamente en la tienda');

  // 4. Smoke test de rutas críticas de la tienda y panel
  for (const route of ['/', '/negocios', '/shop', '/Umma_Arquitecta', '/GCA-Admin/index.html', '/api/content-version?page=inicio']) {
    const r = await fetch(`${baseUrl}${route}`);
    assert.equal(r.status, 200, `Ruta ${route} debe responder 200 (obtenido ${r.status})`);
  }

  console.log('E2E_SYNC_AND_SMOKE_TESTS_PASSED');
} finally {
  try {
    execSync(`taskkill /PID ${server.pid} /T /F`, { stdio: 'ignore' });
  } catch {}
  fs.rmSync(storeDir, { recursive: true, force: true });
}
