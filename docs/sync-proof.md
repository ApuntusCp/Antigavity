# Evidencia Reproducible de Sincronía Panel M16 -> Tienda (`docs/sync-proof.md`)

Fecha de ejecución: 2026-11-30T09:41:55.509Z
Origen probado: `http://127.0.0.1:3100`

| Caso | Resultado | Meta `gca-content-version` | Encabezado `Cache-Control` | Captura incógnito | Evidencia |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 2. Publicación de diff cero | **PASA (0 cambios visibles)** | `v3|2026-11-30T09:39:25.709Z|733f9be4f93f` | `private, no-cache, no-store, max-age=0, must-revalidate` | [case2_diff_cero.png](docs/sync-proof-assets/case2_diff_cero.png) | verifiedInStore=true en 34924ms |
| 1. Cambiar titular y publicar (<= 10s) | **PASA (3053ms)** | `v4|2026-11-30T09:40:00.630Z|da4d2d1b42a5` | `private, no-cache, no-store, max-age=0, must-revalidate` | [case1_titular.png](docs/sync-proof-assets/case1_titular.png) | Titular "RESCATE SINCRONÍA VIVO" visible |
| 3. Ocultar un bloque | **PASA** | `v5|2026-11-30T09:40:35.230Z|e1160ff19275` | `private, no-cache, no-store, max-age=0, must-revalidate` | [case3_ocultar_bloque.png](docs/sync-proof-assets/case3_ocultar_bloque.png) | Bloques visibles: hero, marquee, catalogoVivo, portafolio |
| 4. Reordenar bloques | **PASA** | `v6|2026-11-30T09:41:08.954Z|0a867adf67ed` | `private, no-cache, no-store, max-age=0, must-revalidate` | [case4_reordenar.png](docs/sync-proof-assets/case4_reordenar.png) | Orden DOM: hero -> catalogoVivo -> marquee -> laminaNegocios -> portafolio |
| 5. Cambiar token de color | **PASA** | `v6|2026-11-30T09:41:08.954Z|0a867adf67ed` | `private, no-cache, no-store, max-age=0, must-revalidate` | [case5_token_color.png](docs/sync-proof-assets/case5_token_color.png) | CSS variable --accent-gold:#0F766E aplicada |
| 7. Borrador sin publicar (no visible) | **PASA** | `v6|2026-11-30T09:41:08.954Z|0a867adf67ed` | `private, no-cache, no-store, max-age=0, must-revalidate` | [case7_borrador_oculto.png](docs/sync-proof-assets/case7_borrador_oculto.png) | Borrador aislado de la tienda pública |
| 6. Restaurar versión anterior | **PASA** | `v7|2026-11-30T09:41:51.039Z|7e8edf562b0b` | `private, no-cache, no-store, max-age=0, must-revalidate` | [case6_restaurar_version.png](docs/sync-proof-assets/case6_restaurar_version.png) | Restaurada v_1796031397184_ktq5a |
| 8. Simular fallo de invalidación | **PASA** | `v0|stale|mismatch` | `simulado x-cms-simulate-verify-fail: 1` | [case6_restaurar_version.png](docs/sync-proof-assets/case6_restaurar_version.png) | No se refleja: La URL pública devolvió una versión anterior (caché no invalidado). |
