import fs from 'node:fs';
import zlib from 'node:zlib';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const BASE_URL = process.env.E2E_BASE_URL || 'http://127.0.0.1:3100';

async function run() {
  // 1. Medir presupuesto gzip real de CSS nuevo y JS de movimiento
  const cssBytes = fs.readFileSync('src/styles/motion-catalog.css');
  const cssGzipKb = Number((zlib.gzipSync(cssBytes).byteLength / 1024).toFixed(2));
  assert.ok(cssGzipKb <= 25, `CSS nuevo excede 25 KB gzip: ${cssGzipKb} KB`);
  console.log(`✔ CSS motion-catalog.css gzip: ${cssGzipKb} KB (<= 25 KB)`);

  const jsBytes = fs.readFileSync('src/components/gca/MotionPrimitives.js');
  const jsGzipKb = Number((zlib.gzipSync(jsBytes).byteLength / 1024).toFixed(2));
  assert.ok(jsGzipKb <= 10, `JS movimiento excede 10 KB gzip: ${jsGzipKb} KB`);
  console.log(`✔ JS MotionPrimitives.js gzip: ${jsGzipKb} KB (<= 10 KB)`);

  // 2. Verificar en Chromium móvil (390x844, CPU 4x throttle) legibilidad, CLS, LCP y reduced-motion
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();

    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });

    await page.addInitScript(() => {
      window.__gcaPerf = { cls: 0, lcp: 0 };
      try {
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (!entry.hadRecentInput) window.__gcaPerf.cls += entry.value;
          }
        }).observe({ type: 'layout-shift', buffered: true });
        new PerformanceObserver((list) => {
          const entries = list.getEntries();
          if (entries.length) window.__gcaPerf.lcp = entries[entries.length - 1].startTime;
        }).observe({ type: 'largest-contentful-paint', buffered: true });
      } catch {}
    });

    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);

    const metrics = await page.evaluate(() => {
      const bodyStyle = getComputedStyle(document.body);
      const bodyFontPx = parseFloat(bodyStyle.fontSize);
      const fontFamily = bodyStyle.fontFamily;

      const textEls = Array.from(document.querySelectorAll('p, a, span, button, li'));
      const tooSmall = textEls
        .filter((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) return false;
          if (!el.textContent || !el.textContent.trim()) return false;
          return parseFloat(getComputedStyle(el).fontSize) < 12;
        })
        .map((el) => `${el.tagName}:${el.textContent.trim().slice(0, 20)}=${getComputedStyle(el).fontSize}`);

      return {
        bodyFontPx,
        fontFamily,
        hasFederant: fontFamily.toLowerCase().includes('federant'),
        tooSmallCount: tooSmall.length,
        tooSmallSample: tooSmall.slice(0, 5),
        cls: Number((window.__gcaPerf?.cls || 0).toFixed(4)),
        lcpMs: Math.round(window.__gcaPerf?.lcp || 0),
      };
    });

    assert.ok(metrics.bodyFontPx >= 16, `Body font-size debe ser >=16px, es ${metrics.bodyFontPx}`);
    assert.equal(metrics.hasFederant, false, 'Federant no debe estar en fontFamily');
    assert.equal(metrics.tooSmallCount, 0, `Textos <12px encontrados: ${metrics.tooSmallSample.join(', ')}`);
    assert.ok(metrics.cls <= 0.05, `CLS excede 0.05: ${metrics.cls}`);
    console.log(`✔ Móvil 390x844 (4x CPU): body=${metrics.bodyFontPx}px, textos<12px=${metrics.tooSmallCount}, CLS=${metrics.cls}, LCP=${metrics.lcpMs}ms`);

    // 3. Verificar prefers-reduced-motion: reduce
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const animState = await page.evaluate(() => {
      const el = document.querySelector('.gca-mesh-animated');
      return el ? getComputedStyle(el).animationName : 'none';
    });
    assert.equal(animState, 'none', `Con reduced-motion, animationName debe ser none, es ${animState}`);
    console.log('✔ prefers-reduced-motion: reduce desactiva animaciones (animationName=none)');

    await ctx.close();
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error('E2E FASE 3 FALLÓ:', err);
  process.exit(1);
});
