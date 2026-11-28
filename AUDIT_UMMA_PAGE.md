# AUDIT_UMMA_PAGE.md — Diagnóstico y Auditoría Inicial (Fase A)

**Sitio Web:** `https://lagrancolinaarquitectos.com/`  
**Ruta Objetivo:** `https://lagrancolinaarquitectos.com/Umma_Arquitecta/`  
**Repositorio:** `x:\Aponte SAS\GranColinos\Pagina Web\Antigavity`  
**Fecha:** 28 de noviembre de 2026  
**Estado:** FASE A COMPLETADA — Pendiente aprobación humana para iniciar FASE B.

---

## 1. Diagnóstico de la Ruta `/Umma_Arquitecta/` (¿Por qué devuelve error de servidor?)

Al analizar el enrutador de Next.js (`src/app/`) se encontraron **4 causas combinadas** que explican por qué `/Umma_Arquitecta/` responde con error de servidor (500) en lugar de una página válida o un 404 limpio:

1. **Ruta inexistente en App Router:** No existe `src/app/Umma_Arquitecta/page.js` ni entrada en `next.config.mjs` (`rewrites`).
2. **Captura por ruta catch-all `src/app/[slug]/page.jsx`:** Toda ruta de primer nivel no definida cae en `src/app/[slug]/page.jsx`, la cual intenta consultar Firestore (`adminDb.collection('gca_projects').doc('page_umma_arquitecta')`, `gc_universal_pages`, etc.). Si `FIREBASE_SERVICE_ACCOUNT_KEY` o `adminDb` no están inicializados correctamente en el entorno de ejecución, o si existe un documento parcial sin guarda, la ruta falla antes de responder.
3. **Ausencia de `src/app/not-found.js` y `src/app/error.js`:** Cuando `[slug]/page.jsx` invoca `notFound()`, no existe un límite de 404 ni de error personalizado en `src/app/`.
4. **Fallo silencioso en `src/app/layout.js` + `src/utils/firebase.js`:** `RootLayout` ejecuta `await getCachedGlobalCMS()` (`fetchCMSPage('global')`). En `src/utils/firebase.js` (líneas 400-404), cuando `!db`, `fetchCMSPage` retorna `FALLBACK_PRODUCTS` (un `Array`) en lugar de `{ blocks: [] }`, lo que rompe la semántica esperada de CMS global.

---

## 2. Stack Real Identificado del Sitio

| Capa | Tecnología / Versión Verificada | Archivo de Evidencia |
| :--- | :--- | :--- |
| **Framework** | **Next.js `16.2.10`** (App Router, `output: 'standalone'`, Turbopack/Webpack) + **React `19.2.4`** | `package.json`, `next.config.mjs` |
| **Estilos y UI** | **Tailwind CSS v4** (`@tailwindcss/postcss`), `framer-motion` `^12.42.2`, `lucide-react` `^1.24.0`, `three` `^0.186.0` | `package.json`, `src/app/globals.css` |
| **Tipografías** | `Science_Gothic` (principal), `Federant` (acento), `JetBrains_Mono` (código) vía `next/font/google` + fuentes locales en `public/fonts/` | `src/app/layout.js`, `public/fonts/` |
| **Enrutamiento y Proxy** | `src/proxy.js` (Next.js 16 proxy para mantenimiento por ruta desde Firestore) | `src/proxy.js` |
| **Hosting y Despliegue** | **Vercel** (`vercel.json`) y empaquetado standalone para **Hostinger** (`build-hostinger.mjs` -> `deploy.zip` con `server.js`) | `vercel.json`, `build-hostinger.mjs` |
| **Base de Datos / Auth** | **Firebase** (`firebase ^12.16.0`, `firebase-admin ^14.2.0` — Firestore, Auth, Storage) | `src/utils/firebase.js`, `src/utils/firebase-admin.js` |
| **Pasarela de Pagos** | **Bold Colombia** (`checkout.bold.co/library/boldPaymentButton.js` en `src/app/checkout/page.js`, puente `/api/bold/route.js` y `NEXT_PUBLIC_BOLD_INTEGRATION_ID`) | `src/app/checkout/page.js`, `src/app/api/bold/route.js` |
| **Cabeceras de Seguridad** | CSP, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` | `next.config.mjs` |
| **SEO** | `src/app/sitemap.js`, `src/app/robots.js`, `metadata` + JSON-LD `Organization` en `layout.js` | `src/app/sitemap.js`, `src/app/robots.js` |

---

## 3. Convención de URL y Política de Redirecciones (Propuesta para Aprobación)

- **URL oficial compartible:** `https://lagrancolinaarquitectos.com/Umma_Arquitecta/`
- **Canonical:** `https://lagrancolinaarquitectos.com/Umma_Arquitecta/`
- **Redirecciones 301 recomendadas** (evita 404 por mayúsculas/minúsculas y contenido duplicado):
  - `/umma_arquitecta` y `/umma_arquitecta/` → `301` a `/Umma_Arquitecta/`
  - `/umma-arquitecta` y `/umma-arquitecta/` → `301` a `/Umma_Arquitecta/`
  - `/umma` y `/umma/` → `301` a `/Umma_Arquitecta/`
  - `/Umma_Arquitecta` (sin barra final) → `301` (o `trailingSlash` consistente) hacia `/Umma_Arquitecta/`

---

## 4. Componentes Reutilizables y Tokens de Diseño Existentes

- **Tokens (`src/styles/tokens.css` y `src/app/globals.css`):**
  - Fondo oscuro: `--bg-base: #070908`, `--moss: #101a15`, `--canopy: #17261f`
  - Acento principal CTA: `--lima: #c8ff2e` (`--web-cta-bg`)
  - Acento marca: `--accent-gold: #d4af37` / `--accent-gold-bright: #f0d575`
  - Claro: `[data-theme="light"]` con `--bg-base: #f7f4ec`, bronce `#7a5c12` (contraste AA)
  - Clases tipográficas: `.gca-font-display`, `.gca-font-editorial`, `.gca-font-accent`, `.gca-tabular-nums`
- **Componentes reutilizables en `src/components/`:**
  - `Header.js` (navegación, carrito, `ThemeToggle`), `Footer.js` (pie de marca, NIT APONTE S.A.S., Bold)
  - `CartContext.js`, `CartDrawer.js`, `ShopAddToCartButton.js`
  - `HeroProduct3D.js`, `Card3DTilt.js`, `FadeInWhenVisible.js`, `CookieBanner.js`, `Analytics.js`
- **Nota sobre documentos de referencia mencionados en el Plan:**
  - En este repositorio no existen `PLAN_ANTIGRAVITY_SISTEMA_DISENO_GCA_UMMA.md`, `PLAN_ANTIGRAVITY_MODULO16_GCA_WEB.md` ni `BRIEF_ANTIGRAVITY_HOME_UMMA.md` (solo existe `ASSETS_BRIEF.md` y la ruta `src/app/prototipo/`). Si los tienes en otra carpeta, puedes compartirlos; de lo contrario, trabajaremos directamente sobre `tokens.css`, `globals.css`, `Header.js`, `Footer.js` y `src/app/prototipo/`.

---

## 5. Estado del Módulo 16 y Flujo de Licencias

- **Módulo 16 actual:** En el sitio web existe `AdminConsoleClient.js` (`initialModule = 'gca_web'`, manejo básico de productos/hero) y lectura CMS vía `fetchCMSPage(pageId)` en `cms_pages/{pageId}_production`, además de la consola externa en `public/GC-Admin/`. **No existe aún** un contenedor específico *"Umma Arquitecta (página de producto)"* con flujo Borrador → Vista previa → Publicado → Revertir ni gestor de versiones/cupos.
- **Pagos / Licencias:** El sitio web cobra actualmente con **Bold** (`src/app/checkout/page.js` + `/api/bold/route.js`), y en el proyecto hermano `GCA` existe `core/licensing.py` (con gracia offline 7 días y activaciones). **Falta definir y aprobar** si la entrega de licencias de Umma se hará con **Opción A** (Lemon Squeezy / MoR externo) o **Opción B** (Bold + servicio propio de licencias en backend con webhook verificado y descarga firmada).

---

## 6. Datos Disponibles del Producto vs. Datos que Debes Entregar (Sección 13)

### Datos ya verificados en el código de la extensión (`GCA/blender` y `GCA/fusion`)
- **Versión Blender Extension:** `1.0.0` (Blender mínimo `4.2.0`, probado en `4.2.16 LTS`, licencia `SPDX:GPL-3.0-or-later`, SHA-256 `EC85B4F5...`).
- **Versión Autodesk Fusion Add-in:** `2.1.0` (`minFusionVersion: 2.0.0`, `minPythonVersion: 3.11.0`, Windows).
- **Pestañas reales:** Chat, Editor 3D, Biblioteca, Configuración, Exportar.
- **Comandos y capacidades reales:** Validación AST, parámetros en `mm`, modo local a 0 tokens, claves cifradas con Windows DPAPI, trazado de siluetas en Blender (`IoU 0.926–0.977`).
- **Formatos verificados en código:**
  - Blender: OBJ, STL, 3MF, DXF (2D), FBX, glTF (DWG requiere ODA externo; SKP no disponible directo; F3Z desactivado).
  - Fusion: OBJ, STL, 3MF, DXF, F3Z, STEP (DWG opcional ODA; SKP no disponible directo).

### Datos que faltan que me entregues antes de Fase C
1. **Logos oficiales** (GCA y Umma en alta resolución SVG/PNG) — hoy solo hay `/brand/umma-logo-gradient.jpg` y `/brand/gca-logo-horizontal.png`.
2. **Capturas de pantalla reales** de la extensión en Autodesk Fusion y en Blender 4.2 LTS.
3. **Video demo real (60 s)** + enlace o archivo para carga diferida (con subtítulos/transcripción).
4. **Modelos de ejemplo reales** (ej. avestruz paramétrico, banco, mesa, etc.) con fotos/renders reales y sus parámetros en `mm`.
5. **Precios definitivos en COP** (Mensual, Anual, Por consumo) y confirmación de si habrá **cupos de fundador** reales (cantidad y fecha).
6. **Política de reembolsos definitiva** (aprobada con tu abogado).
7. **Canales de soporte reales:** Número de WhatsApp oficial, correo de soporte, horarios de atención y tiempos de respuesta reales.
8. **Decisión de cobro y licencias:** Opción A (Lemon Squeezy/MoR) vs. Opción B (Bold + backend propio de licencias).
