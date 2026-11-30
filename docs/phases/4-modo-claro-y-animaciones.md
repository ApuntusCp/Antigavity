# Fase 4 · Modo claro con vida y animaciones

## Objetivo
Resolver **P4**: dar profundidad, textura y calidez al modo claro (crema/arena + dorado + lima, sin marrones turbios), rediseñar el bloque de Portafolio en ambos temas y añadir animaciones fluidas (solo `transform`/`opacity`) con respeto estricto a `prefers-reduced-motion` y control de intensidad desde `InicioPanelM16`.

## Alcance
1. **`src/styles/tokens.css` y `src/app/globals.css`**:
   - En `[data-theme="light"]`: fondo crema/arena con gradiente de malla sutil, cuadrícula arquitectónica fina con parallax suave, grano ligero y sombras en capas.
   - Corregir `--oro` / `--accent-gold` para que el bloque de Portafolio en modo claro use crema/arena cálida con borde dorado y acento lima en lugar de marrón turbio, manteniendo contraste WCAG AA (`>= 4.5:1`).
   - Marquesina en modo claro con borde fino elegante y transición armónica.
   - Reglas `@media (prefers-reduced-motion: reduce)` que desactivan/simplifican animaciones.
2. **Componente de animación reutilizable (`src/components/gca/MotionPrimitives.js`)**:
   - Revelado al hacer scroll (`IntersectionObserver`, solo `transform`/`opacity`), hover con inclinación 3D sutil en tarjetas, contadores animados y líneas de plano que se dibujan.
   - Lee `inicioConfig.animations` (`preset` e `intensity`) para respetar la configuración del panel.
3. **Verificación**:
   - Capturas en claro y oscuro (`1920x1080` y `390x844`), contraste AA y medición de rendimiento (`CLS = 0`, sin bloqueos de LCP).
