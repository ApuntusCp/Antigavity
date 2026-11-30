# CHANGELOG — Hub Web Umma Arquitecta (`/Umma_Arquitecta/`)

## [1.0.0-rc.1] - 2026-11-28 (Rama `feature/umma-page`)
### Agregado
- **Fase A y B:** `AUDIT_UMMA_PAGE.md`, `BACKLOG.md`, `UMMA_PAGE_SPEC.md` y `PROPUESTA_LICENCIAS.md`.
- **P0-1 / P0-2:** `src/app/not-found.js`, `src/app/error.js`, fix seguro de fallback en `fetchCMSPage`, redirecciones `301` hacia `/Umma_Arquitecta/` en `next.config.mjs` y registro en `sitemap.js`.


## [feat/inicio-sync-v1] - 2026-11-29
- **Esquema único `InicioConfigSchema` v1 (Zod)**: 7 bloques reales de `/` (`header`, `hero`, `marquee`, `laminaNegocios`, `catalogoVivo`, `portafolio`, `footer`) con migración reversible y `INICIO_BLOCKS_META`.
- **Panel sincronizado `InicioPanelM16`**: formulario autogenerado desde el esquema, reordenamiento, visibilidad Web/Móvil (resuelve P2), borrador/publicar, historial y vista previa en vivo claro/oscuro.
- **Ergonomía M16**: barra única de máx. `56 px` con auto-ocultado al hacer scroll, sidebar colapsable y modo enfoque (atajo `F`).
- **Modo claro con vida y animaciones**: malla crema/arena + cuadrícula técnica, bloque de portafolio rediseñado sin marrón turbio, `MotionPrimitives.js` con respeto a `prefers-reduced-motion`.
- **Tienda**: títulos de 2 líneas (`line-clamp-2`), placeholder arquitectónico sin logo repetido, galería de portafolio editable y correo completo en footer (`mailto:`).
