# Fase 6 — Auditoría del Resto de la Tienda y Regresión

## 1. Auditoría por Página (Playwright `1280x800`)

| Ruta | HTTP | SEO (`title` / `description` / `H1`) | Sistema Plano Vivo / Legibilidad | Estado |
| :--- | :--- | :--- | :--- | :--- |
| `/` (`Inicio`) | `200` | OK (`H1=1`) | Completo (Fases 2–4) | **Listo** |
| `/Umma_Arquitecta` | `200` | OK (`H1=1`, JSON-LD) | Completo (Fase 5) | **Listo** |
| `/negocios` | `200` | OK (`H1=1`) | Usa tokens globales (`tokens.css` + `Plano vivo`) | **Sincronizado** |
| `/shop` | `200` | OK (`H1=1`) | Tarjetas `PhygitalProductCard` actualizadas (`>=12px`, 3D) | **Sincronizado** |
| `/proyectos` | `200` | OK (`H1=1`) | Hereda tokens globales; falta conectar listado a `CMS_PAGE_REGISTRY` | **Parcial (P1)** |
| `/catalogos` | `200` | OK (`H1=1`) | Hereda tokens globales; falta conectar catálogo a `CMS_PAGE_REGISTRY` | **Parcial (P1)** |
| `/blog` | `200` | `title` legacy `"Journal de Bienestar \| GranColinos"` | Contenido y clases legacy (`font-playfair`, `text-[10px]`) | **Pendiente (P1)** |
| `/nosotros` | `200` | OK (`H1=1`) | Hereda tokens globales; falta editor dedicado en M16 | **Parcial (P2)** |
| `/contacto` | `200` | OK (`H1=1`) | Hereda tokens globales; falta conectar formulario/datos a `globalConfig` | **Parcial (P2)** |

---

## 2. Lista Priorizada de Pendientes (Próxima Iteración)
- **P0 (Resuelto en Fase 6)**: Contraste de `CookieBanner.js` en modo claro y regresión de Carrito + Checkout Bold (COP).
- **P1**:
  1. Migrar `/blog/page.js` (y `/blog/[slug]`) de copy legacy `"GranColinos / CBD"` a contenido arquitectónico GCA y quitar `text-[10px]`/`font-playfair`.
  2. Conectar `/proyectos` y `/catalogos` a sus esquemas en `CMS_PAGE_REGISTRY` + `SchemaFormRenderer` en M16.
- **P2**:
  3. Conectar `/nosotros` y `/contacto` al esquema unificado en M16.
  4. Reemplazar `loading` del Hero 3D (`HeroProduct3DLoader`) por imagen estática LCP instantánea en móvil para bajar LCP de `~4.3s` a `<= 2.5s`.

---

## 3. Regresión Carrito, Checkout Bold (COP) y SEO
- Verificado con [e2e-fase6-regression.mjs](file:///X:/Aponte%20SAS/GranColinos/Pagina%20Web/Antigavity/tests/e2e-fase6-regression.mjs):
  - `9/9` rutas responden `HTTP 200` con `<title>`, `<meta name="description">` y `0` errores de consola (`pageerror`).
  - Añadir producto desde `/shop` incrementa contador del carrito en `Header` (`1`) y `/checkout` renderiza el flujo de pago Bold en `COP`.
