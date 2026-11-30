# Fase 0 — Auditoría de Arquitectura y Causas Raíz (E1–E4)

## 1. Mapa de Arquitectura Actual

### Repositorios y Despliegue
- **Tienda pública (`Antigavity`)**: `X:\Aponte SAS\GranColinos\Pagina Web\Antigavity`
  - Stack: Next.js `16.2.10` (App Router, Turbopack, `output: 'standalone'`), React `19.2.4`, Tailwind CSS `v4`, Zod `4.6.5`, Framer Motion `12.42.2`, Three.js `0.186.0`, Firebase Web (`12.16.0`) + Firebase Admin (`14.2.0`).
  - Hosting: Vercel (`lagrancolinaarquitectos.com` / `admin.lagrancolinaarquitectos.com`), sin `vercel.json` de git-connect automático (se despliega con CLI).
- **Consola GCA OS / Módulo M16 (`GCA`)**: `X:\Aponte SAS\Gran Colina Arquitectos\GCA`
  - Stack: Vite + React + TypeScript (`src/modules/sitio/admin/*`), compilado con `vite build --base=/GCA-Admin/` y copiado como estáticos a `Antigavity/public/GCA-Admin/`.
  - Persistencia: escribe en `POST /api/admin/save` (Next.js) usando token Bearer de Firebase Auth (`requireAdmin` en `src/app/api/admin/save/route.js`), que guarda en Firestore colección `cms_pages`.

### Flujo de Datos M16 -> Firestore -> Tienda
```
[M16 Panel (GcaWebView / InicioPanelM16 / NegociosPanelM16 / UmmaStudioPanel)]
   │
   ├── Borrador: POST /api/admin/save (publishMode: 'draft')
   │      └── Firestore: cms_pages/{home|negocios|umma_arquitecta|global}_draft
   │
   └── Publicar: POST /api/admin/save (publishMode: 'published')
          ├── Firestore: cms_pages/{home|negocios|umma_arquitecta|global}_production
          └── invalidateCMSCache() + revalidatePath(...)
                 │
                 ▼
[Tienda Next.js (SSR/ISR revalidate = 60)]
   ├── layout.js         -> fetchCMSPage('global') + fetchCMSPage('home') -> Header, Footer
   ├── page.js           -> fetchCMSPage('home') + fetchProducts()
   ├── negocios/page.js  -> fetchCMSPage('negocios')
   ├── Umma_Arquitecta/  -> fetchCMSPage('umma_arquitecta') (bloque 'umma_hub')
   └── Otras 6 páginas   -> SIN lectura de cms_pages (proyectos, tienda, catalogos, blog, nosotros, contacto)
```

---

## 2. Causas Raíz Verificadas (E1–E4)

### E1 / E2 — Desincronización Panel M16 -> Tienda
1. **Hardcoding en `UmmaHubClient.js` (crítico)**:
   - `src/components/umma/UmmaHubClient.js` líneas `487–511` (`#demo`): aunque lee `const demoVideoUrl = cmsData?.demoVideoUrl || ''` en la línea `291`, **ignora la variable** y renderiza siempre el texto fijo `"Video oficial pendiente de carga desde Módulo 16."`.
   - Líneas `113–137` (`REAL_MODELS`): tienen el texto fijo `"Captura real pendiente de adjuntar desde Módulo 16."` cuando no hay `mediaItems`.
   - `UmmaStudioPanel.tsx` solo edita un subconjunto (`mediaItems`, algunos textos, tema) y no expone campos para video demo + póster, métricas con fecha, compatibilidad, planes, instalación, descargas (versión/tamaño/SHA-256), FAQ, soporte ni JSON-LD.
2. **Cobertura incompleta de páginas y bloques en `/api/admin/save`**:
   - `src/app/api/admin/save/route.js` solo persiste 4 documentos (`home`, `negocios`, `umma_arquitecta`, `global`). Las páginas `proyectos`, `shop`/`tienda`, `catalogos`, `blog`/`articulos`, `nosotros` y `contacto` no tienen esquema ni lectura desde `cms_pages`.
3. **Ausencia de versionado real, restauración y vista previa por token**:
   - No existe subcolección o historial de versiones publicadas en Firestore ni endpoint para restaurar una versión anterior.
   - No existe vista previa segura con token (`?preview=...`) que cargue `_draft` sin exponer borradores al tráfico público.
4. **Caché residual y listas duplicadas de campos**:
   - En `src/utils/firebase.js`, `fetchProducts` y `fetchClientTestimonials` aún mantienen timeout de `400ms` y `memoryCache` de `300000ms` (5 min).
   - Los formularios de M16 (`GcaWebView.tsx`, `UmmaStudioPanel.tsx`) mantienen listas de campos separadas manualmente de los esquemas de la tienda, salvo el avance parcial de `Inicio` y `Negocios`.
   - `public/sw.js` existe aunque `ServiceWorkerCleaner.js` intenta desregistrar service workers antiguos.

**Reproducción mínima de E1 (verificada en código):**
1. Abrir `M16 -> Umma & Media`, subir o editar configuración y pulsar publicar.
2. `POST /api/admin/save` guarda `umma_arquitecta_production` en Firestore.
3. Navegar a `/Umma_Arquitecta/` -> `UmmaHubClient.js` líneas `487–511` no renderizan `<video>` desde `demoVideoUrl` y muestran siempre `"Video oficial pendiente de carga desde Módulo 16."`.

### E3 — Modo Claro y Legibilidad
- **Fuentes (`src/app/layout.js`)**: carga `Science_Gothic`, `Federant` (usada en `.gca-font-accent` para kickers, con glifos difíciles `A`, `N`, `V`) y `JetBrains_Mono`.
- **Capas beige sobre beige (`src/styles/tokens.css`, `src/app/globals.css`)**: en `[data-theme="light"]`, `--bg-base: #f7f4ec`, `--moss: #efeae0`, `--canopy: #e2dbcc` y `.gca-portfolio-band` (`#efe6ce -> #e5d6b2`) tienen poca separación tonal.
- **Tipografía pequeña y espaciada**: múltiples etiquetas y botones usan `text-[10px]` / `text-[11px]` con `tracking-widest` / `tracking-[0.2em]`.

### E4 — Barras Fijas de Umma Arquitecta
- En `src/components/umma/UmmaHubClient.js` líneas `303–330`:
  - La sub-navegación está debajo del `Header` fijo (`top-[56px]`) con `backgroundColor: 'rgba(7, 9, 8, 0.38)'` (banda oscura/turbia fija también en modo claro).
  - Usa `flex-wrap`, rompiéndose en dos filas y consumiendo junto con el `Header` ~150–200 px de alto útil.
  - Sus enlaces usan `text-[10px]` (por debajo del mínimo de 12 px).

---

## 3. Riesgos y Reglas de Trabajo para Fases 1–7
- **Rama aislada**: crear `feat/cms-sync-design-v2` antes de modificar código (sin tocar `main` ni desplegar a producción hasta aprobación explícita).
- **Respaldo**: exportar snapshot de `cms_pages` antes de migrar esquemas.
- **No regresión**: preservar carrito (`CartContext`), checkout Bold (COP), `/api/checkout/*`, SEO/canonical y rutas actuales.
