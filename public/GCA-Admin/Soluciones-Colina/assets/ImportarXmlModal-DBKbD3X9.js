import { r as reactExports, j as jsxRuntimeExports } from './vendor-react-core-B6tdP6qn.js';
import { C as ColinaIcon, B as Boton, k as agregarFactura } from './index-D47Fn1qx.js';
import './vendor-capacitor-C9T7ibi-.js';
import './vendor-firebase-TiAw4BvU.js';
import './vendor-crypto-hash-CSvHSFP4.js';
import './vendor-db-math-CC98ZUjk.js';

const ImportarXmlModal = ({
  pin,
  sal,
  negocioNombre,
  negocioNit,
  onFacturaImportada,
  onVolver
}) => {
  const [cargando, setCargando] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const [facturaPrevia, setFacturaPrevia] = reactExports.useState(null);
  const [archivoNombre, setArchivoNombre] = reactExports.useState("");
  const procesarTextoXML = (textoXml, nombre) => {
    setError("");
    try {
      if (textoXml.length > 5 * 1024 * 1024) {
        throw new Error("El archivo excede el tamaño máximo permitido (5 MB).");
      }
      const parser = new DOMParser();
      const doc = parser.parseFromString(textoXml, "application/xml");
      const parseError = doc.querySelector("parsererror");
      if (parseError) {
        throw new Error("El archivo no contiene un XML válido o está dañado.");
      }
      const getTagText = (tag) => {
        const el = doc.getElementsByTagName(tag)[0] || doc.getElementsByTagNameNS("*", tag)[0];
        return el?.textContent?.trim() || "";
      };
      const numero = getTagText("ID") || `FE-IMP-${Date.now().toString().slice(-4)}`;
      const fecha = getTagText("IssueDate") || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
      const hora = getTagText("IssueTime") || "12:00:00-05:00";
      const cufe = getTagText("UUID");
      let emisor = "";
      let emisorDoc = "";
      let cliente = "";
      let clienteDoc = "";
      const supplier = doc.getElementsByTagName("AccountingSupplierParty")[0] || doc.getElementsByTagNameNS("*", "AccountingSupplierParty")[0];
      if (supplier) {
        emisor = supplier.getElementsByTagName("Name")[0]?.textContent?.trim() || supplier.getElementsByTagName("RegistrationName")[0]?.textContent?.trim() || negocioNombre;
        emisorDoc = supplier.getElementsByTagName("CompanyID")[0]?.textContent?.trim() || negocioNit;
      }
      const customer = doc.getElementsByTagName("AccountingCustomerParty")[0] || doc.getElementsByTagNameNS("*", "AccountingCustomerParty")[0];
      if (customer) {
        cliente = customer.getElementsByTagName("Name")[0]?.textContent?.trim() || customer.getElementsByTagName("RegistrationName")[0]?.textContent?.trim() || "Cliente Adquirente";
        clienteDoc = customer.getElementsByTagName("CompanyID")[0]?.textContent?.trim() || "900000000";
      }
      const totalPagar = parseFloat(getTagText("PayableAmount") || "0");
      const totalImpuestos = parseFloat(getTagText("TaxInclusiveAmount") || "0");
      const subtotalVal = parseFloat(getTagText("LineExtensionAmount") || "0");
      const ivaVal = totalImpuestos > subtotalVal ? totalImpuestos - subtotalVal : 0;
      const factura = {
        id: crypto.randomUUID(),
        numeroFactura: numero,
        fecha: `${fecha}T${hora.slice(0, 8)}-05:00`,
        clienteNombre: cliente || "Cliente Adquirente",
        clienteNIT: clienteDoc || "900000000",
        emisorNombre: emisor || negocioNombre,
        emisorNIT: emisorDoc || negocioNit,
        resolucionDIAN: "Resolución DIAN UBL 2.1 Importada",
        formaPago: "Contado",
        items: [],
        subtotal: subtotalVal || totalPagar,
        iva: ivaVal,
        total: totalPagar || subtotalVal,
        estado: cufe ? "aceptada" : "enviada",
        cufe: cufe || void 0,
        tieneQR: !!cufe,
        fechaValidacionDIAN: cufe ? `${fecha}T${hora}` : void 0
      };
      setArchivoNombre(nombre);
      setFacturaPrevia(factura);
    } catch (err) {
      setError(err?.message || "Error al procesar el archivo XML.");
    }
  };
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const contenido = evt.target?.result;
      procesarTextoXML(contenido, file.name);
    };
    reader.onerror = () => setError("Error al leer el archivo desde el dispositivo.");
    reader.readAsText(file);
  };
  const confirmarImportacion = async () => {
    if (!facturaPrevia) return;
    setCargando(true);
    try {
      await agregarFactura(facturaPrevia, pin, sal);
      onFacturaImportada();
    } catch {
      setError("No se pudo guardar la factura importada.");
    } finally {
      setCargando(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-screen-root animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "modal-screen-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "menu-btn-icon", onClick: onVolver, "aria-label": "Volver", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "volver", tam: 18 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "modal-header-title font-serif", children: "Importar XML DIAN" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { width: 36 } })
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-error", style: { margin: "1rem 1.5rem 0" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "alerta", tam: 16 }),
      " ",
      error
    ] }),
    !facturaPrevia ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "importar-dropzone-box", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "importar-icon-large", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "subir", tam: 36, color: "var(--color-marca)" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "importar-title font-serif", children: "Selecciona el archivo XML UBL 2.1" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "importar-desc", children: "Carga el archivo XML de una factura electrónica validada ante la DIAN. La app extraerá automáticamente el número, totales, cliente y CUFE sin que tengas que teclear nada." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "btn-auth-primario btn-file-picker", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "archivo-xml", tam: 18 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Examinar archivos..." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "file",
            accept: ".xml,text/xml",
            onChange: handleFileChange,
            style: { display: "none" }
          }
        )
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "importar-preview-box animate-slide-down", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "preview-status-pill", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "check", tam: 16, color: "#1f3a2b" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "XML procesado exitosamente" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "archivo-tag font-mono", children: archivoNombre }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "confirmacion-resumen", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "confirmacion-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-label", children: "Número" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-valor font-mono", children: facturaPrevia.numeroFactura })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "confirmacion-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-label", children: "Fecha" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-valor", children: facturaPrevia.fecha.slice(0, 10) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "confirmacion-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-label", children: "Cliente" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-valor", children: facturaPrevia.clienteNombre })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "confirmacion-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-label", children: "NIT Cliente" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-valor", children: facturaPrevia.clienteNIT })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "confirmacion-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-label", children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "confirmacion-valor", children: [
            "$",
            facturaPrevia.total.toLocaleString("es-CO")
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "confirmacion-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-label", children: "Estado" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-valor", children: facturaPrevia.cufe ? "Validada DIAN" : "Registrada sin validar" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-btn-row", style: { marginTop: "1.5rem", display: "flex", gap: "0.75rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Boton, { variante: "secundario", onClick: () => setFacturaPrevia(null), children: "Cambiar archivo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Boton, { variante: "primario", onClick: confirmarImportacion, cargando, icono: "check", children: "Confirmar e Importar" })
      ] })
    ] })
  ] });
};

export { ImportarXmlModal };
