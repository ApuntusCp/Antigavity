# Fase 2 — Plan: Sistema de Diseño y Dos Direcciones del Modo Claro

## 1. Objetivo
Definir y presentar **dos direcciones visuales** para el modo claro antes de aplicar la ganadora a toda la tienda, garantizando capas con separación tonal clara, cero beige sobre beige, tarjetas de portafolio/catálogo armónicas en claro y contraste **WCAG AA** verificado automáticamente.

---

## 2. Las Dos Direcciones Visuales (Modo Claro)

### Dirección 1: **"Plano vivo"**
- **Concepto**: Papel de plano arquitectónico cálido con cuadrícula de dos escalas (16 px fina + 64 px mayor), líneas de trazo técnico y sombras duras desplazadas coherentes con los botones brutalistas (`4px 4px 0`).
- **Alternancia de secciones**:
  1. **Hero**: Papel cálido `#FAF7EE` con retícula de dos escalas y texto `#141712` (contraste `16.4:1`).
  2. **Marquesina**: Lima `#C8FF2E` con tinta `#141712` (contraste `14.1:1`).
  3. **Lámina 01 (Negocios)**: Arena `#EFE5CE` con contenedor `#FFFFFF` y sombra dura `4px 4px 0 #141712`.
  4. **Lámina 02 (Catálogo)**: Ocre suave `#E6D8B8` con tarjetas `#FFFFFF` y borde `2px solid #141712`.
  5. **Portafolio**: Banda verde-tinta `#16261E` con tarjetas claras `#FAF7EE` (texto `#141712`), eliminando bloques oscuros desentonados.

### Dirección 2: **"Taller dorado"**
- **Concepto**: Mayor contraste editorial, bloques de color sólido con cortes diagonales, textura de grano sutil, tarjetas con relieve y acentos dorado (`#8A6208`) + lima (`#C8FF2E` sobre tinta `#111610`).
- **Alternancia de secciones**:
  1. **Hero**: Marfil `#FBF9F4` con bloque diagonal lateral cálido y textura de grano.
  2. **Marquesina**: Tinta profunda `#111610` con texto `#C8FF2E` (contraste `14.1:1`).
  3. **Lámina 01 (Negocios)**: Bloque sólido verde-tinta `#16261E` con tarjeta elevada y acento lima `#C8FF2E`.
  4. **Lámina 02 (Catálogo)**: Blanco puro `#FFFFFF` con tarjetas con relieve (`box-shadow` multicapa + borde `#1C2019`).
  5. **Portafolio**: Bloque dorado cálido `#E3BE59` con tarjetas blancas `#FFFFFF` y texto `#141712`.

---

## 3. Criterios de Aceptación Medibles
1. **Contraste AA verificado automáticamente** (`>= 4.5:1` en texto de cuerpo y `>= 7:1` objetivo en claro para texto principal sobre fondo/tarjeta).
2. **Capturas reales en navegador (`1920x1080`)** de Hero, Lámina 01 y Catálogo para ambas direcciones.
3. **Elección del usuario** registrada antes de pasar a Fase 3 y desplegar sobre toda la tienda.

---

## 4. Riesgos y Mitigaciones
- **Hero con fondo oscuro fijo**: actualmente `src/app/page.js` tiene `linear-gradient(180deg, #0E140B 0%, #070907 100%)` inline en el Hero. Se moverá a clases CSS por tema/dirección para que el modo claro tenga un Hero luminoso y arquitectónico real.
