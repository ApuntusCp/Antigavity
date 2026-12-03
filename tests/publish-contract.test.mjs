import assert from 'node:assert/strict';
import { GlobalPageSchema } from '../src/utils/cms-unified-schema.js';
import { InicioConfigSchema } from '../src/utils/inicio-schema.js';
import {
  isNonEmptyPlainObject,
  formatZodFieldErrors,
  mergeGlobalBlocks,
} from '../src/utils/cms-publish-guard.js';
import {
  buildGlobalConfigPayload,
  buildDirtyPublishPayload,
} from '../../../../Gran Colina Arquitectos/GCA/src/modules/sitio/admin/publishPayloadBuilder.ts';

// 1. El payload global generado por el panel cumple 100% con GlobalPageSchema y no tiene llaves legacy
const samplePanelConfig = {
  general: {
    brandName: 'La Gran Colina Arquitectos — GCA',
    email: 'GCA@lagrancolinaarquitectos.com',
    whatsappDisplay: '+57 302 769 7935',
    city: 'Bogotá D.C., Colombia',
    address: 'Bogotá D.C., Colombia',
  },
  navbar: {
    logoUrl: '/brand/gca-logo-horizontal.png',
    logoAlt: 'Logo GCA',
    logoHeightPx: 32,
    showCart: true,
  },
  banners: {
    topAnnouncement: {
      active: true,
      text: 'ENVÍOS EN TODA COLOMBIA',
    },
  },
  inicioConfig: {
    schemaVersion: 1,
    status: 'published',
    blocks: {
      header: { visibleWeb: true, visibleMobile: true, orden: 0, logoLabel: 'GCA', logoMode: 'imagen', logoHeightPx: 28, logoFrameStyle: 'brutalista', logoShowNorthIcon: true, logoBgColor: '#0E140B', showThemeToggle: true, showCartButton: true, accentColor: '#C8FF2E' },
      hero: { visibleWeb: true, visibleMobile: true, orden: 1, badge: 'GCA · Bogotá', titleTop: 'TU NEGOCIO', titleGold: 'EN EL CELULAR', subtitle: 'Tarjetas QR y NFC para tu mostrador o mesas.', primaryCtaText: 'Soluciones', primaryCtaHref: '/negocios', secondaryCtaText: 'Tienda', secondaryCtaHref: '/shop', heroSku: 'placa-nfc-teca' },
      marquee: { visibleWeb: true, visibleMobile: true, orden: 2, text: 'TARJETAS QR Y NFC EN COLOMBIA' },
      laminaNegocios: { visibleWeb: true, visibleMobile: true, orden: 3, title: 'QUE TUS CLIENTES TE ENCUENTREN' },
      catalogoVivo: { visibleWeb: true, visibleMobile: true, orden: 4, title: 'TIENDA DE ARQUITECTURA' },
      portafolio: { visibleWeb: true, visibleMobile: true, orden: 5, title: 'ARQUITECTURA DE AUTOR' },
      footer: { visibleWeb: true, visibleMobile: true, orden: 6, brandTitle: 'LA GRAN COLINA ARQUITECTOS', email: 'GCA@lagrancolinaarquitectos.com', phone: '+57 302 769 7935', city: 'Bogotá D.C., Colombia' },
    },
  },
};

const globalPayload = buildGlobalConfigPayload(samplePanelConfig);
for (const legacyKey of ['navbar', 'banners', 'footerConfig', 'typography', 'theme']) {
  assert.equal(legacyKey in globalPayload, false, `No debe incluir llave legacy ${legacyKey}`);
}
const parsedGlobal = GlobalPageSchema.safeParse(globalPayload);
assert.equal(parsedGlobal.success, true, 'globalPayload debe validar contra GlobalPageSchema');

const parsedHome = InicioConfigSchema.safeParse(samplePanelConfig.inicioConfig);
assert.equal(parsedHome.success, true, 'inicioConfig debe validar contra InicioConfigSchema');

// 2. Dirty tracking: sin cambios -> dirtySections vacío; cambio en hero -> solo homeConfig y no vacía global
const noDiff = buildDirtyPublishPayload({
  currentConfig: samplePanelConfig,
  baselineConfig: structuredClone(samplePanelConfig),
  mappedProducts: [{ sku: 'placa-nfc-teca', name: 'Placa' }],
  baselineProducts: [{ sku: 'placa-nfc-teca', name: 'Placa' }],
});
assert.deepEqual(noDiff.dirtySections, []);

const modifiedConfig = structuredClone(samplePanelConfig);
modifiedConfig.inicioConfig.blocks.hero.titleTop = 'NUEVO TITULAR';
const withDiff = buildDirtyPublishPayload({
  currentConfig: modifiedConfig,
  baselineConfig: samplePanelConfig,
  mappedProducts: [{ sku: 'placa-nfc-teca', name: 'Placa' }],
  baselineProducts: [{ sku: 'placa-nfc-teca', name: 'Placa' }],
});
assert.deepEqual(withDiff.dirtySections, ['homeConfig']);
assert.equal('globalConfig' in withDiff.payload, false);

// 3. Guardia del servidor: mergeGlobalBlocks conserva bloques existentes ante payload parcial
const existingGlobalDoc = {
  blocks: [
    { type: 'header_config', content: { logoLabel: 'GCA', logoHeightPx: 30 } },
    { type: 'footer_config', content: { brandTitle: 'LA GRAN COLINA ARQUITECTOS', email: 'GCA@lagrancolinaarquitectos.com' } },
    { type: 'marquee_config', content: { visible: true, text: 'MARQUESINA ACTIVA' } },
    { type: 'design_tokens', content: { radiusPx: 4 } },
  ],
};
const merged = mergeGlobalBlocks(existingGlobalDoc, { header: { logoHeightPx: 40 } });
assert.equal(merged.find((b) => b.type === 'header_config').content.logoHeightPx, 40);
assert.equal(merged.find((b) => b.type === 'header_config').content.logoLabel, 'GCA');
assert.equal(merged.find((b) => b.type === 'footer_config').content.brandTitle, 'LA GRAN COLINA ARQUITECTOS');
assert.equal(merged.find((b) => b.type === 'marquee_config').content.text, 'MARQUESINA ACTIVA');
assert.equal(merged.find((b) => b.type === 'design_tokens').content.radiusPx, 4);

// 4. Objetos vacíos rechazados por isNonEmptyPlainObject y errores Zod por campo
assert.equal(isNonEmptyPlainObject({}), false);
assert.equal(isNonEmptyPlainObject({ a: undefined }), false);
assert.equal(isNonEmptyPlainObject({ a: 1 }), true);

const badHome = structuredClone(samplePanelConfig.inicioConfig);
badHome.blocks.hero.primaryCtaHref = 'javascript:alert(1)';
const badParsed = InicioConfigSchema.safeParse(badHome);
assert.equal(badParsed.success, false);
const fieldErrs = formatZodFieldErrors(badParsed.error, 'homeConfig');
assert.ok(fieldErrs.some((e) => e.path.includes('primaryCtaHref')));

console.log('ALL_PUBLISH_CONTRACT_TESTS_PASSED');
