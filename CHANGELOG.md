# CHANGELOG.md — Rediseño `lagrancolinaarquitectos.com` (GCA Phygital v2)

## [v2.0.0-alpha] - 2026-11-27 (Rama `redesign/v2`)

### Fase A & Fase B
- Auditoría inicial documentada en `AUDIT_SITIO.md`, `INVENTARIO_CATALOGO.md` y `BACKLOG_SITIO.md`.
- Respaldo creado en tag Git `backup/pre-redesign-v2` y rama aislada `redesign/v2`.
- Sistema de diseño "Trópico Neón Editorial" definido en `DESIGN_SYSTEM.md`, `ASSETS_BRIEF.md` y `ASSETS_LICENCIAS.md`.
- Prototipo interactivo validado en `/prototipo` y `/prototipo/producto`.

### Fase C — Iteración 1 (`P0-01`, `P0-02`, `P0-04`)
- Configurado dominio exclusivo `https://lagrancolinaarquitectos.com` en `robots.js`, `sitemap.js` y `next.config.mjs` (CSP `connect-src`), preservando rewrites de administración.
- Implementado sistema de diseño global en `src/app/globals.css` con paleta `:root`, CSS-first parallax (`animation-timeline`), `@property`, `clip-path`, y soporte obligatorio `prefers-reduced-motion`.
- Migrada tipografía global en `src/app/layout.js` a fuentes libres autoalojadas (`Anton`, `Space Grotesk`, `Plus Jakarta Sans` vía `next/font/google`, `display: 'swap'`) y metadata/JSON-LD de **La Gran Colina Arquitectos — GCA Phygital**.

### Fase C — Iteración 2 (`P0-05`, `P0-06`)
- Extendido `src/utils/firebase.js` y `/api/products` para soportar productos `physical`, `digital` y `pack`, variantes, entrega y catálogo GCA Phygital compatible con Firestore `/admin?module=gca_web`.
- Implementada entrega digital protegida con enlaces firmados HMAC-SHA256 de 15 minutos (`/api/digital/token` + `/api/digital/download` + `src/utils/digital-token.js`) e integrada en `/checkout/success`.

### Fase C — Iteración 3 (`P0-07`)
- Rediseñado `src/components/CartDrawer.js` con paleta Trópico Neón Editorial, badges de tipo (`Físico`/`Digital`/`Pack`) y botón de pedido directo por WhatsApp.
- Actualizado `src/app/checkout/page.js` para eximir costo de envío (`$0 COP`) en carritos 100% digitales preservando el flujo Bold SHA-256 + webhook HMAC.

### Fase C — Iteración 4 (`P1-01`, `P1-02`, `P1-03`)
- Rediseñados `src/app/page.js` (Home editorial parallax), `src/app/shop/page.js` (Tienda Bento con selector `Todo · Físico · Digital · Pack` y View Transitions API) y `src/app/product/[sku]/page.js` (ficha tipo póster + simulador NFC/QR + entrega transparente).
- Actualizados `src/components/Header.js` y `src/components/Footer.js` para identidad exclusiva `lagrancolinaarquitectos.com`.

### Fase C — Iteración 5 y 6 (`P1-04`, `P1-05`, `P1-06`, `P1-07`)
- Creadas rutas editoriales `/proyectos` y `/proyectos/[slug]` (reportajes de arquitectura), `/catalogos` (biblioteca interactiva enlazada a la tienda), `/nosotros` y `/contacto` (WhatsApp + formulario).
- Implementado `src/components/gca/CookieBanner.js` y condicionado `src/components/Analytics.js` al consentimiento real del usuario (Ley 1581 de 2012).
- Actualizados `/habeas-data` y `/terminos-de-servicio` como `BORRADOR — REVISAR CON ABOGADO` (Ley 1581/2012, Ley 1480/2011, licencias digitales y nota de facturación electrónica).

### Fase C / P2 — Cierre de Release Candidate
- Ejecutado `npm audit fix` (100 paquetes actualizados sin cambios ruptivos; quedan alertas que requieren actualización mayor de `next` y `firebase` en ventana controlada).
- Corregidos avisos de ESLint en `CookieBanner.js`, `prototipo/page.js` y `habeas-data/page.js` (`0` errores en todos los archivos nuevos/modificados de v2).

### Rama `design/system-v1` — Sistema de Diseño Unificado (Web + Umma Arquitecta)
- Implementada **Variante A (Editorial Oro)** en `src/styles/tokens.css`, `src/app/globals.css` y `src/app/layout.js` con temas **Obsidiana & Oro** y **Mármol Caliza & Bronce** (`ThemeToggle.js`) y fuentes `Science Gothic`, `Federant` y `JetBrains Mono`.
- Integrados los 3 logos oficiales sin modificar (`public/brand/`) en `Header.js`, `Footer.js` y `PhygitalProductCard.js` (con estados `Shimmer` y `Pulse`).
- Portado `tokens.css` y `umma-logo.png` a `GCAUmmaFusion/ui/` (capa visual Atelier Lujo 100% local, cero CDN, sin alterar lógica Python).
- Ampliado Módulo 16 → Contenedor 01 (`GcaNavbarConfig` en `gcaWebAdminService.ts` y `GcaWebView.tsx`) con variantes de logo por tema, isotipo, alt, enlace destino, mostrar/ocultar nombre y flujo Borrador → Publicar → Revertir.
