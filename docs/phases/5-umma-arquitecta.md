# Fase 5 — Plan: Página Umma Arquitecta (100 % Editable + Sub-Nav 1 Fila)

## 1. Objetivo
Resolver **E4** (sub-navegación partida en dos filas con banda gris turbia en claro) y completar el rediseño de `/Umma_Arquitecta` (**F**) 100 % conectado a `UmmaConfigSchema`, sin textos `"pendiente"`, con contadores animados, demo ilustrativa wireframe, línea de tiempo y reproducción de video subido desde M16.

---

## 2. Alcance Técnico
- **Sub-navegación (`UmmaHubClient.js`)**:
  - Una sola fila (`flex-nowrap overflow-x-auto`), enlaces `>= 12 px`, fondo limpio `bg-[var(--bg-base)]/95` adaptado a claro y oscuro (sin `rgba(7,9,8,0.38)`).
  - Auto-hide al hacer scroll hacia abajo (`scrollDir === 'down' && scrollY > 180`) y reaparición al subir, manteniendo `scroll-spy` activo.
- **Secciones conectadas al esquema único (`UmmaConfigSchema`)**:
  - Hero + panel derecho con **Demostración ilustrativa** animada (prompt + AST + PARAMS + wireframe isométrico SVG).
  - Métricas (`57/57`, `0 tokens`, `7 días` + `verifiedAt`) con contadores `@property`.
  - Cómo funciona (4 pasos con línea que se dibuja al scroll).
  - Video Demo con póster, fachada diferida y reproducción real desde `demo.videoUrl` (cero `"pendiente"`).
  - Compatibilidad, Seguridad AST, Planes, Descargas (versión, tamaño, SHA-256), FAQ y Soporte desde `cmsData`.

---

## 3. Criterios de Aceptación
- Sub-nav de Umma en **1 sola fila** (sin wrapping) tanto en `1920x1080` como en `390x844`, y se oculta al bajar / reaparece al subir.
- Cero ocurrencias de `"pendiente"` en `/Umma_Arquitecta`.
- Cero textos visibles `< 12 px` en `/Umma_Arquitecta`.
- Video cargado desde M16 se reproduce en `/Umma_Arquitecta` y todas las cifras provienen de `cmsData` / `UmmaConfigSchema`.
