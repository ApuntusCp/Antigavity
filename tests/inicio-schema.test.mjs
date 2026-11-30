import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INICIO_BLOCKS_META,
  INICIO_SCHEMA_VERSION,
  InicioConfigSchema,
  createDefaultInicioConfig,
  isValidSafeHref,
  migrateLegacyHomeToInicioConfig,
  revertInicioConfigToLegacy,
} from '../src/utils/inicio-schema.js';

test('InicioConfigSchema v1 cubre los 7 bloques reales en orden', () => {
  const cfg = createDefaultInicioConfig();
  assert.equal(cfg.schemaVersion, INICIO_SCHEMA_VERSION);
  assert.equal(InicioConfigSchema.safeParse(cfg).success, true);
  assert.deepEqual(Object.keys(cfg.blocks), [
    'header',
    'hero',
    'marquee',
    'laminaNegocios',
    'catalogoVivo',
    'portafolio',
    'footer',
  ]);
  assert.deepEqual(
    INICIO_BLOCKS_META.map((b) => b.id),
    Object.keys(cfg.blocks)
  );
});

test('Migración reversible desde home_hero legacy conserva 100% del contenido', () => {
  const legacyHome = {
    active: true,
    badge: 'La Gran Colina Arquitectos · Soluciones para Negocios',
    titleTop: 'TU NEGOCIO',
    titleGold: 'EN EL CELULAR',
    subtitle: 'Tarjetas QR y NFC para tu mostrador o mesas.',
    heroSku: 'placa-nfc-teca',
    marqueeText: '● TARJETAS QR Y NFC ● MENÚS DIGITALES',
  };

  const migrated = migrateLegacyHomeToInicioConfig(legacyHome, {});
  assert.equal(migrated.blocks.hero.visibleWeb, true);
  assert.equal(migrated.blocks.hero.titleTop, legacyHome.titleTop);
  assert.equal(migrated.blocks.marquee.text, legacyHome.marqueeText);

  const reverted = revertInicioConfigToLegacy(migrated);
  assert.deepEqual(reverted, legacyHome);
});

test('Seguridad: isValidSafeHref bloquea javascript: y data:', () => {
  assert.equal(isValidSafeHref('javascript:alert(1)'), false);
  assert.equal(isValidSafeHref('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isValidSafeHref('/negocios'), true);
  assert.equal(isValidSafeHref('https://wa.me/573027697935'), true);
  assert.equal(isValidSafeHref('mailto:GCA@lagrancolinaarquitectos.com'), true);
});
