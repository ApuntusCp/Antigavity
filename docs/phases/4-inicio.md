# Fase 4 — Plan: Página Inicio y Header Compacto

## 1. Objetivo
Aplicar el sistema ganador (**Plano vivo** en modo claro, tipografía legible, catálogo de movimiento) al 100 % de la página `Inicio` (`/`), garantizando Header compacto `<= 56 px` al hacer scroll, contraste correcto de navegación/carrito en ambos temas, portafolio con galería editable y tarjetas de producto con imagen o placeholder arquitectónico digno.

---

## 2. Alcance Técnico
- **Header (`src/components/Header.js`)**:
  - Altura `<= 56 px` al hacer scroll (`compact === true`: `py-1 max-h-[56px]`, logo escalado `scale-90`).
  - Corregir contraste de enlace activo y botón de carrito en modo claro (`bg-[var(--web-cta-bg)] text-[var(--web-cta-text)]` o `#C8FF2E` con `#141712`).
- **Inicio (`src/app/page.js`)**:
  - 100 % de los campos de `InicioConfigSchema` reflejados en DOM (`hero`, `marquee`, `laminaNegocios`, `catalogoVivo`, `portafolio`).
  - Tarjetas de portafolio con `.gca-card-tilt-3d gca-border-sheen` y placeholder arquitectónico digno.

---

## 3. Criterios de Aceptación
- `header.getBoundingClientRect().height <= 56` tras `scrollY > 100`.
- `100 %` de los bloques y campos clave de `Inicio` editables y reflejados en `/`.
- Capturas en claro y oscuro (`1920x1080` y `390x844`) verificadas sin errores visuales.
