import { z } from 'zod';

export const INICIO_SCHEMA_VERSION = 1;

export function isValidSafeHref(val) {
  if (typeof val !== 'string') return false;
  const trimmed = val.trim();
  if (!trimmed) return false;
  const lower = trimmed.toLowerCase();
  if (lower.startsWith('javascript:') || lower.startsWith('data:') || lower.startsWith('vbscript:')) {
    return false;
  }
  return (
    trimmed.startsWith('/') ||
    trimmed.startsWith('#') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('tel:')
  );
}

const SafeHrefSchema = z.string().refine(isValidSafeHref, {
  message: 'El enlace debe empezar por /, #, https://, http://, mailto: o tel:.',
});

const ColorHexSchema = z
  .string()
  .regex(/^#[0-9A-Fa-f]{3,8}$/, 'Color hexadecimal inválido (ej. #E8B931).')
  .default('#E8B931');

const BaseBlockFlags = {
  visibleWeb: z.boolean().default(true),
  visibleMobile: z.boolean().default(true),
  orden: z.number().int().min(0),
};

export const InicioHeaderBlockSchema = z.object({
  ...BaseBlockFlags,
  logoLabel: z.string().min(1).default('GCA'),
  logoUrl: z.string().default('/brand/gca-logo-horizontal.png'),
  logoAlt: z.string().default('Logo GCA — La Gran Colina Arquitectos'),
  logoMode: z.enum(['imagen', 'texto', 'imagen_y_texto']).default('imagen'),
  logoHeightPx: z.number().min(20).max(64).default(28),
  logoFrameStyle: z.enum(['brutalista', 'limpio', 'sin_marco']).default('brutalista'),
  logoShowNorthIcon: z.boolean().default(true),
  logoBgColor: ColorHexSchema.default('#0E140B'),
  showThemeToggle: z.boolean().default(true),
  showCartButton: z.boolean().default(true),
  accentColor: ColorHexSchema.default('#C8FF2E'),
});

export const InicioHeroChapterSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().default(''),
});

export const InicioHeroBlockSchema = z.object({
  ...BaseBlockFlags,
  coordinatesLabel: z.string().default('N 4°36\'35" · W 74°04\'54" · BOGOTÁ D.C.'),
  scaleLabel: z.string().default('LÁMINA 00 // ESC. 1:100'),
  badge: z.string().min(2).default('La Gran Colina Arquitectos · Soluciones para Negocios'),
  titleTop: z.string().min(1).default('TU NEGOCIO'),
  titleGold: z.string().min(1).default('EN EL CELULAR'),
  subtitle: z
    .string()
    .min(5)
    .default(
      'Tarjetas QR y NFC para tu mostrador o mesas, menús y catálogos digitales, más clientes desde Google y sistema de pago con facturación electrónica (Soluciones Colina).'
    ),
  primaryCtaText: z.string().min(1).default('Soluciones para tu negocio'),
  primaryCtaHref: SafeHrefSchema.default('/negocios'),
  secondaryCtaText: z.string().min(1).default('Ver tienda'),
  secondaryCtaHref: SafeHrefSchema.default('/shop'),
  heroSku: z.string().default('placa-nfc-teca'),
  plateCaption: z.string().default('Placa Inteligente NFC + QR Madera Teca'),
  accentColor: ColorHexSchema.default('#E8B931'),
  heroModelUrl: z.string().optional().default(''),
  heroModelFileName: z.string().optional().default(''),
  heroCmfBaseColor: z.string().optional().default('#131714'),
  heroCmfLogoColor: z.string().optional().default('#dfbe7d'),
  heroRotationX: z.number().optional().default(0),
  heroRotationY: z.number().optional().default(0),
  heroRotationZ: z.number().optional().default(0),
  heroScale: z.number().optional().default(1),
  heroOffsetY: z.number().optional().default(0),
  chapters: z.array(InicioHeroChapterSchema).default([]),
});

export const InicioMarqueeBlockSchema = z.object({
  ...BaseBlockFlags,
  text: z
    .string()
    .min(3)
    .default(
      '● TARJETAS QR Y NFC PARA TU NEGOCIO ● MENÚS Y CATÁLOGOS DIGITALES ● VISIBILIDAD EN GOOGLE ● COBRA Y FACTURA CON SOLUCIONES COLINA ● ENVÍOS EN COLOMBIA'
    ),
  bgColor: ColorHexSchema.default('#C8FF2E'),
  textColor: ColorHexSchema.default('#070907'),
  pauseOnHover: z.boolean().default(true),
});

export const InicioLaminaNegociosBlockSchema = z.object({
  ...BaseBlockFlags,
  eyebrow: z.string().default('Lámina 01 // Para tiendas, restaurantes y negocios en Bogotá'),
  title: z
    .string()
    .min(3)
    .default('QUE TUS CLIENTES TE ENCUENTREN, VEAN TU CARTA Y TE PAGUEN DESDE EL CELULAR'),
  subtitle: z
    .string()
    .default(
      'Vitrina QR, menú o catálogo digital, perfil en Google y caja con facturación electrónica (Soluciones Colina). Todo claro y sin enredos.'
    ),
  ctaText: z.string().default('Ver paquetes para negocios'),
  ctaHref: SafeHrefSchema.default('/negocios'),
  accentColor: ColorHexSchema.default('#C8FF2E'),
});

export const InicioCatalogoVivoBlockSchema = z.object({
  ...BaseBlockFlags,
  eyebrow: z.string().default('Lámina 02 // Catálogo en Vivo'),
  title: z.string().default('TIENDA DE ARQUITECTURA & NEGOCIOS'),
  secondaryLinkText: z.string().default('Explorar catálogos interactivos'),
  secondaryLinkHref: SafeHrefSchema.default('/catalogos'),
  showFilters: z.boolean().default(true),
  defaultSort: z.enum(['newest', 'price_asc', 'price_desc']).default('newest'),
  accentColor: ColorHexSchema.default('#E8B931'),
});

export const InicioPortafolioItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  category: z.string().default('Arquitectura'),
  imageUrl: z.string().default(''),
  imageAlt: z.string().default(''),
  href: SafeHrefSchema.default('/proyectos'),
});

export const InicioPortafolioBlockSchema = z.object({
  ...BaseBlockFlags,
  eyebrow: z.string().default('Portafolio de Firma'),
  title: z.string().default('ARQUITECTURA DE AUTOR'),
  subtitle: z
    .string()
    .default(
      'Reportajes visuales de nuestras obras residenciales, comerciales y espacios phygital en Colombia: planimetría, materialidad y tecnología integrada.'
    ),
  ctaText: z.string().default('Abrir portafolio completo'),
  ctaHref: SafeHrefSchema.default('/proyectos'),
  bgColor: ColorHexSchema.default('#E8B931'),
  gallery: z.array(InicioPortafolioItemSchema).default([]),
});

export const InicioFooterBlockSchema = z.object({
  ...BaseBlockFlags,
  brandTitle: z.string().default('LA GRAN COLINA ARQUITECTOS'),
  brandDescription: z
    .string()
    .default(
      'Estudio de arquitectura de autor y tienda phygital en Colombia. Hardware inteligente NFC/QR, menús digitales, planos, plantillas y software.'
    ),
  paymentBadgeText: z.string().default('Pagos seguros Bold (COP)'),
  legalEntity: z.string().default('APONTE S.A.S. · NIT 1001204714-1'),
  email: z.string().email().default('GCA@lagrancolinaarquitectos.com'),
  whatsappDisplay: z.string().default('+57 302 769 7935'),
  whatsappHref: SafeHrefSchema.default('https://wa.me/573027697935'),
  city: z.string().default('Bogotá D.C., Colombia'),
  copyrightText: z.string().default('La Gran Colina Arquitectos — APONTE S.A.S. · Todos los derechos reservados.'),
  scaleBarLabel: z.string().default('BOGOTÁ D.C. · PRECIOS EN COP'),
});

export const InicioConfigSchema = z.object({
  schemaVersion: z.number().int().default(INICIO_SCHEMA_VERSION),
  status: z.enum(['draft', 'published']).default('published'),
  updatedAt: z.string().default(() => new Date().toISOString()),
  updatedBy: z.string().default('sistema'),
  versionNote: z.string().default(''),
  animations: z
    .object({
      preset: z.enum(['atelier', 'minimal', 'off']).default('atelier'),
      intensity: z.enum(['off', 'soft', 'full']).default('soft'),
    })
    .default({ preset: 'atelier', intensity: 'soft' }),
  blocks: z.object({
    header: InicioHeaderBlockSchema,
    hero: InicioHeroBlockSchema,
    marquee: InicioMarqueeBlockSchema,
    laminaNegocios: InicioLaminaNegociosBlockSchema,
    catalogoVivo: InicioCatalogoVivoBlockSchema,
    portafolio: InicioPortafolioBlockSchema,
    footer: InicioFooterBlockSchema,
  }),
  legacySnapshot: z.record(z.string(), z.unknown()).optional(),
});

/**
 * Fuente declarativa única para generar el formulario del panel M16
 * sin mantener dos listas de campos separadas.
 */
export const INICIO_BLOCKS_META = [
  {
    id: 'header',
    label: '1. Barra superior (Header)',
    description: 'Logo avanzado, imagen local, marco, tema y carrito.',
    fields: [
      { key: 'logoLabel', label: 'Texto de marca', type: 'text' },
      {
        key: 'logoMode',
        label: 'Modo del logo',
        type: 'select',
        options: [
          { value: 'imagen', label: 'Solo imagen' },
          { value: 'imagen_y_texto', label: 'Imagen + texto' },
          { value: 'texto', label: 'Solo texto' },
        ],
      },
      { key: 'logoUrl', label: 'Imagen del logo (URL o subida local)', type: 'logo_upload' },
      { key: 'logoAlt', label: 'Texto alternativo del logo', type: 'text' },
      { key: 'logoHeightPx', label: 'Altura del logo (px, 20–64)', type: 'number' },
      {
        key: 'logoFrameStyle',
        label: 'Estilo del marco del logo',
        type: 'select',
        options: [
          { value: 'brutalista', label: 'Brutalista (borde y sombra)' },
          { value: 'limpio', label: 'Limpio (solo borde fino)' },
          { value: 'sin_marco', label: 'Sin marco' },
        ],
      },
      { key: 'logoBgColor', label: 'Fondo del marco del logo', type: 'color' },
      { key: 'logoShowNorthIcon', label: 'Mostrar símbolo norte junto al logo', type: 'boolean' },
      { key: 'showThemeToggle', label: 'Mostrar botón de tema claro/oscuro', type: 'boolean' },
      { key: 'showCartButton', label: 'Mostrar botón de carrito', type: 'boolean' },
      { key: 'accentColor', label: 'Color de acento', type: 'color' },
    ],
  },
  {
    id: 'hero',
    label: '2. Portada Hero 3D',
    description: 'Coordenadas, titulares, botones, placa 3D y narrativa.',
    fields: [
      { key: 'coordinatesLabel', label: 'Coordenadas (izquierda)', type: 'text' },
      { key: 'scaleLabel', label: 'Rótulo de lámina (derecha)', type: 'text' },
      { key: 'badge', label: 'Etiqueta superior (kicker)', type: 'text' },
      { key: 'titleTop', label: 'Titular línea 1', type: 'text' },
      { key: 'titleGold', label: 'Titular línea 2 (dorado)', type: 'text' },
      { key: 'subtitle', label: 'Subtítulo', type: 'textarea' },
      { key: 'primaryCtaText', label: 'Botón principal (texto)', type: 'text' },
      { key: 'primaryCtaHref', label: 'Botón principal (enlace)', type: 'url' },
      { key: 'secondaryCtaText', label: 'Botón secundario (texto)', type: 'text' },
      { key: 'secondaryCtaHref', label: 'Botón secundario (enlace)', type: 'url' },
      { key: 'heroSku', label: 'SKU producto 3D levitante', type: 'text' },
      { key: 'plateCaption', label: 'Leyenda de la placa 3D', type: 'text' },
      { key: 'accentColor', label: 'Color dorado de acento', type: 'color' },
    ],
  },
  {
    id: 'marquee',
    label: '3. Marquesina de mensajes',
    description: 'Cinta animada debajo del Hero 3D.',
    fields: [
      { key: 'text', label: 'Texto de la cinta', type: 'textarea' },
      { key: 'bgColor', label: 'Color de fondo', type: 'color' },
      { key: 'textColor', label: 'Color de texto', type: 'color' },
      { key: 'pauseOnHover', label: 'Pausar al pasar el mouse', type: 'boolean' },
    ],
  },
  {
    id: 'laminaNegocios',
    label: '4. Lámina 01 · Negocios',
    description: 'Bloque comercial hacia /negocios.',
    fields: [
      { key: 'eyebrow', label: 'Rótulo técnico (eyebrow)', type: 'text' },
      { key: 'title', label: 'Titular principal', type: 'textarea' },
      { key: 'subtitle', label: 'Descripción', type: 'textarea' },
      { key: 'ctaText', label: 'Texto del botón', type: 'text' },
      { key: 'ctaHref', label: 'Enlace del botón', type: 'url' },
      { key: 'accentColor', label: 'Color de acento', type: 'color' },
    ],
  },
  {
    id: 'catalogoVivo',
    label: '5. Lámina 02 · Catálogo en vivo',
    description: 'Encabezado y filtros de la tienda en Inicio.',
    fields: [
      { key: 'eyebrow', label: 'Rótulo técnico (eyebrow)', type: 'text' },
      { key: 'title', label: 'Título de la sección', type: 'text' },
      { key: 'secondaryLinkText', label: 'Enlace a catálogos (texto)', type: 'text' },
      { key: 'secondaryLinkHref', label: 'Enlace a catálogos (URL)', type: 'url' },
      { key: 'showFilters', label: 'Mostrar filtros y selector', type: 'boolean' },
      {
        key: 'defaultSort',
        label: 'Orden por defecto',
        type: 'select',
        options: [
          { value: 'newest', label: 'Novedades' },
          { value: 'price_asc', label: 'Menor precio' },
          { value: 'price_desc', label: 'Mayor precio' },
        ],
      },
      { key: 'accentColor', label: 'Color de acento', type: 'color' },
    ],
  },
  {
    id: 'portafolio',
    label: '6. Portafolio de firma',
    description: 'Bloque de Arquitectura de Autor y galería.',
    fields: [
      { key: 'eyebrow', label: 'Eyebrow', type: 'text' },
      { key: 'title', label: 'Titular', type: 'text' },
      { key: 'subtitle', label: 'Descripción', type: 'textarea' },
      { key: 'ctaText', label: 'Texto del botón', type: 'text' },
      { key: 'ctaHref', label: 'Enlace del botón', type: 'url' },
      { key: 'bgColor', label: 'Color de fondo (modo oscuro)', type: 'color' },
    ],
  },
  {
    id: 'footer',
    label: '7. Pie de página (Footer)',
    description: 'Marca, contacto, Bold, razón social y copyright.',
    fields: [
      { key: 'brandTitle', label: 'Título de marca', type: 'text' },
      { key: 'brandDescription', label: 'Descripción', type: 'textarea' },
      { key: 'paymentBadgeText', label: 'Sello de pagos', type: 'text' },
      { key: 'legalEntity', label: 'Razón social y NIT', type: 'text' },
      { key: 'email', label: 'Correo de contacto', type: 'text' },
      { key: 'whatsappDisplay', label: 'Teléfono / WhatsApp visible', type: 'text' },
      { key: 'whatsappHref', label: 'Enlace WhatsApp', type: 'url' },
      { key: 'city', label: 'Ciudad', type: 'text' },
      { key: 'copyrightText', label: 'Texto de copyright', type: 'text' },
      { key: 'scaleBarLabel', label: 'Barra de escala inferior', type: 'text' },
    ],
  },
];

export function createDefaultInicioConfig() {
  return InicioConfigSchema.parse({
    schemaVersion: INICIO_SCHEMA_VERSION,
    status: 'published',
    updatedAt: new Date().toISOString(),
    updatedBy: 'sistema',
    versionNote: 'Configuración inicial migrada de Inicio',
    animations: { preset: 'atelier', intensity: 'soft' },
    blocks: {
      header: { visibleWeb: true, visibleMobile: true, orden: 0 },
      hero: { visibleWeb: true, visibleMobile: true, orden: 1 },
      marquee: { visibleWeb: true, visibleMobile: true, orden: 2 },
      laminaNegocios: { visibleWeb: true, visibleMobile: true, orden: 3 },
      catalogoVivo: { visibleWeb: true, visibleMobile: true, orden: 4 },
      portafolio: { visibleWeb: true, visibleMobile: true, orden: 5 },
      footer: { visibleWeb: true, visibleMobile: true, orden: 6 },
    },
  });
}

/**
 * Migra datos legacy (cms_pages/home_production + global + gcaWebAdminService)
 * al esquema único InicioConfigSchema v1 sin pérdida de datos.
 */
export function migrateLegacyHomeToInicioConfig(legacyHome = {}, legacyGlobal = {}) {
  const base = createDefaultInicioConfig();
  const h = legacyHome && typeof legacyHome === 'object' ? legacyHome : {};
  const g = legacyGlobal && typeof legacyGlobal === 'object' ? legacyGlobal : {};

  // Si viene con estructura blocks (v1 completo o parcial), fusionamos con defaults sin perder campos
  if (h.blocks && typeof h.blocks === 'object') {
    const merged = {
      ...base,
      ...h,
      blocks: {
        header: { ...base.blocks.header, ...(h.blocks.header || {}) },
        hero: { ...base.blocks.hero, ...(h.blocks.hero || {}) },
        marquee: { ...base.blocks.marquee, ...(h.blocks.marquee || {}) },
        laminaNegocios: { ...base.blocks.laminaNegocios, ...(h.blocks.laminaNegocios || {}) },
        catalogoVivo: { ...base.blocks.catalogoVivo, ...(h.blocks.catalogoVivo || {}) },
        portafolio: { ...base.blocks.portafolio, ...(h.blocks.portafolio || {}) },
        footer: { ...base.blocks.footer, ...(h.blocks.footer || {}) },
      },
    };
    const parsed = InicioConfigSchema.safeParse(merged);
    return parsed.success ? parsed.data : merged;
  }

  return InicioConfigSchema.parse({
    ...base,
    blocks: {
      ...base.blocks,
      hero: {
        ...base.blocks.hero,
        visibleWeb: h.active !== undefined ? Boolean(h.active) : true,
        badge: h.badge || base.blocks.hero.badge,
        titleTop: h.titleTop || base.blocks.hero.titleTop,
        titleGold: h.titleGold || base.blocks.hero.titleGold,
        subtitle: h.subtitle || base.blocks.hero.subtitle,
        heroSku: h.heroSku || base.blocks.hero.heroSku,
      },
      marquee: {
        ...base.blocks.marquee,
        text: h.marqueeText || base.blocks.marquee.text,
      },
      footer: {
        ...base.blocks.footer,
        email: g.contactInfo?.email || base.blocks.footer.email,
        whatsappDisplay: g.contactInfo?.phone || base.blocks.footer.whatsappDisplay,
        city: g.contactInfo?.address || base.blocks.footer.city,
      },
    },
    legacySnapshot: { home: h, global: g },
  });
}

/**
 * Revierte InicioConfigV1 al formato legacy { badge, titleTop, titleGold, subtitle, heroSku, marqueeText }
 */
export function revertInicioConfigToLegacy(inicioConfig) {
  const parsed = InicioConfigSchema.parse(inicioConfig);
  return {
    active: parsed.blocks.hero.visibleWeb,
    badge: parsed.blocks.hero.badge,
    titleTop: parsed.blocks.hero.titleTop,
    titleGold: parsed.blocks.hero.titleGold,
    subtitle: parsed.blocks.hero.subtitle,
    heroSku: parsed.blocks.hero.heroSku,
    marqueeText: parsed.blocks.marquee.text,
  };
}
