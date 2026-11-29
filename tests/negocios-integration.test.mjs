import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createDefaultNegociosConfig,
  hasPlaceholder,
  isValidLink,
  migrateNegociosConfig,
  NegociosConfigSchema,
  validateNegociosPublish,
} from '../src/utils/negocios-schema.js';

test('Flujo completo: editar -> borrador -> validar -> publicar -> restaurar', () => {
  // 1. Estado inicial (borrador con precios vacíos)
  const draft = createDefaultNegociosConfig();
  assert.equal(draft.status, 'draft');

  // 2. Publicar sin precios debe fallar
  const prePublishCheck = validateNegociosPublish(draft);
  assert.equal(prePublishCheck.valid, false);
  assert.ok(prePublishCheck.errors.some((e) => e.field.includes('price')));

  // 3. Editar precios y guardar snapshot previo para restaurar
  const snapshotBeforeEdit = structuredClone(draft);
  const edited = structuredClone(draft);
  edited.hero.title = 'Tu tienda lista para vender más en Bogotá';
  edited.packagesSection.packages[0].price = 89000;
  edited.packagesSection.packages[1].price = 240000;
  edited.packagesSection.packages[2].price = 520000;
  edited.status = 'published';
  edited.versionNote = 'Publicación inicial con precios COP';

  // 4. Validar esquema y reglas de publicación
  const parsed = NegociosConfigSchema.safeParse(edited);
  assert.equal(parsed.success, true);
  const publishCheck = validateNegociosPublish(edited);
  assert.equal(publishCheck.valid, true, JSON.stringify(publishCheck.errors));

  // 5. Restaurar versión anterior
  const restored = migrateNegociosConfig(snapshotBeforeEdit);
  assert.equal(restored.packagesSection.packages[0].price, '');
  assert.equal(restored.status, 'draft');
});

test('Negativo: bloquea publicación con {{PRECIO}} o plantilla sin llenar', () => {
  const cfg = createDefaultNegociosConfig();
  cfg.packagesSection.packages[0].price = '{{PRECIO}}';
  cfg.packagesSection.packages[1].price = 240000;
  cfg.packagesSection.packages[2].price = 520000;
  cfg.hero.subtitle = 'Texto con {{POR_CONFIRMAR}} pendiente';

  const check = validateNegociosPublish(cfg);
  assert.equal(check.valid, false);
  assert.ok(check.errors.some((e) => e.field === 'hero.subtitle'));
  assert.ok(check.errors.some((e) => e.field.includes('packagesSection.packages[0]')));
});

test('Negativo: bloquea imagen sin texto alternativo y enlaces inseguros/rotos', () => {
  const cfg = createDefaultNegociosConfig();
  cfg.packagesSection.packages[0].price = 89000;
  cfg.packagesSection.packages[1].price = 240000;
  cfg.packagesSection.packages[2].price = 520000;

  // Imagen en paquete sin alt
  cfg.packagesSection.packages[0].image = 'https://example.com/placa.webp';
  cfg.packagesSection.packages[0].imageAlt = '';

  // Enlace roto / peligroso
  assert.equal(isValidLink('javascript:alert(1)'), false);
  assert.equal(isValidLink('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isValidLink('https://lagrancolinaarquitectos.com/shop'), true);
  assert.equal(isValidLink('/negocios'), true);

  cfg.hero.primaryCtaHref = 'javascript:alert(1)';

  const check = validateNegociosPublish(cfg);
  assert.equal(check.valid, false);
  assert.ok(check.errors.some((e) => e.field.includes('imageAlt')));
  assert.ok(check.errors.some((e) => e.field === 'hero.primaryCtaHref'));
});

test('Negativo: bloquea sección visible sin contenido (FAQ vacía)', () => {
  const cfg = createDefaultNegociosConfig();
  cfg.packagesSection.packages[0].price = 89000;
  cfg.packagesSection.packages[1].price = 240000;
  cfg.packagesSection.packages[2].price = 520000;
  cfg.faqs = [];

  const check = validateNegociosPublish(cfg);
  assert.equal(check.valid, false);
  assert.ok(check.errors.some((e) => e.field === 'faqs'));
});

test('Sanitización: hasPlaceholder detecta cualquier {{...}}', () => {
  assert.equal(hasPlaceholder('Hola {{TESTIMONIO}}'), true);
  assert.equal(hasPlaceholder('Texto normal en español de Colombia'), false);
});
