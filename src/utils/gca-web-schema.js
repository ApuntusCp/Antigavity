import { z } from 'zod';

export const GCA_WEB_SCHEMA_VERSION = 1;

export const GcaWebSectionSchema = z.object({
  id: z.string().min(1),
  visible: z.boolean().default(true),
  orden: z.number().int().min(0),
  contenido: z.record(z.string(), z.unknown()).default({}),
});

export const GcaWebPageSchema = z.object({
  id: z.string().min(1),
  estado: z.enum(['borrador', 'publicada']).default('publicada'),
  seo: z
    .object({
      titulo: z.string().default(''),
      descripcion: z.string().default(''),
      imagenOg: z.string().default(''),
    })
    .default({ titulo: '', descripcion: '', imagenOg: '' }),
  secciones: z.array(GcaWebSectionSchema).default([]),
});

export const GcaWebConfigSchema = z.object({
  schemaVersion: z.number().int().default(GCA_WEB_SCHEMA_VERSION),

  global: z.object({
    marca: z.record(z.string(), z.unknown()).default({}),
    navegacion: z.record(z.string(), z.unknown()).default({}),
    cintillos: z.record(z.string(), z.unknown()).default({}),
    pie: z.record(z.string(), z.unknown()).default({}),
    contacto: z.record(z.string(), z.unknown()).default({}),
    seo: z.record(z.string(), z.unknown()).default({}),
  }),

  paginas: z.object({
    inicio: GcaWebPageSchema,
    negocios: GcaWebPageSchema,
    umma: GcaWebPageSchema,
    proyectos: GcaWebPageSchema,
    tienda: GcaWebPageSchema,
    catalogos: GcaWebPageSchema,
    articulos: GcaWebPageSchema,
    nosotros: GcaWebPageSchema,
    contacto: GcaWebPageSchema,
  }),

  tienda: z.object({
    productos: z.array(z.record(z.string(), z.unknown())).default([]),
    categorias: z.array(z.record(z.string(), z.unknown())).default([]),
    inventario: z.record(z.string(), z.unknown()).default({}),
    preciosOfertas: z.record(z.string(), z.unknown()).default({}),
    carritoPagos: z.record(z.string(), z.unknown()).default({}),
    envios: z.record(z.string(), z.unknown()).default({}),
  }),

  medios: z.object({
    imagenes: z.array(z.record(z.string(), z.unknown())).default([]),
    videos: z.array(z.record(z.string(), z.unknown())).default([]),
    audioDocumentos: z.array(z.record(z.string(), z.unknown())).default([]),
    modelos3d: z.record(z.string(), z.unknown()).default({}),
    archivosUmma: z.array(z.record(z.string(), z.unknown())).default([]),
  }),

  publicacion: z.object({
    estado: z.enum(['borrador', 'publicado']).default('publicado'),
    ultimaPublicacion: z.string().default(''),
    cambiosSinPublicar: z.boolean().default(false),
    metadatos: z.record(z.string(), z.unknown()).default({}),
  }),

  /** Capa de compatibilidad temporal para lectura legacy sin alterar el sitio público */
  legacySnapshot: z.record(z.string(), z.unknown()).optional(),
});

function makePage(id, secciones) {
  return {
    id,
    estado: 'publicada',
    seo: { titulo: '', descripcion: '', imagenOg: '' },
    secciones: secciones.map((s, idx) => ({
      id: s.id,
      visible: s.visible ?? true,
      orden: idx,
      contenido: s.contenido ?? {},
    })),
  };
}

/**
 * Migra el objeto legacy de M16 (GcaWebSiteConfig) al esquema unificado gcaWebConfig v1.
 * No muta el objeto original (opera sobre copia).
 */
export function migrateLegacyToGcaWebConfig(rawLegacy) {
  const src = rawLegacy && typeof rawLegacy === 'object' ? structuredClone(rawLegacy) : {};
  const general = src.general || {};
  const negocios = src.negociosConfig || {};
  const umma = src.ummaExtension || {};

  const negociosSections = Array.isArray(negocios.sections)
    ? negocios.sections.map((s, idx) => ({
        id: s.id || `sec_${idx}`,
        visible: s.visible !== false,
        orden: Number.isFinite(s.order) ? s.order : idx,
        contenido: { label: s.label || s.id },
      }))
    : [
        { id: 'portada', visible: true, orden: 0, contenido: negocios.hero || {} },
        { id: 'cinta', visible: true, orden: 1, contenido: { marqueeText: negocios.marqueeText || '' } },
        { id: 'paquetes', visible: true, orden: 2, contenido: negocios.packagesSection || {} },
        { id: 'google', visible: true, orden: 3, contenido: negocios.googleStepsSection || {} },
        { id: 'demo', visible: true, orden: 4, contenido: negocios.phoneDemo || {} },
        { id: 'testimonios', visible: true, orden: 5, contenido: { items: negocios.testimonials || [] } },
        { id: 'preguntas', visible: true, orden: 6, contenido: { items: negocios.faqs || [] } },
        { id: 'llamado_final', visible: true, orden: 7, contenido: negocios.finalCta || {} },
      ];

  const migrated = {
    schemaVersion: GCA_WEB_SCHEMA_VERSION,
    global: {
      marca: {
        brandName: general.brandName || 'La Gran Colina Arquitectos — GCA',
        theme: umma.theme || src.theme || {},
        typography: umma.typography || {},
      },
      navegacion: src.navbar || {},
      cintillos: src.banners || {},
      pie: {
        ...(src.footerConfig || {}),
        faqConfig: src.faqConfig || {},
        legalEntity: general.legalEntity || '',
        nit: general.nit || '',
      },
      contacto: {
        whatsappNumber: general.whatsappNumber || '573027697935',
        whatsappDisplay: general.whatsappDisplay || '+57 302 769 7935',
        email: general.email || 'GCA@lagrancolinaarquitectos.com',
        city: general.city || 'Bogotá D.C., Colombia',
        address: general.address || 'Bogotá D.C., Colombia',
        hours: general.hours || '',
        instagramUrl: general.instagramUrl || '',
        linkedinUrl: general.linkedinUrl || '',
      },
      seo: {
        liveDomain: general.liveDomain || 'https://lagrancolinaarquitectos.com',
      },
    },
    paginas: {
      inicio: makePage('inicio', [
        { id: 'portada', contenido: { ...(src.heros || {}), heroBadge: general.heroBadge, heroHeadline: general.heroHeadline } },
        { id: 'capitulos', contenido: { heroChapters: src.heroChapters || [], scrollDrivers: src.scrollDrivers || {} } },
        { id: 'vitrina', contenido: { showcases: src.showcases || {} } },
      ]),
      negocios: {
        id: 'negocios',
        estado: negocios.status === 'published' ? 'publicada' : 'borrador',
        seo: {
          titulo: negocios.seo?.title || '',
          descripcion: negocios.seo?.description || '',
          imagenOg: negocios.seo?.ogImage || '',
        },
        secciones: negociosSections,
      },
      umma: makePage('umma', [
        { id: 'portada', contenido: { ummaExtension: umma } },
        { id: 'planes', contenido: { priceMonthly: umma.priceMonthly, priceAnnual: umma.priceAnnual, priceCredits: umma.priceCredits } },
        { id: 'versiones', contenido: { versionBlender: umma.versionBlender, versionFusion: umma.versionFusion, changelog: umma.changelog } },
        { id: 'soporte', contenido: { supportWhatsapp: umma.supportWhatsapp, supportEmail: umma.supportEmail, supportHours: umma.supportHours } },
      ]),
      proyectos: makePage('proyectos', [
        { id: 'portada', contenido: src.projectsConfig || {} },
        { id: 'obras', contenido: { projects: src.projects || [] } },
        { id: 'testimonios', contenido: { clientReviews: src.clientReviews || [] } },
      ]),
      tienda: makePage('tienda', [{ id: 'portada', contenido: {} }, { id: 'filtros', contenido: {} }]),
      catalogos: makePage('catalogos', [{ id: 'portada', contenido: {} }, { id: 'listado', contenido: {} }]),
      articulos: makePage('articulos', [{ id: 'portada', contenido: {} }, { id: 'entradas', contenido: {} }]),
      nosotros: makePage('nosotros', [
        { id: 'historia', contenido: {} },
        { id: 'servicios', contenido: { servicesConfig: src.servicesConfig || {}, services: src.services || [], processSteps: src.processSteps || [] } },
      ]),
      contacto: makePage('contacto', [
        { id: 'canales', contenido: { bookingServices: src.bookingServices || [] } },
        { id: 'formulario', contenido: {} },
      ]),
    },
    tienda: {
      productos: Array.isArray(src.products) ? src.products : [],
      categorias: Array.isArray(src.packs) ? src.packs : [],
      inventario: { packsConfig: src.packsConfig || {} },
      preciosOfertas: {},
      carritoPagos: { gateway: 'Bold' },
      envios: { deliveryDays: 5, country: 'Colombia' },
    },
    medios: {
      imagenes: [],
      videos: [],
      audioDocumentos: [],
      modelos3d: src.showcases || {},
      archivosUmma: Array.isArray(umma.mediaItems) ? umma.mediaItems : [],
    },
    publicacion: {
      estado: 'publicado',
      ultimaPublicacion: src.lastUpdated || new Date().toISOString(),
      cambiosSinPublicar: false,
      metadatos: { legacyVersion: src.version || 2 },
    },
    legacySnapshot: src,
  };

  return GcaWebConfigSchema.parse(migrated);
}

/**
 * Revierte gcaWebConfig v1 al formato legacy original sin pérdida de datos.
 */
export function revertGcaWebConfigToLegacy(gcaWebConfig) {
  const parsed = GcaWebConfigSchema.parse(gcaWebConfig);
  if (parsed.legacySnapshot && typeof parsed.legacySnapshot === 'object') {
    return structuredClone(parsed.legacySnapshot);
  }
  return {
    version: 2,
    lastUpdated: parsed.publicacion.ultimaPublicacion || new Date().toISOString(),
    general: {
      brandName: parsed.global.marca?.brandName || '',
      ...parsed.global.contacto,
    },
    navbar: parsed.global.navegacion,
    banners: parsed.global.cintillos,
    footerConfig: parsed.global.pie,
    products: parsed.tienda.productos,
  };
}
