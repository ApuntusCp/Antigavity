import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NEGOCIOS_SCHEMA_VERSION,
  NegociosConfigSchema,
  createDefaultNegociosConfig,
  migrateNegociosConfig,
  validateNegociosPublish,
} from '../src/utils/negocios-schema.js';
import { DEFAULT_NEGOCIOS_CONTENT } from '../src/utils/negocios-defaults.js';

test('createDefaultNegociosConfig cumple con NegociosConfigSchema v1 sin placeholders', () => {
  const cfg = createDefaultNegociosConfig();
  const parsed = NegociosConfigSchema.safeParse(cfg);
  assert.equal(parsed.success, true);
  assert.equal(cfg.schemaVersion, NEGOCIOS_SCHEMA_VERSION);
  assert.equal(cfg.faqs.length, 4);
  for (const faq of cfg.faqs) {
    assert.ok(faq.a.trim().length > 10, 'Todas las FAQ tienen respuesta real');
    assert.equal(/\{\{/.test(faq.a), false);
  }
});

test('migrateNegociosConfig migra datos v0 eliminando {{PRECIO}} y {{TESTIMONIO}}', () => {
  const migrated = migrateNegociosConfig(DEFAULT_NEGOCIOS_CONTENT);
  assert.equal(migrated.schemaVersion, NEGOCIOS_SCHEMA_VERSION);
  assert.equal(migrated.packagesSection.packages.length, 3);
  assert.equal(migrated.packagesSection.packages[0].price, '');
  assert.equal(migrated.testimonials.length, 0);
  assert.equal(/\{\{/.test(migrated.faqs[0].a), false);
});

test('validateNegociosPublish bloquea precios vacíos en paquetes visibles', () => {
  const cfg = createDefaultNegociosConfig();
  const result = validateNegociosPublish(cfg);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((e) => e.field.includes('packagesSection.packages[0].price')));
});

test('validateNegociosPublish bloquea placeholders {{...}}, imagen sin alt y enlace roto', () => {
  const cfg = createDefaultNegociosConfig();
  cfg.packagesSection.packages.forEach((p, i) => {
    p.price = (i + 1) * 150000;
  });
  cfg.hero.title = 'Oferta {{POR_CONFIRMAR}} hoy';
  cfg.hero.media = { type: 'image', url: 'https://example.com/placa.webp', posterUrl: '', alt: '' };
  cfg.hero.primaryCtaHref = 'javascript:alert(1)';

  const result = validateNegociosPublish(cfg);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((e) => e.field === 'hero.title'));
  assert.ok(result.errors.some((e) => e.field === 'hero.media.alt'));
  assert.ok(result.errors.some((e) => e.field === 'hero.primaryCtaHref'));
});

test('validateNegociosPublish aprueba configuración completa con precios reales', () => {
  const cfg = createDefaultNegociosConfig();
  cfg.packagesSection.packages[0].price = 120000;
  cfg.packagesSection.packages[1].price = 240000;
  cfg.packagesSection.packages[2].price = 180000;

  const result = validateNegociosPublish(cfg);
  assert.equal(result.valid, true, JSON.stringify(result.errors));
  assert.equal(result.errors.length, 0);
});
