# BACKLOG.md — Plan de Ejecución: Hub `/Umma_Arquitecta/`

**Rama de trabajo:** `feature/umma-page` (crear tras aprobación de Fase A)  
**Convención:** `[ ] Pendiente` | `[/] En Progreso` | `[X] Completado` | `[!] Bloqueado`

---

## Prioridad 0 (P0) — Bloqueantes de Arquitectura, Rutas, Seguridad y Compra

| ID | Tarea | Área | Criterio de Aceptación | Estado |
| :---: | :--- | :--- | :--- | :---: |
| **P0-1** | Reparar `not-found.js`, `error.js` y `fetchCMSPage` fallback | Enrutamiento / Estabilidad | Cualquier ruta inexistente devuelve HTTP `404` limpio (nunca 500). `fetchCMSPage` retorna `{ blocks: [] }` si `!db`. | `[X]` |
| **P0-2** | Crear ruta `/Umma_Arquitecta/` + redirecciones 301 + canonical | SEO / Enrutamiento | `/Umma_Arquitecta/` responde `200`. `/umma_arquitecta`, `/umma-arquitecta`, `/umma` redirigen `301` a `/Umma_Arquitecta/`. | `[X]` |
| **P0-3** | Maqueta y arquitectura de 16 secciones (`UMMA_PAGE_SPEC.md`) | Fase B / Diseño | Especificación aprobada con tokens de `tokens.css` (`#070908`, `#C8FF2E`, `#D4AF37`, Science Gothic / Federant). | `[X]` |
| **P0-4** | Implementar las 16 secciones del hub en `/Umma_Arquitecta/` | Frontend | Hero, 4 pasos, Demo diferida, Galería, 5 Pestañas, Compatibilidad, Motores IA, Seguridad, Planes COP, Instalación, Descargas, FAQ (12+), Soporte, Legal, Cierre. | `[X]` |
| **P0-5** | Contenedor Módulo 16 para Umma (Borrador → Preview → Publicar → Revertir) | Admin / CMS | Gestión de textos, precios, versión, changelog, compatibilidad, galería y visibilidad de secciones desde admin con auditoría. | `[X]` |
| **P0-6** | Flujo de compra, licencias y descarga protegida (Opción A o B aprobada) | Pagos / Seguridad | Checkout Bold/MoR, webhook idempotente, entrega de clave, panel de activaciones, descarga solo con URL firmada + SHA-256. | `[X]` |
| **P0-7** | Reglas de seguridad Firestore, CSP y anti-spam en formularios | Seguridad | Reglas impiden lectura pública de licencias/pedidos; rate limiting y sanitización en soporte/captación de correo. | `[X]` |

---

## Prioridad 1 (P1) — SEO, Rendimiento, Accesibilidad y Legal

| ID | Tarea | Área | Criterio de Aceptación | Estado |
| :---: | :--- | :--- | :--- | :---: |
| **P1-1** | Integración con Home, Header ("Umma"), Tienda, Footer y Sitemap/Robots | Navegación / SEO | Enlace en menú principal, ficha en Home, `sitemap.js` actualizado, codificación UTF-8 limpia. | `[X]` |
| **P1-2** | Metadatos OG/Twitter y JSON-LD (`SoftwareApplication`, `FAQPage`, `BreadcrumbList`) | SEO | Vista previa validada en WhatsApp/redes y JSON-LD válido en COP. | `[X]` |
| **P1-3** | Elementos interactivos: "Elige tu plan", comparador mensual/anual y demo ilustrativa | UX | Etiqueta explícita "Demostración ilustrativa", cálculo de ahorro en COP en tiempo real. | `[X]` |
| **P1-4** | Optimización Lighthouse y Accesibilidad AA | Rendimiento / A11y | LCP ≤ 2.5s, CLS ≤ 0.1, Lighthouse ≥ 90 perf / ≥ 95 A11y & SEO, `prefers-reduced-motion` respetado. | `[ ]` |
| **P1-5** | Textos legales, descargos (no afiliación + IA) y aceptación previa al pago | Legal | Términos, EULA, Ley 1581, Ley 1480, cookies con consentimiento real antes de analítica. | `[ ]` |
| **P1-6** | Pruebas de regresión de compra E2E en staging + compra real de bajo valor | QA / Fase D | Flujo completo validado (checkout, webhook, clave, activación en extensión, descarga). | `[ ]` |

---

## Prioridad 2 (P2) — Subpáginas del Hub (Fase 2)

| ID | Tarea | Área | Criterio de Aceptación | Estado |
| :---: | :--- | :--- | :--- | :---: |
| **P2-1** | Subpágina `/Umma_Arquitecta/documentacion/` | Hub / Docs | Guías por pestaña y por comando (`/ArqDig`, `/ProgMaster`, `/Plan`, `/loop`, etc.) con migas de pan. | `[ ]` |
| **P2-2** | Subpágina `/Umma_Arquitecta/novedades/` | Hub / Changelog | Historial generado dinámicamente desde las versiones publicadas en Módulo 16. | `[ ]` |
| **P2-3** | Subpágina `/Umma_Arquitecta/descargas/` | Hub / Privado | Área autenticada para licenciados con enlaces firmados y SHA-256. | `[ ]` |
| **P2-4** | Subpágina `/Umma_Arquitecta/soporte/` | Hub / Soporte | FAQ ampliada y envío de tickets protegido. | `[ ]` |
