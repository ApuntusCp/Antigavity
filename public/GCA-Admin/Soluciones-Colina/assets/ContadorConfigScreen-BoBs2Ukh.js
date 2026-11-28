import { r as reactExports, j as jsxRuntimeExports } from './vendor-react-core-B6tdP6qn.js';
import { C as ColinaIcon, B as Boton, c as guardarConfiguracion } from './index-6sxDSVnL.js';
import './vendor-capacitor-C9T7ibi-.js';
import './vendor-firebase-TiAw4BvU.js';
import './vendor-crypto-hash-CSvHSFP4.js';
import './vendor-db-math-CC98ZUjk.js';

const ContadorConfigScreen = ({
  config,
  onActualizarConfig,
  onVolver
}) => {
  const [correo, setCorreo] = reactExports.useState(config.contadorEmail || "");
  const [envioAutomatico, setEnvioAutomatico] = reactExports.useState(config.envioAutomaticoContador ?? true);
  const [guardado, setGuardado] = reactExports.useState(false);
  const handleGuardar = async (e) => {
    e.preventDefault();
    const nuevaCfg = {
      ...config,
      contadorEmail: correo.trim(),
      envioAutomaticoContador: envioAutomatico
    };
    await guardarConfiguracion(nuevaCfg);
    onActualizarConfig(nuevaCfg);
    setGuardado(true);
    setTimeout(() => setGuardado(false), 2500);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-screen-root animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "modal-screen-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "menu-btn-icon", onClick: onVolver, "aria-label": "Volver", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "volver", tam: 18 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "modal-header-title font-serif", children: "Correo del Contador" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { width: 36 } })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "0 1.25rem 2rem", flex: 1, overflowY: "auto" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { fontSize: "0.8125rem", color: "var(--color-texto-sec)", marginBottom: "1.5rem", lineHeight: "1.45" }, children: "Configura el correo de tu contador o departamento contable para enviar directamente el libro mensual de ventas en CSV/Excel con todos los archivos XML UBL 2.1 oficiales." }),
      guardado && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { background: "rgba(45, 122, 58, 0.1)", color: "var(--color-aceptada)", padding: "0.75rem", borderRadius: 6, marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 600 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "check", tam: 18 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Configuración de correo del contador guardada con éxito." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleGuardar, style: { display: "flex", flexDirection: "column", gap: "1.25rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Correo Electrónico del Contador / Contador Público *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "email",
              required: true,
              className: "campo-input",
              placeholder: "contador@estudiocontable.com",
              value: correo,
              onChange: (e) => setCorreo(e.target.value)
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
              padding: "1rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
              cursor: "pointer"
            },
            onClick: () => setEnvioAutomatico(!envioAutomatico),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-serif", style: { fontSize: "1rem", margin: "0 0 0.25rem", color: "var(--color-marca)" }, children: "Envío Automático Mensual" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { fontSize: "0.75rem", color: "var(--color-texto-sec)", margin: 0 }, children: "Genera y prepara el paquete contable el primer día de cada mes con el libro y XMLs." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: envioAutomatico,
                  onChange: (e) => setEnvioAutomatico(e.target.checked),
                  style: { width: 20, height: 20, accentColor: "var(--color-marca)" }
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: "1rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Boton, { variante: "primario", anchoCompleto: true, type: "submit", icono: "check", children: "Guardar Configuración" }) })
      ] })
    ] })
  ] });
};

export { ContadorConfigScreen, ContadorConfigScreen as default };
