# Fase 1 · Esquema único y migración (Página Inicio)

## Objetivo
Definir una **única fuente de verdad** tipada con Zod (`InicioConfigSchema`, `schemaVersion: 1`) que modele los 7 bloques reales de la página `Inicio` (`/`), incluyendo metadatos declarativos para generar el formulario del panel automáticamente en Fase 2.

## Alcance
1. Crear `src/utils/inicio-schema.js` (Next.js) y `GCA/src/core/schemas/inicioSchema.ts` (GCA OS) con:
   - `InicioConfigSchema` (7 bloques en orden: `header`, `hero`, `marquee`, `laminaNegocios`, `catalogoVivo`, `portafolio`, `footer`, cada uno con `visibleWeb`, `visibleMobile`, `orden` y contenido).
   - Control de animaciones (`animations`: `preset`, `intensity`) para Fase 4.
   - `INICIO_BLOCKS_META` (metadatos declarativos derivados del mismo esquema para renderizar el formulario sin duplicar listas manuales).
   - `migrateLegacyHomeToInicioConfig(legacyHome, legacyGlobal)` y `revertInicioConfigToLegacy(inicioConfig)`.
2. Respaldar el estado actual de `Inicio` en `scratch/backup-inicio-fase1.json` antes de migrar.
3. Conectar `src/app/page.js` al esquema migrado (usando `migrateLegacyHomeToInicioConfig` sobre `fetchCMSPage('home')` + `fetchCMSPage('global')`) preservando el aspecto actual de `/` sin pérdida de contenido.
4. Pruebas automatizadas en `tests/inicio-schema.test.mjs` (validación Zod, 7 bloques completos, migración reversible sin pérdida, sanitización de enlaces/textos).

## Criterios de aceptación
- `InicioConfigSchema` cubre 100 % de los campos reales de los 7 bloques de `Inicio`.
- Migración probada sobre copia real: 0 pérdida de contenido y reversión exacta.
- `npm run build` y `node --test tests/inicio-schema.test.mjs` en verde.
- La tienda `/` se ve idéntica antes y después de conectar el esquema.

## Riesgos
- Si `cms_pages/home_production` tiene solo 4 campos antiguos, `migrateLegacyHomeToInicioConfig` debe rellenar el resto con los valores exactos actuales de `page.js` para que no haya cambios visuales ni textos vacíos.
