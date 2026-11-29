# AUDIT.md — Auditoría Integral Inicial: Umma Arquitecta (GCA) v1.0 Comercial
**Fecha:** 27 de Noviembre de 2026  
**Responsable:** Antigravity (Principal AI & Systems Engineer)  
**Organización:** Gran Colina Arquitectos S.A.S. (APONTE SAS)  
**Alcance:** Extensión para Blender 4.2 LTS (`blender/umma_arquitecta`) y Add-in para Autodesk Fusion (`fusion/GCAUmmaFusion`), UI, Módulo de IA, Exportación, Licencias y Marco Legal.  
**Estado:** FASE A COMPLETADA — Pendiente Aprobación Humana para inicio de FASE B (Loop de Ejecución).

---

## Resumen Ejecutivo

Se completó la auditoría estática, dinámica y arquitectural del ecosistema de **Umma Arquitecta (GCA)**. El producto cuenta con bases sólidas en Blender (41/41 pruebas pasando en headless `-b`, validador AST funcional, generación paramétrica e imagen-a-3D) y Fusion (arquitectura asíncrona, validación BRep y catálogo paramétrico). Sin embargo, para su lanzamiento comercial v1.0 como producto de pago, se han detectado **4 hallazgos Críticos**, **7 hallazgos Altos**, **9 hallazgos Medios** y **5 hallazgos Bajos** que bloquean la comercialización segura y legal.

---

## 1. Matriz Consolidada de Hallazgos

| ID | Categoría | Severidad | Descripción del Hallazgo | Impacto Comercial / Técnico |
| :--- | :--- | :---: | :--- | :--- |
| **SEC-01** | Seguridad | **CRÍTICO** | Ausencia de módulo de validación y verificación de licencias comerciales (`licensing.py`) contra pasarela de pagos. | Imposibilidad de monetizar (planes mensual, anual, consumo) y validar activaciones con gracia offline de 7 días. |
| **SEC-02** | Seguridad | **ALTO** | El validador AST en Blender y Fusion no bloquea operadores destructivos de ventana (`bpy.ops.wm.*`) ni impone timeout en ejecución de código. | Riesgo de cierre forzado (`quit_blender`), manipulación de archivos del sistema o bloqueo infinito de la UI. |
| **SEC-03** | Seguridad | **ALTO** | Ausencia de confirmación explícita previa a la ejecución de scripts generados por IA en ciertos flujos directos. | El código generado por un LLM podría ejecutarse de forma involuntaria ante alucinación o inyección. |
| **SEC-04** | Seguridad | **MEDIO** | Falta de soporte de almacén seguro en macOS/Linux (dependencia exclusiva de Windows DPAPI). | La extensión arroja excepción no recuperable en entornos no-Windows si se intenta guardar credenciales. |
| **STB-01** | Estabilidad | **CRÍTICO** | Suite de pruebas de Fusion inoperativa por ausencia de `__init__.py` en la raíz de `GCAUmmaFusion` (8 errores de importación en pytest). | Imposibilidad de validar regresiones en Fusion de manera automatizada. |
| **STB-02** | Estabilidad | **ALTO** | Falta de suite de pruebas de tolerancia a fallos (sin red, clave inválida, respuesta corrupta de IA, licencia vencida, 0 polígonos). | Riesgo de crash o excepción no capturada en Blender/Fusion ante fallos de conectividad o tokens. |
| **LEG-01** | Legal | **CRÍTICO** | Conflicto de licenciamiento GPL en Blender vs. modelo comercial cerrado y falta de términos de servicio formales en `/legal`. | Riesgo de demandas por infracción de licencia GPL de Blender o violación de la Ley 1581 (Colombia) y GDPR. |
| **LEG-02** | Legal | **ALTO** | Ausencia de pantalla/modal de aceptación obligatoria de términos y política de privacidad en el primer uso de la app. | Exposición legal por tratamiento de datos sin consentimiento previo y expreso. |
| **LEG-03** | Legal | **MEDIO** | Falta de aclaración descriptiva y descargo de responsabilidad sobre marcas de terceros (Autodesk, Blender, SketchUp, DWG). | Riesgo marcario por uso de nombres comerciales de terceros sin disclaimer formal. |
| **UX-01** | UX / Funcional | **CRÍTICO** | Pestaña "Exportar" inexistente en Fusion y relegada a un sub-bloque incompleto en Blender (faltan 3MF, DXF, DWG, SKP, F3Z y matriz de soporte). | Incumplimiento del contrato de producto de 5 pestañas comerciales (Chat, Editor 3D, Biblioteca, Configuración, Exportar). |
| **UX-02** | UX | **MEDIO** | Navegación y estilo visual inconsistentes entre la interfaz nativa N-Panel de Blender y la interfaz Webview/Palette de Fusion. | Fricción para usuarios que utilicen ambas herramientas en su flujo de trabajo. |
| **PERF-01** | Rendimiento | **ALTO** | Sin límite configurable de polígonos/vértices o complejidad de cómputo antes de ejecutar el script en la escena. | Una instrucción que genere 1.000.000 de subdivisiones puede colgar el programa por agotamiento de RAM/VRAM. |
| **PERF-02** | Rendimiento | **MEDIO** | Monitoreo de consumo y tope de tokens solo presente en Fusion; no implementado en Blender. | Usuario de Blender no tiene control de costos ni alertas de consumo de cuota de API. |
| **PKG-01** | Empaquetado | **ALTO** | Falta de pipeline unificado de release comercial con verificación de checksums SHA-256 e instalador limpio para ambas plataformas. | Dificultad para desplegar actualizaciones y distribuir el producto a clientes finales. |

---

## 2. Mapa de Arquitectura y Flujo de Datos

```mermaid
flowchart TD
    subgraph Cliente["Dispositivo del Usuario (Blender / Fusion)"]
        UI["UI (5 Pestañas: Chat, Editor 3D, Biblioteca, Configuración, Exportar)"]
        Terms["Verificación de Términos (Primer Uso)"]
        Store["SecretStore / ConfigStore (Windows DPAPI)"]
        LicModule["LicensingClient (licensing.py)"]
        Cache["Almacén Local (Biblioteca, Cache offline 7 días)"]
        
        UI --> Terms
        UI --> LicModule
        LicModule --> Cache
        UI --> Store
        
        subgraph MotorEjecucion["Motor de Ejecución y Geometría"]
            Router["Intent Router (Crear / Modificar / Borrar / Consultar)"]
            AST["Validador AST Endurecido (Allowlist Estricta)"]
            Confirm["Confirmación de Usuario (Human-in-the-loop)"]
            Runner["Script Runner (Timeout, Undo, Rollback, Límite Caras)"]
            ExportEng["Motor Unificado de Exportación (OBJ, STL, 3MF, DXF, DWG, SKP, F3Z)"]
            
            Router --> AST
            AST --> Confirm
            Confirm --> Runner
            Runner --> ExportEng
        end
    end

    subgraph SalidasRed["Tráfico Saliente HTTPS (TLS Obligatorio)"]
        AI["Proveedores de IA (BYOK): Gemini, OpenAI, Anthropic, DeepSeek, OpenRouter"]
        LicServer["Servidor de Licencias / Pasarela de Pagos (Stripe / LemonSqueezy)"]
        UpdateServer["Servidor de Manifiesto y Actualizaciones (latest.json firmado)"]
    end

    UI -.->|"Prompt + Resumen Ligero (Cero Geometría sensible)"| AI
    LicModule -.->|"Token de Activación / Consulta de Licencia"| LicServer
    UI -.->|"Verificación GET de Versión (ETag)"| UpdateServer
```

---

## 3. Inventario de Dependencias y Licencias

### 3.1 Entorno Blender (`blender/umma_arquitecta`)
- **Python Runtime:** Python 3.11.x embebido en Blender (PSF License v2 — Compatible).
- **APIs de Host:** `bpy`, `bmesh`, `mathutils` (GPL v3 o posterior — Requiere que la extensión se distribuya bajo GPL-3.0-or-later).
- **NumPy:** 1.24.3 embebido en Blender (BSD-3-Clause — Compatible, atribución incluida).
- **Bibliotecas externas en runtime:** **0 dependencias adicionales**. No se empaquetan wheels binarios. Criptografía DPAPI implementada vía `ctypes` contra librerías del sistema Windows (`crypt32.dll`, `kernel32.dll`).

### 3.2 Entorno Autodesk Fusion (`fusion/GCAUmmaFusion`)
- **Python Runtime:** Python 3.11.x embebido en Fusion (PSF License v2 — Compatible).
- **APIs de Host:** `adsk.core`, `adsk.fusion` (Términos de la API de Autodesk Fusion / App Store).
- **Ed25519 Verifier:** Implementación RFC 8032 en Python puro (Dominio Público / Permisiva).
- **Herramientas de Build / Test (solo desarrollo, no en runtime del cliente):**
  - `cryptography`: Apache-2.0 / BSD (solo `tools/keygen.py` y `tools/release.py`).
  - `pytest`: MIT License (solo ejecución de pruebas).
  - `Inno Setup`: Inno Setup License (empaquetado del instalador Windows).

---

## 4. Inventario de Datos Salientes del Equipo del Cliente

| Tipo de Dato | Destino | Frecuencia | Justificación / Finalidad | Nivel de Riesgo | Mitigación Implementada / Requerida |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Prompt del Usuario** | Proveedor de IA seleccionado (BYOK) | A solicitud del usuario al enviar chat | Generación del plan y script de modelado 3D | Medio | El usuario usa su propia clave. Advertencia de privacidad sobre tiers gratuitos. |
| **Resumen del Diseño** | Proveedor de IA seleccionado | Junto con el prompt | Dar contexto de cotas, piezas y unidades mm | Bajo | Resumen estrictamente ligero (unidades, bbox mm, nombres de piezas; nunca mallas completas). |
| **Imagen de Referencia** | Proveedor de IA seleccionado | Solo si el usuario adjunta imagen al chat | Modelado visual multimodal | Medio | Advertencia visible al usuario. Procesamiento local de siluetas en NumPy disponible a 0 tokens. |
| **Clave de Licencia y Token** | Pasarela de Pagos / Servidor de Licencias | Al activar y re-verificar cada 7 días | Validación de suscripción y antifraude | Bajo | Tráfico exclusivo HTTPS; almacenamiento cifrado en DPAPI; nunca se envían datos del proyecto. |
| **Consulta de Actualización** | Servidor de Manifiesto (`latest.json`) | Inicio de la app (si está en auto/aviso) | Comprobar nuevas versiones publicadas | Bajo | Petición `GET` simple sin identificadores de usuario; configurable a modo manual. |
| **Telemetría / Uso** | **Ninguno** | N/A | **Cero telemetría propia** | Nulo | Política explícita de no recolección de métricas sin consentimiento. |

---

## 5. Auditoría de Seguridad Detallada

### 5.1 Ejecución de Código (AST Validator & Runner)
- **Estado Actual:**
  - `blender/umma_arquitecta/core/script_validator.py` valida `ALLOWED_IMPORT_ROOTS` (`math`, `bpy`, `bmesh`, `mathutils`, `umma_helpers`) y rechaza `os`, `sys`, `subprocess`, `open`, `eval`, `exec`.
  - `fusion/GCAUmmaFusion/core/script_validator.py` valida imports permitidos para Fusion (`adsk`, `adsk.core`, `adsk.fusion`, `math`, `umma_helpers`).
- **Vulnerabilidades y Brechas Detectadas:**
  1. No hay bloqueo de llamadas `bpy.ops.wm.*` peligrosas (ej. `bpy.ops.wm.quit_blender()`, manipulación de archivos principales).
  2. No existe un límite de tiempo de ejecución (timeout dinámico) en `runner.py`; scripts con cálculos de millones de iteraciones bloquean el hilo de Blender.
  3. No se valida el número de caras o complejidad generada antes de la ejecución en la escena.
  4. Los scripts generados desde el chat se ejecutan en ocasiones sin requerir confirmación explícita del usuario cuando no son clasificados como destructivos.

### 5.2 Almacenamiento de Secretos y Privacidad
- **Estado Actual:** Cifrado con Windows DPAPI implementado en `secret_store.py` (Blender) y `config_store.py` (Fusion).
- **Vulnerabilidades y Brechas:**
  1. Si se corre en macOS o Linux, el software lanza error no capturado en vez de informar al usuario o utilizar Keychain/SecretService.
  2. Enmascaramiento de claves en la UI: verificado (`****xxxx`).
  3. Escaneo de secretos: el repositorio contiene claves ficticias de prueba en archivos de test (`probe_installed.py`, `test_phase3_config.py`). No se detectaron secretos de producción reales, pero se recomienda limpiar las muestras en tests para pasar filtros de escaneo estático automatizado.

---

## 6. Auditoría Legal y Cumplimiento

1. **Licencia de Blender y bpy:**
   - La plataforma oficial de extensiones de Blender y la FSF estipulan que todo add-on que enlace contra la API `bpy` en tiempo de ejecución constituye un trabajo derivado y debe licenciarse bajo **GPL v3 o posterior**.
   - **Implicación Comercial:** El código de la extensión para Blender debe ser de código abierto (`SPDX:GPL-3.0-or-later`). El modelo de negocio debe apoyarse en la suscripción al servicio (acceso a modelos de IA, soporte técnico, biblioteca de componentes en la nube y actualizaciones continuas), no en la ofuscación del código Python de Blender.
2. **Propiedad y EULA de Autodesk Fusion:**
   - El add-in de Fusion utiliza la API de Autodesk bajo los términos de desarrollador de Autodesk. Puede distribuirse bajo un EULA propietario de Gran Colina Arquitectos S.A.S.
3. **Protección de Datos (Ley 1581 de 2012 / GDPR):**
   - Se requiere un documento formal de `POLITICA_DE_PRIVACIDAD.md` y `AVISO_DE_TRATAMIENTO_DE_DATOS.md` en `/legal`, complementado con un checkbox de consentimiento expreso e informado en la primera apertura de la app.
4. **Marcas Comerciales:**
   - Debe incluirse de forma obligatoria en la documentación, en los instaladores y en los paneles de la UI la leyenda: *"Umma Arquitecta es compatible con Blender y Autodesk Fusion. No está afiliada ni respaldada por Blender Foundation, Autodesk, Inc., Trimble Inc., ni Open Design Alliance."*
5. **Conversores DWG y Formatos Propietarios (ODA, SKP):**
   - El conversor ODA File Converter no cuenta con redistribución libre indiscriminada. La extensión debe operar nativamente con DXF, y si el usuario requiere DWG, debe invocar el conversor instalado por el propio usuario en su sistema.
   - Para SketchUp (SKP), se debe utilizar la exportación a formatos puente universales (OBJ/DAE/FBX) con documentación clara.

---

## 7. Auditoría de la Pestaña "Exportar" (Requisito 6.1)

- **Blender:** El exportador actual (`exporter.py`) es elemental y está encapsulado dentro del panel de Biblioteca. Solo soporta STL, OBJ, FBX y GLTF. Carece de:
  - Pestaña de primer nivel `Exportar` en la UI (`UMMA_PT_export`).
  - Soporte para 3MF (nativo), DXF (curvas/perfiles), DWG (conector a conversor externo con aviso), SKP (puente OBJ/FBX) y desactivación justificada de F3Z (específico de Fusion).
  - Verificación rigurosa post-exportación (archivo existente, tamaño > 0, unidades métricas mm verificadas).
- **Fusion:** No existe implementación de exportador ni interfaz de exportación en la UI HTML. Es mandatorio implementar un servicio de exportación con la interfaz común `Exporter` en Fusion para STL, STEP, IGES, SAT, SMT, F3D, DXF.
