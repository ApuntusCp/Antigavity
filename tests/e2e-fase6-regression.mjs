import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const BASE_URL = process.env.E2E_BASE_URL || 'http://127.0.0.1:3100';

const ROUTES = [
  '/',
  '/negocios',
  '/Umma_Arquitecta',
  '/proyectos',
  '/shop',
  '/catalogos',
  '/blog',
  '/nosotros',
  '/contacto',
];

async function run() {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));

    // 1. Auditoría de rutas públicas + SEO básico
    const audit = [];
    for (const route of ROUTES) {
      const res = await page.goto(`${BASE_URL}${route}`, { waitUntil: 'domcontentloaded' });
      assert.equal(res.status(), 200, `${route} debe responder HTTP 200`);
      const seo = await page.evaluate(() => ({
        title: document.title,
        desc: document.querySelector('meta[name="description"]')?.getAttribute('content') || '',
        h1Count: document.querySelectorAll('h1').length,
      }));
      assert.ok(seo.title && seo.title.length > 5, `${route} requiere <title>`);
      assert.ok(seo.desc && seo.desc.length > 10, `${route} requiere meta description`);
      audit.push({ route, status: res.status(), title: seo.title, h1Count: seo.h1Count });
      console.log(`✔ ${route}: HTTP 200, title="${seo.title.slice(0, 38)}...", H1=${seo.h1Count}`);
    }

    // 2. Regresión de Carrito + Checkout Bold (COP)
    await page.goto(`${BASE_URL}/shop`, { waitUntil: 'networkidle' });
    const addBtn = page.locator('button[aria-label*="al carrito"]').first();
    await addBtn.click();
    await page.waitForTimeout(300);

    const cartBtnText = await page.locator('header button[aria-label*="Abrir carrito"]').textContent();
    assert.ok(cartBtnText && cartBtnText.includes('1'), `Carrito debe mostrar 1 producto, texto="${cartBtnText}"`);

    const checkoutRes = await page.goto(`${BASE_URL}/checkout`, { waitUntil: 'networkidle' });
    assert.equal(checkoutRes.status(), 200, '/checkout debe responder HTTP 200');
    const checkoutText = await page.textContent('body');
    assert.ok(
      checkoutText.includes('COP') || checkoutText.includes('$') || checkoutText.includes('Bold'),
      '/checkout debe mostrar resumen en COP / Bold'
    );
    console.log('✔ Regresión Carrito + Checkout (COP/Bold): OK');

    assert.equal(errors.length, 0, `Errores de runtime en consola: ${errors.join('; ')}`);
    await ctx.close();
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error('E2E FASE 6 FALLÓ:', err);
  process.exit(1);
});
