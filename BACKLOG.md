# BACKLOG.md — Pila Priorizada: Sistema de Diseño Unificado (Web + Umma Arquitecta)

**Rama prevista (Fase B/C):** `design/system-v1`  
**Convención:** `[ ]` Pendiente · `[/]` En progreso · `[X]` Completado · `[!]` Bloqueado

---

## P0 — Tokens, Tipografía, Logo, Seguridad y Arquitectura Visual

| ID | Ítem | Alcance | Criterio de Aceptación | Estado |
| :--- | :--- | :--- | :--- | :---: |
| **P0-01** | Crear rama `design/system-v1` y respaldo | Git | Rama `design/system-v1` creada sin tocar `main` ni producción. | `[X]` |
| **P0-02** | Archivo compartido `tokens.css` (2 temas + 2 variantes de paleta) | Web + Extensión | Variables `--bg-base`, `--moss`, `--canopy`, `--glass-*`, `--accent-gold*`, `--cream`, `--paper`, `--lima` (solo web) + contraste AA verificado (bronce oscuro ≥ 4.5:1 en tema claro). | `[X]` |
| **P0-03** | Empaquetado local de `Science Gothic`, `Federant` y Mono | Web + Extensión | WOFF2 locales (`latin` + `latin-ext`), `font-display: swap`, métricas de respaldo (`size-adjust`) para CLS ≤ 0.1, registradas en `ASSETS_LICENCIAS.md`. | `[X]` |
| **P0-04** | Procesamiento de los 3 Logos Oficiales adjuntos | Web + Extensión | SVG sanitizados + PNG/WebP (horizontal, isotipo, fondo oscuro y claro), favicons (SVG + 32/180/192/512), maskable PWA y OG `1200×630`. | `[X]` |
| **P0-05** | Módulo 16 → Contenedor 01 (Navegación & Logo) | Consola `/admin` | Campos por variante/tema, texto alt, alto máx. móvil/escritorio, mostrar/ocultar nombre, validación estricta, Borrador → Publicar → Revertir + auditoría. | `[/]` |
| **P0-06** | Cero dependencias remotas y seguridad UI en Fusion | Extensión Fusion | Sin CDN, sin `innerHTML` no sanitizado, sin `eval`, CSP restrictiva, privacidad visible y lógica real intacta. | `[X]` |

---

## P1 — Aplicación del Sistema en Tienda Web y Extensión

| ID | Ítem | Alcance | Criterio de Aceptación | Estado |
| :--- | :--- | :--- | :--- | :---: |
| **P1-01** | Catálogo de Animaciones CSS-first (Pulse & Shimmer + Scroll) | Web + Extensión | Skeletons Shimmer, LQIP en imágenes, Pulse en botones/carrito/conectado, intro ≤ 1.2s, barra scroll, revelado `view()`, `prefers-reduced-motion`. | `[X]` |
| **P1-02** | Aplicar sistema y temas (Obsidiana & Oro / Mármol Caliza & Bronce) en Web | Web | Home, Tienda, Producto, Carrito, Catálogos, Proyectos, Artículos, Nosotros, Contacto y Legales con `prefers-color-scheme` + interruptor. | `[X]` |
| **P1-03** | Corrección de hallazgos visuales pendientes en Web | Web | Placeholders con logo en tarjetas sin foto, proporción fija, contorno bajo menú corregido, UTF-8 limpio en títulos. | `[X]` |
| **P1-04** | Rediseño completo panel Autodesk Fusion (HTML/CSS local) | Extensión Fusion | Estilo Atelier Lujo (vidrio, dorado, mármol caliza claro), conectado 100% a `bridge.js` real (Chat, Editor 3D, Biblioteca dinámica, PARAMS completos, Exportar, Configuración, Licencia). | `[X]` |
| **P1-05** | Alineación de Blender 4.2 LTS (`umma_arquitecta`) | Extensión Blender | Textos, orden de pestañas/grupos consistentes e ícono oficial de Umma Arquitecta; límites documentados. | `[ ]` |

---

## P2 — Verificación, Empaquetado y Release

| ID | Ítem | Alcance | Criterio de Aceptación | Estado |
| :--- | :--- | :--- | :--- | :---: |
| **P2-01** | Regresión de compra Bold + descargas + logo Módulo 16 | Web + Admin | Flujo completo de carrito, pago prueba Bold, descarga digital, cambio/reversión de logo verificado. | `[ ]` |
| **P2-02** | Auditoría Lighthouse (antes/después), Axe AA y pruebas en Fusion/Blender | Web + Extensión | LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1, Lighthouse ≥ 90/95; instalación limpia Fusion (v2.2.0) y Blender. | `[ ]` |
| **P2-03** | Entrega final `RELEASE_REPORT.md` | Staging | Todas las puertas de la sección 11 en verde; espera aprobación humana para producción. | `[ ]` |
