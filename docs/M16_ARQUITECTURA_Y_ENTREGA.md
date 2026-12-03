# Arquitectura y Entrega — Módulo 16 (GCA Web) ↔ Tienda Oficial

## 1. Arquitectura del flujo de sincronización
1. **Panel M16 (`X:\Aponte SAS\Gran Colina Arquitectos\GCA\src\modules\sitio\admin\`):**
   - `useM16CloudSession.ts` verifica sesión real en Firebase Auth y rol administrador (`brayan.aponte1502@gmail.com` o `users/{uid}` con rol `admin`/`ceo`/`admin_raiz`/`director`). En modo local sin sesión, bloquea la publicación y nunca muestra "Publicado".
   - `publishPayloadBuilder.ts` mapea al contrato oficial `GlobalPageSchema` (`{ schemaVersion: 2, header, marquee, footer, designTokens }`) y aplica *dirty tracking* para no enviar objetos vacíos ni llaves legacy.
   - `InicioPanelM16.tsx` gestiona los 7 bloques de Inicio, vista previa real (`/?preview=<token>`), historial con diff y restauración (`/api/admin/versions`, `/api/admin/restore`), bitácora y salud de sincronización.
2. **Servidor (`X:\Aponte SAS\GranColinos\Pagina Web\Antigavity\src\`):**
   - `POST /api/admin/save` valida token (`auth-server.js`), valida esquemas Zod y hace merge seguro (`cms-publish-guard.js`), guarda en Firestore `cms_pages/{pageId}_production` + subcolección `versions`, invalida caché (`revalidateTag('cms-all')`, `revalidateTag('cms-{pageId}')`, `revalidatePath`) y verifica contra `/api/content-version?page=...&fresh=1`.
3. **Tienda pública:**
   - `getPublishedContent(pageId)` en `src/utils/cms-server-reader.js` lee `cms_pages/{pageId}_production` con caché etiquetada.
   - `src/app/layout.js` alimenta `Header.js`, `Footer.js`, `design_tokens` y `<meta name="gca-content-version">`.
   - `src/app/page.js` renderiza en SSR los 7 bloques, visibilidad, orden y variables CSS de color sin parpadeo visual.

## 2. Esquemas principales
- **Inicio (`InicioConfigV1`):** `src/utils/inicio-schema.js` (tienda) ↔ `src/core/schemas/inicioSchema.ts` (GCA). Bloques: `header`, `hero`, `marquee`, `laminaNegocios`, `catalogoVivo`, `portafolio`, `footer`.
- **Global (`GlobalPageSchema` v2):** `src/utils/cms-unified-schema.js`. Bloques en `cms_pages/global_production`: `header_config`, `footer_config`, `marquee_config`, `design_tokens`.

## 3. Cómo desplegar (requiere aprobación del propietario)
1. **Reglas unificadas de Firestore y Storage** (fuente única en `Antigavity`):
   ```powershell
   cd "X:\Aponte SAS\GranColinos\Pagina Web\Antigavity"
   firebase deploy --project la-gran-colina-arquitectos --only firestore:rules,storage
   ```
2. **Despliegue de la tienda + `/admin` en Vercel:**
   ```powershell
   cd "X:\Aponte SAS\GranColinos\Pagina Web\Antigavity"
   vercel --yes --force
   # Luego promover la URL de preview verificada:
   vercel promote <preview-url> --yes
   ```

## 4. Cómo revertir
- **Respaldo previo completo (Fase 0):** tag `fase0-respaldo-20261203` en ambos repositorios (`git checkout fase0-respaldo-20261203`).
- **Reversión puntual por fase:** `git revert <commit-sha>` en `Antigavity` (`7b21c00`, `319882a`, `1463b6d`, `efdf59e`, `66f81c3`) o en `GCA` (`5573fac`, `d7abf2b`, `da31fc9`, `2de84e9`).

## 5. Archivos intocables (no modificados)
- **GCA OS (`src/core/`):** `firebase/config.ts`, `firebase/authContext.tsx`, `services/databaseSyncService.ts`, `services/inventoryService.ts`, `security/sessionSecurityManager.ts`, y resto de módulos.
- **Tienda (`src/`):** `app/api/checkout/*`, `app/api/bold/*`, `app/api/notify/order/*`, `app/api/digital/*`, `components/CartContext.js`, `components/CartDrawer.js`, `app/api/club/*`, `app/api/umma/*`, `app/api/umma-studio/*`.

## 6. Checklist de verificación manual en producción
1. Abrir `https://lagrancolinaarquitectos.com/admin` con `Ctrl + Shift + R` y confirmar que sin sesión dice **"Modo local (sin nube)"** y los botones de publicar están bloqueados.
2. En M16 → **Inicio**, usar **"Conectar nube"** con `brayan.aponte1502@gmail.com` y verificar que M13 **Gestión de Cuentas** también sincroniza sin error de reglas.
3. Clic en **"Importar base tienda"**.
4. Editar un campo de **Header**, **Hero**, **Marquesina** y **Footer**; guardar borrador y abrir **"Vista previa real"** (escritorio y móvil) confirmando que el borrador aún **no** aparece en `/`.
5. Clic en **"Publicar Inicio en vivo"** → confirmar resumen de cambios → verificar banner **"Verificado en tienda"** con versión, hora y autor.
6. Abrir `https://lagrancolinaarquitectos.com/` en incógnito (escritorio y móvil) y confirmar los cambios visibles y `<meta name="gca-content-version">`.
7. Abrir **Historial** → **"Comparar (diff)"** → **"Restaurar"** versión anterior y confirmar que la tienda vuelve al estado previo.
