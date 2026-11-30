# Fase 5 · Correcciones de tienda (Tarjetas, Portafolio y Footer)

## Objetivo
Resolver **P5**:
1. **Tarjetas de producto**: mostrar imagen real por producto con placeholder arquitectónico elegante solo si falta imagen, y títulos en **2 líneas** (`line-clamp-2`) sin truncado abrupto en una línea.
2. **Portafolio de firma**: renderizar una galería visual de proyectos editable desde `portafolio.gallery` (con tarjetas limpias y fallback a proyectos destacados).
3. **Footer**: quitar `truncate` del correo `GCA@lagrancolinaarquitectos.com` para que se lea completo con enlace `mailto:`, y mantener teléfono con enlace a WhatsApp.

## Criterios de aceptación
- Ningún correo ni título de producto truncado en una línea (`line-clamp-2` en tarjetas).
- Galería de Portafolio editable desde `InicioPanelM16` / esquema `InicioConfigSchema`.
- `npm run build` y pruebas de regresión en verde.
