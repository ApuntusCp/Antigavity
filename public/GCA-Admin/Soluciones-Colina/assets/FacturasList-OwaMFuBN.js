import { r as reactExports, j as jsxRuntimeExports } from './vendor-react-core-B6tdP6qn.js';
import { C as ColinaIcon, M as MiniReceiptCard } from './index-D47Fn1qx.js';
import './vendor-capacitor-C9T7ibi-.js';
import './vendor-firebase-TiAw4BvU.js';
import './vendor-crypto-hash-CSvHSFP4.js';
import './vendor-db-math-CC98ZUjk.js';

const FacturasList = ({
  facturas,
  onSeleccionarFactura,
  onRegistrarFactura
}) => {
  const [busqueda, setBusqueda] = reactExports.useState("");
  const [filtro, setFiltro] = reactExports.useState("todas");
  const facturasFiltradas = reactExports.useMemo(() => {
    return facturas.filter((f) => {
      if (filtro === "aceptada" && f.estado !== "aceptada") return false;
      if (filtro === "enviada" && (f.estado !== "enviada" && f.estado !== "firmada" && f.estado !== "borrador")) return false;
      if (filtro === "rechazada" && f.estado !== "rechazada") return false;
      if (busqueda.trim()) {
        const q = busqueda.toLowerCase().trim();
        return f.numeroFactura.toLowerCase().includes(q) || f.clienteNombre.toLowerCase().includes(q) || f.clienteNIT.toLowerCase().includes(q);
      }
      return true;
    });
  }, [facturas, filtro, busqueda]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dashboard-v2-root animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "dashboard-v2-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dashboard-saludo-box", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "saludo-tiempo", children: "DOCUMENTOS EMITIDOS" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "saludo-titular font-serif", children: "Mis Facturas" })
      ] }),
      onRegistrarFactura && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "header-icon-circle-btn",
          onClick: onRegistrarFactura,
          "aria-label": "Nueva Factura",
          title: "Nueva Factura",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "mas", tam: 20 })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "search-bar-v2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "buscar", tam: 18, className: "search-icon-v2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "text",
          placeholder: "Buscar por número, cliente o NIT...",
          value: busqueda,
          onChange: (e) => setBusqueda(e.target.value),
          className: "search-input-v2 font-sans"
        }
      ),
      busqueda && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "search-clear-btn",
          onClick: () => setBusqueda(""),
          children: "✕"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "filtros-chips-row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: `chip-filtro ${filtro === "todas" ? "activo" : ""}`,
          onClick: () => setFiltro("todas"),
          children: [
            "Todas (",
            facturas.length,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: `chip-filtro ${filtro === "aceptada" ? "activo" : ""}`,
          onClick: () => setFiltro("aceptada"),
          children: "Aceptadas"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: `chip-filtro ${filtro === "enviada" ? "activo" : ""}`,
          onClick: () => setFiltro("enviada"),
          children: "En revisión"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: `chip-filtro ${filtro === "rechazada" ? "activo" : ""}`,
          onClick: () => setFiltro("rechazada"),
          children: "Rechazadas"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "recientes-list", style: { marginTop: "0.5rem" }, children: facturasFiltradas.length > 0 ? facturasFiltradas.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      MiniReceiptCard,
      {
        factura: f,
        onClick: () => onSeleccionarFactura(f)
      },
      f.id
    )) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "estado-vacio-recibo", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "vacio-recibo-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "factura", tam: 36, color: "var(--color-marca)", style: { margin: "0 auto" } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "vacio-recibo-texto font-serif", children: facturas.length === 0 ? "Aún no tienes facturas registradas" : "No se encontraron facturas con los filtros seleccionados" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "vacio-recibo-linea" })
    ] }) }) })
  ] });
};

export { FacturasList, FacturasList as default };
