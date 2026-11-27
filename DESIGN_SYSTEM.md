# DESIGN_SYSTEM.md — "Trópico Neón Editorial" (GCA Phygital v2)

**Marca:** La Gran Colina Arquitectos — GCA Phygital (`lagrancolinaarquitectos.com`)  
**Concepto:** Revista arquitectónica de gran formato en movimiento. Cada pantalla es una portada editorial: tipografía monumental, ilustración en capas con parallax, bloques de color pleno que marcan ritmo y productos presentados como piezas de colección.

---

## 1. Paleta de Color (`:root`)

```css
:root {
  --bg: #070907;
  --bg-2: #0E140B;
  --lima: #C8FF2E;
  --lima-glow: rgba(200, 255, 46, 0.35);
  --oro: #E8B931;
  --blanco: #FFFFFF;
  --tinta: #0A0F06;
  --muted: #A7B3A3;
  --border-subtle: rgba(255, 255, 255, 0.12);
}
```

### Reglas de Contraste (WCAG AA ≥ 4.5:1)
| Combinación | Ratio aproximado | Estado |
| :--- | :---: | :--- |
| `--blanco` (`#FFFFFF`) sobre `--bg` (`#070907`) | ~19.8:1 | Permitido (AAA) |
| `--blanco` (`#FFFFFF`) sobre `--bg-2` (`#0E140B`) | ~18.2:1 | Permitido (AAA) |
| `--tinta` (`#0A0F06`) sobre `--lima` (`#C8FF2E`) | ~16.5:1 | Permitido (AAA) |
| `--tinta` (`#0A0F06`) sobre `--oro` (`#E8B931`) | ~10.6:1 | Permitido (AAA) |
| `--tinta` (`#0A0F06`) sobre `--blanco` (`#FFFFFF`) | ~19.3:1 | Permitido (AAA) |
| `--blanco` sobre `--lima` / `--oro` sobre `--blanco` | < 2:1 | **PROHIBIDO** |

### Ritmo Editorial
Alternar secciones oscuras (`--bg`, `--bg-2`) con bloques de color pleno (`--lima`, `--oro`, `--blanco`) usando cortes diagonales (`clip-path`) y separadores tipográficos de alto contraste.

---

## 2. Tipografía (Autoalojada vía `next/font/google`, `display: 'swap'`)

| Rol | Fuente | Licencia | Escala |
| :--- | :--- | :--- | :--- |
| **Display / Portada** | `Anton` (mayúsculas, tracking ajustado `-0.02em`) | SIL OFL 1.1 | `clamp(3.25rem, 13vw, 11.5rem)` (`line-height: 0.9`) |
| **Subtítulos / Editorial** | `Space Grotesk` (500–700) | SIL OFL 1.1 | `clamp(1.25rem, 3vw, 2.5rem)` |
| **Cuerpo / UI** | `Plus Jakarta Sans` (400–600) | SIL OFL 1.1 | Mínimo `16px` (`1rem`, `line-height: 1.6`) |

---

## 3. Movimiento e Interacción (CSS Primero)

- **Scroll-driven animations:** `animation-timeline: scroll()` y `view()` + `animation-range` para parallax de capas, barra de progreso y revelado editorial; fallback ligero con `IntersectionObserver`.
- **Propiedades tipadas (`@property`):** `--gca-glow-angle` y `--gca-sheen` para brillos animados en lima/oro.
- **Hover / Tilt 3D & Botón magnético:** Habilitados exclusivamente bajo `@media (hover: hover) and (pointer: fine)`.
- **Cintas infinitas (Marquee):** `@keyframes` continuos usando solo `transform: translate3d(...)`.
- **Rendimiento:** Animar únicamente `transform` y `opacity`. `will-change` solo en capas activas.
- **Accesibilidad obligatoria:** `@media (prefers-reduced-motion: reduce)` desactiva parallax, tilt 3D y marquesinas, manteniendo una composición estática limpia. Foco visible (`outline: 2px solid var(--lima)`) en todos los controles interactivos.

---

## 4. Componentes del Prototipo (Fase B)

1. **Portada Home (`/prototipo`):** Intro omitible (≤ 1.2s), héroe 100svh con capas SVG/CSS parallax, titular monumental `clamp()`, CTAs ("Ver tienda" / "Ver proyectos"), cinta de novedades, selector de universo (`Todo · Físico · Digital`) y cuadrícula editorial bento.
2. **Tarjeta de Producto Gran Formato:** Tilt 3D al cursor, badge de tipo (`FÍSICO` / `DIGITAL` / `PACK`), precio en `COP`, acción rápida al carrito.
3. **Página de Producto "Póster" (`/prototipo/producto`):** Galería a pantalla completa con zoom, selector de variantes (Madera Teca / Acrílico Negro), demo interactiva NFC/QR ("acercar el celular") y bloque transparente de envío nacional o descarga inmediata.
