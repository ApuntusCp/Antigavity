# DESIGN_SYSTEM.md — Sistema de Diseño Unificado (Web + Umma Arquitecta)

**Alcance:** `lagrancolinaarquitectos.com` (Tienda + Portafolio + Consola `/admin`) y Extensión **Umma Arquitecta** (Autodesk Fusion + alineación Blender 4.2 LTS).  
**Fuente única de verdad CSS:** `src/styles/tokens.css`.

---

## 1. Paleta y Dos Temas

### Tema 1 (Por defecto): **Obsidiana & Oro**
- Fondo base: `--bg-base: #070908`
- Superficies bosque: `--moss: #101a15`, `--canopy: #17261f`
- Vidrio: `--glass-surface`, `--glass-elevated`, `--glass-border` (`rgba(212,175,55,0.28)`)
- Oro marca: `--accent-gold: #d4af37`, `--accent-gold-bright: #f0d575`
- Estado conectado/éxito: `--status-ok: #4ade80`
- Acento web: `--lima: #c8ff2e` (exclusivo web, nunca en la extensión)

### Tema 2 (Claro): **Mármol Caliza & Bronce**
- Fondo: `--bg-base: #f7f4ec`, `--moss: #ece7dc`, `--canopy: #e2dbcc`
- Texto: `--text-primary: #141712` (~16.8:1 AA/AAA), `--text-secondary: #394036`
- Bronce AA: `--accent-gold: #7a5c12` (~5.2:1 sobre `#f7f4ec` — oscurecido desde `#9a761c` para cumplir ≥ 4.5:1 en texto normal).

### Dos Variantes de Combinación (Aprobación Fase B)
- **Variante A (Editorial Equilibrada):** Oro `#d4af37` en badges y botones secundarios; Lima `#c8ff2e` únicamente en CTA principal de portada y cinta/ticker web.
- **Variante B (Neón Híbrido Web):** Lima `#c8ff2e` en CTAs, badges de producto y rings interactivos web; Oro `#d4af37` exclusivo para bloques de lujo arquitectónico y extensión Umma.

---

## 2. Tipografía (Autoalojada WOFF2, `font-display: swap`)

| Rol | Familia | Ejes / Pesos | Uso permitido |
| :--- | :--- | :--- | :--- |
| **Principal** | `Science Gothic` | `wght` (100–900), `wdth` (50–200), `slnt` (-10–0), `CTRS` (0–85) | Titulares (ancho/peso alto), navegación, botones, etiquetas, cuerpo (≥ 16px web, ≥ 12–13px extensión), precios con `tabular-nums`. |
| **Secundaria (Acento)** | `Federant` | `400` | **Solo acentos ≥ 20px:** sobretítulos (*eyebrows*), números grandes decorativos, sellos/insignias, citas cortas y marca editorial. Nunca en párrafos, inputs ni botones pequeños. |
| **Monoespaciada** | `JetBrains Mono` | `400`, `500`, `700` | Solo extensión y datos técnicos: parámetros en mm, código Python, comandos `/ArqDig`. |

---

## 3. Logos Oficiales y Módulo 16 (Contenedor 01)

- `public/brand/gca-logo-horizontal.png`: Logo oficial **GCA** skyline horizontal (sitio web / barra de navegación).
- `public/brand/umma-logo-transparent.png`: Logo oficial **Umma Arquitecta** fondo transparente (sobre tema claro y oscuro).
- `public/brand/umma-logo-gradient.jpg`: Logo oficial **Umma Arquitecta** sobre fondo degradado verde-oro (portada/OG).

---

## 4. Catálogo de Animaciones

- **Pulse & Shimmer:** Skeletons con barrido diagonal (`gca-shimmer`), LQIP en imágenes, `gca-pulse` en botones procesando / carrito / NFC y `gca-status-pulse` en indicador "Conectado".
- **Scroll-driven:** Barra de progreso superior, header compacto al scroll, revelado `view()`, parallax de capas, contadores `@property`.
- **Presupuesto:** Máximo 2–3 animaciones continuas simultáneas en pantalla; solo `transform` y `opacity`; obligatorio `@media (prefers-reduced-motion: reduce)`.
