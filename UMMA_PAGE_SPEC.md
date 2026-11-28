# UMMA_PAGE_SPEC.md — Arquitectura de Información y Maqueta (Fase B)

**URL Oficial:** `https://lagrancolinaarquitectos.com/Umma_Arquitecta/`  
**Idioma:** Español Colombia (`es-CO`) · **Moneda:** COP  
**Sistema de Diseño:** Heredado 100% de `src/styles/tokens.css`, `src/app/globals.css`, `Header.js` y `Footer.js`.  
**Estado:** Pendiente de **Aprobación Humana** antes de iniciar Fase C.

---

## 1. Enrutamiento, Redirecciones 301 y Estructura de Archivos (Next.js App Router)

```
src/app/
├── Umma_Arquitecta/
│   ├── page.js                 # Hub principal (16 secciones + JSON-LD + metadata canonical)
│   ├── documentacion/page.js   # Fase 2: Guías por pestaña y comando
│   ├── novedades/page.js       # Fase 2: Changelog desde Módulo 16
│   ├── descargas/page.js       # Fase 2: Área privada de licenciados (URLs firmadas)
│   └── soporte/page.js         # Fase 2: FAQ ampliada y tickets
├── not-found.js                # 404 limpio (reemplaza el error 500 actual)
└── error.js                    # Boundary de error recuperable
```

### Política de Redirecciones `301` (en `next.config.mjs`)
- `/umma_arquitecta`, `/umma-arquitecta`, `/umma` (con o sin `/` final) → **301 permanente** a `/Umma_Arquitecta/`.
- `canonical`: `https://lagrancolinaarquitectos.com/Umma_Arquitecta/`.

---

## 2. Sistema de Diseño, Tokens y Animaciones (Heredado)
- **Paleta:** Fondo oscuro `--bg-base: #070908`, superficies `--glass-surface` / `--moss: #101a15`, CTA principal `--lima: #C8FF2E`, acento marca `--accent-gold: #D4AF37` / `#F0D575`, crema `#F7F4EC`. Tema claro (`[data-theme="light"]`) soportado con contraste AA.
- **Tipografías:** `Science_Gothic` (display y cuerpo), `Federant` (acentos puntuales), `JetBrains_Mono` (comandos y SHA-256).
- **Presupuesto de animaciones:** Máximo 2–3 animaciones continuas simultáneas; barra de progreso de lectura superior; skeletons shimmer/pulse en video, galería y precios; revelado por scroll y soporte obligatorio de `@media (prefers-reduced-motion: reduce)`.

---

## 3. Maqueta de las 16 Secciones y Navegación Interna Pegajosa

### Barra de Navegación Interna Pegajosa (Sticky Subnav)
Anclas rápidas con resaltado automático de sección activa:  
`Resumen` · `Cómo funciona` · `Demo` · `Funciones` · `Compatibilidad` · `Seguridad` · `Planes` · `Instalación` · `Descargas` · `FAQ` · `Soporte`

| # | Sección | Contenido y Componentes Clave | Regla de Veracidad / Datos Reales |
| :-: | :--- | :--- | :--- |
| **1** | **Hero** | Titular `"HABLA. UMMA MODELA."`, subtítulo de valor (modelos paramétricos precisos y editables en `mm`), CTAs `Obtener licencia` (lima `#C8FF2E`) y `Ver demo`, indicador de versión (`Blender 4.2 LTS v1.0.0` / `Fusion v2.1.0`), maqueta interactiva de la extensión. | Maqueta etiquetada explícitamente **"Demostración ilustrativa"**. |
| **2** | **Qué es en 5s + Para quién es** | Tarjetas de 3 perfiles: **Arquitectura**, **Diseño Industrial**, **Makers / Estudiantes**. | Sin promesas de "sin errores" ni "ultra realista". |
| **3** | **Cómo funciona (4 pasos)** | Flujo visual: `1. Describe → 2. Valida (AST) → 3. Refina (0 tokens en PARAMS) → 4. Exporta`. | Refleja la arquitectura real de `runner.py` / `script_validator.py`. |
| **4** | **Demo Real (60 s)** | Fachada de video con carga diferida (sin cargar reproductor hasta clic), controles de subtítulos y transcripción desplegable. | **Requiere video real (60s) del usuario.** Skeleton shimmer mientras carga. |
| **5** | **Galería de Modelos Reales** | Grid bento con lightbox y ficha técnica en `mm` por modelo (ej. Avestruz paramétrico 3 vistas, Banco 4 piezas `80×50×60 mm`, Mesa inclinable `1200×800×900 mm`). | **Requiere capturas/renders reales del usuario** (solo trabajos reales). |
| **6** | **Funciones en Detalle (5 Pestañas)** | Acordeón/tabs espejo de la extensión: **Chat Umma** (`/ArqDig`, `/ProgMaster`, `/Plan`, `/loop`, `/DiseIndustrial`, `/ArqObra`, `/Mark`), **Editor 3D** (AST + refinar), **Biblioteca**, **Configuración** (Gemini, ChatGPT, Claude, DeepSeek, Kimi, OpenRouter + modo local), **Exportar**. | Cero capturas de UI de Autodesk o Blender; solo capturas propias de la extensión. |
| **7** | **Programas y Compatibilidad** | Tabla comparativa verificada: **Autodesk Fusion (`2.0+`)** y **Blender (`4.2 LTS`)**. Matriz exacta de formatos (`OBJ`, `STL`, `3MF`, `DXF` soportados; `F3Z` solo Fusion; `DWG` vía ODA externo; `SKP` puente OBJ/STEP). Bloque *"Próximamente: más plataformas"* + formulario de aviso con checkbox Ley 1581. | Sin fechas ni plataformas no confirmadas. |
| **8** | **Motores de IA y Consumo** | Comparativa clara: **BYOK** (tu propia clave) vs. **Modo Local** (0 tokens) vs. **Créditos**. Qué datos se envían y a quién. | Transparencia sobre capas gratuitas de proveedores externos. |
| **9** | **Seguridad y Privacidad** | Clave cifrada con Windows DPAPI, validación AST antes de ejecutar, confirmación humana antes de correr código, cero telemetría oculta. | **Prohibido afirmar "100% privado"** cuando se usan APIs remotas. |
| **10** | **Planes y Precios (COP)** | Tarjetas **Mensual**, **Anual** (borde degradado animado) y **Por Consumo**. Incluye mini-selector **"Elige tu plan"** (3 preguntas) y **comparador Mensual vs. Anual** con ahorro calculado. Enlace a política de reembolsos (Ley 1480). | Precios en `[PENDIENTE APROBACIÓN]` (no publicar cifras de ejemplo del prototipo sin visto bueno). Cupos de fundador solo si son reales desde Módulo 16. |
| **11** | **Guía de Instalación** | Tabs Fusion / Blender con pasos reales, requisitos mínimos (Windows 10/11, Python 3.11), activación de licencia y solución de 5 errores comunes. | Verificada contra instalaciones limpias reales. |
| **12** | **Descargas y Actualizaciones** | Versión vigente, fecha, changelog, suma **SHA-256**, botón de descarga **protegido (solo licenciados con URL firmada)** y estructura de `version.json`. | Nunca archivos en `/public/`. |
| **13** | **Preguntas Frecuentes (12+)** | Acordeón accesible + JSON-LD `FAQPage` cubriendo precisión, privacidad, modo local, activaciones por equipo, actualizaciones, reembolsos y compatibilidad. | Mínimo 12 preguntas reales. |
| **14** | **Soporte y Contacto** | Formulario con validación, sanitización y rate-limiting, botón WhatsApp, correo, horarios y tiempos de respuesta reales. | **Requiere confirmar WhatsApp, correo y horarios reales.** |
| **15** | **Descargos y Legal** | Descargo obligatorio: *"Umma Arquitecta es un producto independiente de APONTE S.A.S. No está afiliado ni respaldado por Autodesk ni por la Blender Foundation."* + IA no sustituye criterio profesional + enlaces a Términos, EULA, Privacidad y Reembolsos. | Marcado para revisión de abogado antes de producción. |
| **16** | **Cierre CTA + GCA Phygital** | CTA final + bloque cruzado hacia `/shop` (placas NFC/QR) y `/proyectos`. | Mantiene coherencia de marca única. |

---

## 4. Contenedor en Módulo 16 (CMS Administrativo)
- **Colecciones Firestore:**
  - `cms_pages/umma_arquitecta_draft` (edición segura por admin)
  - `cms_pages/umma_arquitecta_production` (lectura pública SSR/ISR)
  - `cms_audit_logs` (registro inmutable de quién publicó/revirtió y timestamp)
- **Controla dinámicamente:** Textos de las 16 secciones, visibilidad de cada bloque, versión actual, SHA-256, matriz de formatos (disponible / mediante conversión / no disponible), precios COP, cupos de fundador reales, galería/videos y changelog.
