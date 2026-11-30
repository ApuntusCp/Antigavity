import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import path from 'node:path';

const BASE_URL = process.env.E2E_BASE_URL || 'http://127.0.0.1:3100';
const OUT_DIR = 'C:/Users/braya/.gemini/antigravity/brain/ff2cae93-8637-4f62-934f-aec1a3d60f8a';

async function run() {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  try {
    for (const theme of ['light', 'dark']) {
      const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
      await ctx.addInitScript((t) => {
        try { localStorage.setItem('gca_theme', t); } catch {}
      }, theme);
      const page = await ctx.newPage();
      await page.goto(`${BASE_URL}/Umma_Arquitecta`, { waitUntil: 'networkidle' });
      if (theme === 'light') {
        await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'light'));
      } else {
        await page.evaluate(() => document.documentElement.removeAttribute('data-theme'));
      }
      await page.waitForTimeout(300);

      const bodyText = await page.textContent('body');
      assert.ok(!bodyText.toLowerCase().includes('pendiente de carga'), 'No debe existir texto pendiente de carga');
      assert.ok(bodyText.includes('Demostración ilustrativa'), 'Debe mostrar etiqueta Demostración ilustrativa');

      // Verificar sub-nav en UNA sola fila
      const navMetrics = await page.locator('[data-testid="umma-subnav"] a').evaluateAll((links) => {
        const tops = new Set(links.map((a) => Math.round(a.getBoundingClientRect().top)));
        return { count: links.length, rows: tops.size };
      });
      assert.equal(navMetrics.rows, 1, `Sub-nav de Umma debe estar en 1 sola fila, filas=${navMetrics.rows}`);

      await page.screenshot({ path: path.join(OUT_DIR, `fase5_umma_${theme}_desktop.png`) });

      // Verificar auto-hide al bajar y reaparición al subir
      await page.evaluate(() => window.scrollTo(0, 700));
      await page.waitForTimeout(250);
      const hiddenDown = await page.locator('[data-testid="umma-subnav"]').getAttribute('data-hidden');
      assert.equal(hiddenDown, 'true', 'Sub-nav debe ocultarse al bajar');

      await page.evaluate(() => window.scrollTo(0, 300));
      await page.waitForTimeout(250);
      const hiddenUp = await page.locator('[data-testid="umma-subnav"]').getAttribute('data-hidden');
      assert.equal(hiddenUp, 'false', 'Sub-nav debe reaparecer al subir');

      console.log(`✔ Umma (${theme}): 1 sola fila (${navMetrics.count} links), auto-hide/reappear OK, 0 "pendiente"`);
      await ctx.close();
    }
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error('E2E FASE 5 FALLÓ:', err);
  process.exit(1);
});
