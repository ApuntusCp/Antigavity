import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import path from 'node:path';
import { getContrastRatio } from '../src/utils/cms-unified-schema.js';

const BASE_URL = process.env.E2E_BASE_URL || 'http://127.0.0.1:3100';
const OUT_DIR = 'C:/Users/braya/.gemini/antigravity/brain/ff2cae93-8637-4f62-934f-aec1a3d60f8a';

const CONTRAST_PAIRS = [
  // Dirección 1: Plano vivo
  { name: 'Plano vivo · Hero texto principal sobre papel cálido', fg: '#141712', bg: '#FAF7EE', min: 7.0 },
  { name: 'Plano vivo · Hero subtítulo sobre papel cálido', fg: '#2D332B', bg: '#FAF7EE', min: 7.0 },
  { name: 'Plano vivo · Lámina 01 texto sobre tarjeta blanca', fg: '#141712', bg: '#FFFFFF', min: 7.0 },
  { name: 'Plano vivo · Portafolio tarjeta clara sobre banda verde-tinta', fg: '#141712', bg: '#FAF7EE', min: 7.0 },
  // Dirección 2: Taller dorado
  { name: 'Taller dorado · Hero texto principal sobre marfil', fg: '#141712', bg: '#FBF9F4', min: 7.0 },
  { name: 'Taller dorado · Lámina 01 tarjeta marfil', fg: '#141712', bg: '#FAF7EE', min: 7.0 },
  { name: 'Taller dorado · Catálogo tarjeta blanca', fg: '#141712', bg: '#FFFFFF', min: 7.0 },
  { name: 'Taller dorado · Portafolio tarjeta blanca', fg: '#141712', bg: '#FFFFFF', min: 7.0 },
];

async function run() {
  // 1. Verificación automática de contraste WCAG AA / AAA
  for (const pair of CONTRAST_PAIRS) {
    const ratio = getContrastRatio(pair.fg, pair.bg);
    assert.ok(ratio >= pair.min, `${pair.name}: contraste ${ratio}:1 < ${pair.min}:1`);
    console.log(`✔ Contraste ${pair.name}: ${ratio}:1 (>= ${pair.min}:1)`);
  }

  // 2. Capturas reales 1920x1080 en modo claro para ambas direcciones
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  try {
    for (const dir of ['plano-vivo', 'taller-dorado']) {
      const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
      await ctx.addInitScript(() => {
        try {
          localStorage.setItem('gca_theme', 'light');
        } catch {}
      });
      const page = await ctx.newPage();
      await page.goto(`${BASE_URL}/?lightDir=${dir}`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'light'));
      await page.waitForTimeout(450);

      await page.screenshot({ path: path.join(OUT_DIR, `fase2_${dir}_hero.png`) });

      const lamina = page.locator('[data-block-id="laminaNegocios"]');
      if ((await lamina.count()) > 0) {
        await lamina.scrollIntoViewIfNeeded();
        await page.waitForTimeout(350);
        await page.screenshot({ path: path.join(OUT_DIR, `fase2_${dir}_lamina01.png`) });
      }

      const catalogo = page.locator('[data-block-id="catalogoVivo"]');
      if ((await catalogo.count()) > 0) {
        await catalogo.scrollIntoViewIfNeeded();
        await page.waitForTimeout(350);
        await page.screenshot({ path: path.join(OUT_DIR, `fase2_${dir}_catalogo.png`) });
      }

      await ctx.close();
      console.log(`✔ Capturas generadas para ${dir}`);
    }
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error('E2E FASE 2 FALLÓ:', err);
  process.exit(1);
});
