# AUDIT_SITIO.md — Auditoría Inicial (Fase A)

**Fecha:** 27 de Noviembre de 2026  
**Repositorio auditado:** `x:\Aponte SAS\GranColinos\Pagina Web\Antigavity` (`origin: https://github.com/ApuntusCp/Antigavity.git`, rama `main`, commit base `8f34be2`)  
**Objetivo solicitado:** Rediseño drástico de `https://lagrancolinaarquitectos.com/` ("La Gran Colina Arquitectos — GCA Phygital": portafolio + tienda física/digital).

---

## 0. Hallazgo Crítico de Alcance (Bloqueador de Ambigüedad)

El repositorio actual **corresponde al sitio `https://grancolinos.com`** (operado por **APONTE S.A.S.**, NIT `100120471-4`, tienda de bienestar/CBD y ecosistema multimedia), **no a un repositorio independiente de `lagrancolinaarquitectos.com`**.

Dentro de este mismo repositorio existe únicamente el módulo **`/gca`** (`src/app/gca/page.js` y `src/app/gca/GCAClient.js`), el cual:
- Se encuentra bloqueado por `<MaintenanceGuard routeKey="/gca" forceMaintenance={true}>` (y también en `src/proxy.js` bajo `INDEFINITE_MAINTENANCE_ROUTES`).
- Consume datos en tiempo real desde Firestore (`settings/gca_branding`, `settings/contact_info` y colección `gca_projects`).
- Convive con apps administrativas estáticas en `public/GC-Admin/`, `public/GCA-Admin/` y `public/Soluciones-Colina/` (con rewrites en `next.config.mjs`, incluyendo host `gca-admin.grancolinos.com`).

> **Acción requerida del usuario antes de FASE B:** Confirmar si:
> 1. Este repositorio se transformará/desdoblará para servir `lagrancolinaarquitectos.com` (por ejemplo, convirtiendo `/` o `/gca` en el sitio principal GCA Phygital y conservando/redirigiendo las rutas actuales), **o**
> 2. Existe otro repositorio/panel específico para `lagrancolinaarquitectos.com` que aún no está en este workspace.

---

## 1. Stack Real Identificado

| Capa | Tecnología / Implementación | Evidencia en el repositorio |
| :--- | :--- | :--- |
| **Framework** | Next.js `16.2.10` (App Router, `output: 'standalone'`) + React `19.2.4` | `package.json`, `next.config.mjs`, `src/app/` |
| **Estilos** | Tailwind CSS v4 (`@tailwindcss/postcss`), CSS personalizado en `src/app/globals.css` | `package.json`, `src/app/globals.css` |
| **Animación / 3D** | `framer-motion` `^12.42.2`, `three` `^0.186.0`, `Card3DTilt.js`, `Product3DViewer.js` | `package.json`, `src/components/` |
| **Base de datos / Auth / Storage** | Firebase Client (`firebase ^12.16.0`) y Firebase Admin (`firebase-admin ^14.2.0`) — Proyecto `aponte-sas` (y `gc-aponte-sas` en `/api/bold`) | `src/utils/firebase.js`, `src/utils/firebase-admin.js`, `src/app/api/bold/route.js` |
| **CMS** | Firestore (`cms_pages`, `settings/gca_branding`, `settings/contact_info`, `settings/navigation_order`, `settings/maintenance_config`) + `public/GC-Admin` / `public/GCA-Admin` | `src/app/layout.js`, `src/app/gca/GCAClient.js`, `src/proxy.js` |
| **Hosting** | Vercel (`vercel.json`) + script alternativo `build-hostinger.mjs` | `vercel.json`, `build-hostinger.mjs` |
| **Pasarela de pagos** | **Bold** (`checkout.bold.co`, `integrations.api.bold.co`) — moneda `COP` | `src/app/api/checkout/hash/route.js`, `src/app/api/checkout/webhook/route.js`, `src/app/api/bold/route.js`, `src/app/checkout/page.js` |
| **Entrega digital actual** | Generación/descarga PDF vía `pdf-lib` (`^1.17.1`) en `/api/libros/download` (actualmente orientado a libros/hemeroteca, **no** a entregas protegidas de planos/software/plantillas de GCA) | `src/app/api/libros/download/route.js` |
| **Analítica** | Google Analytics 4 (`NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GA_ID_2`) + Meta Pixel (`NEXT_PUBLIC_FB_PIXEL_ID`) en `src/components/Analytics.js` | `src/components/Analytics.js` |
| **Notificaciones / Contacto** | Telegram Bot API en `/api/notify/order`, PQR en `/api/informacion/pqr`, WhatsApp en `GCAClient.js` (`+57 302 769 7935`) y `DynamicContact.js` | `src/app/api/notify/order/route.js`, `src/app/gca/GCAClient.js` |

---

## 2. Mapa del Sitio y Rutas Existentes

### Páginas (`src/app/`)
- `/` (`page.js`): Home actual de GranColinos (Hero, Filosofía, Catálogo 3 productos, Testimonios, Newsletter).
- `/gca` (`gca/page.js`): Gran Colina Arquitectos (actualmente bloqueada con `forceMaintenance={true}`).
- `/shop` (`shop/page.js`) y `/tienda` (`tienda/page.js` → redirect 307/Next redirect a `/shop`): Tienda actual.
- `/product/[sku]` (`product/[sku]/page.js`): Ficha de producto con ISR (`revalidate = 60`), JSON-LD `Product` y `Offer` en `COP`.
- `/cart` (`cart/page.js`), `/checkout` (`checkout/page.js`), `/checkout/success` (`checkout/success/page.js`): Flujo de carrito, cupones, envío desde Firestore (`settings/shipping`), registro/login y pago Bold.
- `/libros` (`libros/page.js`), `/noticias` (`noticias/page.js`), `/blog` (`blog/page.js`), `/blog/[slug]` (`blog/[slug]/page.js`), `/periodismo-alternativo`, `/base-de-datos-global`, `/artistas`, `/artistas/perfil/[uid]`, `/comunidad`, `/movimiento`, `/servicios`, `/contacto`, `/informacion`, `/en-construccion`.
- Legales: `/habeas-data` (`habeas-data/page.js`), `/terminos-de-servicio` (`terminos-de-servicio/page.js`).
- Catch-all dinámico: `/[slug]/page.jsx`.

### APIs (`src/app/api/`)
- Checkout y Pagos: `/api/checkout/hash`, `/api/checkout/webhook`, `/api/bold`, `/api/notify/order`.
- Catálogo y Órdenes: `/api/products`, `/api/club/orders`, `/api/club/profile`, `/api/club/register`, `/api/club/join`, `/api/club/messages`, `/api/club/points-log`.
- Contenido y Libros: `/api/libros`, `/api/libros/[id]`, `/api/libros/download`, `/api/libros/read`, `/api/libros/sync`, `/api/noticias/feed`, `/api/noticias/proxy-image`, `/api/academic/search`, `/api/pages/publish`, `/api/informacion/pqr`.

### Rewrites en `next.config.mjs`
- `/GC-Admin`, `/gc-admin`, `/GCA-Admin`, `/gca-admin` → SPA estáticas en `public/GC-Admin` y `public/GCA-Admin`.
- `/Soluciones-Colina`, `/soluciones-colina` → SPA estática en `public/Soluciones-Colina`.

---

## 3. SEO Actual a Preservar

- **Dominio canónico configurado:** `https://grancolinos.com` en `src/app/layout.js`, `src/app/robots.js` y `src/app/sitemap.js`.
- **Metadatos y OpenGraph:** Definidos en `layout.js` (title template `%s | GranColinos`, `locale: "es_CO"`) y dinámicamente en `product/[sku]/page.js`.
- **Datos estructurados (JSON-LD):** `Organization` en `layout.js` (APONTE S.A.S., NIT `100120471-4`), `Product` + `Offer` (`COP`) en `product/[sku]/page.js`.
- **Robots y Sitemap:** `src/app/robots.js` bloquea `/api/`, `/checkout`, `/login`, `/registro`. `src/app/sitemap.js` indexa `/`, `/shop`, `/contacto`, `/terminos-de-servicio`, `/habeas-data` y `/product/[sku]` desde Firestore.
- **Nota de migración SEO:** Si el sitio pasa a operar bajo `lagrancolinaarquitectos.com`, deberán actualizarse `metadataBase`, `robots.js`, `sitemap.js` y los esquemas JSON-LD, además de definir redirecciones 301 para cualquier ruta antigua que cambie.

---

## 4. Rendimiento Base (Pendiente de Medición en Vivo)

- **Estado de medición:** No se ejecutó Lighthouse ni Core Web Vitals todavía porque:
  1. Se requiere confirmar la URL objetivo de staging/producción (`lagrancolinaarquitectos.com` vs servidor local de este repo).
  2. Existen dos archivos de compilación/configuración (`next.config.mjs` tiene `typescript: { ignoreBuildErrors: true }` y `removeConsole` en producción; `src/app/globals.css` usa `background-attachment: fixed` con imagen + filtros SVG inline `feTurbulence`, lo cual suele penalizar el rendimiento de pintura/scroll en móvil).
- **Acción en Fase B/C:** Correr Lighthouse (móvil y escritorio) contra el build de producción local/staging antes de aplicar el nuevo diseño para registrar la línea base exacta (LCP, INP, CLS, Performance, Accessibility, SEO).

---

## 5. Seguridad Base y Licenciamiento

### Cabeceras HTTP (`next.config.mjs`)
- Configuradas: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Strict-Transport-Security`, `Cross-Origin-Opener-Policy`, `Permissions-Policy`, `Content-Security-Policy`.
- **Observación CSP:** `script-src` incluye `'unsafe-inline'` y `'unsafe-eval'`; `connect-src` y `img-src` apuntan a `grancolinos.com` y `checkout.bold.co`.

### Pagos y Descargas
- `/api/checkout/hash`: Rate limiting en memoria (6 req/60s por IP), valida `orderId` y lee `total` confiable desde Firestore (`adminDb`), firma SHA-256 con `BOLD_SECRET_KEY`.
- `/api/checkout/webhook`: Verifica firma HMAC-SHA256 (`x-bold-signature`), rechaza si falta `BOLD_SECRET_KEY`, previene doble descuento de stock.
- **Brecha para productos digitales GCA:** Actualmente no existe un sistema de **enlaces firmados/temporales autenticados** para entregar software, menús digitales, planos o plantillas tras confirmar pago en Bold. (`/api/libros/download` es público y orientado a PDFs de libros).

### Secretos y Variables
- `.env.local` existe en el workspace (no leído ni expuesto). `.env.example` documenta `NEXT_PUBLIC_BOLD_INTEGRATION_ID`, `BOLD_SECRET_KEY`, `ADMIN_SECRET_KEY`.
- **Observación en código cliente:** `src/utils/firebase.js` contiene la configuración pública estándar de Firebase Web SDK (`aponte-sas`).

### Dependencias (`npm audit --omit=dev`)
- **Total:** 23 vulnerabilidades (`1 low`, `11 moderate`, `10 high`, `1 critical`), destacando alertas en `next` (`16.2.10`, actualización sugerida a `16.4.6`), `postcss`, `sharp`, `@fastify/busboy`, `@grpc/grpc-js`, `brace-expansion`, `nanoid` y `source-map-js`.
- **Nota:** No se ejecutó `npm audit fix` todavía para no alterar el estado base antes de crear el respaldo/rama y confirmar el alcance con el usuario.

### Licencias de Tipografías (`private_assets/Fuentes/` y `src/fonts/`)
- `src/fonts/` usa `BOLTON.ttf`, `Tussilago-Lt.otf`, `PicsueSans-Trial.otf` (esta última lleva `-Trial` en el nombre, lo que requiere verificación de licencia comercial).
- `private_assets/Fuentes/` contiene `Privilege People.otf` (*Personal Use Only*, requiere licencia comercial en `originfonts.com`) y `dashiel*.ttf` (*free for non-commercial uses*). **No deben usarse en el rediseño comercial**; se utilizarán fuentes de licencia libre (Google Fonts / Fontsource) alojadas localmente y registradas en `ASSETS_LICENCIAS.md`.
