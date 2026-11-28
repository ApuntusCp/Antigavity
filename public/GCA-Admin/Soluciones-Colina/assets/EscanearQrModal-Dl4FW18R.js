import { r as reactExports, j as jsxRuntimeExports } from './vendor-react-core-B6tdP6qn.js';
import { C as ColinaIcon, B as Boton, p as ahoraBogotaISO, h as hoyBogota, k as agregarFactura } from './index-6sxDSVnL.js';
import './vendor-capacitor-C9T7ibi-.js';
import './vendor-firebase-TiAw4BvU.js';
import './vendor-crypto-hash-CSvHSFP4.js';
import './vendor-db-math-CC98ZUjk.js';

const DOMINIOS_DIAN_PERMITIDOS = [
  "catalogo-vpfe.dian.gov.co",
  "facturaelectronica.dian.gov.co",
  "dian.gov.co"
];
const EscanearQrModal = ({
  pin,
  sal,
  negocioNombre,
  negocioNit,
  onFacturaRegistrada,
  onVolver
}) => {
  const [textoQR, setTextoQR] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  const [facturaDetectada, setFacturaDetectada] = reactExports.useState(null);
  const [cargando, setCargando] = reactExports.useState(false);
  const validarYProcesarQR = (contenido) => {
    setError("");
    const texto = contenido.trim();
    if (!texto) {
      setError("Por favor ingresa o pega el contenido del código QR.");
      return;
    }
    if (texto.startsWith("http://") || texto.startsWith("https://")) {
      try {
        const urlObj = new URL(texto);
        const host = urlObj.hostname.toLowerCase();
        const esValido = DOMINIOS_DIAN_PERMITIDOS.some((d) => host === d || host.endsWith(`.${d}`));
        if (!esValido) {
          setError(`Seguridad: El enlace del QR (${host}) no pertenece a un dominio oficial de la DIAN.`);
          return;
        }
        const cufeParam = urlObj.searchParams.get("documentkey") || urlObj.pathname.split("/").pop() || "";
        const fac2 = {
          id: crypto.randomUUID(),
          numeroFactura: `FE-QR-${Date.now().toString().slice(-4)}`,
          fecha: ahoraBogotaISO(),
          clienteNombre: "Cliente (Validado por QR DIAN)",
          clienteNIT: "900000000",
          emisorNombre: negocioNombre,
          emisorNIT: negocioNit,
          resolucionDIAN: "Resolución DIAN Validada por QR",
          formaPago: "Contado",
          items: [],
          subtotal: 0,
          iva: 0,
          total: 0,
          estado: "enviada",
          cufe: cufeParam || void 0,
          tieneQR: true,
          qrUrl: texto
        };
        setFacturaDetectada(fac2);
        return;
      } catch {
        setError("El enlace del código QR no tiene un formato URL válido.");
        return;
      }
    }
    const campos = {};
    const lineas = texto.split(/\r?\n|;/);
    for (const linea of lineas) {
      const pos = linea.indexOf(":");
      if (pos > 0) {
        const clave = linea.slice(0, pos).trim();
        const valor = linea.slice(pos + 1).trim();
        campos[clave] = valor;
      }
    }
    const numFac = campos["NumFac"] || `FE-QR-${Date.now().toString().slice(-4)}`;
    const fecFac = campos["FecFac"] || hoyBogota();
    const nitAdq = campos["DocAdq"] || "900000000";
    const valFac = parseFloat(campos["ValFac"] || "0");
    const valIva = parseFloat(campos["ValIva"] || "0");
    const valTotal = parseFloat(campos["ValFacIm"] || (valFac + valIva).toString());
    const cufe = campos["CUFE"] || "";
    const fac = {
      id: crypto.randomUUID(),
      numeroFactura: numFac,
      fecha: `${fecFac}T12:00:00-05:00`,
      clienteNombre: `Cliente NIT ${nitAdq}`,
      clienteNIT: nitAdq,
      emisorNombre: negocioNombre,
      emisorNIT: negocioNit,
      resolucionDIAN: "Resolución DIAN Anexo 1.9",
      formaPago: "Contado",
      items: [],
      subtotal: valFac,
      iva: valIva,
      total: valTotal,
      estado: cufe ? "aceptada" : "enviada",
      cufe: cufe || void 0,
      tieneQR: true
    };
    setFacturaDetectada(fac);
  };
  const confirmarGuardar = async () => {
    if (!facturaDetectada) return;
    setCargando(true);
    try {
      await agregarFactura(facturaDetectada, pin, sal);
      onFacturaRegistrada();
    } catch {
      setError("No se pudo guardar la factura escaneada.");
    } finally {
      setCargando(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-screen-root animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "modal-screen-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "menu-btn-icon", onClick: onVolver, "aria-label": "Volver", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "volver", tam: 18 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "modal-header-title font-serif", children: "Escanear QR DIAN" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { width: 36 } })
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-error", style: { margin: "1rem 1.5rem 0" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "alerta", tam: 16 }),
      " ",
      error
    ] }),
    !facturaDetectada ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "escanear-qr-box", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "qr-reticle-container", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "qr-reticle-corner top-left" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "qr-reticle-corner top-right" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "qr-reticle-corner bottom-left" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "qr-reticle-corner bottom-right" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "escanear", tam: 48, className: "qr-scan-pulse-icon" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "importar-title font-serif", children: "Lectura de Código QR" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "importar-desc", children: "Pega el contenido o enlace del código QR de la factura electrónica DIAN para importar sus datos al instante." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", style: { width: "100%", maxWidth: 360 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            className: "campo-input",
            rows: 3,
            placeholder: "Pega aquí el enlace o texto del QR DIAN...",
            value: textoQR,
            onChange: (e) => setTextoQR(e.target.value)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Boton,
          {
            variante: "primario",
            anchoCompleto: true,
            style: { marginTop: "0.75rem" },
            onClick: () => validarYProcesarQR(textoQR),
            children: "Procesar QR"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "qr-seguridad-aviso font-sans", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "certificado", tam: 16 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Lista blanca: solo se aceptan dominios oficiales de la DIAN" })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "importar-preview-box animate-slide-down", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "preview-status-pill", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "check", tam: 16, color: "#1f3a2b" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Datos del QR leídos con éxito" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "confirmacion-resumen", style: { marginTop: "1rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "confirmacion-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-label", children: "Factura" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-valor font-mono", children: facturaDetectada.numeroFactura })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "confirmacion-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-label", children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "confirmacion-valor", children: [
            "$",
            facturaDetectada.total.toLocaleString("es-CO")
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "confirmacion-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-label", children: "CUFE" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-valor font-mono", children: facturaDetectada.cufe ? `${facturaDetectada.cufe.slice(0, 24)}...` : "Sin CUFE" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-btn-row", style: { marginTop: "1.5rem", display: "flex", gap: "0.75rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Boton, { variante: "secundario", onClick: () => setFacturaDetectada(null), children: "Escanear otro" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Boton, { variante: "primario", onClick: confirmarGuardar, cargando, icono: "check", children: "Guardar Factura" })
      ] })
    ] })
  ] });
};

export { EscanearQrModal };
