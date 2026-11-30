# Fase 3 · Barras y ergonomía del panel (Meta >= 80 % alto útil en 1080p)

## Objetivo
Resolver **P3**: reducir el espacio vertical ocupado por barras fijas (~280 px → máx. **56 px**), añadir auto-ocultado al hacer scroll hacia abajo (reaparece al subir) y modo enfoque (atajo `F` o botón) que oculta barra lateral y cabeceras secundarias.

## Alcance
1. **Barra única compacta (máx. 56 px)** en `GcaWebShellV2.tsx`:
   - Reemplaza la cabecera alta actual por una sola fila compacta (`h-14` / `max-h-[56px]`) con: botón de menú/sidebar colapsable, migas de pan resumidas, estado, `Buscador (Ctrl+K)`, `Ver en el sitio`, `Guardar borrador`, botón `Modo enfoque (F)` y menú `Más`.
   - Comportamiento `scroll`: al bajar (`scrollY > 80` y dirección abajo), la barra se oculta suavemente (`-translate-y-full`); al subir, reaparece.
2. **Modo enfoque (atajo `F`)**:
   - Tecla `F` (cuando no se está escribiendo dentro de `input`/`textarea`/`select`) o botón dedicado oculta la barra lateral izquierda (`lg:col-span-3`) y colapsa la cabecera para dar el máximo espacio al editor + vista previa.
3. **Medición en `1920x1080`**:
   - Verificar en navegador que el área editable ocupa >= 80 % del alto (`>= 864 px` de `1080 px`).

## Criterios de aceptación
- Altura de barra única <= 56 px medida en DOM.
- Área editable >= 80 % del alto en `1920x1080`.
- Tecla `F` alterna modo enfoque sin interferir con inputs de texto.
- Capturas en `1920x1080` y `390x844` sin solapamientos ni contenido tapado.
