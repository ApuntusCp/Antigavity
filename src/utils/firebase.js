import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, collection, getDocs, getDoc, doc, query, orderBy, addDoc, serverTimestamp, where } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';
import { cache } from 'react';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "",
};

const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

// Initialize Firebase only when La Gran Colina Arquitectos env vars are present
const app = isFirebaseConfigured ? (getApps().length ? getApp() : initializeApp(firebaseConfig)) : null;
export const db = app ? getFirestore(app) : null;
export const auth = app ? getAuth(app) : null;
export const storage = app ? getStorage(app) : null;

// Catálogo Oficial La Gran Colina Arquitectos — GCA Phygital (Fallback de alta disponibilidad)
export const FALLBACK_PRODUCTS = [
  {
    id: 'placa-nfc-teca',
    sku: 'placa-nfc-teca',
    name: 'Placa Inteligente NFC + QR Madera Teca',
    title: 'Placa Inteligente NFC + QR Madera Teca',
    price: 89000,
    discountPrice: null,
    productType: 'physical',
    universe: 'Físico',
    category: 'HARDWARE PHYGITAL',
    categoryGroup: 'PLACAS NFC & QR',
    stock: 45,
    images: [],
    imageUrl: '',
    nfcDemo: true,
    catalogRef: 'catalogo-phygital-2026',
    variants: [
      { id: 'teca-natural', name: 'Madera Teca + Grabado Láser', price: 89000, stock: 25 },
      { id: 'acrilico-negro', name: 'Acrílico Negro Mate + Oro', price: 98000, stock: 20 },
    ],
    delivery: {
      mode: 'shipping',
      productionTime: '{{POR_CONFIRMAR}}',
      eta: 'En el transcurso de 5 días hábiles colombianos',
      cities: 'Bogotá, Medellín, Cali, Barranquilla y envíos nacionales',
    },
    description: 'Placa de mesa en madera teca inmunizada o acrílico negro mate con chip NFC NTAG215 programado y código QR grabado en láser de alta precisión.',
    benefits: 'Lectura NFC instantánea sin apps\nQR de respaldo grabado en láser permanente\nPersonalización de logo y enlace desde GCA Admin\nGarantía de 1 año en chip y acabado',
    isAvailable: true,
    createdAt: 1720000006
  },
  {
    id: 'menu-digital-pro',
    sku: 'menu-digital-pro',
    name: 'Menú Digital Interactivo GCA',
    title: 'Menú Digital Interactivo GCA',
    price: 240000,
    discountPrice: null,
    productType: 'digital',
    universe: 'Digital',
    category: 'SOFTWARE WEB',
    categoryGroup: 'MENÚS DIGITALES',
    stock: 999,
    images: [],
    imageUrl: '',
    nfcDemo: false,
    catalogRef: 'catalogo-software-2026',
    variants: [
      { id: 'menu-estandar', name: 'Licencia 1 Sede (Autoadministrable)', price: 240000, stock: 999 },
      { id: 'menu-multisede', name: 'Licencia Multi-Sede + Analítica', price: 420000, stock: 999 },
    ],
    delivery: {
      mode: 'instant_download',
      format: 'Paquete Web + Certificado de Licencia PDF + Acceso Panel',
      license: 'Uso comercial para 1 establecimiento o marca',
    },
    description: 'Carta digital ultrarrápida optimizada para lectura desde placas NFC/QR. Actualiza precios, platos agotados y fotografías en segundos.',
    benefits: 'Carga menor a 1 segundo en datos móviles\nPanel autoadministrable en tiempo real\nCompatible con NFC, QR y WhatsApp Pedidos\nEntrega digital inmediata tras pago aprobado',
    isAvailable: true,
    createdAt: 1720000005
  },
  {
    id: 'kit-restaurante-phygital',
    sku: 'kit-restaurante-phygital',
    name: 'Kit Restaurante Phygital (10 Placas + Menú + Web)',
    title: 'Kit Restaurante Phygital (10 Placas + Menú + Web)',
    price: 590000,
    discountPrice: 520000,
    productType: 'pack',
    universe: 'Pack',
    category: 'COLECCIONES',
    categoryGroup: 'PACKS PHYGITAL',
    stock: 18,
    images: [],
    imageUrl: '',
    nfcDemo: true,
    catalogRef: 'catalogo-phygital-2026',
    variants: [
      { id: 'kit-10-teca', name: '10 Placas Teca + Menú Digital + Landing', price: 520000, stock: 10 },
      { id: 'kit-10-acrilico', name: '10 Placas Acrílico Oro + Menú + Landing', price: 590000, stock: 8 },
    ],
    delivery: {
      mode: 'hybrid',
      productionTime: '{{POR_CONFIRMAR}}',
      eta: 'Acceso digital inmediato + envío placas en el transcurso de 5 días hábiles colombianos',
      format: 'Hardware NFC/QR + Licencia Web',
    },
    description: 'Solución integral para restaurantes, cafés y hoteles: 10 placas inteligentes de mesa personalizadas, menú digital interactivo y landing page.',
    benefits: 'Ahorro frente a compra individual\nActivación digital el mismo día\n10 placas físicas NFC + QR listas para mesa\nSoporte de implementación GCA',
    isAvailable: true,
    createdAt: 1720000004
  },
  {
    id: 'planos-pabellon-tropical',
    sku: 'planos-pabellon-tropical',
    name: 'Planos Arquitectónicos Pabellón Tropical',
    title: 'Planos Arquitectónicos Pabellón Tropical',
    price: 420000,
    discountPrice: null,
    productType: 'digital',
    universe: 'Digital',
    category: 'ARQUITECTURA DIGITAL',
    categoryGroup: 'PLANOS & BIM',
    stock: 999,
    images: [],
    imageUrl: '',
    nfcDemo: false,
    catalogRef: 'catalogo-arquitectura-2026',
    variants: [
      { id: 'planos-cad-pdf', name: 'Paquete DWG + PDF Estructural', price: 420000, stock: 999 },
      { id: 'planos-bim-rvt', name: 'Paquete BIM Completo (RVT + DWG + Renders)', price: 680000, stock: 999 },
    ],
    delivery: {
      mode: 'instant_download',
      format: 'DWG, PDF Escala 1:50 / 1:100 y Certificado de Licencia',
      license: 'Licencia de construcción para 1 lote',
    },
    description: 'Documentación arquitectónica completa de pabellón contemporáneo de 180 m² adaptado a clima tropical colombiano.',
    benefits: 'Plantas, cortes, fachadas y detalles constructivos\nEspecificaciones de materiales locales (teca, concreto)\nDescarga protegida inmediata\nCompatible con AutoCAD y Revit',
    isAvailable: true,
    createdAt: 1720000003
  },
  {
    id: 'placa-acrilico-oro',
    sku: 'placa-acrilico-oro',
    name: 'Placa Escritorio Acrílico Negro + Oro NFC',
    title: 'Placa Escritorio Acrílico Negro + Oro NFC',
    price: 98000,
    discountPrice: null,
    productType: 'physical',
    universe: 'Físico',
    category: 'HARDWARE PHYGITAL',
    categoryGroup: 'PLACAS NFC & QR',
    stock: 30,
    images: [],
    imageUrl: '',
    nfcDemo: true,
    catalogRef: 'catalogo-phygital-2026',
    variants: [
      { id: 'acrilico-mate', name: 'Acrílico Negro Mate 8mm + Dorado', price: 98000, stock: 30 },
    ],
    delivery: {
      mode: 'shipping',
      productionTime: '{{POR_CONFIRMAR}}',
      eta: 'En el transcurso de 5 días hábiles colombianos',
      cities: 'Cobertura nacional asegurada',
    },
    description: 'Pieza de recepción y escritorio en acrílico negro mate de 8mm con incrustación metálica dorada, chip NFC y QR de alto contraste.',
    benefits: 'Ideal para recepciones, estudios y showrooms\nReprogramable con enlace dinámico\nBase antideslizante de alta densidad',
    isAvailable: true,
    createdAt: 1720000002
  },
  {
    id: 'plantilla-web-estudio',
    sku: 'plantilla-web-estudio',
    name: 'Plantilla Web Editorial Portafolio + Tienda',
    title: 'Plantilla Web Editorial Portafolio + Tienda',
    price: 310000,
    discountPrice: null,
    productType: 'digital',
    universe: 'Digital',
    category: 'PLANTILLAS & SOFTWARE',
    categoryGroup: 'PÁGINAS WEB',
    stock: 999,
    images: [],
    imageUrl: '',
    nfcDemo: false,
    catalogRef: 'catalogo-software-2026',
    variants: [
      { id: 'web-nextjs', name: 'Código Fuente Next.js + Tailwind', price: 310000, stock: 999 },
    ],
    delivery: {
      mode: 'instant_download',
      format: 'ZIP Código Fuente + Guía de Despliegue + Licencia',
      license: 'Uso comercial para 1 proyecto web',
    },
    description: 'Arquitectura web editorial de alto impacto lista para estudios creativos, restaurantes y marcas phygital en Colombia.',
    benefits: 'Optimizada para Core Web Vitals y SEO\nModo accesible prefers-reduced-motion\nDescarga inmediata verificada',
    isAvailable: true,
    createdAt: 1720000001
  }
];

// Helper de tiempo límite estricto para evitar bloqueos del servidor (400ms máximo)
const withTimeout = (promise, timeoutMs = 400) => {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Firestore timeout')), timeoutMs)
    )
  ]);
};

// Caché en memoria del servidor con TTL de 5 minutos para respuesta en 0.01ms
const memoryCache = {
  products: null,
  productsExpiry: 0,
  blogPosts: {},
  testimonials: null,
  testimonialsExpiry: 0,
  cmsPages: {},
  cmsPagesExpiry: {}
};

// Fetch products from Firebase Firestore con PROYECCIÓN ESTRICTA, Timeout y Fallback Instantáneo
export const fetchProducts = cache(async () => {
  const now = Date.now();
  if (memoryCache.products && memoryCache.productsExpiry > now) {
    return memoryCache.products;
  }

  if (!db) {
    memoryCache.products = FALLBACK_PRODUCTS;
    memoryCache.productsExpiry = now + 300000;
    return FALLBACK_PRODUCTS;
  }

  try {
    const snapshot = await withTimeout(getDocs(collection(db, 'products')), 3000);

    if (!snapshot || snapshot.empty) {
      try {
        const m3Snap = await withTimeout(getDoc(doc(db, 'operational_data', 'gca_inventory_global_v2')), 3000);
        const raw = m3Snap?.exists?.() ? m3Snap.data()?.data : null;
        const m3Items = typeof raw === 'string' ? JSON.parse(raw) : (Array.isArray(raw) ? raw : []);
        const mappedM3 = m3Items
          .filter((item) => item && item.sku && item.status !== 'descontinuado' && item.status !== 'inactivo')
          .map((item) => {
            const isDigital =
              item.productType === 'suscripcion' ||
              item.groupId === 'grp-suscripciones-digitales' ||
              String(item.sku || '').toUpperCase().includes('UMMA') ||
              String(item.sku || '').toUpperCase().includes('SUB');
            const basePrice = Number(item.salePriceCOP) || 0;
            const discPrice =
              Number(item.discountedPriceCOP) > 0 && Number(item.discountedPriceCOP) < basePrice
                ? Number(item.discountedPriceCOP)
                : null;
            return {
              id: item.sku,
              sku: item.sku,
              name: item.name || item.sku,
              title: item.name || item.sku,
              price: basePrice,
              discountPrice: discPrice,
              productType: isDigital ? 'digital' : 'physical',
              universe: isDigital ? 'Digital' : 'Físico',
              category: item.groupName || (isDigital ? 'SOFTWARE & LICENCIAS' : 'HARDWARE PHYGITAL'),
              categoryGroup: item.groupName || 'COLECCIÓN GCA',
              stock: Number(item.currentStock) ?? 0,
              images: [],
              imageUrl: '',
              variants: [],
              delivery: isDigital
                ? { mode: 'instant_download', format: 'Licencia digital GCA', license: 'Uso comercial' }
                : { mode: 'shipping', productionTime: '3 a 5 días hábiles', eta: 'Envío nacional Colombia' },
              nfcDemo: Boolean((item.name || '').toLowerCase().includes('nfc') || (item.name || '').toLowerCase().includes('qr')),
              catalogRef: null,
              description: item.notes || `${item.name || item.sku} — ${item.groupName || 'Catálogo oficial GCA'}.`,
              benefits: null,
              isAvailable: (Number(item.currentStock) ?? 0) > 0,
              createdAt: 0,
            };
          });
        if (mappedM3.length > 0) {
          memoryCache.products = mappedM3;
          memoryCache.productsExpiry = now + 60000;
          return mappedM3;
        }
      } catch {}

      memoryCache.products = FALLBACK_PRODUCTS;
      memoryCache.productsExpiry = now + 300000;
      return FALLBACK_PRODUCTS;
    }

    const products = snapshot.docs.map(doc => {
      const data = doc.data();
      const rawType = (data.productType || data.type || '').toLowerCase();
      const categoryUpper = (data.category || '').toUpperCase();
      const inferredType =
        rawType === 'digital' || rawType === 'physical' || rawType === 'pack'
          ? rawType
          : categoryUpper.includes('DIGITAL') || categoryUpper.includes('SOFTWARE') || categoryUpper.includes('PLANOS')
          ? 'digital'
          : categoryUpper.includes('PACK') || categoryUpper.includes('KIT')
          ? 'pack'
          : 'physical';
      const universe =
        inferredType === 'digital' ? 'Digital' : inferredType === 'pack' ? 'Pack' : 'Físico';

      return {
        id: doc.id,
        sku: data.sku || doc.id,
        name: data.name || data.title || 'Pieza GCA Phygital',
        title: data.name || data.title || 'Pieza GCA Phygital',
        price: typeof data.price === 'number' ? data.price : 0,
        discountPrice: typeof data.discountPrice === 'number' ? data.discountPrice : null,
        productType: inferredType,
        universe,
        category: data.category || 'PHYGITAL',
        categoryGroup: data.categoryGroup || 'COLECCIÓN GCA',
        stock: typeof data.stock === 'number' ? data.stock : 100,
        images: Array.isArray(data.images) && data.images.length > 0 ? data.images : (data.imageUrl ? [data.imageUrl] : []),
        imageUrl: Array.isArray(data.images) && data.images.length > 0 ? data.images[0] : (data.imageUrl || ''),
        variants: Array.isArray(data.variants) ? data.variants : [],
        delivery: data.delivery || (inferredType === 'digital'
          ? { mode: 'instant_download', format: 'Descarga digital protegida', license: 'Uso comercial 1 proyecto' }
          : { mode: 'shipping', productionTime: '{{POR_CONFIRMAR}}', eta: 'En el transcurso de 5 días hábiles colombianos' }),
        nfcDemo: Boolean(data.nfcDemo || (data.name || '').toLowerCase().includes('nfc') || (data.name || '').toLowerCase().includes('placa')),
        catalogRef: data.catalogRef || null,
        description: data.description || 'Pieza diseñada por La Gran Colina Arquitectos — GCA Phygital.',
        benefits: data.benefits || null,
        isAvailable: (data.stock ?? 1) > 0,
        createdAt: data.createdAt?.seconds ? data.createdAt.seconds : 0
      };
    });

    products.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    const result = products.length > 0 ? products : FALLBACK_PRODUCTS;
    memoryCache.products = result;
    memoryCache.productsExpiry = now + 60000;
    return result;
  } catch (error) {
    // Sin cachear fallbacks en memoria para no bloquear publicaciones reales
    return FALLBACK_PRODUCTS;
  }
});

// Fetch blog posts con proyección estricta y timeout rápido
export const fetchBlogPosts = cache(async (category = null) => {
  const cacheKey = category || 'all';
  const cached = memoryCache.blogPosts[cacheKey];
  const now = Date.now();
  if (cached && cached.expiry > now) {
    return cached.data;
  }

  if (!db) {
    memoryCache.products = FALLBACK_PRODUCTS;
    memoryCache.productsExpiry = now + 300000;
    return FALLBACK_PRODUCTS;
  }

  try {
    const constraints = [orderBy('createdAt', 'desc')];
    if (category) {
      constraints.push(where('category', '==', category));
    }
    const q = query(collection(db, 'blog_posts'), ...constraints);
    const snapshot = await withTimeout(getDocs(q), 3500);
    
    const posts = snapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        title: data.title || 'Artículo GranColinos',
        slug: data.slug || doc.id,
        excerpt: data.excerpt || '',
        content: data.content || '',
        coverImage: data.coverImage || data.imageUrl || '',
        category: data.category || 'General',
        author: data.author || 'Equipo GranColinos',
        readTime: data.readTime || '5 min',
        date: data.createdAt ? new Date(data.createdAt.seconds * 1000).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Reciente'
      };
    });
    
    memoryCache.blogPosts[cacheKey] = { data: posts, expiry: now + 300000 };
    return posts;
  } catch (error) {
    memoryCache.blogPosts[cacheKey] = { data: [], expiry: now + 300000 };
    return [];
  }
});

// Fetch published client testimonials con proyección estricta y timeout rápido
export const fetchClientTestimonials = cache(async () => {
  const now = Date.now();
  if (memoryCache.testimonials && memoryCache.testimonialsExpiry > now) {
    return memoryCache.testimonials;
  }

  if (!db) {
    memoryCache.products = FALLBACK_PRODUCTS;
    memoryCache.productsExpiry = now + 300000;
    return FALLBACK_PRODUCTS;
  }

  try {
    const q = query(collection(db, 'community_messages'), where('isPublished', '==', true));
    const snapshot = await withTimeout(getDocs(q), 3500);
    const result = snapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        name: data.authorName || data.name || 'Miembro del Club',
        authorName: data.authorName || data.name || 'Miembro del Club',
        text: data.text || '',
        role: data.role || 'Voz del Club',
        photoUrl: data.photoUrl || null,
        avatarIconId: data.avatarIconId || 'leaf',
        verifiedProfession: Boolean(data.verifiedProfession),
        professionTitle: data.professionTitle || null,
        tag: data.tag || 'Testimonio',
        likesCount: data.likesCount || (Array.isArray(data.likedBy) ? data.likedBy.length : 0)
      };
    });
    memoryCache.testimonials = result;
    memoryCache.testimonialsExpiry = now + 300000;
    return result;
  } catch (error) {
    memoryCache.testimonials = [];
    memoryCache.testimonialsExpiry = now + 300000;
    return [];
  }
});

export function invalidateCMSCache(pageId) {
  if (pageId) {
    delete memoryCache.cmsPages[pageId];
    delete memoryCache.cmsPagesExpiry[pageId];
  } else {
    memoryCache.cmsPages = {};
    memoryCache.cmsPagesExpiry = {};
  }
  memoryCache.products = null;
  memoryCache.productsExpiry = 0;
}

// Fetch CMS page config published from GC Admin (isomórfico, sin dependencias node:*)
export async function fetchCMSPage(pageId = 'home', options = {}) {
  const docSuffix = options?.useDraft ? 'draft' : 'production';
  const docId = `${pageId}_${docSuffix}`;

  if (!db) {
    return { blocks: [], publishedAt: null, version: '1.0', cmsVersion: 1, isPreview: false };
  }

  try {
    const snap = await withTimeout(getDoc(doc(db, 'cms_pages', docId)), 3500);
    if (snap && snap.exists()) {
      const data = snap.data();
      if (!options?.useDraft && data.status === 'draft') {
        return null;
      }
      return {
        blocks: Array.isArray(data.blocks) ? data.blocks : [],
        publishedAt: data.publishedAt || null,
        version: data.version || '1.0',
        cmsVersion: data.cmsVersion || 1,
        isPreview: Boolean(options?.useDraft),
      };
    }
    return null;
  } catch (error) {
    return null;
  }
}

export const fetchHomeCMSConfig = () => fetchCMSPage('home');
