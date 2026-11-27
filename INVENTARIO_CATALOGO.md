# INVENTARIO_CATALOGO.md — Inventario Actual de Catálogo (Fase A)

**Fecha:** 27 de Noviembre de 2026  
**Fuente auditada:** `src/utils/firebase.js`, `src/app/shop/page.js`, `src/app/product/[sku]/page.js`, `src/app/gca/GCAClient.js`, `public/images/products/`.

---

## 1. Resumen del Hallazgo

En el código actual del repositorio **no existen todavía los productos físicos ni digitales de La Gran Colina Arquitectos — GCA Phygital** (placas inteligentes NFC/QR en madera y acrílico, menús digitales, páginas web, planos, plantillas o catálogos interactivos).

El catálogo codificado actualmente corresponde a **GranColinos (bienestar/botánica)** como fallback de `fetchProducts()`, complementado por la colección dinámica `products` en Firestore.

---

## 2. Productos Encontrados en Código (`FALLBACK_PRODUCTS`)

| SKU / ID | Nombre | Tipo actual | Categoría / Grupo | Precio (COP) | Stock fallback | Imágenes en `public/` | Entrega |
| :--- | :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| `apitoxina` | Apitoxina Relajante Muscular | Físico | `COSMÉTICOS` / `RELAJANTES MUSCULARES` | \$36.700 | 100 | `/images/products/apitoxina-3d.webp` (también `.png`, `apitoxina.webp/.png`) | Envío nacional (tarifa dinámica en Firestore `settings/shipping`, base \$15.000 COP) |
| `nanocbd` | Gotas Nano CBD 60mL | Físico | `BIENESTAR` / `EXTRACTOS BOTÁNICOS` | \$197.500 | 100 | `/images/products/gotas-cbd-3d.webp` (también `.png`, `gotas-cbd.webp/.png`) | Envío nacional (REG INVIMA `RSA-0020388-2024`) |

> Nota: En `public/images/products/` también existen archivos `gomas.png` y `gomas.webp` sin entrada en `FALLBACK_PRODUCTS`.

---

## 3. Otros Ítems / Colecciones Dinámicas en Firestore

1. **Colección `products` (Firestore):** Leída en `src/utils/firebase.js` (`fetchProducts`) y `/api/products`. Soporta campos: `id`, `sku`, `name`, `title`, `price`, `discountPrice`, `category`, `categoryGroup`, `stock`, `images`, `imageUrl`, `description`, `benefits`, `invimaRegistro`.
   - **Brecha para GCA Phygital:** El esquema actual **no contempla** campos para `productType` (`physical` | `digital` | `pack`), `variants` (madera/acrílico, tamaños, acabados), `deliveryInfo` (tiempos/ciudades vs descarga inmediata), `digitalAssetRef` (archivo protegido/licencia) ni `nfcDemoEnabled`.
2. **Colección `gca_projects` (Firestore):** Leída en tiempo real por `src/app/gca/GCAClient.js` (módulo `/gca`, actualmente en mantenimiento).
3. **Biblioteca Digital (`/libros`):** Consume `/api/libros` y `/api/libros/download` (búsqueda y generación de PDFs con `pdf-lib`, sin flujo de checkout/licencia).

---

## 4. Catálogo Objetivo GCA Phygital (Pendiente de Datos del Usuario)

Para poblar la nueva tienda de `lagrancolinaarquitectos.com` se requiere que el usuario confirme o suministre desde Firestore / GC Admin / listado:
- Lista exacta de **productos físicos** (ej. placas inteligentes de mesa NFC/QR en madera y acrílico), variantes, precios en COP, stock, pesos/envío y fotos.
- Lista exacta de **productos digitales** (software, menús digitales, páginas web, planos, plantillas), precios en COP, formatos de archivo, tipo de licencia y archivos fuente para entrega protegida.
- **Packs / Colecciones** (ej. "Kit Restaurante") y **Catálogos** (PDFs o fichas para vista previa interactiva).
- **Proyectos de portafolio** (imágenes, planos, ubicación, m², año, narrativa).
