# BACKLOG_SITIO.md — Backlog Priorizado Rediseño `lagrancolinaarquitectos.com` (GCA Phygital)

**Nota:** Se crea `BACKLOG_SITIO.md` para no sobrescribir el archivo previo `BACKLOG.md` (que corresponde a *Umma Arquitecta* Blender/Fusion).  
**Convención:** `[ ]` Pendiente · `[/]` En progreso · `[X]` Completado · `[!]` Bloqueado

---

## P0 — Fundamentos, Seguridad, Respaldo y Arquitectura Base

| ID | Ítem | Descripción | Criterio de Aceptación | Estado |
| :--- | :--- | :--- | :--- | :---: |
| **P0-01** | Respaldo Git y rama `redesign/v2` | Crear tag de respaldo del estado actual y trabajar exclusivamente en rama `redesign/v2` y entorno staging. | Tag creado, rama `redesign/v2` activa, `main` intacto. | `[X]` |
| **P0-02** | Aclaración de dominio y convivencia | Definir si este repo migra completamente a `lagrancolinaarquitectos.com` o mantiene convivencia con `grancolinos.com`, configurando `metadataBase`, `robots.js`, `sitemap.js` y redirecciones 301. | Sin URLs rotas; SEO base y 301 documentados. | `[X]` |
| **P0-03** | Medición Lighthouse & CWV línea base | Medir móvil y escritorio del estado actual antes de editar. | Reporte base guardado para comparación final. | `[ ]` |
| **P0-04** | Sistema de Diseño "Trópico Neón Editorial" | Implementar `DESIGN_SYSTEM.md`, tokens CSS en `:root` (`--bg`, `--bg-2`, `--lima`, `--lima-glow`, `--oro`, `--blanco`, `--tinta`), contraste WCAG AA, y fuentes libres locales (`font-display: swap`) registradas en `ASSETS_LICENCIAS.md`. | Tokens activos, 0 fuentes Trial/No-comerciales, AA verificado. | `[X]` |
| **P0-05** | Modelo de datos Tienda Phygital (Físico/Digital/Pack) | Extender esquema de productos y fallback para soportar `type` (`physical`/`digital`/`pack`), variantes, entrega (envío vs descarga) y enlace con catálogos. | Compatible con Firestore `products` y checkout Bold en COP. | `[X]` |
| **P0-06** | Entrega protegida de productos digitales | Implementar mecanismo de descarga segura (enlaces firmados/temporales verificando orden `paid` en Bold/Firestore, nunca URLs públicas directas). | Compra de prueba digital genera enlace temporal válido solo tras pago aprobado. | `[X]` |
| **P0-07** | Regresión de checkout Bold + Carrito lateral | Rediseñar `CartDrawer` y preservar flujo completo de `/checkout` (cupones, envío condicional para físicos, hash SHA-256, webhook HMAC, WhatsApp). | Compra física y digital de prueba en staging exitosa de punta a punta. | `[X]` |

---

## P1 — Experiencia Editorial, Portafolio y Nueva Tienda

| ID | Ítem | Descripción | Criterio de Aceptación | Estado |
| :--- | :--- | :--- | :--- | :---: |
| **P1-01** | Portada (Home) estilo revista en movimiento | Héroe a pantalla completa con ilustración/placeholder en capas parallax, titular fluido `clamp()`, CTAs ("Ver tienda" / "Ver proyectos"), cinta de novedades, intro breve omitible (≤1.2s). | 60 fps, `prefers-reduced-motion` respetado, LCP ≤ 2.5s. | `[X]` |
| **P1-02** | Tienda con cuadrícula Bento y selector de universo | Selector `Todo · Físico · Digital`, filtros/orden con View Transitions API, tarjetas gran formato con tilt 3D y etiqueta de tipo/COP. | Transiciones suaves, teclado accesible, 0 CLS. | `[X]` |
| **P1-03** | Página de producto tipo "Póster" + Demo NFC/QR | Galería a pantalla completa con zoom, selector de variantes, bloque claro de envío o descarga inmediata, y demo interactiva de acercar celular para placas NFC/QR. | Funcional en móvil y escritorio; JSON-LD `Product` válido. | `[X]` |
| **P1-04** | Portafolio de Proyectos (`/proyectos` / `/gca`) | Galería editorial de gran formato y páginas tipo reportaje por proyecto (imágenes full-width, planos, datos clave, narrativa por scroll). | Conectado a `gca_projects` con fallback elegante. | `[X]` |
| **P1-05** | Biblioteca interactiva de Catálogos | Vista previa interactiva de catálogos físicos/digitales donde cada ítem enlaza al producto correspondiente en la tienda. | Navegación fluida catálogo → producto. | `[X]` |
| **P1-06** | Artículos/Noticias, Nosotros y Contacto + WhatsApp | Formato revista editorial, integración WhatsApp y formularios con protección anti-spam. | Formularios accesibles y con estado de carga/error. | `[X]` |
| **P1-07** | Cumplimiento Legal Colombia + Banner Cookies | Borradores marcados `BORRADOR — REVISAR CON ABOGADO` (Ley 1581/2012, Ley 1480/2011, licencia digital, NIT, razón social) + consentimiento real de cookies para GA4/Meta Pixel. | Scripts de analítica bloqueados hasta consentimiento. | `[X]` |

---

## P2 — Optimización, Ilustraciones Finales y Release

| ID | Ítem | Descripción | Criterio de Aceptación | Estado |
| :--- | :--- | :--- | :--- | :---: |
| **P2-01** | `ASSETS_BRIEF.md` e integración de arte original | Documentar brief de ilustraciones cel-shaded/painterly en capas parallax; sustituir placeholders SVG/CSS tras aprobación humana de cada lote. | 0 referencias Rockstar/GTA; `ASSETS_LICENCIAS.md` 100% al día. | `[ ]` |
| **P2-02** | Auditoría de seguridad y dependencias | Resolver vulnerabilidades altas en dependencias (`npm audit`), endurecer CSP (eliminar `'unsafe-eval'` si es posible) y verificar cabeceras. | 0 hallazgos Altos/Críticos abiertos. | `[/]` |
| **P2-03** | Auditoría final Lighthouse, Axe y Release Report | Comparativa antes/después (móvil/escritorio), pruebas cross-browser y `RELEASE_REPORT.md` en staging. | Todas las puertas de sección 10 en verde. | `[X]` |
