# Catálogo Maestro de Mobiliario y Modelos 3D — GCA OS

Este directorio contiene la especificación y plantillas preconfiguradas del **Catálogo de Modelos** de la Oficina Virtual 3D de Gran Colina Arquitectos.

---

## 1. Propósito y Filosofía de Diseño

El Catálogo de Modelos (`catalog.json`) permite que cualquier nuevo mueble o cuerpo arquitectónico añadido en **Fusion 360 v8** herede automáticamente:
1. **Material PBR fotorrealista:** Color base albedo, rugosidad, metalicidad, textura CC0, tileo UV métrico y modo triplanar.
2. **Colisionador físico:** Tipo de envolvente (`obb`, `hull`, `mesh` o `none`), holgura y rol en la malla de navegación.
3. **Anclas funcionales:** Altura ergonómica de contacto de asiento ($Y \le 2\text{ cm}$), dirección visual (*facing outward* o *facing desk*) y fórmula de capacidad de plazas.
4. **Función en el sistema:** Rol operativo (`escritorio`, `silla`, `sofa`, `librero`, `luz`, etc.) y capacidad para alojar tareas de agentes de Umma IA.
5. **Control de calidad:** Dimensiones métricas esperadas y presupuesto máximo de polígonos/triángulos.

**Todo esto ocurre de forma determinista y SIN MODIFICAR CÓDIGO FUENTE.**

---

## 2. Nomenclatura Recomendada en Fusion 360

Para que un nuevo objeto herede automáticamente su ficha al actualizar el modelo (`npm run office:build`), utiliza alguna de las siguientes convenciones en el nombre del cuerpo o componente en Fusion 360:

| Tipo de Mobiliario | Prefijo o Palabras Clave en Fusion 360 | Ficha Asignada Automáticamente |
|:---|:---|:---|
| **Escritorio de Trabajo** | `Escritorio OFP - [Nombre]`, `Tapa Escritorio`, `Desk` | `escritorio_ofp` |
| **Silla Ergonómica** | `Silla - [Nombre]`, `Chair`, `Silla Ergonomica` | `silla_ejecutiva` |
| **Sofá Lounge Curvo** | `Sofa Lounge - [Nombre]`, `Sofa Curvo`, `Cuerpo77`, `Cuerpo81` | `sofa_lounge_curvo` |
| **Librería Normativa** | `Librero - [Tema]`, `Bookcase`, `Libreria RAG` | `librero_rag` |
| **Aparador / Credenza** | `Aparador - [Nombre]`, `Credenza`, `Aparador Recep` | `aparador_credenza` |
| **Mesa de Reunión** | `Mesa Redonda`, `Mesa Reunion`, `Round Table` | `mesa_reunion_redonda` |
| **Foco Downlight** | `Foco [N]`, `Spotlight`, `Luces Principales` | `foco_downlight` |
| **Puerta de Paso** | `Puerta - [Nombre]`, `Door`, `Vano Libre` | `puerta_paso` |

---

## 3. Plantilla JSON para Agregar Nuevas Fichas

Para dar de alta un nuevo tipo de mueble (por ejemplo, una mesa de dibujo técnico, una jardinera o un pedestal), añade una nueva entrada al diccionario `"templates"` en [`public/office/catalog.json`](file:///x:/Aponte%20SAS/Gran%20Colina%20Arquitectos/GCA/public/office/catalog.json):

```json
{
  "tipo_nuevo_identificador": {
    "typeId": "tipo_nuevo_identificador",
    "name": "Nombre Humano del Mueble",
    "category": "categoria_mobiliario",
    "matchingPatterns": [
      "palabra_clave_1",
      "palabra_clave_2"
    ],
    "material": {
      "colorHex": "#3a2b20",
      "roughness": 0.40,
      "metalness": 0.05,
      "emissiveHex": "#000000",
      "emissiveIntensity": 0.0,
      "opacity": 1.0,
      "texturePreset": "wood_dark",
      "uvScale": [3.0, 3.0],
      "triplanar": true
    },
    "collider": {
      "type": "obb",
      "padding": 0.02,
      "navMeshRole": "obstacle",
      "blocksWalking": true
    },
    "anchors": {
      "type": "workstation",
      "hasSeatAnchor": true,
      "seatContactHeight": 0.44,
      "facingDirection": "desk",
      "capacityFormula": "fixed:1",
      "interactionPrompt": "Trabajar en puesto operativo [E]"
    },
    "function": {
      "role": "escritorio",
      "canHostAgentWork": true,
      "allowsSitting": true,
      "requiresComputer": true,
      "priority": 10
    },
    "expectedScale": {
      "size": [1.60, 0.74, 0.80],
      "tolerance": 0.20
    },
    "triangleBudget": 5000,
    "shadows": {
      "castShadow": true,
      "receiveShadow": true
    }
  }
}
```

---

## 4. Flujo de Trabajo para Objetos "Pendientes"

1. Si exportas un cuerpo nuevo desde Fusion 360 cuyo nombre o carpeta no coincida con ningún patrón existente, el sistema lo catalogará como **"Pendiente de Configuración"**.
2. Al abrir el Panel de Diagnóstico (`Shift+D`) en GCA OS, verás una alerta en el encabezado: `X objetos pendientes de catalogar`.
3. Haz clic sobre el objeto en la vista 3D o en la lista de inventario.
4. Ajusta sus materiales, tipo de colisión y anclas.
5. Haz clic en el botón **"Guardar como Plantilla en Catálogo"**.
6. A partir de ese momento, cualquier otro objeto con características similares heredará esa plantilla de manera automática.
