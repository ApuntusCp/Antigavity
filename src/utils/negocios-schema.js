import { z } from 'zod';

export const NEGOCIOS_SCHEMA_VERSION = 1;

const PLACEHOLDER_REGEX = /\{\{[^}]+\}\}/;

export function hasPlaceholder(value) {
  return typeof value === 'string' && PLACEHOLDER_REGEX.test(value);
}

export function isValidLink(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('#')
  );
}

export const FooterLinkSchema = z.object({
  label: z.string().min(1, 'El texto del enlace no puede estar vacío.'),
  href: z.string().refine(isValidLink, 'El enlace debe empezar por https://, http://, / o #.'),
});

export const SectionConfigSchema = z.object({
  id: z.enum([
    'hero',
    'marquee',
    'packages',
    'googleSteps',
    'phoneDemo',
    'testimonials',
    'faq',
    'finalCta',
  ]),
  label: z.string(),
  visible: z.boolean().default(true),
  order: z.number().int().min(0),
});

export const MediaItemSchema = z.object({
  id: z.string().min(1),
  type: z.enum(['image', 'video', 'audio', 'pdf', 'glb']),
  url: z.string().refine(isValidLink, 'URL de medio inválida.'),
  posterUrl: z.string().optional().default(''),
  sizeBytes: z.number().nonnegative().default(0),
  alt: z.string().default(''),
  createdAt: z.string(),
});

export const PackageSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(2, 'El nombre del paquete debe tener al menos 2 caracteres.'),
  tag: z.string().default(''),
  description: z.string().min(5, 'Describe brevemente qué incluye el paquete.'),
  price: z.union([z.number().nonnegative(), z.string()]).default(''),
  monthlyPrice: z.union([z.number().nonnegative(), z.string()]).optional().default(''),
  billingUnit: z.enum(['unico', 'mes']).default('unico'),
  ctaText: z.string().min(2, 'El botón debe tener un texto claro.').default('Pedir este paquete'),
  whatsappMessage: z.string().min(5, 'Define el mensaje prellenado de WhatsApp.'),
  features: z.array(z.string().min(1)).default([]),
  image: z.string().optional().default(''),
  imageAlt: z.string().optional().default(''),
  featured: z.boolean().default(false),
  visible: z.boolean().default(true),
});

export const GoogleStepSchema = z.object({
  id: z.string().min(1),
  step: z.string().min(1),
  title: z.string().min(2, 'El título del paso es obligatorio.'),
  text: z.string().min(5, 'La explicación del paso es obligatoria.'),
});

export const DemoMenuItemSchema = z.object({
  id: z.string().min(1),
  category: z.string().min(1),
  name: z.string().min(1),
  price: z.string().min(1),
  soldOut: z.boolean().default(false),
});

export const TestimonialSchema = z.object({
  id: z.string().min(1),
  quote: z.string().default(''),
  author: z.string().default(''),
  business: z.string().default(''),
  photoUrl: z.string().optional().default(''),
  photoAlt: z.string().optional().default(''),
  videoUrl: z.string().optional().default(''),
  visible: z.boolean().default(true),
});

export const FaqItemSchema = z.object({
  id: z.string().min(1),
  q: z.string().min(4, 'La pregunta es obligatoria.'),
  a: z.string().min(5, 'La respuesta no puede quedar vacía.'),
});

export const NegociosConfigSchema = z.object({
  schemaVersion: z.number().int().default(NEGOCIOS_SCHEMA_VERSION),
  status: z.enum(['draft', 'published']).default('draft'),
  updatedAt: z.string().default(() => new Date().toISOString()),
  updatedBy: z.string().default('admin'),
  versionNote: z.string().default(''),

  global: z.object({
    brandName: z.string().min(1),
    companyName: z.string().min(1),
    nit: z.string().min(1),
    whatsappNumber: z.string().min(7),
    whatsappBaseMessage: z.string().min(3),
    city: z.string().min(2),
    currency: z.string().default('COP'),
    legalText: z.string().default(''),
    footerLinks: z.array(FooterLinkSchema).default([]),
  }),

  seo: z.object({
    title: z.string().min(5, 'El título SEO es obligatorio.'),
    description: z.string().min(10, 'La meta descripción es obligatoria.'),
    keywords: z.array(z.string()).default([]),
    ogImage: z.string().default('/brand/umma-logo-gradient.jpg'),
    ogImageAlt: z.string().default('La Gran Colina Arquitectos — Soluciones para Negocios'),
  }),

  theme: z.object({
    mode: z.enum(['dark', 'light']).default('dark'),
    bg: z.string().default('#0e100b'),
    surface: z.string().default('#161a10'),
    text: z.string().default('#f3efe2'),
    textMuted: z.string().default('#a9a591'),
    gold: z.string().default('#e4b62e'),
    lima: z.string().default('#c8ff2e'),
    wood: z.string().default('#4a3320'),
    fontDisplay: z.string().default('Big Shoulders Display'),
    fontBody: z.string().default('Archivo'),
    gridOpacity: z.number().min(0).max(1).default(0.14),
  }),

  animations: z.object({
    enabled: z.boolean().default(true),
    intensity: z.enum(['off', 'soft', 'full']).default('soft'),
    plateDraw: z.boolean().default(true),
    nfcWaves: z.boolean().default(true),
    stepsLine: z.boolean().default(true),
    marquee: z.boolean().default(true),
  }),

  sections: z.array(SectionConfigSchema).min(1),

  hero: z.object({
    badge: z.string().min(2),
    title: z.string().min(5, 'El titular del hero es obligatorio.'),
    subtitle: z.string().min(10, 'El subtítulo del hero es obligatorio.'),
    primaryCtaText: z.string().min(2),
    primaryCtaHref: z.string().default('#whatsapp'),
    secondaryCtaText: z.string().min(2),
    secondaryCtaHref: z.string().default('#paquetes'),
    trustItems: z.array(z.string()).default([]),
    media: z.object({
      type: z.enum(['svg', 'image', 'video', 'glb']).default('svg'),
      url: z.string().default(''),
      posterUrl: z.string().default(''),
      alt: z.string().default('Placa inteligente QR y NFC en madera teca de GCA'),
    }),
    caption: z.string().default('Placa QR/NFC en madera teca inmunizada · Entrega en 5 días hábiles'),
  }),

  marqueeText: z.string().default('Placas QR y NFC en madera teca · Menús digitales · Visibilidad en Google Maps · Factura electrónica DIAN con Soluciones Colina · Pagos con Bold'),

  packagesSection: z.object({
    eyebrow: z.string().default('Elige lo que necesita tu negocio'),
    title: z.string().default('Tres paquetes claros en pesos colombianos'),
    subtitle: z.string().default('Empieza con tu placa QR, suma tu menú digital o lleva tu caja y factura electrónica al día.'),
    packages: z.array(PackageSchema).min(1).max(6),
  }),

  googleStepsSection: z.object({
    eyebrow: z.string().default('Más clientes de tu barrio'),
    title: z.string().default('Visibilidad en Google en 3 pasos'),
    subtitle: z.string().default('Para que cuando busquen lo que vendes cerca de tu cuadra, te encuentren a ti primero.'),
    steps: z.array(GoogleStepSchema).min(1),
  }),

  phoneDemo: z.object({
    eyebrow: z.string().default('Pruébalo aquí mismo'),
    title: z.string().default('Así lo ve tu cliente en el celular'),
    subtitle: z.string().default('Cambia entre la tarjeta digital del negocio y el menú de ejemplo para ver lo rápido que carga.'),
    businessName: z.string().default('Panadería y Cafetería La Esquina'),
    businessType: z.string().default('Ejemplo de negocio en Bogotá'),
    hours: z.string().default('Abierto hoy: 6:00 a. m. – 8:00 p. m.'),
    buttons: z.array(z.object({ label: z.string(), action: z.string() })).default([]),
    menuItems: z.array(DemoMenuItemSchema).default([]),
  }),

  testimonials: z.array(TestimonialSchema).default([]),

  faqs: z.array(FaqItemSchema).default([]),

  finalCta: z.object({
    title: z.string().default('¿Listo para mostrar tu negocio en el celular?'),
    subtitle: z.string().default('Escríbenos por WhatsApp y te ayudamos a elegir el paquete ideal para tu local.'),
    buttonText: z.string().default('Pedir asesoría por WhatsApp'),
    whatsappMessage: z.string().default('Hola, quiero asesoría para mi negocio en Bogotá.'),
  }),

  mediaLibrary: z.array(MediaItemSchema).default([]),
});

export function createDefaultNegociosConfig() {
  return {
    schemaVersion: NEGOCIOS_SCHEMA_VERSION,
    status: 'draft',
    updatedAt: new Date().toISOString(),
    updatedBy: 'sistema',
    versionNote: 'Configuración inicial migrada',
    global: {
      brandName: 'GCA · La Gran Colina Arquitectos',
      companyName: 'APONTE S.A.S.',
      nit: '1001204714-1',
      whatsappNumber: '573027697935',
      whatsappBaseMessage: 'Hola, quiero información para mi negocio en Bogotá.',
      city: 'Bogotá, Colombia',
      currency: 'COP',
      legalText: 'Precios en pesos colombianos (COP). Pagos seguros con Bold (PSE, Nequi, tarjetas).',
      footerLinks: [
        { label: 'Tienda', href: '/shop' },
        { label: 'Términos y envíos', href: '/terminos-de-servicio' },
        { label: 'Habeas Data', href: '/habeas-data' },
        { label: 'Contacto', href: '/contacto' },
      ],
    },
    seo: {
      title: 'Soluciones para negocios y tiendas en Bogotá',
      description:
        'Placas QR/NFC en madera teca, menús y catálogos digitales, visibilidad en Google Maps y caja con factura electrónica DIAN (Soluciones Colina).',
      keywords: [
        'placas QR NFC Bogotá',
        'menú digital restaurantes Bogotá',
        'catálogo digital tiendas de barrio',
        'Soluciones Colina facturación electrónica',
      ],
      ogImage: '/brand/umma-logo-gradient.jpg',
      ogImageAlt: 'GCA — Placas QR/NFC y menús digitales para negocios en Bogotá',
    },
    theme: {
      mode: 'dark',
      bg: '#0e100b',
      surface: '#161a10',
      text: '#f3efe2',
      textMuted: '#a9a591',
      gold: '#e4b62e',
      lima: '#c8ff2e',
      wood: '#4a3320',
      fontDisplay: 'Big Shoulders Display',
      fontBody: 'Archivo',
      gridOpacity: 0.14,
    },
    animations: {
      enabled: true,
      intensity: 'soft',
      plateDraw: true,
      nfcWaves: true,
      stepsLine: true,
      marquee: true,
    },
    sections: [
      { id: 'hero', label: 'Portada (Hero)', visible: true, order: 0 },
      { id: 'marquee', label: 'Cinta de beneficios', visible: true, order: 1 },
      { id: 'packages', label: 'Paquetes y precios', visible: true, order: 2 },
      { id: 'googleSteps', label: 'Visibilidad en Google', visible: true, order: 3 },
      { id: 'phoneDemo', label: 'Demo del celular', visible: true, order: 4 },
      { id: 'testimonials', label: 'Testimonios', visible: true, order: 5 },
      { id: 'faq', label: 'Preguntas frecuentes', visible: true, order: 6 },
      { id: 'finalCta', label: 'Llamado final', visible: true, order: 7 },
    ],
    hero: {
      badge: 'Para tiendas, restaurantes y negocios de Bogotá',
      title: 'Que tus clientes te encuentren, vean tu carta y te paguen desde el celular',
      subtitle:
        'Sin enredos ni palabras raras. Te entregamos tu placa QR/NFC en madera teca, tu menú o catálogo digital, te posicionamos en Google Maps y te conectamos con Soluciones Colina para cobrar y facturar.',
      primaryCtaText: 'Pedir por WhatsApp',
      primaryCtaHref: '#whatsapp',
      secondaryCtaText: 'Ver paquetes y precios',
      secondaryCtaHref: '#paquetes',
      trustItems: [
        'Pagos en COP con Bold (PSE, Nequi, tarjetas)',
        'Entrega en 5 días hábiles colombianos',
        'Factura electrónica DIAN · APONTE S.A.S.',
      ],
      media: {
        type: 'svg',
        url: '',
        posterUrl: '',
        alt: 'Plano arquitectónico de placa inteligente QR y NFC en madera teca GCA',
      },
      caption: 'Placa en madera teca inmunizada · Grabado láser QR + chip NFC integrado',
    },
    marqueeText:
      'Placas QR y NFC en madera teca · Menús y catálogos digitales · Visibilidad en Google Maps · Cobra y factura con Soluciones Colina · Pagos con Bold (PSE, Nequi, tarjetas) · Entrega en 5 días hábiles colombianos',
    packagesSection: {
      eyebrow: 'Elige lo que necesita tu negocio',
      title: 'Tres paquetes claros para empezar hoy',
      subtitle:
        'Paga en pesos colombianos con Bold o coordina tu pedido directo por WhatsApp.',
      packages: [
        {
          id: 'vitrina-qr',
          name: 'Vitrina QR',
          tag: 'Ideal para empezar',
          description:
            'Tu placa física personalizada en madera teca para el mostrador o las mesas. El cliente escanea o acerca el celular y abre tu negocio al instante.',
          price: '',
          monthlyPrice: '',
          billingUnit: 'unico',
          ctaText: 'Pedir mi Vitrina QR',
          whatsappMessage:
            'Hola, quiero pedir el paquete Vitrina QR para mi negocio en Bogotá.',
          features: [
            'Placa en madera teca con nombre y logo de tu negocio',
            'Botón directo a tu WhatsApp, horarios y ubicación',
            'Entrega en 5 días hábiles colombianos',
          ],
          image: '',
          imageAlt: '',
          featured: false,
          visible: true,
        },
        {
          id: 'menu-catalogo',
          name: 'Menú o catálogo digital',
          tag: 'El más pedido',
          description:
            'Muestra tus platos, productos y precios en el celular de tus clientes. Actualiza precios o marca productos agotados cuando quieras.',
          price: '',
          monthlyPrice: '',
          billingUnit: 'unico',
          ctaText: 'Pedir mi menú digital',
          whatsappMessage:
            'Hola, quiero pedir el paquete Menú o catálogo digital para mi negocio.',
          features: [
            'Carta o catálogo rápido que carga bien con datos móviles',
            'Pedidos directos a tu WhatsApp sin pagar comisiones por venta',
            'Compatible con tu placa QR/NFC y redes sociales',
          ],
          image: '',
          imageAlt: '',
          featured: true,
          visible: true,
        },
        {
          id: 'cobra-factura',
          name: 'Cobra y factura (Soluciones Colina)',
          tag: 'Control total',
          description:
            'Sistema de caja sencillo para registrar ventas, controlar tu plata del día y emitir factura electrónica DIAN sin complicaciones.',
          price: '',
          monthlyPrice: '',
          billingUnit: 'mes',
          ctaText: 'Pedir Soluciones Colina',
          whatsappMessage:
            'Hola, quiero cotizar el paquete Cobra y factura (Soluciones Colina) para mi negocio.',
          features: [
            'Cajero fácil de usar desde celular o computador',
            'Facturación electrónica DIAN respaldada por APONTE S.A.S.',
            'Soporte cercano por WhatsApp cuando lo necesites',
          ],
          image: '',
          imageAlt: '',
          featured: false,
          visible: true,
        },
      ],
    },
    googleStepsSection: {
      eyebrow: 'Más clientes de tu barrio',
      title: 'Visibilidad en Google en 3 pasos',
      subtitle:
        'Para que cuando alguien busque lo que vendes cerca de tu cuadra en Bogotá, te encuentre a ti primero.',
      steps: [
        {
          id: 'g1',
          step: '1',
          title: 'Ordenamos tu perfil en Google',
          text: 'Dejamos listo el nombre de tu negocio, teléfono, horario real y fotos claras para dar confianza desde el primer clic.',
        },
        {
          id: 'g2',
          step: '2',
          title: 'Sales en Google Maps en tu barrio',
          text: 'Cuando un cliente busque cerca de tu cuadra en Bogotá, tu local aparece en el mapa con indicaciones para llegar.',
        },
        {
          id: 'g3',
          step: '3',
          title: 'Consigues más reseñas reales',
          text: 'Con tu placa QR en caja o en la mesa, tus clientes satisfechos dejan su calificación en segundos y atraes más ventas.',
        },
      ],
    },
    phoneDemo: {
      eyebrow: 'Pruébalo aquí mismo',
      title: 'Así lo ve tu cliente en el celular',
      subtitle:
        'Cambia entre la tarjeta del negocio y el menú de ejemplo para ver lo fácil y rápido que funciona.',
      businessName: 'Panadería y Cafetería La Esquina',
      businessType: 'Ejemplo · Comercio de barrio en Bogotá',
      hours: 'Abierto hoy: 6:00 a. m. – 8:00 p. m.',
      buttons: [
        { label: 'Ver carta y precios de hoy', action: 'menu' },
        { label: 'Pedir domicilio por WhatsApp', action: 'whatsapp' },
        { label: 'Cómo llegar en Google Maps', action: 'maps' },
        { label: 'Déjanos tu reseña en Google', action: 'reviews' },
      ],
      menuItems: [
        { id: 'd1', category: 'Desayunos', name: 'Caldo de costilla + arepa', price: '$14.000', soldOut: false },
        { id: 'd2', category: 'Desayunos', name: 'Huevos al gusto + café', price: '$11.500', soldOut: false },
        { id: 'd3', category: 'Almuerzos', name: 'Bandeja del día completa', price: '$18.000', soldOut: false },
        { id: 'd4', category: 'Bebidas', name: 'Jugo natural en leche', price: '$6.000', soldOut: true },
      ],
    },
    testimonials: [],
    faqs: [
      {
        id: 'f1',
        q: '¿Cuánto se demoran en entregarme mi placa personalizada?',
        a: 'La fabricación y el envío nacional toman 5 días hábiles colombianos después de aprobar el diseño de tu negocio. Los accesos digitales se activan antes.',
      },
      {
        id: 'f2',
        q: '¿Mis clientes tienen que descargar alguna aplicación para ver mi carta?',
        a: 'No. Solo abren la cámara del celular para escanear el código QR, o acercan el teléfono si tiene NFC, y ven tu carta o vitrina al instante.',
      },
      {
        id: 'f3',
        q: '¿Cómo puedo pagar y entregan factura electrónica?',
        a: 'Puedes pagar en pesos colombianos con Bold (PSE, Nequi o tarjetas). APONTE S.A.S. emite factura electrónica DIAN por tu compra y con Soluciones Colina también puedes facturar a tus clientes.',
      },
      {
        id: 'f4',
        q: '¿Cómo funciona el soporte si necesito cambiar un precio o tengo una duda?',
        a: 'Nos escribes directo por WhatsApp al +57 302 769 7935 o al correo GCA@lagrancolinaarquitectos.com y te acompañamos paso a paso.',
      },
    ],
    finalCta: {
      title: '¿Listo para mostrar tu negocio en el celular?',
      subtitle:
        'Escríbenos por WhatsApp y te asesoramos sin compromiso para elegir la mejor opción para tu local.',
      buttonText: 'Hablar por WhatsApp',
      whatsappMessage: 'Hola, quiero asesoría para implementar mi negocio en Bogotá.',
    },
    mediaLibrary: [],
  };
}

function cleanPlaceholder(val) {
  if (typeof val !== 'string') return '';
  return PLACEHOLDER_REGEX.test(val) ? '' : val;
}

/**
 * Migra configuraciones heredadas (v0) o parciales al esquema v1.
 * Limpia cualquier {{...}} heredado para evitar publicarlos por error.
 */
export function migrateNegociosConfig(raw) {
  const base = createDefaultNegociosConfig();
  if (!raw || typeof raw !== 'object') return base;

  // Si ya es v1, fusionar con base para completar campos nuevos sin perder datos
  if (raw.schemaVersion === NEGOCIOS_SCHEMA_VERSION) {
    return NegociosConfigSchema.parse({
      ...base,
      ...raw,
      global: { ...base.global, ...(raw.global || {}) },
      seo: { ...base.seo, ...(raw.seo || {}) },
      theme: { ...base.theme, ...(raw.theme || {}) },
      animations: { ...base.animations, ...(raw.animations || {}) },
      hero: {
        ...base.hero,
        ...(raw.hero || {}),
        media: { ...base.hero.media, ...(raw.hero?.media || {}) },
      },
      packagesSection: { ...base.packagesSection, ...(raw.packagesSection || {}) },
      googleStepsSection: { ...base.googleStepsSection, ...(raw.googleStepsSection || {}) },
      phoneDemo: { ...base.phoneDemo, ...(raw.phoneDemo || {}) },
      finalCta: { ...base.finalCta, ...(raw.finalCta || {}) },
    });
  }

  // Migración desde formato v0 (DEFAULT_NEGOCIOS_CONTENT)
  const migratedPackages = Array.isArray(raw.packages) && raw.packages.length > 0
    ? raw.packages.slice(0, 6).map((p, idx) => ({
        id: p.id || `pkg-${idx + 1}`,
        name: cleanPlaceholder(p.name) || `Paquete ${idx + 1}`,
        tag: cleanPlaceholder(p.tag),
        description: cleanPlaceholder(p.description) || 'Descripción del paquete.',
        price: cleanPlaceholder(p.price),
        monthlyPrice: cleanPlaceholder(p.monthlyOption),
        billingUnit: idx === 2 ? 'mes' : 'unico',
        ctaText: `Pedir ${cleanPlaceholder(p.name) || 'paquete'}`,
        whatsappMessage:
          cleanPlaceholder(p.whatsappMessage) ||
          `Hola, quiero información sobre ${cleanPlaceholder(p.name) || 'este paquete'}.`,
        features: Array.isArray(p.features) ? p.features.filter((f) => !hasPlaceholder(f)) : [],
        image: '',
        imageAlt: '',
        featured: idx === 1,
        visible: true,
      }))
    : base.packagesSection.packages;

  const migratedTestimonials = Array.isArray(raw.testimonials)
    ? raw.testimonials
        .filter((t) => !hasPlaceholder(t.quote) && !hasPlaceholder(t.author) && String(t.quote || '').trim().length > 0)
        .map((t, idx) => ({
          id: t.id || `t-${idx + 1}`,
          quote: t.quote || '',
          author: t.author || '',
          business: t.business || '',
          photoUrl: '',
          photoAlt: '',
          videoUrl: '',
          visible: true,
        }))
    : [];

  const migratedFaqs = Array.isArray(raw.faqs) && raw.faqs.length > 0
    ? raw.faqs.map((f, idx) => ({
        id: f.id || `faq-${idx + 1}`,
        q: cleanPlaceholder(f.q) || base.faqs[idx]?.q || 'Pregunta frecuente',
        a: hasPlaceholder(f.a) || !String(f.a || '').trim()
          ? (base.faqs[idx]?.a || 'Contáctanos por WhatsApp para darte todos los detalles.')
          : f.a,
      }))
    : base.faqs;

  return NegociosConfigSchema.parse({
    ...base,
    hero: {
      ...base.hero,
      badge: cleanPlaceholder(raw.badge) || base.hero.badge,
      title: cleanPlaceholder(raw.heroTitle) || base.hero.title,
      subtitle: cleanPlaceholder(raw.heroSubtitle) || base.hero.subtitle,
      primaryCtaText: cleanPlaceholder(raw.heroCtaText) || base.hero.primaryCtaText,
    },
    packagesSection: {
      ...base.packagesSection,
      packages: migratedPackages,
    },
    googleStepsSection: {
      ...base.googleStepsSection,
      steps: Array.isArray(raw.googleSteps) && raw.googleSteps.length > 0
        ? raw.googleSteps.map((s, i) => ({
            id: s.id || `g-${i + 1}`,
            step: String(s.step || i + 1),
            title: cleanPlaceholder(s.title) || base.googleStepsSection.steps[i]?.title || `Paso ${i + 1}`,
            text: cleanPlaceholder(s.text) || base.googleStepsSection.steps[i]?.text || 'Detalle del paso.',
          }))
        : base.googleStepsSection.steps,
    },
    testimonials: migratedTestimonials,
    faqs: migratedFaqs,
  });
}

function walkStrings(obj, pathPrefix, visitor) {
  if (typeof obj === 'string') {
    visitor(pathPrefix, obj);
    return;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => walkStrings(item, `${pathPrefix}[${idx}]`, visitor));
    return;
  }
  if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      walkStrings(v, pathPrefix ? `${pathPrefix}.${k}` : k, visitor);
    }
  }
}

/**
 * Valida estrictamente antes de publicar en vivo.
 * Bloquea si hay placeholders {{...}}, precios vacíos en paquetes visibles,
 * imágenes sin alt, enlaces rotos o secciones visibles sin contenido.
 */
export function validateNegociosPublish(config) {
  const errors = [];

  const parsed = NegociosConfigSchema.safeParse(config);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      errors.push({
        field: issue.path.join('.') || 'config',
        message: issue.message,
      });
    }
    return { valid: false, errors };
  }

  const data = parsed.data;

  // 1. Ningún placeholder {{...}} en toda la configuración
  walkStrings(data, '', (field, val) => {
    if (hasPlaceholder(val)) {
      errors.push({
        field,
        message: `El campo "${field}" contiene un marcador sin completar ("${val}"). Reemplázalo con un dato real.`,
      });
    }
  });

  // 2. Hero: imagen/medio con alt obligatorio si es imagen, y enlace válido
  if (data.hero.media.type !== 'svg' && !isValidLink(data.hero.media.url)) {
    errors.push({
      field: 'hero.media.url',
      message: 'El medio del hero no tiene una URL válida.',
    });
  }
  if (data.hero.media.type === 'image' && !data.hero.media.alt.trim()) {
    errors.push({
      field: 'hero.media.alt',
      message: 'La imagen del hero debe tener texto alternativo.',
    });
  }
  if (!isValidLink(data.hero.primaryCtaHref)) {
    errors.push({ field: 'hero.primaryCtaHref', message: 'El enlace del botón principal es inválido.' });
  }
  if (!isValidLink(data.hero.secondaryCtaHref)) {
    errors.push({ field: 'hero.secondaryCtaHref', message: 'El enlace del botón secundario es inválido.' });
  }

  // 3. Secciones visibles y contenido mínimo
  const secMap = new Map(data.sections.map((s) => [s.id, s]));

  if (secMap.get('packages')?.visible !== false) {
    const visiblePkgs = data.packagesSection.packages.filter((p) => p.visible);
    if (visiblePkgs.length === 0) {
      errors.push({
        field: 'packagesSection.packages',
        message: 'La sección de paquetes está visible pero no tiene ningún paquete visible.',
      });
    }
    data.packagesSection.packages.forEach((pkg, idx) => {
      if (!pkg.visible) return;
      const priceStr = String(pkg.price ?? '').trim();
      if (!priceStr) {
        errors.push({
          field: `packagesSection.packages[${idx}].price`,
          message: `El paquete "${pkg.name}" está visible pero no tiene precio. Ingresa un valor en COP antes de publicar.`,
        });
      }
      if (pkg.image && !isValidLink(pkg.image)) {
        errors.push({
          field: `packagesSection.packages[${idx}].image`,
          message: `La imagen del paquete "${pkg.name}" tiene un enlace inválido.`,
        });
      }
      if (pkg.image && !String(pkg.imageAlt || '').trim()) {
        errors.push({
          field: `packagesSection.packages[${idx}].imageAlt`,
          message: `La imagen del paquete "${pkg.name}" necesita texto alternativo.`,
        });
      }
    });
  }

  if (secMap.get('googleSteps')?.visible !== false && data.googleStepsSection.steps.length === 0) {
    errors.push({
      field: 'googleStepsSection.steps',
      message: 'La sección de Google está visible pero no tiene pasos configurados.',
    });
  }

  if (secMap.get('faq')?.visible !== false) {
    if (data.faqs.length === 0) {
      errors.push({
        field: 'faqs',
        message: 'La sección de preguntas frecuentes está visible pero no tiene preguntas.',
      });
    }
    data.faqs.forEach((faq, idx) => {
      if (!faq.a.trim() || !faq.q.trim()) {
        errors.push({
          field: `faqs[${idx}]`,
          message: `La pregunta frecuente #${idx + 1} está incompleta.`,
        });
      }
    });
  }

  // 4. Testimonios visibles con foto deben tener alt
  data.testimonials.forEach((t, idx) => {
    if (!t.visible) return;
    if (t.photoUrl && !String(t.photoAlt || '').trim()) {
      errors.push({
        field: `testimonials[${idx}].photoAlt`,
        message: `La foto del testimonio #${idx + 1} necesita texto alternativo.`,
      });
    }
  });

  // 5. Biblioteca de medios: imágenes deben tener alt
  data.mediaLibrary.forEach((m, idx) => {
    if (m.type === 'image' && !String(m.alt || '').trim()) {
      errors.push({
        field: `mediaLibrary[${idx}].alt`,
        message: `La imagen #${idx + 1} en la biblioteca necesita texto alternativo.`,
      });
    }
  });

  return { valid: errors.length === 0, errors };
}
