import { j as jsxRuntimeExports } from './vendor-react-core-B6tdP6qn.js';
import { C as ColinaIcon } from './index-6sxDSVnL.js';
import './vendor-capacitor-C9T7ibi-.js';
import './vendor-firebase-TiAw4BvU.js';
import './vendor-crypto-hash-CSvHSFP4.js';
import './vendor-db-math-CC98ZUjk.js';

const NotificacionesScreen = ({ onVolver }) => {
  const notificaciones = [
    {
      id: "notif_1",
      titulo: "Resolución de Facturación Activa",
      mensaje: "Tu resolución DIAN Formulario 1876 se encuentra operando normalmente.",
      tipo: "info",
      fecha: "Hoy"
    },
    {
      id: "notif_2",
      titulo: "Validación DIAN en Habilitación",
      mensaje: "Estás emitiendo en ambiente de pruebas de Colina Studio. Cuando tengas credenciales reales podrás conmutar a Producción.",
      tipo: "alerta",
      fecha: "Ayer"
    },
    {
      id: "notif_3",
      titulo: "Desbloqueo Biométrico Activado",
      mensaje: "Tu acceso biométrico seguro está configurado con protección PBKDF2.",
      tipo: "exito",
      fecha: "05/11/2026"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-screen-root animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "modal-screen-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "menu-btn-icon", onClick: onVolver, "aria-label": "Volver", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "volver", tam: 18 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "modal-header-title font-serif", children: "Notificaciones" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { width: 36 } })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { padding: "0 1.25rem 2rem", flex: 1, overflowY: "auto" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexDirection: "column", gap: "0.85rem" }, children: notificaciones.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        style: {
          background: "var(--color-tarjeta)",
          border: "1px solid var(--color-linea)",
          borderRadius: "var(--radius-md)",
          padding: "1rem",
          display: "flex",
          gap: "0.85rem",
          alignItems: "flex-start"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                background: n.tipo === "exito" ? "rgba(45, 122, 58, 0.1)" : n.tipo === "alerta" ? "rgba(232, 200, 114, 0.2)" : "rgba(31, 58, 43, 0.08)",
                padding: "0.5rem",
                borderRadius: "50%",
                color: n.tipo === "exito" ? "var(--color-aceptada)" : n.tipo === "alerta" ? "#8a6212" : "var(--color-marca)"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                ColinaIcon,
                {
                  nombre: n.tipo === "exito" ? "check" : n.tipo === "alerta" ? "alerta" : "info",
                  tam: 18
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.2rem" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif", style: { fontSize: "1rem", margin: 0, color: "var(--color-marca)" }, children: n.titulo }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.6875rem", color: "var(--color-texto-sec)" }, children: n.fecha })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { fontSize: "0.8125rem", color: "var(--color-texto-sec)", margin: 0, lineHeight: "1.4" }, children: n.mensaje })
          ] })
        ]
      },
      n.id
    )) }) })
  ] });
};

export { NotificacionesScreen, NotificacionesScreen as default };
