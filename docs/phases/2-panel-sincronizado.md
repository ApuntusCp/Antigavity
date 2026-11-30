# Fase 2 · Panel sincronizado para Inicio y Vista Previa en Vivo

## Objetivo
Conectar **M16 · Páginas › Inicio** a `InicioConfigSchema` v1 mediante un formulario **generado automáticamente** desde `INICIO_BLOCKS_META`, resolviendo P1 y P2 por completo y agregando vista previa en vivo (claro/oscuro, móvil/escritorio), borrador/publicar e historial.

## Alcance
1. Crear `GCA/src/modules/sitio/admin/InicioPanelM16.tsx`:
   - Lista de los **7 bloques reales** (`header`, `hero`, `marquee`, `laminaNegocios`, `catalogoVivo`, `portafolio`, `footer`) con visibilidad Web/Móvil y reordenamiento (`↑`/`↓` y arrastrar/soltar).
   - Formulario **autogenerado** iterando `INICIO_BLOCKS_META` (sin duplicar listas manuales).
   - Vista previa en vivo al lado derecho (tema claro/oscuro, móvil `390px` / escritorio `1280px`) que se actualiza mientras se escribe.
   - Flujo `Guardar borrador` / `Publicar Inicio en vivo` / `Historial de versiones y restaurar` vía `/api/admin/save`.
2. Actualizar `src/app/api/admin/save/route.js` para validar `inicioConfig` con `InicioConfigSchema`, guardar en `cms_pages/home_production` (y `cms_pages/home_draft` en modo borrador) y sincronizar los campos legacy para compatibilidad.
3. Actualizar `GcaWebView.tsx` y `m16NavigationMap.ts` para que `Páginas › Inicio` muestre `InicioPanelM16` (eliminando la desincronización P2).
4. Actualizar `handleInstantCloudSync` en `GcaWebView.tsx` para incluir `inicioConfig` y `heros.active` sin omitir la visibilidad.

## Criterios de aceptación
- 100 % de los campos de los 7 bloques editables desde el panel y reflejados en `/` y en la vista previa.
- **P2 resuelto**: apagar visibilidad de `Portada Hero 3D` en el panel oculta el Hero al publicar en `/`.
- Pruebas de validación, build de GCA y `npm run build` en verde.
