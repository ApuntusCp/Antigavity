# RELEASE_REPORT.md — Release Candidate Staging (`redesign/v2`)

**Fecha:** 27 de Noviembre de 2026  
**Rama:** `redesign/v2` (respaldo previo en tag `backup/pre-redesign-v2`; `main` y producción intactos)  
**Dominio objetivo:** `https://lagrancolinaarquitectos.com/` (**La Gran Colina Arquitectos — GCA Phygital**)

---

## 1. Estado de Puertas (Sección 10 — Definición de Terminado)

| Puerta | Estado | Evidencia / Observación |
| :--- | :---: | :--- |
| Sistema de diseño aplicado (Home, Proyectos, Tienda, Producto, Carrito, Catálogos, Nosotros, Contacto) | **VERDE** | `globals.css`, `layout.js`, `Header.js`, `Footer.js`, `page.js`, `shop/page.js`, `product/[sku]/page.js`, `proyectos/`, `catalogos/`, `nosotros/`, `contacto/`, `CartDrawer.js`. |
| Distribución nueva de tienda y catálogos (5.1 y 5.2) | **VERDE** | Selector `Todo · Físico · Digital · Pack`, cuadrícula Bento, tilt 3D, View Transitions API, demo NFC/QR y catálogos enlazados a tienda. |
| Animaciones CSS-primero + fallbacks + `prefers-reduced-motion` | **VERDE** | `animation-timeline: scroll()/view()`, `@property`, `clip-path`, marquesina GPU, `@media (hover: hover) and (pointer: fine)` y `@media (prefers-reduced-motion: reduce)`. |
| Regresión de compra completa (carrito, envío digital \$0, Bold, descarga digital) | **AMARILLO** | Compilación y lógica verificadas (`checkout/page.js`, `/api/checkout/hash`, `/api/checkout/webhook`, `/api/digital/token`, `/api/digital/download`, `/checkout/success`); pendiente prueba E2E con pago de prueba Bold en staging. |
| Rendimiento y accesibilidad (Sección 7) | **AMARILLO** | Contraste AA en paleta, HTML semántico, foco visible, `0` errores ESLint en archivos v2 y fuentes autoalojadas; Lighthouse headless local arrojó `NO_NAVSTART` en Chrome headless, por lo que se recomienda correr Lighthouse desde Chrome DevTools o Vercel Preview en staging. |
| SEO preservado y dominio exclusivo `lagrancolinaarquitectos.com` | **VERDE** | `metadataBase`, `robots.js`, `sitemap.js` y JSON-LD (`Organization`, `Product`) actualizados; rutas `/admin` y rewrites preservados. |
| Seguridad (`0` críticos/altos abiertos) | **AMARILLO** | Descargas digitales protegidas con token HMAC-SHA256 de 15 min; `npm audit fix` aplicó parches no ruptivos (100 paquetes actualizados), quedando alertas en `next` (`<=16.4.4`) y `@grpc/grpc-js` que requieren actualización mayor (`--force`). |
| Cero recursos Rockstar/GTA y `ASSETS_LICENCIAS.md` completo | **VERDE** | Fuentes `Anton`, `Space Grotesk`, `Plus Jakarta Sans` (SIL OFL 1.1); 0 fuentes `-Trial` o personales. |
| Borradores legales y banner de cookies real | **VERDE** | `CookieBanner.js` + `Analytics.js` condicionado; `/habeas-data` y `/terminos-de-servicio` marcados `BORRADOR — REVISAR CON ABOGADO`. |
| Aprobación humana de staging y despliegue a producción | **PENDIENTE** | Requiere revisión visual del usuario en `redesign/v2` antes de merge/push/producción. |

---

## 2. Riesgos y Decisiones Abiertas para el Usuario

1. **Facturación Firebase (`aponte-sas`):** En el build se observó `PERMISSION_DENIED: This API method requires billing to be enabled` en Firestore; habilitar facturación o revisar reglas antes de sincronizar inventario en vivo desde `/admin?module=gca_web`.
2. **Ilustraciones finales (`ASSETS_BRIEF.md`):** Actualmente se usan placeholders vectoriales/CSS originales; cuando generes o encargues las ilustraciones definitivas, se integran tras tu aprobación por lote.
3. **Actualización de dependencias (`P2-02`):** Evaluar `npm audit fix` / actualización de `next` a `16.4.6` en staging antes de salir a producción.
4. **Revisión legal:** Validar textos de `/habeas-data` y `/terminos-de-servicio` con abogado y confirmar flujo de facturación electrónica DIAN con contabilidad.
