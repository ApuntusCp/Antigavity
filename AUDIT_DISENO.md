# AUDIT_DISENO.md — Auditoría Visual y Técnica Unificada (Fase A)

**Fecha:** 28 de Noviembre de 2026  
**Alcance:**
1. **Sitio y Tienda Web:** `https://lagrancolinaarquitectos.com/` (`x:\Aponte SAS\GranColinos\Pagina Web\Antigavity`)
2. **Consola Administrativa (Módulo 16):** `X:\Aponte SAS\Gran Colina Arquitectos\GCA\src\modules\sitio\admin\GcaWebView.tsx`
3. **Extensión Umma Arquitecta (Autodesk Fusion v2.1.0):** `X:\Aponte SAS\Gran Colina Arquitectos\GCA\fusion\GCAUmmaFusion\ui\`
4. **Extensión Umma Arquitecta (Blender 4.2 LTS v1.0.0):** `X:\Aponte SAS\Gran Colina Arquitectos\GCA\blender\umma_arquitecta\`

---

## 1. Estado Actual vs. Sistema Unificado Objetivo

| Área | Estado actual observado | Brecha frente al objetivo |
| :--- | :--- | :--- |
| **Tipografía Web** | Usa `Anton`, `Space Grotesk` y `Plus Jakarta Sans` en `src/app/layout.js` y `globals.css`. | Migrar a **`Science Gothic`** (principal) y **`Federant`** (solo acentos ≥ 20 px) con `WOFF2` local + `font-display: swap`. |
| **Tipografía Extensión (Fusion)** | `ui/css/umma.css` usa `Segoe UI` (sistema) y `Cascadia Code / Consolas`. | Empaquetar **`Science Gothic`**, **`Federant`** y fuente monoespaciada libre en `ui/fonts/` (sin CDN). |
| **Paleta y Temas** | Web usa oscuro `#070907` + lima `#C8FF2E` + oro `#E8B931`. Fusion usa azul pizarra oscuro `#121720` + `#d9a441` (sin tema claro). | Unificar en `tokens.css` compartido: **Obsidiana & Oro** (`#070908`, `#101a15`, `#17261f`, `#d4af37`, `#f0d575`, vidrio) + tema claro **Mármol Caliza & Bronce** (`#f7f4ec`, `#ece7dc`, bronce oscuro AA ≥ 4.5:1), con interruptor en ambos. |
| **Logos y Módulo 16** | Web muestra monograma de texto `GCA` en `Header.js` y `Footer.js`. `GcaWebView.tsx` gestiona modelos 3D (`activeQrLogoModelId`) y barra básica, pero **no** tiene el Contenedor 01 completo para variantes de logo por tema (horizontal, isotipo, claro/oscuro), SVG sanitizado, borrador → publicar → revertir. | Procesar los 3 logos oficiales adjuntados (GCA skyline horizontal, Umma Arquitecta transparente, Umma Arquitecta sobre degradado), generar favicons/PWA/OG (1200×630) e implementar Contenedor 01 en Módulo 16. |
| **Animaciones** | Web tiene parallax CSS-first y marquesina. Faltan estados **Pulse** y **Shimmer** obligatorios, skeletons de carga, contadores animados, vuelo al carrito y check SVG. Fusion no tiene transiciones ni pulso en estado. | Implementar catálogo completo de animaciones (sección 6) con máx. 2–3 continuas en pantalla y `prefers-reduced-motion`. |
| **Hallazgos Visuales Web** | Tarjetas de producto sin foto muestran gradiente vacío sin placeholder con logo; héroe 3D usa cubo Three.js provisional; falta soporte para tema claro; verificar contorno bajo menú en portada y codificación UTF-8. | Corregir todos los hallazgos visuales en Fase C respetando proporción fija (0 CLS). |
| **Extensión Blender 4.2 LTS** | UI nativa Python (`panels.py`). Blender **no** soporta HTML/CSS ni fuentes externas en N-Panel. | Alinear textos, nombres de pestañas/grupos y agregar ícono propio de Umma Arquitecta; documentar límites de Blender. |

---

## 2. Verificación Obligatoria de Tipografías (`Science Gothic` y `Federant`)

Consultado directamente en `next/font/google` (`font-data.json`) y en la especificación `unicode-range` de Google Fonts:

1. **`Science Gothic` (Fuente Principal):**
   - **Pesos / Ejes variables:** `wght` (`100`–`900`), `wdth` (`50`–`200`), `slnt` (`-10`–`0`), `CTRS` (`0`–`85`).
   - **Subconjuntos:** `latin`, `latin-ext` (además de cyrillic/vietnamese).
   - **Cobertura español:** Incluye `U+0000-00FF` (`á é í ó ú ü ñ Á É Í Ó Ú Ñ ¿ ¡ « » $`) y `U+2000-206F` (`—`, `–`, `…`). Apta para titulares, navegación, UI, cuerpo y precios (`tabular-nums`).
2. **`Federant` (Fuente Secundaria de Exhibición):**
   - **Peso único:** `400` (`normal`).
   - **Subconjunto:** **Solo `latin`** (no tiene `latin-ext`).
   - **Cobertura español:** Incluye `U+0000-00FF` (`á é í ó ú ü ñ Á É Í Ó Ú Ñ ¿ ¡ « » $`) y `U+2000-206F` (`—`, `–`, `…`).
   - **Regla UX:** Usar exclusivamente en acentos ≥ 20 px (eyebrows, números decorativos, sellos, citas cortas, marca editorial).

---

## 3. Auditoría Técnica de la Extensión (`GCAUmmaFusion` v2.1.0)

- **UI actual (`fusion/GCAUmmaFusion/ui/`):**
  - `index.html` (482 líneas), `css/umma.css` (982 líneas), módulos JS reales en `ui/js/` (`app.js`, `bridge.js`, `chat.js`, `editor.js`, `library.js`, `export.js`, `settings.js`, `advanced.js`).
  - **Ventaja detectada:** La UI actual **no** usa CDN externos; toda su comunicación con Python pasa por `bridge.js` y mantiene 5 pestañas operativas (`Chat Umma`, `Editor 3D`, `Biblioteca`, `Exportar`, `Configuración`) + aceptación de términos en primer uso.
  - **Riesgo a vigilar al portar el diseño de referencia:** Cualquier snippet de maqueta con `cdn.tailwindcss.com`, Google Fonts por CDN o funciones simuladas (`validatePythonScript`, `runScriptInFusion`, `attachReferenceImage`) debe ser descartado y conectado estrictamente a `bridge.js` / lógica real existente.

---

## 4. Insumos / Documentos Faltantes Detectados (Para confirmar antes de Fase B/C)

1. **`BRIEF_ANTIGRAVITY_HOME_UMMA.md`:** Referenciado en la sección 7 del plan, pero **no** se encontró en el repositorio ni en `X:\Aponte SAS`.
2. **Código HTML de referencia ("Atelier Lujo / High-End"):** Mencionado como *"del código de referencia que adjunté"*, pero en este mensaje solo llegaron las **3 imágenes de logo** (GCA skyline horizontal, Umma Arquitecta transparente, Umma Arquitecta fondo degradado).

> **Nota:** Con `tokens.css` y las especificaciones de la sección 5 y 8 podemos construir la demo de la Fase B inmediatamente, pero si deseas que integremos exactamente el HTML de referencia o `BRIEF_ANTIGRAVITY_HOME_UMMA.md`, compártelos antes de la Fase B/C.
