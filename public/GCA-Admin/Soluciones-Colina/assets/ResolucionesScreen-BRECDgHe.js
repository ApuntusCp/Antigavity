import { r as reactExports, j as jsxRuntimeExports } from './vendor-react-core-B6tdP6qn.js';
import { i as cargarResoluciones, C as ColinaIcon, B as Boton, r as guardarResoluciones } from './index-DO1yuhsr.js';
import './vendor-capacitor-C9T7ibi-.js';
import './vendor-firebase-TiAw4BvU.js';
import './vendor-crypto-hash-CSvHSFP4.js';
import './vendor-db-math-CC98ZUjk.js';

const ResolucionesScreen = ({ onVolver }) => {
  const [resoluciones, setResoluciones] = reactExports.useState([]);
  const [modalAbierto, setModalAbierto] = reactExports.useState(false);
  const [resEditando, setResEditando] = reactExports.useState(null);
  const [numero, setNumero] = reactExports.useState("");
  const [prefijo, setPrefijo] = reactExports.useState("FE");
  const [desde, setDesde] = reactExports.useState("1");
  const [hasta, setHasta] = reactExports.useState("1000");
  const [actual, setActual] = reactExports.useState("1");
  const [fechaExpedicion, setFechaExpedicion] = reactExports.useState("");
  const [vigenciaMeses, setVigenciaMeses] = reactExports.useState(12);
  reactExports.useEffect(() => {
    cargarLista();
  }, []);
  const cargarLista = async () => {
    const lista = await cargarResoluciones();
    setResoluciones(lista);
  };
  const guardarLista = async (lista) => {
    setResoluciones(lista);
    await guardarResoluciones(lista);
  };
  const calcularMetricasResolucion = (res) => {
    const totalFolios = Math.max(1, res.rangoHasta - res.rangoDesde + 1);
    const consActual = res.consecutivoActual ?? (res.ultimoConsecutivo ? res.ultimoConsecutivo + 1 : res.rangoDesde);
    Math.max(0, consActual - res.rangoDesde);
    const foliosDisponibles = Math.max(0, res.rangoHasta - consActual + 1);
    const porcentajeDisponible = Math.round(foliosDisponibles / totalFolios * 100);
    let diasRestantes = 365;
    if (res.fechaExpedicion) {
      const fechaExp = new Date(res.fechaExpedicion);
      const fechaVenc = new Date(fechaExp);
      fechaVenc.setMonth(fechaVenc.getMonth() + (res.vigenciaMeses || 12));
      const diffMs = fechaVenc.getTime() - Date.now();
      diasRestantes = Math.ceil(diffMs / (1e3 * 60 * 60 * 24));
    }
    const alertaFolios = porcentajeDisponible <= 10;
    const alertaVigencia = diasRestantes <= 30;
    return {
      totalFolios,
      foliosDisponibles,
      porcentajeDisponible,
      diasRestantes,
      alertaFolios,
      alertaVigencia
    };
  };
  const abrirCrear = () => {
    setResEditando(null);
    setNumero("");
    setPrefijo("FE");
    setDesde("1");
    setHasta("1000");
    setActual("1");
    setFechaExpedicion((/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
    setVigenciaMeses(12);
    setModalAbierto(true);
  };
  const abrirEditar = (r) => {
    setResEditando(r);
    setNumero(r.numeroResolucion);
    setPrefijo(r.prefijo);
    setDesde(String(r.rangoDesde));
    setHasta(String(r.rangoHasta));
    setActual(String(r.consecutivoActual ?? (r.ultimoConsecutivo ? r.ultimoConsecutivo + 1 : r.rangoDesde)));
    setFechaExpedicion(r.fechaExpedicion || r.fechaInicio || "");
    setVigenciaMeses(r.vigenciaMeses || 12);
    setModalAbierto(true);
  };
  const handleGuardar = async (e) => {
    e.preventDefault();
    const rDesde = parseInt(desde, 10) || 1;
    const rHasta = parseInt(hasta, 10) || 1;
    const rActual = parseInt(actual, 10) || rDesde;
    if (!numero.trim() || rHasta < rDesde) return;
    if (resEditando) {
      const actualizadas = resoluciones.map(
        (r) => r.id === resEditando.id ? {
          ...r,
          numeroResolucion: numero.trim(),
          prefijo: prefijo.trim().toUpperCase(),
          rangoDesde: rDesde,
          rangoHasta: rHasta,
          ultimoConsecutivo: rActual - 1,
          consecutivoActual: rActual,
          fechaExpedicion,
          vigenciaMeses
        } : r
      );
      await guardarLista(actualizadas);
    } else {
      const nueva = {
        id: `res_${Date.now()}`,
        numeroResolucion: numero.trim(),
        prefijo: prefijo.trim().toUpperCase(),
        rangoDesde: rDesde,
        rangoHasta: rHasta,
        ultimoConsecutivo: rActual - 1,
        consecutivoActual: rActual,
        fechaInicio: fechaExpedicion || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
        fechaFin: new Date(Date.now() + vigenciaMeses * 30 * 24 * 3600 * 1e3).toISOString().slice(0, 10),
        fechaExpedicion,
        vigenciaMeses,
        activa: resoluciones.length === 0
        // activa si es la primera
      };
      await guardarLista([nueva, ...resoluciones]);
    }
    setModalAbierto(false);
  };
  const marcarActiva = async (id) => {
    const actualizadas = resoluciones.map((r) => ({
      ...r,
      activa: r.id === id
    }));
    await guardarLista(actualizadas);
  };
  const eliminar = async (id) => {
    const filtradas = resoluciones.filter((r) => r.id !== id);
    await guardarLista(filtradas);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-screen-root animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "modal-screen-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "menu-btn-icon", onClick: onVolver, "aria-label": "Volver", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "volver", tam: 18 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "modal-header-title font-serif", children: "Resoluciones DIAN" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "header-icon-circle-btn",
          onClick: abrirCrear,
          "aria-label": "Nueva resolución",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "mas", tam: 20 })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "0 1.25rem 2rem", flex: 1, overflowY: "auto" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { fontSize: "0.8125rem", color: "var(--color-texto-sec)", marginBottom: "1rem", lineHeight: "1.45" }, children: "Configura aquí tu Formulario 1876 de numeración oficial autorizado por la DIAN. Cada factura emitida tomará automáticamente el siguiente consecutivo." }),
      resoluciones.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "vacio-recibo-card", style: { marginTop: "1.5rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "resoluciones", tam: 40, color: "var(--color-marca)", style: { margin: "0 auto" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "vacio-recibo-texto font-serif", children: "No tienes resoluciones registradas. Agrega los datos de tu Formulario 1876 para comenzar a emitir facturas con numeración oficial." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Boton, { variante: "primario", icono: "mas", onClick: abrirCrear, style: { marginTop: "1rem" }, children: "Registrar Resolución DIAN" })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexDirection: "column", gap: "1rem" }, children: resoluciones.map((r) => {
        const m = calcularMetricasResolucion(r);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              background: "var(--color-tarjeta)",
              border: r.activa ? "2px solid var(--color-marca)" : "1px solid var(--color-linea)",
              borderRadius: "var(--radius-md)",
              padding: "1.25rem",
              position: "relative"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.5rem" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem" }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono", style: { fontSize: "1.1rem", fontWeight: 700, color: "var(--color-marca)" }, children: [
                    "Prefijo ",
                    r.prefijo
                  ] }),
                  r.activa && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { background: "var(--color-marca)", color: "#ffffff", fontSize: "0.6875rem", padding: "0.15rem 0.5rem", borderRadius: "var(--radius-pill)", fontWeight: 600 }, children: "ACTIVA EN EMISIÓN" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: "0.25rem" }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "menu-btn-icon",
                      onClick: () => abrirEditar(r),
                      "aria-label": "Editar resolución",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "editar", tam: 16 })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "menu-btn-icon",
                      onClick: () => eliminar(r.id),
                      "aria-label": "Eliminar resolución",
                      style: { color: "#dc2626" },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "basura", tam: 16 })
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: "0.8125rem", color: "var(--color-texto-sec)", display: "flex", flexDirection: "column", gap: "0.25rem" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  "Resolución N.°: ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: r.numeroResolucion })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  "Rango autorizado: ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono", children: [
                    r.rangoDesde,
                    " al ",
                    r.rangoHasta
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  "Siguiente consecutivo: ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { className: "font-mono", style: { color: "var(--color-marca)" }, children: [
                    r.prefijo,
                    "-",
                    String(r.consecutivoActual).padStart(4, "0")
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  "Folios restantes: ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
                    m.foliosDisponibles,
                    " (",
                    m.porcentajeDisponible,
                    "%)"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  "Vigencia: ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: m.diasRestantes > 0 ? `${m.diasRestantes} días restantes` : "Vencida" })
                ] })
              ] }),
              (m.alertaFolios || m.alertaVigencia) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginTop: "0.75rem", padding: "0.5rem 0.75rem", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 6, display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.75rem", color: "#991b1b" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "alerta", tam: 16, color: "#dc2626" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  m.alertaFolios && `Alerta: Queda menos del 10% de folios autorizados. `,
                  m.alertaVigencia && `Alerta: Vigencia DIAN próxima a vencer (< 30 días).`
                ] })
              ] }),
              !r.activa && /* @__PURE__ */ jsxRuntimeExports.jsx(
                Boton,
                {
                  variante: "secundario",
                  tamano: "pequeno",
                  style: { marginTop: "0.85rem" },
                  onClick: () => marcarActiva(r.id),
                  children: "Usar esta resolución para emitir"
                }
              )
            ]
          },
          r.id
        );
      }) })
    ] }),
    modalAbierto && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sheet-backdrop animate-fade-in", onClick: () => setModalAbierto(false), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "sheet-container animate-slide-up",
        onClick: (e) => e.stopPropagation(),
        style: { maxHeight: "90vh", overflowY: "auto" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sheet-handle" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif", style: { fontSize: "1.35rem", margin: "0 0 1rem", color: "var(--color-marca)" }, children: resEditando ? "Editar Resolución" : "Nueva Resolución DIAN (Form. 1876)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleGuardar, style: { display: "flex", flexDirection: "column", gap: "0.85rem" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Número de Resolución DIAN *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "text",
                  required: true,
                  className: "campo-input font-mono",
                  placeholder: "Ej. 18764000001",
                  value: numero,
                  onChange: (e) => setNumero(e.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 2fr", gap: "0.75rem" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Prefijo *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "text",
                    required: true,
                    maxLength: 4,
                    className: "campo-input font-mono",
                    placeholder: "FE",
                    value: prefijo,
                    onChange: (e) => setPrefijo(e.target.value)
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Siguiente Consecutivo *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "number",
                    required: true,
                    min: "1",
                    className: "campo-input font-mono",
                    value: actual,
                    onChange: (e) => setActual(e.target.value)
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Rango Desde *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "number",
                    required: true,
                    min: "1",
                    className: "campo-input font-mono",
                    value: desde,
                    onChange: (e) => setDesde(e.target.value)
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Rango Hasta *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "number",
                    required: true,
                    min: "1",
                    className: "campo-input font-mono",
                    value: hasta,
                    onChange: (e) => setHasta(e.target.value)
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "0.75rem" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Fecha de Expedición DIAN *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "date",
                    required: true,
                    className: "campo-input",
                    value: fechaExpedicion,
                    onChange: (e) => setFechaExpedicion(e.target.value)
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Vigencia (Meses)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "select",
                  {
                    className: "campo-input",
                    value: vigenciaMeses,
                    onChange: (e) => setVigenciaMeses(parseInt(e.target.value, 10)),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 6, children: "6 meses" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 12, children: "12 meses" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 18, children: "18 meses" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 24, children: "24 meses" })
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: "0.75rem", marginTop: "1rem" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Boton, { variante: "secundario", anchoCompleto: true, onClick: () => setModalAbierto(false), children: "Cancelar" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Boton, { variante: "primario", anchoCompleto: true, type: "submit", icono: "check", children: resEditando ? "Guardar Cambios" : "Registrar Resolución" })
            ] })
          ] })
        ]
      }
    ) })
  ] });
};

export { ResolucionesScreen, ResolucionesScreen as default };
