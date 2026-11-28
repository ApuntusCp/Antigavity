import { r as reactExports, j as jsxRuntimeExports } from './vendor-react-core-B6tdP6qn.js';
import { C as ColinaIcon, B as Boton } from './index-6sxDSVnL.js';
import { P as Preferences } from './vendor-capacitor-C9T7ibi-.js';
import './vendor-firebase-TiAw4BvU.js';
import './vendor-crypto-hash-CSvHSFP4.js';
import './vendor-db-math-CC98ZUjk.js';

const STORAGE_KEY = "colina_catalogo_productos";
const ProductosScreen = ({
  onVolver,
  onSeleccionarProducto
}) => {
  const [productos, setProductos] = reactExports.useState([]);
  const [busqueda, setBusqueda] = reactExports.useState("");
  const [modalAbierto, setModalAbierto] = reactExports.useState(false);
  const [prodEditando, setProdEditando] = reactExports.useState(null);
  const [descripcion, setDescripcion] = reactExports.useState("");
  const [codigo, setCodigo] = reactExports.useState("");
  const [precio, setPrecio] = reactExports.useState("");
  const [ivaPorcentaje, setIvaPorcentaje] = reactExports.useState(19);
  const [unidad, setUnidad] = reactExports.useState("EA");
  reactExports.useEffect(() => {
    cargarProductos();
  }, []);
  const cargarProductos = async () => {
    try {
      const res = await Preferences.get({ key: STORAGE_KEY });
      if (res.value) {
        setProductos(JSON.parse(res.value));
      }
    } catch (e) {
      console.error("Error cargando catálogo:", e);
    }
  };
  const guardarProductosStorage = async (lista) => {
    setProductos(lista);
    await Preferences.set({ key: STORAGE_KEY, value: JSON.stringify(lista) });
  };
  const formatCOP = (val) => val.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
  const abrirModalCrear = () => {
    setProdEditando(null);
    setDescripcion("");
    setCodigo("");
    setPrecio("");
    setIvaPorcentaje(19);
    setUnidad("EA");
    setModalAbierto(true);
  };
  const abrirModalEditar = (p) => {
    setProdEditando(p);
    setDescripcion(p.descripcion);
    setCodigo(p.codigo || "");
    setPrecio(String(p.precioUnitario));
    setIvaPorcentaje(p.ivaPorcentaje);
    setUnidad(p.unidadMedida || "EA");
    setModalAbierto(true);
  };
  const handleGuardar = async (e) => {
    e.preventDefault();
    const precioNum = parseFloat(precio) || 0;
    if (!descripcion.trim() || precioNum <= 0) return;
    if (prodEditando) {
      const actualizados = productos.map(
        (p) => p.id === prodEditando.id ? { ...p, descripcion: descripcion.trim(), codigo: codigo.trim(), precioUnitario: precioNum, ivaPorcentaje, unidadMedida: unidad } : p
      );
      await guardarProductosStorage(actualizados);
    } else {
      const nuevo = {
        id: `prod_${Date.now()}`,
        descripcion: descripcion.trim(),
        codigo: codigo.trim() || `ITM-${Date.now().toString().slice(-4)}`,
        precioUnitario: precioNum,
        ivaPorcentaje,
        unidadMedida: unidad
      };
      await guardarProductosStorage([nuevo, ...productos]);
    }
    setModalAbierto(false);
  };
  const handleEliminar = async (id) => {
    const filtrados = productos.filter((p) => p.id !== id);
    await guardarProductosStorage(filtrados);
  };
  const productosFiltrados = productos.filter(
    (p) => p.descripcion.toLowerCase().includes(busqueda.toLowerCase()) || p.codigo && p.codigo.toLowerCase().includes(busqueda.toLowerCase())
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-screen-root animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "modal-screen-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "menu-btn-icon", onClick: onVolver, "aria-label": "Volver", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "volver", tam: 18 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "modal-header-title font-serif", children: "Productos y Servicios" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "header-icon-circle-btn",
          onClick: abrirModalCrear,
          "aria-label": "Agregar ítem",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "mas", tam: 20 })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { padding: "0 1.25rem 1rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "search-bar-v2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "buscar", tam: 18, className: "search-icon-v2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "text",
          placeholder: "Buscar por descripción o código...",
          value: busqueda,
          onChange: (e) => setBusqueda(e.target.value),
          className: "search-input-v2 font-sans"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { padding: "0 1.25rem 2rem", flex: 1, overflowY: "auto" }, children: productosFiltrados.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "vacio-recibo-card", style: { marginTop: "2rem" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "productos", tam: 40, color: "var(--color-marca)", style: { margin: "0 auto" } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "vacio-recibo-texto font-serif", children: productos.length === 0 ? "No tienes conceptos registrados en tu catálogo. Agrega tus servicios o productos frecuentes con su tarifa de IVA para facturar en un instante." : "No se encontraron conceptos con ese criterio de búsqueda." }),
      productos.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Boton, { variante: "primario", icono: "mas", onClick: abrirModalCrear, style: { marginTop: "1rem" }, children: "Registrar Concepto" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexDirection: "column", gap: "0.75rem" }, children: productosFiltrados.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        style: {
          background: "var(--color-tarjeta)",
          border: "1px solid var(--color-linea)",
          borderRadius: "var(--radius-md)",
          padding: "1rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.75rem"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: { flex: 1, cursor: onSeleccionarProducto ? "pointer" : "default" },
              onClick: () => onSeleccionarProducto?.(p),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif", style: { fontSize: "1.05rem", margin: "0 0 0.25rem", color: "var(--color-marca)" }, children: p.descripcion }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: "0.8125rem", color: "var(--color-texto-sec)", display: "flex", gap: "0.75rem", alignItems: "center" }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: formatCOP(p.precioUnitario) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { background: "rgba(31, 58, 43, 0.08)", padding: "0.15rem 0.45rem", borderRadius: 4, fontWeight: 600 }, children: [
                    "IVA ",
                    p.ivaPorcentaje,
                    "%"
                  ] }),
                  p.codigo && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: p.codigo })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: "0.35rem" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "menu-btn-icon",
                onClick: () => abrirModalEditar(p),
                "aria-label": "Editar",
                title: "Editar",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "editar", tam: 16 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "menu-btn-icon",
                onClick: () => handleEliminar(p.id),
                "aria-label": "Eliminar",
                title: "Eliminar",
                style: { color: "#dc2626" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "basura", tam: 16 })
              }
            )
          ] })
        ]
      },
      p.id
    )) }) }),
    modalAbierto && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sheet-backdrop animate-fade-in", onClick: () => setModalAbierto(false), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "sheet-container animate-slide-up",
        onClick: (e) => e.stopPropagation(),
        style: { maxHeight: "90vh", overflowY: "auto" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sheet-handle" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif", style: { fontSize: "1.35rem", margin: "0 0 1rem", color: "var(--color-marca)" }, children: prodEditando ? "Editar Concepto" : "Nuevo Producto / Servicio" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleGuardar, style: { display: "flex", flexDirection: "column", gap: "0.85rem" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Descripción del Concepto *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "text",
                  required: true,
                  className: "campo-input",
                  placeholder: "Ej. Servicio de consultoría de diseño arquitectónico",
                  value: descripcion,
                  onChange: (e) => setDescripcion(e.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Precio Unitario antes de IVA (COP) *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "number",
                  required: true,
                  min: "0",
                  step: "100",
                  className: "campo-input",
                  placeholder: "300000",
                  value: precio,
                  onChange: (e) => setPrecio(e.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Tarifa de IVA DIAN *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  className: "campo-input",
                  value: ivaPorcentaje,
                  onChange: (e) => setIvaPorcentaje(parseInt(e.target.value, 10)),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 19, children: "IVA General (19%)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 5, children: "IVA Reducido (5%)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 0, children: "Exento / Excluido (0%)" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Código Interno o Referencia" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "text",
                  className: "campo-input",
                  placeholder: "Ej. SERV-01",
                  value: codigo,
                  onChange: (e) => setCodigo(e.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Unidad de Medida (Estándar DIAN)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  className: "campo-input",
                  value: unidad,
                  onChange: (e) => setUnidad(e.target.value),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "EA", children: "EA - Unidad / Servicio" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "HUR", children: "HUR - Horas" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "MON", children: "MON - Meses" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "KGM", children: "KGM - Kilogramos" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "MTR", children: "MTR - Metros" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: "0.75rem", marginTop: "1rem" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Boton, { variante: "secundario", anchoCompleto: true, onClick: () => setModalAbierto(false), children: "Cancelar" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Boton, { variante: "primario", anchoCompleto: true, type: "submit", icono: "check", children: prodEditando ? "Guardar Cambios" : "Registrar Concepto" })
            ] })
          ] })
        ]
      }
    ) })
  ] });
};

export { ProductosScreen, ProductosScreen as default };
