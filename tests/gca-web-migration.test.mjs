import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GCA_WEB_SCHEMA_VERSION,
  GcaWebConfigSchema,
  migrateLegacyToGcaWebConfig,
  revertGcaWebConfigToLegacy,
} from '../src/utils/gca-web-schema.js';
import { createDefaultNegociosConfig } from '../src/utils/negocios-schema.js';

test('migrateLegacyToGcaWebConfig valida con Zod v1 y cubre las 9 páginas', () => {
  const sampleLegacy = {
    version: 2,
    lastUpdated: '2026-11-29T18:00:00.000Z',
    general: {
      brandName: 'La Gran Colina Arquitectos — GCA',
      whatsappNumber: '573027697935',
      email: 'GCA@lagrancolinaarquitectos.com',
      heroBadge: 'GCA Phygital',
      heroHeadline: 'ESPACIOS QUE SE CONECTAN',
    },
    navbar: { active: true, links: [{ label: 'Inicio', href: '/' }, { label: 'Negocios', href: '/negocios' }] },
    banners: { topAnnouncement: { active: true, text: 'Envíos a toda Colombia' } },
    heros: { active: true, title: 'ESPACIOS QUE SE CONECTAN' },
    showcases: { active: true, models: [] },
    projectsConfig: { active: true },
    projects: [{ id: 'p1', title: 'Casa Mirador' }],
    footerConfig: { active: true, legal: 'Ley 1581 de 2012' },
    negociosConfig: createDefaultNegociosConfig(),
    ummaExtension: { active: true, versionBlender: '1.0.0', mediaItems: [{ id: 'm1', url: '/umma.png' }] },
    products: [{ id: 'placa-nfc-teca', name: 'Placa Teca', price: 89000 }],
  };

  const migrated = migrateLegacyToGcaWebConfig(sampleLegacy);
  assert.equal(migrated.schemaVersion, GCA_WEB_SCHEMA_VERSION);
  assert.equal(GcaWebConfigSchema.safeParse(migrated).success, true);

  const expectedPages = [
    'inicio',
    'negocios',
    'umma',
    'proyectos',
    'tienda',
    'catalogos',
    'articulos',
    'nosotros',
    'contacto',
  ];
  assert.deepEqual(Object.keys(migrated.paginas).sort(), expectedPages.sort());
  assert.equal(migrated.tienda.productos.length, 1);
  assert.equal(migrated.medios.archivosUmma.length, 1);
});

test('La migración es 100% reversible sin diferencias en los datos del sitio público', () => {
  const original = {
    version: 2,
    lastUpdated: '2026-11-29T18:00:00.000Z',
    general: { brandName: 'GCA', whatsappNumber: '573027697935' },
    navbar: { active: true, style: 'brutalist' },
    banners: { topAnnouncement: { active: true, text: 'Promo COP' } },
    footerConfig: { active: true, nit: '1001204714-1' },
    negociosConfig: createDefaultNegociosConfig(),
    products: [{ id: 'sku-1', name: 'Menú Digital', price: 240000 }],
  };

  const migrated = migrateLegacyToGcaWebConfig(original);
  const reverted = revertGcaWebConfigToLegacy(migrated);

  assert.deepEqual(reverted, original);
});
