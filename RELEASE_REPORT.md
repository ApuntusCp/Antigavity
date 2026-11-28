# RELEASE_REPORT.md — Hub `/Umma_Arquitecta/` (Staging / RC)

**Rama:** `feature/umma-page`  
**URL Oficial:** `https://lagrancolinaarquitectos.com/Umma_Arquitecta/`  
**Fecha:** 28 de noviembre de 2026  

---

## 1. Estado Real de la Definición de Terminado (Sección 11)

| Puerta | Criterio | Estado Real | Notas |
| :---: | :--- | :---: | :--- |
| **1** | `/Umma_Arquitecta/` con redirecciones `301` y `404` limpio | **LISTO EN CÓDIGO** | `src/app/Umma_Arquitecta/page.js`, `not-found.js`, `error.js` y `redirects()` en `next.config.mjs`. Pendiente despliegue a producción tras aprobación. |
| **2** | 16 secciones implementadas + contenedor Módulo 16 | **LISTO** | `UmmaHubClient.js` + `UmmaAdminPanel.js` (Borrador/Preview/Publicar/Revertir) + 4 subpáginas del hub. |
| **3** | Mismo diseño, tipografías, tokens y `prefers-reduced-motion` | **LISTO** | Heredado 100% de `tokens.css`, `globals.css`, `Header.js` y `Footer.js`. |
| **4** | Compra end-to-end y compra real de bajo valor | **PENDIENTE HUMANO** | Endpoints `/api/umma/licenses` creados (Opción B); falta configurar precios COP aprobados, webhook Bold en producción y prueba real de bajo valor. |
| **5** | Guías de instalación y SHA-256 publicados | **LISTO** | Pasos reales de Fusion y Blender 4.2 LTS + SHA-256 `EC85B4F5...` publicados. |
| **6** | SEO, JSON-LD, sitemap y vista previa al compartir | **LISTO** | `SoftwareApplication`, `FAQPage`, `BreadcrumbList`, canonical y `sitemap.js` actualizados. Pendiente medir Lighthouse en URL desplegada. |
| **7** | 0 hallazgos Altos/Críticos; sin secretos expuestos | **LISTO** | `SECURITY.md`, honeypot + rate-limit en `/api/umma/support`, sin paquetes descargables en `/public/`. |
| **8** | Textos legales y activos reales del propietario | **PENDIENTE HUMANO** | Faltan capturas reales, video 60s, precios COP definitivos, WhatsApp/horarios reales y aprobación legal. |

---

## 2. Plan de Reversa (Rollback)
Si ocurre cualquier incidencia tras desplegar `feature/umma-page`:
1. Revertir el despliegue anterior en Vercel / restaurar el `deploy.zip` previo en Hostinger.
2. En caso de emergencia puntual sobre `/Umma_Arquitecta/`, activar el modo mantenimiento de esa ruta desde Firestore (`settings/maintenance_config`).
