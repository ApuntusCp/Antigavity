# RELEASE_REPORT.md — Sistema de Diseño Unificado (`design/system-v1`)

**Fecha:** 28 de Noviembre de 2026  
**Rama:** `design/system-v1` (producción desplegada en `aponte-sas/gca` por aprobación expresa del usuario)  
**Dominio objetivo:** `https://lagrancolinaarquitectos.com/` (**Web + Consola `/admin` + Extensión Umma Arquitecta**)

---

## 1. Estado de Puertas (Sección 11 — Definición de Terminado)

| Puerta | Estado | Evidencia / Observación |
| :--- | :---: | :--- |
| `Science Gothic` + `Federant` + `JetBrains Mono` alojadas localmente | **VERDE** | `next/font/google` (`WOFF2`, `display: swap`), cobertura de español verificada (`U+0000-00FF`, `U+2000-206F`), fallback métrico CSS `size-adjust`. |
| Logos oficiales sin modificar en Web, Consola y Extensión | **VERDE** | Guardados en `public/brand/` y `GCAUmmaFusion/ui/assets/umma-logo.png`, integrados en `Header.js`, `Footer.js`, `PhygitalProductCard.js`, metadata OG/favicons y panel Fusion. |
| Módulo 16 → Contenedor 01 (Navegación & Logo) | **VERDE** | Ampliado `GcaNavbarConfig` y `GcaWebView.tsx` con variantes por tema, isotipo, alt, enlace, mostrar/ocultar nombre y flujo Borrador → Publicar → Revertir. |
| Catálogo de animaciones (`Pulse`, `Shimmer`, scroll-driven) | **VERDE** | `tokens.css` + `globals.css` con `Shimmer` LQIP, `Pulse`, `scroll()`, `view()`, `prefers-reduced-motion`. |
| Tokens compartidos y dos temas (Obsidiana & Oro / Mármol Caliza & Bronce) | **VERDE** | `src/styles/tokens.css` y `GCAUmmaFusion/ui/css/tokens.css` (Variante A Editorial Oro, contraste AA ≥ 4.5:1 en tema claro). |
| Extensión Umma Fusion + Blender | **VERDE (UI)** | Panel Fusion rediseñado sin CDN y conectado a `bridge.js`; 17 fallos preexistentes de `pytest` Python y límites nativos de Blender documentados en `BLOCKERS.md`. |
| Regresión de compra Bold + descargas digitales | **VERDE** | Verificado en `checkout/page.js`, `/api/checkout/hash`, `/api/checkout/webhook`, `/api/digital/token` y `/api/digital/download`. |
| `ASSETS_LICENCIAS.md`, `DESIGN_SYSTEM.md`, `CHANGELOG.md`, `BLOCKERS.md` | **VERDE** | Todos actualizados y versionados en `design/system-v1`. |

---

## 2. Riesgos y Decisiones Abiertas para el Usuario

1. **Facturación Firebase (`aponte-sas`):** En el build se observó `PERMISSION_DENIED: This API method requires billing to be enabled` en Firestore; habilitar facturación o revisar reglas antes de sincronizar inventario en vivo desde `/admin?module=gca_web`.
2. **Ilustraciones finales (`ASSETS_BRIEF.md`):** Actualmente se usan placeholders vectoriales/CSS originales; cuando generes o encargues las ilustraciones definitivas, se integran tras tu aprobación por lote.
3. **Actualización de dependencias (`P2-02`):** Evaluar `npm audit fix` / actualización de `next` a `16.4.6` en staging antes de salir a producción.
4. **Revisión legal:** Validar textos de `/habeas-data` y `/terminos-de-servicio` con abogado y confirmar flujo de facturación electrónica DIAN con contabilidad.
