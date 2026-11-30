import assert from 'node:assert/strict';

const BASE_URL = process.env.E2E_BASE_URL || 'http://127.0.0.1:3100';
const ADMIN_SECRET = process.env.CMS_TEST_ADMIN_SECRET || 'e2e-local-secret';

async function run() {
  // 1. Acceso sin credenciales a endpoints admin debe retornar 401
  for (const [method, path] of [
    ['POST', '/api/admin/save'],
    ['GET', '/api/admin/versions?pageId=home'],
    ['POST', '/api/admin/restore'],
    ['POST', '/api/admin/media'],
  ]) {
    const res = await fetch(`${BASE_URL}${path}`, { method });
    assert.equal(res.status, 401, `${method} ${path} sin auth debe devolver 401, devolvió ${res.status}`);
  }
  console.log('✔ Seguridad 1: Endpoints admin sin token devuelven 401');

  // 2. Payload con HTML/JS peligroso debe ser bloqueado (400)
  const xssRes = await fetch(`${BASE_URL}/api/admin/save`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-cms-test-secret': ADMIN_SECRET },
    body: JSON.stringify({
      publishMode: 'published',
      homeConfig: { blocks: { hero: { titleTop: '<script>alert(1)</script>' } } },
    }),
  });
  assert.equal(xssRes.status, 400, 'XSS <script> debe ser rechazado con 400');
  console.log('✔ Seguridad 2: Inyección <script> rechazada con HTTP 400');

  // 3. MIME prohibido (text/html) en /api/admin/media debe ser rechazado (415)
  const fdHtml = new FormData();
  fdHtml.append('file', new Blob(['<h1>evil</h1>'], { type: 'text/html' }), 'evil.html');
  const mimeRes = await fetch(`${BASE_URL}/api/admin/media`, {
    method: 'POST',
    headers: { 'x-cms-test-secret': ADMIN_SECRET },
    body: fdHtml,
  });
  assert.equal(mimeRes.status, 415, 'Archivo text/html debe rechazarse con 415');
  console.log('✔ Seguridad 3: MIME text/html rechazado con HTTP 415');

  // 4. Imagen > 5 MB debe ser rechazada (413)
  const fdBig = new FormData();
  const bigBuf = new Uint8Array(5 * 1024 * 1024 + 1024);
  fdBig.append('file', new Blob([bigBuf], { type: 'image/png' }), 'big.png');
  const sizeRes = await fetch(`${BASE_URL}/api/admin/media`, {
    method: 'POST',
    headers: { 'x-cms-test-secret': ADMIN_SECRET },
    body: fdBig,
  });
  assert.equal(sizeRes.status, 413, 'Imagen > 5 MB debe rechazarse con 413');
  console.log('✔ Seguridad 4: Imagen > 5 MB rechazada con HTTP 413');

  // 5. Contraste WCAG AA < 4.5:1 en texto de cuerpo bloqueado al publicar (400)
  const wcagRes = await fetch(`${BASE_URL}/api/admin/save`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-cms-test-secret': ADMIN_SECRET },
    body: JSON.stringify({
      publishMode: 'published',
      globalConfig: {
        designTokens: {
          light: {
            bgBase: '#FFFFFF',
            surface: '#FFFFFF',
            surfaceAlt: '#EFEFEF',
            textPrimary: '#BBBBBB',
            textSecondary: '#CCCCCC',
            accentPrimary: '#7A5C12',
            accentSecondary: '#1E3A2F',
          },
        },
      },
    }),
  });
  assert.equal(wcagRes.status, 400, 'Contraste < 4.5:1 debe bloquearse con 400');
  console.log('✔ Seguridad 5: Bloqueo WCAG AA (<4.5:1) activo en servidor');
}

run().catch((err) => {
  console.error('E2E FASE 7 FALLÓ:', err);
  process.exit(1);
});
