import { z } from 'zod';
import { InicioConfigSchema, isValidSafeHref } from './inicio-schema.js';

export const CMS_UNIFIED_SCHEMA_VERSION = 2;

export const CURATED_FONTS = [
  { id: 'plus-jakarta', label: 'Plus Jakarta Sans (Legible / Moderna)', cssVar: 'var(--font-plus-jakarta), system-ui, sans-serif' },
  { id: 'space-grotesk', label: 'Space Grotesk (Arquitectónica)', cssVar: 'var(--font-space-grotesk), system-ui, sans-serif' },
  { id: 'inter', label: 'Inter (Neutra Editorial)', cssVar: 'var(--font-inter), system-ui, sans-serif' },
  { id: 'science-gothic', label: 'Science Gothic (Display GCA)', cssVar: 'var(--font-science-gothic), system-ui, sans-serif' },
  { id: 'jetbrains-mono', label: 'JetBrains Mono (Técnica / Cotas)', cssVar: 'var(--font-jetbrains-mono), monospace' },
];

export const ANIMATION_PRESETS = ['off', 'subtle', 'dynamic', 'intense'];
export const SHADOW_LEVELS = ['none', 'soft', 'brutal', 'elevated'];
export const SECTION_BG_PRESETS = ['auto', 'base', 'warm-paper', 'sand', 'ochre', 'ink-green', 'obsidian', 'grid-blueprint'];

const ColorHexSchema = z
  .string()
  .regex(/^#[0-9A-Fa-f]{6}$/, 'Color hexadecimal de 6 dígitos requerido (ej. #141712).');

const SafeUrlSchema = z
  .string()
  .refine((v) => v === '' || isValidSafeHref(v) || v.startsWith('data:image/'), {
    message: 'URL no segura o formato inválido.',
  });

// ---------------------------------------------------------------------------
// WCAG 2.1 Contrast & Sanitization
// ---------------------------------------------------------------------------

export function hexToRgb(hex) {
  if (typeof hex !== 'string') return null;
  const clean = hex.trim().replace(/^#/, '');
  if (clean.length === 3) {
    return {
      r: parseInt(clean[0] + clean[0], 16),
      g: parseInt(clean[1] + clean[1], 16),
      b: parseInt(clean[2] + clean[2], 16),
    };
  }
  if (clean.length !== 6 || !/^[0-9A-Fa-f]{6}$/.test(clean)) return null;
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

export function relativeLuminance(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const toLinear = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(rgb.r) + 0.7152 * toLinear(rgb.g) + 0.0722 * toLinear(rgb.b);
}

export function getContrastRatio(hexA, hexB) {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

/**
 * Evalúa tokens de diseño claro y oscuro según WCAG 2.1 AA.
 * Bloquea si el texto de cuerpo (textPrimary sobre bgBase o surface) queda bajo 4.5:1.
 */
export function validateDesignContrast(designTokens) {
  const errors = [];
  const warnings = [];
  if (!designTokens || typeof designTokens !== 'object') {
    return { ok: true, errors, warnings };
  }

  for (const themeKey of ['light', 'dark']) {
    const t = designTokens[themeKey];
    if (!t || typeof t !== 'object') continue;
    const label = themeKey === 'light' ? 'Modo Claro' : 'Modo Oscuro';

    if (t.textPrimary && t.bgBase) {
      const ratio = getContrastRatio(t.textPrimary, t.bgBase);
      if (ratio < 4.5) {
        errors.push(`${label}: texto de cuerpo (${t.textPrimary}) sobre fondo (${t.bgBase}) tiene contraste ${ratio}:1 (< 4.5:1 WCAG AA).`);
      }
    }
    if (t.textPrimary && t.surface) {
      const ratio = getContrastRatio(t.textPrimary, t.surface);
      if (ratio < 4.5) {
        errors.push(`${label}: texto de cuerpo (${t.textPrimary}) sobre tarjeta (${t.surface}) tiene contraste ${ratio}:1 (< 4.5:1 WCAG AA).`);
      }
    }
    if (t.textSecondary && t.bgBase) {
      const ratio = getContrastRatio(t.textSecondary, t.bgBase);
      if (ratio < 4.5) {
        warnings.push(`${label}: texto secundario (${t.textSecondary}) sobre fondo (${t.bgBase}) tiene contraste ${ratio}:1 (< 4.5:1).`);
      }
    }
    if (t.accentPrimary && t.bgBase) {
      const ratio = getContrastRatio(t.accentPrimary, t.bgBase);
      if (ratio < 3.0) {
        warnings.push(`${label}: acento principal (${t.accentPrimary}) sobre fondo (${t.bgBase}) tiene contraste ${ratio}:1 (< 3.0:1 UI AA).`);
      }
    }
  }

  return { ok: errors.length === 0, errors, warnings };
}

const DANGEROUS_PATTERNS = [
  /<\s*script\b/i,
  /<\s*iframe\b/i,
  /javascript\s*:/i,
  /vbscript\s*:/i,
  /\bon(?:error|load|click|mouseover|focus)\s*=/i,
  /data\s*:\s*text\/html/i,
];

export function hasDangerousContent(value) {
  if (typeof value === 'string') {
    return DANGEROUS_PATTERNS.some((re) => re.test(value));
  }
  if (Array.isArray(value)) {
    return value.some(hasDangerousContent);
  }
  if (value && typeof value === 'object') {
    return Object.values(value).some(hasDangerousContent);
  }
  return false;
}

export function sanitizeCmsString(str) {
  if (typeof str !== 'string') return str;
  return str
    .replace(/<\s*script[^>]*>[\s\S]*?<\s*\/\s*script\s*>/gi, '')
    .replace(/<\s*iframe[^>]*>[\s\S]*?<\s*\/\s*iframe\s*>/gi, '')
    .replace(/javascript\s*:/gi, '')
    .replace(/vbscript\s*:/gi, '')
    .replace(/\bon(?:error|load|click|mouseover|focus)\s*=/gi, 'data-blocked=');
}

export function sanitizeCmsPayload(input) {
  if (typeof input === 'string') return sanitizeCmsString(input);
  if (Array.isArray(input)) return input.map(sanitizeCmsPayload);
  if (input && typeof input === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(input)) {
      out[k] = sanitizeCmsPayload(v);
    }
    return out;
  }
  return input;
}

// ---------------------------------------------------------------------------
// Design Tokens Schema (Claro y Oscuro)
// ---------------------------------------------------------------------------

export const ThemePaletteSchema = z.object({
  bgBase: ColorHexSchema,
  surface: ColorHexSchema,
  surfaceAlt: ColorHexSchema,
  textPrimary: ColorHexSchema,
  textSecondary: ColorHexSchema,
  accentPrimary: ColorHexSchema,
  accentSecondary: ColorHexSchema,
});

export const DesignTokensSchema = z.object({
  dark: ThemePaletteSchema.default({
    bgBase: '#070908',
    surface: '#101A15',
    surfaceAlt: '#17261F',
    textPrimary: '#F7F4EC',
    textSecondary: '#C7CFC6',
    accentPrimary: '#D4AF37',
    accentSecondary: '#C8FF2E',
  }),
  light: ThemePaletteSchema.default({
    bgBase: '#F7F2E7',
    surface: '#FFFFFF',
    surfaceAlt: '#EAE0CC',
    textPrimary: '#141712',
    textSecondary: '#343B31',
    accentPrimary: '#7A5C12',
    accentSecondary: '#1E3A2F',
  }),
  fontMain: z.string().default('plus-jakarta'),
  fontDisplay: z.string().default('space-grotesk'),
  fontMono: z.string().default('jetbrains-mono'),
  radiusPx: z.number().min(0).max(24).default(0),
  shadowLevel: z.enum(SHADOW_LEVELS).default('brutal'),
  animationPreset: z.enum(ANIMATION_PRESETS).default('subtle'),
});

export const SectionOverrideSchema = z.object({
  bgPreset: z.enum(SECTION_BG_PRESETS).default('auto'),
  animationPreset: z.enum(['inherit', ...ANIMATION_PRESETS]).default('inherit'),
});

// ---------------------------------------------------------------------------
// Global Schema (Header, Footer, Marquesina, Design Tokens)
// ---------------------------------------------------------------------------

export const GlobalPageSchema = z.object({
  schemaVersion: z.literal(CMS_UNIFIED_SCHEMA_VERSION).default(CMS_UNIFIED_SCHEMA_VERSION),
  header: z.object({
    logoLabel: z.string().min(1).default('GCA'),
    logoUrl: SafeUrlSchema.default('/brand/gca-logo-horizontal.png'),
    logoAlt: z.string().default('Logo GCA — La Gran Colina Arquitectos'),
    logoMode: z.enum(['imagen', 'texto', 'imagen_y_texto']).default('imagen'),
    logoHeightPx: z.number().min(20).max(64).default(28),
    logoFrameStyle: z.enum(['brutalista', 'limpio', 'sin_marco']).default('brutalista'),
    logoShowNorthIcon: z.boolean().default(true),
    logoBgColor: ColorHexSchema.default('#0E140B'),
    showThemeToggle: z.boolean().default(true),
    showCartButton: z.boolean().default(true),
  }).prefault({}),
  marquee: z.object({
    visible: z.boolean().default(true),
    text: z.string().min(3).default('PLACAS INTELIGENTES NFC + QR · MENÚS DIGITALES · SOFTWARE ARQUITECTÓNICO UMMA'),
    speedSeconds: z.number().min(8).max(60).default(26),
  }).prefault({}),
  footer: z.object({
    brandTitle: z.string().default('LA GRAN COLINA ARQUITECTOS'),
    legalName: z.string().default('APONTE S.A.S.'),
    email: z.string().default('arquitectura@lagrancolinaarquitectos.com'),
    phone: z.string().default('+57 300 000 0000'),
    city: z.string().default('Bogotá D.C., Colombia'),
    copyright: z.string().default('© 2026 APONTE S.A.S. — Todos los derechos reservados.'),
  }).prefault({}),
  designTokens: DesignTokensSchema.default({}),
});

// ---------------------------------------------------------------------------
// Umma Arquitecta Schema (100% Editable desde M16)
// ---------------------------------------------------------------------------

export const UmmaMetricSchema = z.object({
  id: z.string().min(1),
  value: z.number(),
  suffix: z.string().default(''),
  label: z.string().min(1),
  verifiedAt: z.string().default(''),
});

export const UmmaStepSchema = z.object({
  step: z.string().min(1),
  title: z.string().min(1),
  text: z.string().min(1),
});

export const UmmaMediaItemSchema = z.object({
  id: z.string().min(1),
  kind: z.enum(['image', 'gif', 'video', 'model3d']).default('image'),
  title: z.string().min(1),
  url: SafeUrlSchema.default(''),
  dimsMm: z.string().default('Paramétrico (mm)'),
  program: z.string().default('Blender 4.2 LTS & Fusion'),
  note: z.string().default(''),
});

export const UmmaCompatRowSchema = z.object({
  program: z.string().min(1),
  version: z.string().min(1),
  status: z.string().min(1),
  notes: z.string().default(''),
});

export const UmmaPlanSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  priceCop: z.string().min(1),
  period: z.string().default('/ mes'),
  badge: z.string().default(''),
  features: z.array(z.string()).default([]),
  ctaText: z.string().default('Elegir plan'),
  ctaHref: SafeUrlSchema.default('/shop'),
  highlighted: z.boolean().default(false),
});

export const UmmaFaqItemSchema = z.object({
  q: z.string().min(1),
  a: z.string().min(1),
});

export const UmmaConfigSchema = z.object({
  schemaVersion: z.literal(CMS_UNIFIED_SCHEMA_VERSION).default(CMS_UNIFIED_SCHEMA_VERSION),
  active: z.boolean().default(true),
  hero: z.object({
    badge: z.string().default('Blender 4.2 LTS · Autodesk Fusion'),
    title: z.string().min(1).default('HABLA. UMMA MODELA.'),
    subtitle: z.string().min(5).default('La extensión con inteligencia artificial para Autodesk Fusion y Blender 4.2 LTS que transforma lenguaje natural en modelos paramétricos precisos y editables en milímetros mediante scripts Python validados por AST.'),
    primaryCtaText: z.string().default('Ver planes y licencias'),
    primaryCtaHref: SafeUrlSchema.default('#planes'),
    secondaryCtaText: z.string().default('Descargar extensión'),
    secondaryCtaHref: SafeUrlSchema.default('#descargas'),
    demoBadge: z.string().default('Demostración ilustrativa'),
    demoDefaultPrompt: z.string().default('Caja con pared de 80 x 60 x 40 mm y espesor 5 mm'),
  }).prefault({}),
  metrics: z.array(UmmaMetricSchema).default([
    { id: 'tests', value: 57, suffix: '/57', label: 'Pruebas AST aprobadas', verifiedAt: 'Verificado 2026-11' },
    { id: 'tokens', value: 0, suffix: ' tokens', label: 'Editor 3D local paramétrico', verifiedAt: 'Verificado 2026-11' },
    { id: 'grace', value: 7, suffix: ' días', label: 'Período de gracia offline', verifiedAt: 'Verificado 2026-11' },
  ]),
  howItWorks: z.array(UmmaStepSchema).default([
    { step: '01', title: 'Describe en lenguaje natural', text: 'Indica dimensiones en milímetros, espesores y relaciones geométricas.' },
    { step: '02', title: 'Validación AST segura', text: 'Umma inspecciona el script Python antes de ejecutarlo para bloquear operaciones inseguras.' },
    { step: '03', title: 'Modelado paramétrico nativo', text: 'Genera sólidos o mallas editables directamente en Fusion o Blender 4.2 LTS.' },
    { step: '04', title: 'Ajusta PARAMS sin gastar tokens', text: 'Modifica cotas en mm desde el panel local y exporta a 3MF, STL o STEP.' },
  ]),
  demo: z.object({
    eyebrow: z.string().default('Demostración'),
    title: z.string().default('VIDEO DEMO (60 SEGUNDOS)'),
    videoUrl: SafeUrlSchema.default(''),
    posterUrl: SafeUrlSchema.default(''),
    caption: z.string().default('Carga diferida activada: el reproductor solo solicita el video al pulsar reproducir.'),
    transcript: z.string().default('1) Apertura del panel Umma en Blender/Fusion · 2) Orden con medidas en mm · 3) Validación AST y confirmación · 4) Ajuste de PARAMS a 0 tokens y exportación 3MF/STL.'),
  }).prefault({}),
  mediaItems: z.array(UmmaMediaItemSchema).default([]),
  compatibility: z.array(UmmaCompatRowSchema).default([
    { program: 'Blender', version: '4.2 LTS (x64)', status: 'Soportado', notes: 'Windows 10 / 11' },
    { program: 'Autodesk Fusion', version: 'Versión vigente', status: 'Soportado', notes: 'API Python nativa' },
  ]),
  securityAst: z.object({
    title: z.string().default('SEGURIDAD CON VALIDADOR AST'),
    summary: z.string().default('Cada script generado pasa por análisis de árbol de sintaxis abstracta (AST) antes de ejecutarse en tu equipo.'),
    blockedOps: z.array(z.string()).default(['os.system / subprocess', 'Acceso arbitrario a red o archivos fuera del proyecto', 'eval / exec dinámico']),
  }).prefault({}),
  plans: z.array(UmmaPlanSchema).default([
    {
      id: 'mensual',
      name: 'Plan Mensual',
      priceCop: '$49.000 COP',
      period: '/ mes',
      badge: 'Flexible',
      features: ['Blender 4.2 LTS y Fusion', 'Editor 3D local a 0 tokens', 'Validador AST integrado'],
      ctaText: 'Adquirir licencia',
      ctaHref: '/shop',
      highlighted: false,
    },
    {
      id: 'anual',
      name: 'Plan Anual',
      priceCop: '$449.000 COP',
      period: '/ año',
      badge: 'Mayor ahorro',
      features: ['Todo lo del plan mensual', 'Actualizaciones incluidas 12 meses', 'Soporte prioritario'],
      ctaText: 'Elegir anual',
      ctaHref: '/shop',
      highlighted: true,
    },
  ]),
  downloads: z.object({
    versionBlender: z.string().default('1.0.0'),
    versionFusion: z.string().default('2.1.0'),
    sizeBlenderMb: z.string().default('4.2 MB'),
    sizeFusionMb: z.string().default('3.8 MB'),
    sha256Blender: z.string().default('EC85B4F56D2E24B71F993FEC9F05C155DF9A858D4C3265D8B4AD01BF00FC2C43'),
    sha256Fusion: z.string().default(''),
    downloadUrl: SafeUrlSchema.default('/Umma_Arquitecta/descargas'),
  }).prefault({}),
  faq: z.array(UmmaFaqItemSchema).default([
    { q: '¿Qué necesito para usar Umma Arquitecta?', a: 'Windows 10 u 11 (x64) con Blender 4.2 LTS o Autodesk Fusion vigente.' },
    { q: '¿Puedo trabajar sin gastar tokens?', a: 'Sí. El Editor 3D con parámetros en mm (0 tokens) y la exportación funcionan localmente.' },
  ]),
  support: z.object({
    email: z.string().default('soporte@lagrancolinaarquitectos.com'),
    responseSla: z.string().default('24 horas hábiles'),
  }).prefault({}),
  seo: z.object({
    title: z.string().default('Umma Arquitecta — Extensión con IA para Blender y Autodesk Fusion'),
    description: z.string().default('Modelos paramétricos precisos y editables en milímetros con validación AST para Blender 4.2 LTS y Autodesk Fusion.'),
    softwarePriceLowCop: z.string().default('49000'),
  }).prefault({}),
  sectionVisibility: z.record(z.string(), z.boolean()).default({
    hero: true,
    metrics: true,
    howItWorks: true,
    demo: true,
    models: true,
    compatibility: true,
    securityAst: true,
    plans: true,
    installation: true,
    downloads: true,
    faq: true,
    support: true,
  }),
  sectionOrder: z.array(z.string()).default([
    'hero',
    'metrics',
    'howItWorks',
    'demo',
    'models',
    'compatibility',
    'securityAst',
    'plans',
    'installation',
    'downloads',
    'faq',
    'support',
  ]),
  sectionOverrides: z.record(z.string(), SectionOverrideSchema).default({}),
});

export function createDefaultUmmaConfig() {
  return UmmaConfigSchema.parse({});
}

export function createDefaultGlobalConfig() {
  return GlobalPageSchema.parse({});
}

// ---------------------------------------------------------------------------
// Registro único de páginas y descriptor automático de formularios para M16
// ---------------------------------------------------------------------------

export const CMS_PAGE_REGISTRY = {
  global: {
    id: 'global',
    label: 'Global (Header, Footer y Diseño)',
    route: '/',
    schema: GlobalPageSchema,
    groups: [
      {
        id: 'header',
        title: 'Barra Superior & Logo',
        fields: [
          { path: 'header.logoLabel', label: 'Texto de marca', kind: 'text' },
          { path: 'header.logoMode', label: 'Modo de logo', kind: 'select', options: ['imagen', 'texto', 'imagen_y_texto'] },
          { path: 'header.logoUrl', label: 'Imagen de logo', kind: 'media', accept: 'image/*' },
          { path: 'header.logoAlt', label: 'Texto alternativo del logo', kind: 'text' },
          { path: 'header.logoHeightPx', label: 'Altura del logo (px)', kind: 'number', min: 20, max: 64 },
          { path: 'header.logoFrameStyle', label: 'Estilo de marco', kind: 'select', options: ['brutalista', 'limpio', 'sin_marco'] },
          { path: 'header.logoBgColor', label: 'Fondo del marco de logo', kind: 'color' },
          { path: 'header.logoShowNorthIcon', label: 'Mostrar brújula Norte', kind: 'boolean' },
          { path: 'header.showThemeToggle', label: 'Mostrar botón de tema', kind: 'boolean' },
          { path: 'header.showCartButton', label: 'Mostrar botón de carrito', kind: 'boolean' },
        ],
      },
      {
        id: 'marquee',
        title: 'Marquesina Superior',
        fields: [
          { path: 'marquee.visible', label: 'Marquesina visible', kind: 'boolean' },
          { path: 'marquee.text', label: 'Texto de marquesina', kind: 'textarea' },
          { path: 'marquee.speedSeconds', label: 'Velocidad (segundos)', kind: 'number', min: 8, max: 60 },
        ],
      },
      {
        id: 'designTokens',
        title: 'Tokens de Diseño (Claro / Oscuro / Tipografía / Movimiento)',
        fields: [
          { path: 'designTokens.light.bgBase', label: 'Claro · Fondo base', kind: 'color', wcagAgainst: 'designTokens.light.textPrimary' },
          { path: 'designTokens.light.surface', label: 'Claro · Tarjeta / Superficie', kind: 'color', wcagAgainst: 'designTokens.light.textPrimary' },
          { path: 'designTokens.light.surfaceAlt', label: 'Claro · Sección alternada', kind: 'color' },
          { path: 'designTokens.light.textPrimary', label: 'Claro · Texto principal', kind: 'color', wcagTarget: 'designTokens.light.bgBase' },
          { path: 'designTokens.light.textSecondary', label: 'Claro · Texto secundario', kind: 'color' },
          { path: 'designTokens.light.accentPrimary', label: 'Claro · Acento principal', kind: 'color' },
          { path: 'designTokens.light.accentSecondary', label: 'Claro · Acento secundario', kind: 'color' },
          { path: 'designTokens.dark.bgBase', label: 'Oscuro · Fondo base', kind: 'color' },
          { path: 'designTokens.dark.surface', label: 'Oscuro · Tarjeta / Superficie', kind: 'color' },
          { path: 'designTokens.dark.textPrimary', label: 'Oscuro · Texto principal', kind: 'color' },
          { path: 'designTokens.dark.accentPrimary', label: 'Oscuro · Acento principal', kind: 'color' },
          { path: 'designTokens.dark.accentSecondary', label: 'Oscuro · Acento secundario', kind: 'color' },
          { path: 'designTokens.fontMain', label: 'Tipografía de cuerpo', kind: 'select', options: CURATED_FONTS.map((f) => f.id) },
          { path: 'designTokens.fontDisplay', label: 'Tipografía de titulares', kind: 'select', options: CURATED_FONTS.map((f) => f.id) },
          { path: 'designTokens.fontMono', label: 'Tipografía técnica / cotas', kind: 'select', options: CURATED_FONTS.map((f) => f.id) },
          { path: 'designTokens.radiusPx', label: 'Radio de bordes (px)', kind: 'number', min: 0, max: 24 },
          { path: 'designTokens.shadowLevel', label: 'Estilo de sombras', kind: 'select', options: SHADOW_LEVELS },
          { path: 'designTokens.animationPreset', label: 'Preset de animación global', kind: 'select', options: ANIMATION_PRESETS },
        ],
      },
      {
        id: 'footer',
        title: 'Pie de Página (Footer)',
        fields: [
          { path: 'footer.brandTitle', label: 'Nombre de marca', kind: 'text' },
          { path: 'footer.legalName', label: 'Razón social', kind: 'text' },
          { path: 'footer.email', label: 'Correo institucional', kind: 'text' },
          { path: 'footer.phone', label: 'Teléfono / WhatsApp', kind: 'text' },
          { path: 'footer.city', label: 'Ciudad', kind: 'text' },
          { path: 'footer.copyright', label: 'Texto legal / copyright', kind: 'text' },
        ],
      },
    ],
  },
  home: {
    id: 'home',
    label: 'Inicio',
    route: '/',
    schema: InicioConfigSchema,
    groups: [
      {
        id: 'hero',
        title: 'Portada Hero 3D',
        fields: [
          { path: 'blocks.hero.badge', label: 'Etiqueta superior (Kicker)', kind: 'text' },
          { path: 'blocks.hero.titleTop', label: 'Titular línea 1', kind: 'text' },
          { path: 'blocks.hero.titleGold', label: 'Titular línea 2 (acento)', kind: 'text' },
          { path: 'blocks.hero.subtitle', label: 'Subtítulo', kind: 'textarea' },
          { path: 'blocks.hero.primaryCtaText', label: 'Botón principal (texto)', kind: 'text' },
          { path: 'blocks.hero.primaryCtaHref', label: 'Botón principal (enlace)', kind: 'url' },
          { path: 'blocks.hero.secondaryCtaText', label: 'Botón secundario (texto)', kind: 'text' },
          { path: 'blocks.hero.secondaryCtaHref', label: 'Botón secundario (enlace)', kind: 'url' },
        ],
      },
      {
        id: 'laminaNegocios',
        title: 'Lámina 01 · Negocios',
        fields: [
          { path: 'blocks.laminaNegocios.eyebrow', label: 'Etiqueta superior', kind: 'text' },
          { path: 'blocks.laminaNegocios.title', label: 'Titular', kind: 'text' },
          { path: 'blocks.laminaNegocios.description', label: 'Descripción', kind: 'textarea' },
        ],
      },
      {
        id: 'catalogoVivo',
        title: 'Lámina 02 · Catálogo en vivo',
        fields: [
          { path: 'blocks.catalogoVivo.eyebrow', label: 'Etiqueta superior', kind: 'text' },
          { path: 'blocks.catalogoVivo.title', label: 'Titular', kind: 'text' },
        ],
      },
      {
        id: 'portafolio',
        title: 'Portafolio de firma',
        fields: [
          { path: 'blocks.portafolio.eyebrow', label: 'Etiqueta superior', kind: 'text' },
          { path: 'blocks.portafolio.title', label: 'Titular', kind: 'text' },
        ],
      },
    ],
  },
  umma_arquitecta: {
    id: 'umma_arquitecta',
    label: 'Umma Arquitecta',
    route: '/Umma_Arquitecta',
    schema: UmmaConfigSchema,
    groups: [
      {
        id: 'hero',
        title: 'Hero — HABLA. UMMA MODELA.',
        fields: [
          { path: 'hero.badge', label: 'Etiqueta de versiones', kind: 'text' },
          { path: 'hero.title', label: 'Titular principal', kind: 'text' },
          { path: 'hero.subtitle', label: 'Subtítulo', kind: 'textarea' },
          { path: 'hero.primaryCtaText', label: 'Botón principal', kind: 'text' },
          { path: 'hero.primaryCtaHref', label: 'Enlace botón principal', kind: 'url' },
          { path: 'hero.secondaryCtaText', label: 'Botón secundario', kind: 'text' },
          { path: 'hero.secondaryCtaHref', label: 'Enlace botón secundario', kind: 'url' },
          { path: 'hero.demoBadge', label: 'Etiqueta demo ilustrativa', kind: 'text' },
          { path: 'hero.demoDefaultPrompt', label: 'Prompt inicial de demo', kind: 'text' },
        ],
      },
      {
        id: 'demo',
        title: 'Video Demo Oficial (60s)',
        fields: [
          { path: 'demo.eyebrow', label: 'Etiqueta superior', kind: 'text' },
          { path: 'demo.title', label: 'Titular de sección', kind: 'text' },
          { path: 'demo.videoUrl', label: 'Video oficial (MP4/WebM)', kind: 'media', accept: 'video/*' },
          { path: 'demo.posterUrl', label: 'Póster / miniatura del video', kind: 'media', accept: 'image/*' },
          { path: 'demo.caption', label: 'Nota bajo el video', kind: 'text' },
          { path: 'demo.transcript', label: 'Transcripción accesible', kind: 'textarea' },
        ],
      },
      {
        id: 'downloads',
        title: 'Descargas e Integridad (SHA-256)',
        fields: [
          { path: 'downloads.versionBlender', label: 'Versión Blender 4.2 LTS', kind: 'text' },
          { path: 'downloads.versionFusion', label: 'Versión Autodesk Fusion', kind: 'text' },
          { path: 'downloads.sizeBlenderMb', label: 'Tamaño paquete Blender', kind: 'text' },
          { path: 'downloads.sizeFusionMb', label: 'Tamaño paquete Fusion', kind: 'text' },
          { path: 'downloads.sha256Blender', label: 'Hash SHA-256 Blender', kind: 'text' },
          { path: 'downloads.sha256Fusion', label: 'Hash SHA-256 Fusion', kind: 'text' },
          { path: 'downloads.downloadUrl', label: 'Enlace de descarga', kind: 'url' },
        ],
      },
      {
        id: 'seo',
        title: 'SEO y Datos Estructurados',
        fields: [
          { path: 'seo.title', label: 'Meta Title', kind: 'text' },
          { path: 'seo.description', label: 'Meta Description', kind: 'textarea' },
          { path: 'seo.softwarePriceLowCop', label: 'Precio base JSON-LD (COP)', kind: 'text' },
        ],
      },
    ],
  },
  negocios: { id: 'negocios', label: 'Negocios', route: '/negocios', schema: z.record(z.string(), z.any()), groups: [] },
  proyectos: { id: 'proyectos', label: 'Proyectos', route: '/proyectos', schema: z.record(z.string(), z.any()), groups: [] },
  shop: { id: 'shop', label: 'Tienda', route: '/shop', schema: z.record(z.string(), z.any()), groups: [] },
  catalogos: { id: 'catalogos', label: 'Catálogos', route: '/catalogos', schema: z.record(z.string(), z.any()), groups: [] },
  blog: { id: 'blog', label: 'Artículos', route: '/blog', schema: z.record(z.string(), z.any()), groups: [] },
  nosotros: { id: 'nosotros', label: 'Nosotros', route: '/nosotros', schema: z.record(z.string(), z.any()), groups: [] },
  contacto: { id: 'contacto', label: 'Contacto', route: '/contacto', schema: z.record(z.string(), z.any()), groups: [] },
};

export function getPageFormDescriptor(pageId) {
  const entry = CMS_PAGE_REGISTRY[pageId];
  if (!entry) return null;
  return {
    id: entry.id,
    label: entry.label,
    route: entry.route,
    groups: entry.groups,
  };
}
