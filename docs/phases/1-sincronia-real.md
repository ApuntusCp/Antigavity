# Fase 1 — Plan: Sincronía Real Panel M16 -> Tienda

## 1. Objetivo
Garantizar una **única fuente de verdad** tipada con Zod por página y bloque entre el panel **M16 · GCA Web** y la tienda pública **Next.js**, con flujo completo de **Borrador → Vista Previa con Token → Publicación Versionada (con invalidación real de caché/SW) → Restauración de Versión**, además de controles de contenido y diseño con validación de contraste **WCAG AA** (bloqueo si el texto de cuerpo queda bajo `4.5:1`).

---

## 2. Alcance Técnico

### 2.1 Esquema único + Generación dinámica de formularios
- Crear `src/utils/cms-unified-schema.js` (y compartir/compilar tipos e introspección de campos para M16) usando **Zod `4.6.5`**, describiendo metadatos de UI por campo (`label`, `kind`: `text | textarea | url | color | select | number | boolean | media | list`, `group`, `wcagPair`).
- **Páginas cubiertas completamente en Fase 1**:
  - `global` (Header, logo avanzado, navegación, Footer, marquesina global, tokens de diseño claro/oscuro, tipografías curadas, radios, sombras, preset global de animación).
  - `home` (`Inicio` con sus 7 bloques reales, orden y visibilidad Web/Móvil, sobrescritura de fondo/animación por sección).
  - `umma_arquitecta` (`Umma Arquitecta` 100% tipada: Hero, Métricas con fecha de verificación, Cómo funciona, Video Demo + Póster, Galería de modelos reales, Funciones, Compatibilidad, Seguridad AST, Planes, Instalación, Descargas con versión/tamaño/SHA-256, FAQ, Soporte y SEO/JSON-LD).
- **Base lista para el resto**: registrar los IDs y esquemas base de `negocios`, `proyectos`, `shop`, `catalogos`, `blog`, `nosotros` y `contacto` en el mismo registro único `CMS_PAGE_SCHEMAS`.
- **Panel M16**: crear un renderizador genérico `SchemaFormRenderer.tsx` que construye las secciones y campos directamente desde la definición del esquema único (eliminando listas duplicadas de campos mantenidas a mano).

### 2.2 Flujo Borrador → Vista Previa con Token → Publicar → Versiones → Restaurar
- **Borrador (`_draft`)**: `POST /api/admin/save` (`publishMode: 'draft'`) guarda únicamente en `cms_pages/{pageId}_draft` y genera/retorna un `previewToken` firmado con HMAC-SHA256 (expiración configurable, p. ej. 24h). Nunca afecta `_production`.
- **Vista previa (`?preview=<token>`)**:
  - Endpoint `GET /api/cms/preview?pageId=...&token=...` + lectura segura en Server Components cuando se recibe `?preview=<token>` válido (verificado en servidor con `crypto.timingSafeEqual`).
  - La tienda renderiza `_draft` con un banner no intrusivo `"Vista previa de borrador"` sin cachear (`noStore()`). Si el token falta o es inválido, se sirve `_production`.
- **Publicar (`_production` + historial de versiones)**:
  - Valida con Zod + regla **WCAG AA** (bloquea HTTP `400` si algún color de texto de cuerpo frente a su fondo queda `< 4.5:1`).
  - Guarda respaldo automático de la versión anterior en `cms_pages/{pageId}_production/versions/{versionId}` (con `version`, `publishedAt`, `publishedBy`, `summary`, `data`).
  - Incrementa `cmsVersion` numérico y `publishedAt` en `_production` y `cms_pages/meta_sync`.
  - Purga caché en memoria (`invalidateCMSCache`), revalida rutas Next.js (`revalidatePath` por página y `'/'` `'layout'`), y actualiza el encabezado/cookie de versión para invalidar caches locales/SW.
- **Listar y Restaurar versiones**:
  - `GET /api/admin/versions?pageId=...` lista las últimas versiones guardadas.
  - `POST /api/admin/restore` toma un `versionId`, respalda el estado actual como nueva entrada de historial, restaura el contenido a `_production` y purga caché/ISR.

### 2.3 Controles de Diseño y Validación WCAG AA
- Tokens editables por tema (`dark` y `light`): fondo base, superficie/tarjeta, texto principal, texto secundario, acento primario, acento secundario, radio de borde, sombra, fuente principal/monoespaciada (lista curada), preset de fondo por sección y preset de animación (`off | subtle | dynamic | intense`) con sobrescritura por sección.
- Calculador de luminancia relativa WCAG 2.1 compartido (cliente M16 + servidor `/api/admin/save`):
  - Aviso visual en vivo en M16 si un par queda `< 4.5:1` (AA texto normal) o `< 3:1` (AA texto grande/UI).
  - **Bloqueo duro** al publicar si el contraste del texto de cuerpo (`textPrimary` sobre `bgBase` o `surface`) es `< 4.5:1`.

### 2.4 Subida de Imagen y Video desde M16
- Endpoint seguro `POST /api/admin/media` (y soporte en Firebase Storage / almacenamiento validado):
  - Valida sesión admin, MIME real / extensión permitida (`png`, `jpg`, `jpeg`, `webp`, `avif`, `mp4`, `webm`), y límites de tamaño (`<= 5 MB` imágenes, `<= 40 MB` video).
  - Sanitización de cualquier texto editable (rechazo de `<script`, `javascript:`, `onerror=`, etc.).

### 2.5 Limpieza de caché residual en `src/utils/firebase.js` y `public/sw.js`
- Eliminar `memoryCache` de 5 min y timeout `400ms` en `fetchProducts` / `fetchClientTestimonials` (subir a `3500ms` como `fetchCMSPage`).
- Asegurar que `public/sw.js` no sirva HTML/datos cacheados de la tienda (limpieza explícita de cachés `caches.keys()`).

---

## 3. Criterios de Aceptación Medibles
1. **Esquema único**: `CMS_PAGE_SCHEMAS` define `global`, `home`, `umma_arquitecta` y registra las 6 páginas restantes; el formulario de M16 se genera desde el mismo descriptor sin listas duplicadas.
2. **Borrador aislado**: guardar borrador en M16 no modifica la tienda pública (verificado con Playwright en contexto limpio).
3. **Vista previa con token**: abrir `/?preview=<token>` y `/Umma_Arquitecta?preview=<token>` muestra el borrador; sin token o con token inválido muestra producción.
4. **Bloqueo WCAG AA**: intentar publicar texto de cuerpo con contraste `< 4.5:1` es bloqueado en UI y en `POST /api/admin/save` (`400`).
5. **Prueba E2E Playwright (contexto limpio sin caché, claro y oscuro, `<= 10 s`)**:
   - **(1)** Cambiar un titular en M16 → publicar → visible en tienda en `<= 10 s` en modo claro y oscuro.
   - **(2)** Ocultar un bloque → publicar → bloque desaparece de la tienda.
   - **(3)** Reordenar bloques → publicar → orden actualizado en el DOM de la tienda.
   - **(4)** Cambiar un token de color válido (WCAG AA) → publicar → CSS variable / estilo actualizado en la tienda.
   - **(5)** Subir imagen y video → publicar → `<img>` y `<video>` renderizados en la tienda con `src` válido.
   - **(6)** Restaurar versión anterior → tienda vuelve al estado previo en `<= 10 s`.
6. **Build y regresión**: `npm run lint`, `npm run build` (Next.js y Vite M16) y tests existentes en verde (`15/15` + nuevos tests de Fase 1). Carrito y checkout Bold intactos.

---

## 4. Riesgos y Mitigaciones
- **Entorno de pruebas local vs Firestore real**: para la prueba E2E aislada sin tocar datos reales de producción, usaremos un modo/colección de pruebas o respaldo previo de `cms_pages` (`cms_pages_backup`) + servidor Next.js local en `http://localhost:3000`.
- **Peso de archivos de video**: si Firebase Storage no está configurado con credenciales de escritura en local, `POST /api/admin/media` soportará subida a Firebase Storage (producción) con fallback local seguro a `public/uploads/cms/` en entorno de pruebas local (gitignored), sin guardar megabytes en documentos de Firestore (límite 1 MB).
