import { j as jsxRuntimeExports } from './vendor-react-core-B6tdP6qn.js';
import { C as ColinaIcon, B as Boton } from './index-DO1yuhsr.js';
import './vendor-capacitor-C9T7ibi-.js';
import './vendor-firebase-TiAw4BvU.js';
import './vendor-crypto-hash-CSvHSFP4.js';
import './vendor-db-math-CC98ZUjk.js';

const ReportesScreen = ({
  facturas,
  resumen,
  onVolver,
  onAbrirContador
}) => {
  const formatCOP = (val) => val.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
  const aceptadas = facturas.filter((f) => f.estado === "aceptada");
  const totalSubtotal = aceptadas.reduce((sum, f) => sum + f.subtotal, 0);
  const totalIVA = aceptadas.reduce((sum, f) => sum + f.iva, 0);
  const totalFacturado = aceptadas.reduce((sum, f) => sum + f.total, 0);
  const conteoMedios = facturas.reduce((acc, f) => {
    const medio = f.formaPago || "Transferencia";
    acc[medio] = (acc[medio] || 0) + 1;
    return acc;
  }, {});
  const tasaAceptacion = facturas.length > 0 ? Math.round(aceptadas.length / facturas.length * 100) : 100;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-screen-root animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "modal-screen-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "menu-btn-icon", onClick: onVolver, "aria-label": "Volver", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "volver", tam: 18 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "modal-header-title font-serif", children: "Reportes & Métricas" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "header-icon-circle-btn",
          onClick: onAbrirContador,
          "aria-label": "Paquete del contador",
          title: "Paquete del contador",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "contador", tam: 18 })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "0 1.25rem 2.5rem", flex: 1, overflowY: "auto" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          style: {
            background: "var(--color-marca)",
            color: "#ffffff",
            borderRadius: "var(--radius-lg)",
            padding: "1.5rem",
            marginBottom: "1.25rem",
            boxShadow: "var(--shadow-float)"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.6875rem", letterSpacing: "0.12em", opacity: 0.85, textTransform: "uppercase", fontWeight: 600 }, children: "VENTAS TOTALES DIAN" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-serif", style: { fontSize: "2rem", fontWeight: 700, margin: "0.25rem 0 1rem" }, children: formatCOP(totalFacturado) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", borderTop: "1px solid rgba(255, 255, 255, 0.15)", paddingTop: "0.75rem" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.6875rem", opacity: 0.8, display: "block" }, children: "Subtotal Base" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { style: { fontSize: "0.95rem" }, children: formatCOP(totalSubtotal) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.6875rem", opacity: 0.8, display: "block" }, children: "IVA Acumulado" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { style: { fontSize: "0.95rem" }, children: formatCOP(totalIVA) })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", marginBottom: "1.25rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              background: "var(--color-tarjeta)",
              border: "1px solid var(--color-linea)",
              borderRadius: "var(--radius-md)",
              padding: "1rem",
              textAlign: "center"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.75rem", color: "var(--color-texto-sec)", display: "block" }, children: "Tasa Aceptación DIAN" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-serif", style: { fontSize: "1.5rem", fontWeight: 700, color: "var(--color-aceptada)" }, children: [
                tasaAceptacion,
                "%"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              background: "var(--color-tarjeta)",
              border: "1px solid var(--color-linea)",
              borderRadius: "var(--radius-md)",
              padding: "1rem",
              textAlign: "center"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.75rem", color: "var(--color-texto-sec)", display: "block" }, children: "Documentos Emitidos" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif", style: { fontSize: "1.5rem", fontWeight: 700, color: "var(--color-marca)" }, children: facturas.length })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          style: {
            background: "var(--color-tarjeta)",
            border: "1px solid var(--color-linea)",
            borderRadius: "var(--radius-md)",
            padding: "1.25rem",
            marginBottom: "1.25rem"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif", style: { fontSize: "1.1rem", margin: "0 0 0.85rem", color: "var(--color-marca)" }, children: "Formas de Pago Utilizadas" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexDirection: "column", gap: "0.5rem" }, children: Object.entries(conteoMedios).map(([medio, cant]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: "0.8125rem" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: medio }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
                cant,
                " facturas"
              ] })
            ] }, medio)) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Boton,
        {
          variante: "secundario",
          icono: "contador",
          anchoCompleto: true,
          onClick: onAbrirContador,
          children: "Descargar Libro en Excel para el Contador"
        }
      )
    ] })
  ] });
};

export { ReportesScreen, ReportesScreen as default };
