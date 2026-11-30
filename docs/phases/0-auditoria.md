# Fase 0 · Auditoría de Página Inicio y Panel M16

**Rama de trabajo:** `feat/inicio-sync-v1` (repositorios `Antigavity` y `GCA`)  
**Alcance:** Exclusivamente la página pública `Inicio` (`/`) y su editor en M16 (`/admin?module=gca_web&grupo=paginas&pagina=inicio`).

---

## 1. Mapa de arquitectura real

| Capa | Tecnología | Ubicación | Cómo lee / guarda |
|---|---|---|---|
| **Tienda pública (`/`)** | Next.js `16.2.10` App Router (`revalidate = 60`) | `src/app/page.js`, `src/app/layout.js`, `src/components/Header.js`, `src/components/Footer.js`, `src/components/gca/ShopBentoClient.js`, `HeroProduct3DLoader.js` | Lee `fetchProducts()` + `fetchCMSPage('home')` (`cms_pages/home_production`) + `fetchCMSPage('global')` (`cms_pages/global_production`). |
| **API de guardado** | Route Handler Next.js | `src/app/api/admin/save/route.js` | Recibe `POST` autenticado con Firebase ID Token (`requireAdmin`), escribe en Firestore `cms_pages/home_production`, `cms_pages/global_production`, `products` y snapshots de respaldo. |
| **Consola M16 (`GCA OS`)** | Vite `5.4.21` + React `18.3.1` + TS | `GCA/src/modules/sitio/admin/GcaWebView.tsx`, `GcaWebShellV2.tsx`, `gcaWebAdminService.ts` | Persiste `GcaWebSiteConfig` completo en `localStorage` (`gca_web_site_config_v1` / `gca_web_config`) y en Firestore vía `databaseSyncService` y `POST /api/admin/save`. |

---

## 2. Causa raíz de los problemas detectados (P1–P5)

- **P1 (Contenedores no coinciden con los 7 bloques reales de Inicio):**  
  `m16NavigationMap.ts` define 4 secciones genéricas (`portada`, `capitulos`, `vitrina`, `seo`) y `GcaWebView.tsx` renderiza `CONTENEDOR 03 · PORTADA 3D & NARRATIVA` con física 3D y 4 capítulos narrativos, pero **no** existen secciones editables para `Marquesina`, `Lámina 01`, `Lámina 02` ni `Portafolio de firma`.
- **P2 (Panel muestra `Oculto en Web` mientras la tienda muestra el Hero):**  
  1. `GcaWebView.tsx:5457` lee `config.heros?.active !== false` del estado local del panel.  
  2. `handleInstantCloudSync` (`GcaWebView.tsx:520-535`) **solo** envía `homeConfig: { badge, titleTop, titleGold, subtitle, marqueeText }` a `/api/admin/save`; **nunca envía `heros.active` ni los bloques de Inicio**.  
  3. `src/app/page.js:55-147` **no lee `active` ni `heros`**; solo lee 6 campos de `home_hero` (`badge`, `titleTop`, `titleGold`, `subtitle`, `heroSku`, `marqueeText`) y tiene todo lo demás hardcodeado en JSX.
- **P3 (Barras fijas ~280 px tapan contenido):**  
  Se apilan 3 barras fijas/apiladas en el admin: barra global de GCA OS + barra del módulo + cabecera de `GcaWebShellV2` (con migas, título y botones), reduciendo el área útil vertical en `1920x1080`.
- **P4 (Modo claro plano, portafolio marrón turbio, marquesina lima chocante):**  
  En `src/styles/tokens.css:70`, `[data-theme="light"]` define `--bg-base: #f7f4ec` plano y `--oro` en bronce oscuro, por lo que `src/app/page.js:210` (`bg-[var(--oro)]`) pinta el bloque de portafolio en tono marrón turbio. La marquesina (`bg-[#C8FF2E]`) mantiene borde `#070907` duro sin transición armónica con crema/arena.
- **P5 (Tienda: logo como imagen, títulos truncados, portafolio sin imágenes, correo truncado):**  
  - `Footer.js:100` aplica `className="truncate"` al correo `GCA@lagrancolinaarquitectos.com`.  
  - `src/app/page.js:209-232` no renderiza galería de proyectos en el bloque de portafolio.  
  - `PhygitalProductCard` / `ShopBentoClient` recurren al logo cuando falta imagen real y cortan títulos en una línea.

---

## 3. Inventario real de los 7 bloques de `Inicio` (`/`)

1. **Header (`global`)**: logo GCA, 9 enlaces (`Inicio`, `Negocios`, `Umma`, `Proyectos`, `Tienda`, `Catálogos`, `Artículos`, `Nosotros`, `Contacto`), botón tema claro/oscuro, carrito con contador.
2. **Hero 3D (`hero`)**: visibilidad, coordenada izquierda (`N 4°36'35" · W 74°04'54" · BOGOTÁ D.C.`), rótulo derecho (`LÁMINA 00 // ESC. 1:100`), kicker (`badge`), titular superior (`titleTop`), titular dorado (`titleGold`), subtítulo (`subtitle`), CTA primario (texto + enlace), CTA secundario (texto + enlace), `heroSku` / leyenda de la placa 3D, narrativa de capítulos.
3. **Marquesina (`marquee`)**: visibilidad, texto repetido, velocidad/pausa al hover, colores de fondo y texto.
4. **Lámina 01 (`laminaNegocios`)**: visibilidad, eyebrow (`Lámina 01 // ...`), titular, subtexto, CTA (texto + enlace).
5. **Lámina 02 · Catálogo en vivo (`catalogoVivo`)**: visibilidad, eyebrow, título, texto y enlace secundario (`Explorar catálogos interactivos`), filtros visibles, selector de categoría/orden.
6. **Portafolio de firma (`portafolio`)**: visibilidad, eyebrow, título (`Arquitectura de autor`), descripción, CTA (`Abrir portafolio completo`), galería de proyectos destacada editable.
7. **Footer (`global`)**: visibilidad, marca, descripción, sello de pagos Bold (COP), razón social y NIT, columnas (`Explorar`, `Firma & Legal`, `Contacto` con correo completo `mailto:` y WhatsApp), copyright y barra de escala (`Bogotá D.C. · Precios en COP`).

---

## 4. Riesgos y plan de Fase 1
- **Riesgo**: romper compatibilidad con documentos existentes en `cms_pages/home_production` o `cms_pages/global_production`.
- **Mitigación**: en Fase 1 haremos respaldo previo de `home` + `global`, crearemos un esquema único Zod (`InicioConfigSchema`) con migración automática y reversible desde el formato anterior, y verificaremos comparación antes/después sin cambios visuales en `/` hasta las fases de rediseño.
