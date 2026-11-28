import { r as reactExports, j as jsxRuntimeExports } from './vendor-react-core-B6tdP6qn.js';
import { C as ColinaIcon, B as Boton, l as obtenerPartesFechaBogota } from './index-DO1yuhsr.js';
import './vendor-capacitor-C9T7ibi-.js';
import './vendor-firebase-TiAw4BvU.js';
import './vendor-crypto-hash-CSvHSFP4.js';
import './vendor-db-math-CC98ZUjk.js';

const ContadorModal = ({
  negocio,
  facturas,
  onVolver
}) => {
  const [soloAceptadas, setSoloAceptadas] = reactExports.useState(true);
  const formatCOP = (val) => val.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
  const facturasFiltradas = facturas.filter(
    (f) => soloAceptadas ? f.estado === "aceptada" : true
  );
  const exportarCSV = () => {
    const cabecera = [
      "Numero Factura",
      "Fecha",
      "NIT Emisor",
      "Emisor",
      "NIT Adquirente",
      "Cliente",
      "Subtotal COP",
      "IVA COP",
      "Total Factura COP",
      "Forma de Pago",
      "CUFE",
      "Estado DIAN"
    ].join(";");
    const filas = facturasFiltradas.map((f) => [
      `"${f.numeroFactura}"`,
      `"${f.fecha.slice(0, 10)}"`,
      `"${f.emisorNIT}"`,
      `"${f.emisorNombre}"`,
      `"${f.clienteNIT}"`,
      `"${f.clienteNombre}"`,
      f.subtotal,
      f.iva,
      f.total,
      `"${f.formaPago}"`,
      `"${f.cufe || ""}"`,
      `"${f.estado}"`
    ].join(";"));
    const partesFecha = obtenerPartesFechaBogota();
    const mes = String(partesFecha.mes).padStart(2, "0");
    const anio = partesFecha.año;
    const contenido = [cabecera, ...filas].join("\r\n");
    const blob = new Blob(["\uFEFF" + contenido], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `Libro_Ventas_${negocio.nombre.replace(/\s+/g, "_")}_${anio}_${mes}.csv`;
    link.click();
  };
  const totalPeriodo = facturasFiltradas.reduce((sum, f) => sum + f.total, 0);
  const totalIva = facturasFiltradas.reduce((sum, f) => sum + f.iva, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-screen-root animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "modal-screen-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "menu-btn-icon", onClick: onVolver, "aria-label": "Volver", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "volver", tam: 18 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "modal-header-title font-serif", children: "Paquete del Contador" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { width: 36 } })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "contador-box", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "contador-icon-large", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "contador", tam: 36, color: "var(--color-marca)" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "contador-title font-serif", children: "Libro Mensual de Facturación" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "contador-desc", children: "Exporta el libro de ventas en formato CSV/Excel con todas las facturas del periodo, CUFE, IVA discriminado y totales cuadrados al peso para tu contador." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { margin: "1rem 0", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { fontSize: "0.85rem", color: "var(--color-texto-ppal)", display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "checkbox",
            checked: soloAceptadas,
            onChange: (e) => setSoloAceptadas(e.target.checked)
          }
        ),
        "Solo incluir facturas Aceptadas por la DIAN"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "contador-resumen-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "contador-resumen-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Facturas computadas:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: facturasFiltradas.length })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "contador-resumen-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total IVA discriminado:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: formatCOP(totalIva) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "contador-resumen-row total-highlight", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total facturado:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: formatCOP(totalPeriodo) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Boton,
        {
          variante: "primario",
          anchoCompleto: true,
          icono: "descargar",
          onClick: exportarCSV,
          style: { marginTop: "1.5rem" },
          children: "Descargar Libro en Excel / CSV"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "contador-hint", children: "Desarrollado conforme a la estructura de conciliación contable DIAN por Colina Studio." })
    ] })
  ] });
};

export { ContadorModal, ContadorModal as default };
