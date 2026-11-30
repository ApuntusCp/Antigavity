# Fase 3 — Plan: Legibilidad y Movimiento CSS Optimizado

## 1. Objetivo
Reemplazar la fuente decorativa `Federant` por una tipografía legible con soporte completo de acentos y `ñ`, establecer una escala tipográfica mínima (`>= 16 px` cuerpo, `>= 12 px` global, etiquetas `>= 13–14 px`), e implementar el catálogo de animaciones CSS optimizadas con presupuesto estricto de rendimiento y respeto a `prefers-reduced-motion` y `Save-Data`.

---

## 2. Alcance Técnico
1. **Tipografía (`src/app/layout.js`, `src/styles/tokens.css`, `src/app/globals.css`)**:
   - Eliminar `Federant` y `Science_Gothic` como fuente de cuerpo; cargar vía `next/font/google` (autoalojada, `subsets: ["latin", "latin-ext"]`, `display: "swap"`):
     - `Plus_Jakarta_Sans` (cuerpo y UI legible)
     - `Space_Grotesk` (display, titulares y kickers)
     - `JetBrains_Mono` (técnica / cotas / códigos `REF`)
   - Cuerpo `font-size: 16px`, `line-height: 1.6`.
   - Eliminar textos `< 12px` (`text-[9px]`, `text-[10px]`, `text-[11px]`) en componentes de la tienda y ajustar `letter-spacing <= 0.12em` en eyebrows (`>= 13px`, peso `>= 600`, contraste `>= 4.5:1`).
2. **Catálogo de Movimiento (`src/styles/motion-catalog.css` + `src/components/gca/MotionPrimitives.js` + `src/components/gca/ThemeToggle.js`)**:
   - Scroll reveal escalonado (`animation-timeline: view()` + fallback `IntersectionObserver`).
   - Fondos animados con `@property`, partículas/líneas de plano flotando, formas isométricas (`stroke-dashoffset`), borde brillante en tarjetas, inclinación 3D, botones magnéticos, marquesina con pausa en hover, contadores animados con `@property`, divisores diagonales y transición de tema con **View Transitions API**.
   - Pausa automática fuera de pantalla (`animation-play-state: paused` vía `IntersectionObserver`), `content-visibility: auto` en secciones largas, y modo estático/suave bajo `prefers-reduced-motion` o `Save-Data` / CPU <= 4 núcleos.

---

## 3. Criterios de Aceptación Medibles
- `Federant` 100 % eliminada del bundle.
- Cero textos visibles `< 12px` y cuerpo `>= 16px` verificados en Playwright.
- CSS nuevo `<= 25 KB` gzip y JS de movimiento `<= 10 KB` gzip (medido con `zlib.gzipSync`).
- `CLS <= 0.05`, `LCP <= 2.5 s`, `INP <= 200 ms`, `prefers-reduced-motion` verificado sin animaciones activas.
