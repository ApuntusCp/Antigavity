# Registro de Decisiones de Arquitectura (DECISIONS)

## 1. Esquema único para la página Inicio (`InicioConfigSchema`)
- **Decisión**: Usar Zod `4.6.5` para definir `InicioConfigSchema` (`schemaVersion: 1`) y `CMS_PAGE_REGISTRY` (`schemaVersion: 2`) en `src/utils/cms-unified-schema.js`.
- **Por qué**: Evita mantener dos listas separadas de campos entre la tienda y el panel M16.
- **Reversibilidad**: `migrateLegacyHomeToInicioConfig` conserva el snapshot legacy.

## 2. Dirección visual oficial del Modo Claro (Fase 2)
- **Decisión**: Adoptar **Dirección 1 ("Plano vivo")** como diseño oficial del modo claro, manteniendo **Dirección 2 ("Taller dorado")** como preset seleccionable en el sistema de tokens.
- **Por qué**: Papel cálido de plano (`#FAF7EE`), cuadrícula de dos escalas (`16px` + `64px`), sombras duras desplazadas coherentes con los botones y alternancia crema/arena/ocre/verde-tinta ofrecen contraste `>= 12.1:1` sin beige sobre beige.

## 3. Rescate de Sincronía Panel -> Tienda (`fix/rescate-sincronia-m16`)
- **Decisión**: Añadir `serverExternalPackages: ['firebase-admin']` en `next.config.mjs`, leer `cms_pages` en servidor exclusivamente mediante `getPublishedContent()` usando `adminDb` + `unstable_cache` (`revalidateTag`), instrumentar `<meta name="gca-content-version">` y `GET /api/content-version`, y exigir verificación post-publicación antes de marcar `"Publicado"`.
- **Por qué**: En producción, `/api/admin/save` devolvía HTTP `500` y `firebase.js` (Client SDK) fallaba con `"Missing or insufficient permissions."`, provocando que la tienda cayera en fallbacks estáticos.
