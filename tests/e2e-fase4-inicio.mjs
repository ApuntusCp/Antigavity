import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import path from 'node:path';

const BASE_URL = process.env.E2E_BASE_URL || 'http://127.0.0.1:3100';
const OUT_DIR = 'C:/Users/braya/.gemini/antigravity/brain/ff2cae93-8637-4f62-934f-aec1a3d60f8a';

async function run() {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  try {
    for (const theme of ['light', 'dark']) {
      for (const vp of [
        { name: 'desktop', width: 1920, height: 1080 },
        { name: 'mobile', width: 390, height: 844 },
      ]) {
        const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
        await ctx.addInitScript((t) => {
          try { localStorage.setItem('gca_theme', t); } catch {}
        }, theme);
        const page = await ctx.newPage();
        await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
        if (theme === 'light') {
          await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'light'));
        } else {
          await page.evaluate(() => document.documentElement.removeAttribute('data-theme'));
        }
        await page.waitForTimeout(300);

        // Verificar bloques reales de Inicio
        for (const id of ['hero', 'marquee', 'laminaNegocios', 'catalogoVivo', 'portafolio']) {
          const count = await page.locator(`[data-block-id="${id}"]`).count();
          assert.equal(count, 1, `Falta bloque ${id} en Inicio`);
        }

        await page.screenshot({ path: path.join(OUT_DIR, `fase4_inicio_${theme}_${vp.name}.png`) });

        // Verificar Header compacto <= 56px al hacer scroll
        await page.evaluate(() => window.scrollTo(0, 400));
        await page.waitForTimeout(300);
        const headerHeight = await page.locator('header').evaluate((el) => el.getBoundingClientRect().height);
        assert.ok(headerHeight <= 56, `Header height tras scroll (${theme}/${vp.name}) debe ser <=56px, es ${headerHeight}px`);
        console.log(`✔ Inicio (${theme}/${vp.name}): 5 bloques OK, Header compacto = ${headerHeight}px`);

        await ctx.close();
      }
    }
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error('E2E FASE 4 FALLÓ:', err);
  process.exit(1);
});
