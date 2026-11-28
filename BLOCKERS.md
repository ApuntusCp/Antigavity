# BLOCKERS.md — Bloqueadores y Límites Documentados

**Fecha:** 28 de Noviembre de 2026  
**Rama:** `design/system-v1`

---

## 1. Suite `pytest` en `GCAUmmaFusion` (17 fallos preexistentes en lógica Python)
- **Observación:** Al ejecutar `pytest -q` en `X:\Aponte SAS\Gran Colina Arquitectos\GCA\fusion\GCAUmmaFusion`, se obtuvieron **115 passed, 5 skipped, 17 failed** (p. ej. `ValueError: Acción no registrada en protocolo: export_model` en `core/palette_manager.py:178` y `'_Sketches' object has no attribute 'add'` en `tests/test_autotest_scenarios.py`).
- **Motivo de bloqueo:** Por la Regla Dura 1 (*"Solo capa visual. En la extensión, no modifiques la lógica"*), no se modificó ningún archivo `.py` ni la lógica de `palette_manager.py` / `PartInterpreter`.
- **Acción requerida:** Autorización explícita si deseas corregir esos 17 tests Python antes de empaquetar `v2.2.0`.

## 2. Blender 4.2 LTS (`blender/umma_arquitecta`) — Límites de Interfaz Nativa
- **Observación:** `panels.py` utiliza `bpy.types.Panel` en el N-Panel del 3D Viewport.
- **Límite técnico:** Blender no permite renderizar HTML, CSS ni cargar fuentes tipográficas propias (`Science Gothic` / `Federant`) dentro de paneles nativos Python.
- **Solución aplicada/prevista:** Alinear únicamente textos, orden de pestañas/grupos e ícono propio de Umma Arquitecta sin hackear la UI de Blender.

## 3. Módulo 16 Contenedor 01 (`GcaNavbarConfig`)
- **Estado:** Pendiente de aprobación humana (Sección 12) para ampliar la interfaz `GcaNavbarConfig` en `gcaWebAdminService.ts` con variantes de logo por tema (`logoLightUrl`, `logoIsotypeUrl`, `logoAlt`, `logoHeightMobilePx`, `logoHref`, `showBrandName`) y flujo `Borrador → Publicar → Revertir`.
