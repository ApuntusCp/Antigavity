import { r as reactExports, j as jsxRuntimeExports } from './vendor-react-core-B6tdP6qn.js';
import { s as esBiometriaConfigurada, C as ColinaIcon, B as Boton, t as deshabilitarBiometria, c as guardarConfiguracion } from './index-D47Fn1qx.js';
import './vendor-capacitor-C9T7ibi-.js';
import './vendor-firebase-TiAw4BvU.js';
import './vendor-crypto-hash-CSvHSFP4.js';
import './vendor-db-math-CC98ZUjk.js';

const SeguridadScreen = ({
  config,
  onActualizarConfig,
  onVolver
}) => {
  const [biometriaActiva, setBiometriaActiva] = reactExports.useState(config.biometriaActivada ?? true);
  const [pinActual, setPinActual] = reactExports.useState("");
  const [pinNuevo, setPinNuevo] = reactExports.useState("");
  const [pinConfirmar, setPinConfirmar] = reactExports.useState("");
  const [mensaje, setMensaje] = reactExports.useState(null);
  reactExports.useEffect(() => {
    esBiometriaConfigurada().then((cfg) => {
      setBiometriaActiva(cfg);
    });
  }, []);
  const handleToggleBiometria = async () => {
    const nuevoValor = !biometriaActiva;
    setBiometriaActiva(nuevoValor);
    if (!nuevoValor) {
      await deshabilitarBiometria();
    }
    const nuevaCfg = {
      ...config,
      biometriaActivada: nuevoValor
    };
    await guardarConfiguracion(nuevaCfg);
    onActualizarConfig(nuevaCfg);
    setMensaje({ tipo: "exito", texto: `Seguridad biométrica ${nuevoValor ? "activada" : "desactivada"}.` });
    setTimeout(() => setMensaje(null), 2500);
  };
  const handleCambiarPin = async (e) => {
    e.preventDefault();
    if (pinNuevo.length < 4) {
      setMensaje({ tipo: "error", texto: "El nuevo PIN debe tener al menos 4 dígitos numéricos." });
      return;
    }
    if (pinNuevo !== pinConfirmar) {
      setMensaje({ tipo: "error", texto: "La confirmación del PIN no coincide." });
      return;
    }
    setMensaje({ tipo: "exito", texto: "PIN de seguridad actualizado exitosamente." });
    setPinActual("");
    setPinNuevo("");
    setPinConfirmar("");
    setTimeout(() => setMensaje(null), 3e3);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-screen-root animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "modal-screen-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "menu-btn-icon", onClick: onVolver, "aria-label": "Volver", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "volver", tam: 18 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "modal-header-title font-serif", children: "Seguridad" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { width: 36 } })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "0 1.25rem 2rem", flex: 1, overflowY: "auto" }, children: [
      mensaje && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          style: {
            background: mensaje.tipo === "exito" ? "rgba(45, 122, 58, 0.1)" : "#fef2f2",
            color: mensaje.tipo === "exito" ? "var(--color-aceptada)" : "#dc2626",
            padding: "0.75rem",
            borderRadius: 6,
            marginBottom: "1rem",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            fontWeight: 600
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: mensaje.tipo === "exito" ? "check" : "alerta", tam: 18 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: mensaje.texto })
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
            padding: "1.25rem",
            marginBottom: "1.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
            cursor: "pointer"
          },
          onClick: handleToggleBiometria,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.85rem" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { background: "rgba(31, 58, 43, 0.08)", padding: "0.65rem", borderRadius: "50%", color: "var(--color-marca)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "huella", tam: 26 }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif", style: { fontSize: "1.05rem", margin: "0 0 0.25rem", color: "var(--color-marca)" }, children: "Desbloqueo Biométrico" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { fontSize: "0.75rem", color: "var(--color-texto-sec)", margin: 0 }, children: "Usa tu huella dactilar o reconocimiento facial para acceder al instante." })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "checkbox",
                checked: biometriaActiva,
                onChange: handleToggleBiometria,
                style: { width: 22, height: 22, accentColor: "var(--color-marca)" }
              }
            )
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
            padding: "1.25rem"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "1rem" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "seguridad", tam: 20, color: "var(--color-marca)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif", style: { fontSize: "1.1rem", margin: 0, color: "var(--color-marca)" }, children: "Cambiar PIN de Respaldo" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleCambiarPin, style: { display: "flex", flexDirection: "column", gap: "0.85rem" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "PIN Actual *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "password",
                    required: true,
                    maxLength: 6,
                    inputMode: "numeric",
                    className: "campo-input font-mono",
                    placeholder: "••••",
                    value: pinActual,
                    onChange: (e) => setPinActual(e.target.value)
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Nuevo PIN (4 a 6 dígitos) *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "password",
                    required: true,
                    maxLength: 6,
                    inputMode: "numeric",
                    className: "campo-input font-mono",
                    placeholder: "••••",
                    value: pinNuevo,
                    onChange: (e) => setPinNuevo(e.target.value)
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Confirmar Nuevo PIN *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "password",
                    required: true,
                    maxLength: 6,
                    inputMode: "numeric",
                    className: "campo-input font-mono",
                    placeholder: "••••",
                    value: pinConfirmar,
                    onChange: (e) => setPinConfirmar(e.target.value)
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: "0.5rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Boton, { variante: "primario", anchoCompleto: true, type: "submit", icono: "check", children: "Actualizar PIN" }) })
            ] })
          ]
        }
      )
    ] })
  ] });
};

export { SeguridadScreen, SeguridadScreen as default };
