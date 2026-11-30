import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getContrastRatio,
  validateDesignContrast,
  hasDangerousContent,
  sanitizeCmsPayload,
  getPageFormDescriptor,
  UmmaConfigSchema,
  GlobalPageSchema,
} from '../src/utils/cms-unified-schema.js';
import { signPreviewToken, verifyPreviewToken } from '../src/utils/cms-preview-token.js';

test('WCAG AA: aprueba contraste alto y bloquea texto de cuerpo < 4.5:1', () => {
  assert.ok(getContrastRatio('#141712', '#F7F2E7') >= 14);
  const okRes = validateDesignContrast({
    light: {
      bgBase: '#F7F2E7',
      surface: '#FFFFFF',
      textPrimary: '#141712',
      textSecondary: '#343B31',
      accentPrimary: '#7A5C12',
    },
  });
  assert.equal(okRes.ok, true);
  assert.equal(okRes.errors.length, 0);

  const badRes = validateDesignContrast({
    light: {
      bgBase: '#FFFFFF',
      surface: '#F7F7F7',
      textPrimary: '#AAAAAA',
    },
  });
  assert.equal(badRes.ok, false);
  assert.ok(badRes.errors.length >= 1);
});

test('Sanitización: detecta y limpia HTML/JS peligroso en payloads CMS', () => {
  assert.equal(hasDangerousContent({ title: '<script>alert(1)</script>' }), true);
  assert.equal(hasDangerousContent({ href: 'javascript:alert(1)' }), true);
  assert.equal(hasDangerousContent({ title: 'Titular limpio de arquitectura' }), false);

  const clean = sanitizeCmsPayload({
    title: 'Hola <script>evil()</script>Mundo',
    href: 'javascript:void(0)',
  });
  assert.equal(clean.title, 'Hola Mundo');
  assert.equal(clean.href.includes('javascript:'), false);
});

test('Preview Token HMAC-SHA256: valida firma y página, rechaza alterados', () => {
  const token = signPreviewToken('home', 60);
  const valid = verifyPreviewToken(token, 'home');
  assert.equal(valid.valid, true);
  assert.equal(verifyPreviewToken(token, 'umma_arquitecta').valid, false);
  assert.equal(verifyPreviewToken(`${token}x`, 'home').valid, false);
});

test('Esquema único: genera descriptores para global, home, umma_arquitecta y valida defaults', () => {
  const umma = UmmaConfigSchema.parse({});
  const global = GlobalPageSchema.parse({});
  assert.equal(umma.hero.title, 'HABLA. UMMA MODELA.');
  assert.equal(global.header.logoLabel, 'GCA');
  assert.ok(getPageFormDescriptor('global').groups.length >= 3);
  assert.ok(getPageFormDescriptor('home').groups.length >= 3);
  assert.ok(getPageFormDescriptor('umma_arquitecta').groups.length >= 3);
  assert.ok(getPageFormDescriptor('proyectos'));
});
