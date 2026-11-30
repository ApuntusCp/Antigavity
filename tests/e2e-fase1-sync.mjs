import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const BASE_URL = process.env.E2E_BASE_URL || 'http://127.0.0.1:3100';
const ADMIN_SECRET = process.env.CMS_TEST_ADMIN_SECRET || 'e2e-local-secret';

const headers = {
  'Content-Type': 'application/json',
  'x-cms-test-secret': ADMIN_SECRET,
};

async function run() {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  try {
    // 0. Publicar estado inicial conocido
    const initTitle = 'TITULAR INICIAL VERIFICADO';
    let res = await fetch(`${BASE_URL}/api/admin/save`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        publishMode: 'published',
        homeConfig: {
          blocks: {
            hero: { titleTop: initTitle, titleGold: 'EN EL CELULAR', visibleWeb: true, orden: 1 },
            marquee: { visibleWeb: true, orden: 2 },
            laminaNegocios: { visibleWeb: true, orden: 3 },
            catalogoVivo: { visibleWeb: true, orden: 4 },
            portafolio: { visibleWeb: true, orden: 5 },
          },
        },
      }),
    });
    assert.equal(res.status, 200, 'Publicación inicial debe responder 200');

    // Caso 0: Borrador NO se ve en público, pero SÍ con ?preview=<token>
    res = await fetch(`${BASE_URL}/api/admin/save`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        publishMode: 'draft',
        homeConfig: {
          blocks: {
            hero: { titleTop: 'BORRADOR PRIVADO OCULTO', titleGold: 'EN EL CELULAR', visibleWeb: true, orden: 1 },
          },
        },
      }),
    });
    const draftJson = await res.json();
    assert.equal(res.status, 200);
    const previewToken = draftJson?.previewTokens?.home;
    assert.ok(previewToken, 'Debe retornar previewToken para home');

    const ctxPublic = await browser.newContext();
    const page = await ctxPublic.newPage();
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    const publicText = await page.textContent('body');
    assert.ok(publicText.includes(initTitle), 'Público debe mostrar versión publicada');
    assert.ok(!publicText.includes('BORRADOR PRIVADO OCULTO'), 'Público NO debe mostrar borrador');

    await page.goto(`${BASE_URL}/?preview=${encodeURIComponent(previewToken)}`, { waitUntil: 'networkidle' });
    await page.waitForSelector('[data-testid="cms-preview-banner"]');
    const previewText = await page.textContent('body');
    assert.ok(previewText.includes('BORRADOR PRIVADO OCULTO'), 'Vista previa con token debe mostrar borrador');
    await ctxPublic.close();
    console.log('✔ Caso 0: Borrador aislado + Vista previa con token');

    // Caso 1: Cambiar titular -> publicar -> <= 10s en oscuro y claro
    const newTitle = 'TITULAR PUBLICADO E2E VIVO';
    const t0 = Date.now();
    res = await fetch(`${BASE_URL}/api/admin/save`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        publishMode: 'published',
        homeConfig: {
          blocks: {
            hero: { titleTop: newTitle, titleGold: 'EN EL CELULAR', visibleWeb: true, orden: 1 },
            marquee: { visibleWeb: true, orden: 2 },
            laminaNegocios: { visibleWeb: true, orden: 3 },
            catalogoVivo: { visibleWeb: true, orden: 4 },
            portafolio: { visibleWeb: true, orden: 5 },
          },
        },
      }),
    });
    assert.equal(res.status, 200);

    const ctxClean1 = await browser.newContext();
    const p1 = await ctxClean1.newPage();
    await p1.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    await p1.waitForFunction((t) => document.body.innerText.includes(t), newTitle, { timeout: 10000 });
    const elapsedMs = Date.now() - t0;
    assert.ok(elapsedMs <= 10000, `Sincronía excedió 10s: ${elapsedMs}ms`);

    // Verificar en modo claro
    await p1.evaluate(() => document.documentElement.setAttribute('data-theme', 'light'));
    const lightVisible = await p1.evaluate((t) => document.body.innerText.includes(t), newTitle);
    assert.equal(lightVisible, true, 'Titular debe verse también en modo claro');
    await ctxClean1.close();
    console.log(`✔ Caso 1: Titular publicado reflejado en ${elapsedMs}ms (oscuro y claro)`);

    // Caso 2: Ocultar un bloque
    res = await fetch(`${BASE_URL}/api/admin/save`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        publishMode: 'published',
        homeConfig: {
          blocks: {
            hero: { titleTop: newTitle, visibleWeb: true, orden: 1 },
            marquee: { visibleWeb: true, orden: 2 },
            laminaNegocios: { visibleWeb: false, orden: 3 },
            catalogoVivo: { visibleWeb: true, orden: 4 },
            portafolio: { visibleWeb: true, orden: 5 },
          },
        },
      }),
    });
    assert.equal(res.status, 200);
    const ctxClean2 = await browser.newContext();
    const p2 = await ctxClean2.newPage();
    await p2.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    const hiddenCount = await p2.locator('[data-block-id="laminaNegocios"]').count();
    assert.equal(hiddenCount, 0, 'El bloque ocultado no debe renderizarse');
    await ctxClean2.close();
    console.log('✔ Caso 2: Ocultar bloque reflejado en tienda');

    // Caso 3: Reordenar bloques (catalogoVivo antes que laminaNegocios)
    res = await fetch(`${BASE_URL}/api/admin/save`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        publishMode: 'published',
        homeConfig: {
          blocks: {
            hero: { titleTop: newTitle, visibleWeb: true, orden: 1 },
            marquee: { visibleWeb: true, orden: 2 },
            catalogoVivo: { visibleWeb: true, orden: 3 },
            laminaNegocios: { visibleWeb: true, orden: 4 },
            portafolio: { visibleWeb: true, orden: 5 },
          },
        },
      }),
    });
    assert.equal(res.status, 200);
    const ctxClean3 = await browser.newContext();
    const p3 = await ctxClean3.newPage();
    await p3.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    const orderIds = await p3.locator('[data-block-id]').evaluateAll((els) => els.map((e) => e.getAttribute('data-block-id')));
    assert.ok(orderIds.indexOf('catalogoVivo') < orderIds.indexOf('laminaNegocios'), `Orden esperado catalogoVivo < laminaNegocios, recibido: ${orderIds.join(',')}`);
    await ctxClean3.close();
    console.log(`✔ Caso 3: Reordenar bloques (${orderIds.join(' -> ')})`);

    // Caso 4: Bloqueo WCAG AA y cambio válido de token de color
    res = await fetch(`${BASE_URL}/api/admin/save`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        publishMode: 'published',
        globalConfig: {
          designTokens: {
            light: {
              bgBase: '#FFFFFF',
              surface: '#F7F7F7',
              surfaceAlt: '#EFEFEF',
              textPrimary: '#AAAAAA',
              textSecondary: '#BBBBBB',
              accentPrimary: '#7A5C12',
              accentSecondary: '#1E3A2F',
            },
          },
        },
      }),
    });
    assert.equal(res.status, 400, 'Debe bloquear texto de cuerpo < 4.5:1 WCAG AA');

    res = await fetch(`${BASE_URL}/api/admin/save`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        publishMode: 'published',
        globalConfig: {
          designTokens: {
            light: {
              bgBase: '#F7F2E7',
              surface: '#FFFFFF',
              surfaceAlt: '#EAE0CC',
              textPrimary: '#141712',
              textSecondary: '#343B31',
              accentPrimary: '#1D4ED8',
              accentSecondary: '#1E3A2F',
            },
          },
        },
      }),
    });
    assert.equal(res.status, 200);
    const ctxClean4 = await browser.newContext();
    const p4 = await ctxClean4.newPage();
    await p4.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    const styleText = await p4.locator('#gca-cms-design-tokens').textContent();
    assert.ok(styleText && styleText.includes('#1D4ED8'), 'Token de color actualizado debe inyectarse en la tienda');
    await ctxClean4.close();
    console.log('✔ Caso 4: Bloqueo WCAG AA (<4.5:1) + Token de color aplicado');

    // Caso 5: Subir imagen y video vía /api/admin/media y publicar en Umma
    const fdImg = new FormData();
    const pngBytes = Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
      'base64'
    );
    fdImg.append('file', new Blob([pngBytes], { type: 'image/png' }), 'poster.png');
    const upImg = await fetch(`${BASE_URL}/api/admin/media`, {
      method: 'POST',
      headers: { 'x-cms-test-secret': ADMIN_SECRET },
      body: fdImg,
    });
    const imgJson = await upImg.json();
    assert.equal(upImg.status, 200);
    assert.ok(imgJson.url.startsWith('/uploads/cms/'));

    const fdVid = new FormData();
    fdVid.append('file', new Blob([Buffer.from('00000018667479706d703432', 'hex')], { type: 'video/mp4' }), 'demo.mp4');
    const upVid = await fetch(`${BASE_URL}/api/admin/media`, {
      method: 'POST',
      headers: { 'x-cms-test-secret': ADMIN_SECRET },
      body: fdVid,
    });
    const vidJson = await upVid.json();
    assert.equal(upVid.status, 200);
    assert.ok(vidJson.url.startsWith('/uploads/cms/'));

    res = await fetch(`${BASE_URL}/api/admin/save`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        publishMode: 'published',
        ummaExtension: {
          demo: {
            videoUrl: vidJson.url,
            posterUrl: imgJson.url,
          },
        },
      }),
    });
    assert.equal(res.status, 200);

    const ctxClean5 = await browser.newContext();
    const p5 = await ctxClean5.newPage();
    await p5.goto(`${BASE_URL}/Umma_Arquitecta`, { waitUntil: 'networkidle' });
    const ummaBody = await p5.textContent('body');
    assert.ok(!ummaBody.includes('pendiente de carga'), 'No debe mostrar texto pendiente de carga');
    await p5.click('text=Reproducir demostración');
    await p5.waitForSelector(`video[src="${vidJson.url}"]`);
    await ctxClean5.close();
    console.log('✔ Caso 5: Subida de imagen + video y reproducción en Umma');

    // Caso 6: Restaurar versión anterior de home
    const vRes = await fetch(`${BASE_URL}/api/admin/versions?pageId=home`, {
      headers: { 'x-cms-test-secret': ADMIN_SECRET },
    });
    const vJson = await vRes.json();
    assert.equal(vRes.status, 200);
    assert.ok(Array.isArray(vJson.versions) && vJson.versions.length >= 2, 'Debe haber al menos 2 versiones');
    const oldestVersion = vJson.versions[vJson.versions.length - 1];

    const rRes = await fetch(`${BASE_URL}/api/admin/restore`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ pageId: 'home', versionId: oldestVersion.versionId }),
    });
    assert.equal(rRes.status, 200);

    const ctxClean6 = await browser.newContext();
    const p6 = await ctxClean6.newPage();
    await p6.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    await p6.waitForFunction((t) => document.body.innerText.includes(t), initTitle, { timeout: 10000 });
    await ctxClean6.close();
    console.log(`✔ Caso 6: Versión ${oldestVersion.versionId} restaurada en tienda`);
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error('E2E FALLÓ:', err);
  process.exit(1);
});
