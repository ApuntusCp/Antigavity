# Changelog — Sincronía M16, Diseño Plano Vivo y Umma Arquitecta

## [feat/cms-sync-design-v2] - 2026-11-30
### Added
- Esquema único `CMS_PAGE_REGISTRY` en `src/utils/cms-unified-schema.js` (Zod v4) + generador dinámico `SchemaFormRenderer.tsx` en M16.
- Flujo completo Borrador → Vista previa con token HMAC-SHA256 (`?preview=...`) → Publicación versionada → Restauración (`/api/admin/versions`, `/api/admin/restore`, `/api/admin/media`).
- Validador de contraste WCAG AA (aviso en vivo y bloqueo `< 4.5:1` al publicar) y sanitización contra HTML/JS arbitrario.
- Catálogo CSS de movimiento optimizado (`src/styles/motion-catalog.css`, `1.89 KB` gzip) y View Transitions API en `ThemeToggle.js`.
- Suites automatizadas: `tests/cms-unified-sync.test.mjs`, `tests/e2e-fase1-sync.mjs`, `tests/e2e-fase2-directions.mjs`, `tests/e2e-fase3-motion.mjs`, `tests/e2e-fase4-inicio.mjs`, `tests/e2e-fase5-umma.mjs`, `tests/e2e-fase6-regression.mjs`, `tests/e2e-fase7-security.mjs`.

### Changed
- Modo claro renovado bajo dirección **"Plano vivo"** (papel cálido `#FAF7EE`, cuadrícula de dos escalas, sombras duras, cero beige sobre beige).
- Reemplazo de `Federant` por `Plus_Jakarta_Sans`, `Space_Grotesk` y `JetBrains_Mono` (`>= 16 px` cuerpo, `>= 12 px` global).
- `Header.js` compacto a `54 px` (`<= 56 px`) al hacer scroll; `CookieBanner.js` con contraste AA en claro.
- `/Umma_Arquitecta` 100 % conectada al esquema único: sub-nav en 1 sola fila con auto-hide, demo wireframe SVG ilustrativa, contadores `@property`, y reproducción de video subido desde M16 sin textos `"pendiente"`.
