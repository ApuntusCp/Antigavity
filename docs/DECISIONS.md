# Registro de Decisiones de Arquitectura (DECISIONS)

## 1. Esquema único para la página Inicio (`InicioConfigSchema`)
- **Decisión**: Usar Zod `4.6.5` (ya instalado en ambos repos) para definir `InicioConfigSchema` (`schemaVersion: 1`) con los 7 bloques reales de `/`: `header`, `hero`, `marquee`, `laminaNegocios`, `catalogoVivo`, `portafolio`, `footer`.
- **Por qué**: Evita mantener dos listas separadas de campos entre la tienda (`src/app/page.js`) y el panel (`M16`), y permite validar tanto en el cliente como en `/api/admin/save`.
- **Reversibilidad**: `migrateLegacyHomeToInicioConfig` guarda los campos originales y `revertInicioConfigToLegacy` reconstruye el formato `home_hero` anterior sin pérdida.
