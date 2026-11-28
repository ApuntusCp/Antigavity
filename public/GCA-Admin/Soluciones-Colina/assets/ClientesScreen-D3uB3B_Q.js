import { r as reactExports, j as jsxRuntimeExports } from './vendor-react-core-B6tdP6qn.js';
import { e as cargarClientesFrecuentes, C as ColinaIcon, B as Boton, q as guardarClientesFrecuentes } from './index-DO1yuhsr.js';
import './vendor-capacitor-C9T7ibi-.js';
import './vendor-firebase-TiAw4BvU.js';
import './vendor-crypto-hash-CSvHSFP4.js';
import './vendor-db-math-CC98ZUjk.js';

const ClientesScreen = ({
  onVolver,
  onSeleccionarCliente
}) => {
  const [clientes, setClientes] = reactExports.useState([]);
  const [busqueda, setBusqueda] = reactExports.useState("");
  const [modalAbierto, setModalAbierto] = reactExports.useState(false);
  const [clienteEditando, setClienteEditando] = reactExports.useState(null);
  const [nombre, setNombre] = reactExports.useState("");
  const [nit, setNit] = reactExports.useState("");
  const [correo, setCorreo] = reactExports.useState("");
  const [telefono, setTelefono] = reactExports.useState("");
  const [direccion, setDireccion] = reactExports.useState("");
  const [ciudad, setCiudad] = reactExports.useState("Bogotá, D.C.");
  reactExports.useEffect(() => {
    cargarClientes();
  }, []);
  const cargarClientes = async () => {
    try {
      const lista = await cargarClientesFrecuentes();
      setClientes(lista);
    } catch (e) {
      console.error("Error cargando clientes:", e);
    }
  };
  const guardarClientesStorage = async (lista) => {
    setClientes(lista);
    await guardarClientesFrecuentes(
      lista.map((c) => ({
        ...c,
        dv: c.dv || ""
      }))
    );
  };
  const abrirModalCrear = () => {
    setClienteEditando(null);
    setNombre("");
    setNit("");
    setCorreo("");
    setTelefono("");
    setDireccion("");
    setCiudad("Bogotá, D.C.");
    setModalAbierto(true);
  };
  const abrirModalEditar = (c) => {
    setClienteEditando(c);
    setNombre(c.nombre);
    setNit(c.nit);
    setCorreo(c.correo);
    setTelefono(c.telefono || "");
    setDireccion(c.direccion || "");
    setCiudad(c.ciudad || "Bogotá, D.C.");
    setModalAbierto(true);
  };
  const handleGuardar = async (e) => {
    e.preventDefault();
    if (!nombre.trim() || !nit.trim() || !correo.trim()) return;
    if (clienteEditando) {
      const actualizados = clientes.map(
        (c) => c.id === clienteEditando.id ? { ...c, nombre: nombre.trim(), nit: nit.trim(), correo: correo.trim(), telefono: telefono.trim(), direccion: direccion.trim(), ciudad: ciudad.trim() } : c
      );
      await guardarClientesStorage(actualizados);
    } else {
      const nuevo = {
        id: `cli_${Date.now()}`,
        nombre: nombre.trim(),
        nit: nit.trim(),
        correo: correo.trim(),
        telefono: telefono.trim(),
        direccion: direccion.trim(),
        ciudad: ciudad.trim()
      };
      await guardarClientesStorage([nuevo, ...clientes]);
    }
    setModalAbierto(false);
  };
  const handleEliminar = async (id) => {
    const filtrados = clientes.filter((c) => c.id !== id);
    await guardarClientesStorage(filtrados);
  };
  const clientesFiltrados = clientes.filter(
    (c) => c.nombre.toLowerCase().includes(busqueda.toLowerCase()) || c.nit.includes(busqueda)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-screen-root animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "modal-screen-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "menu-btn-icon", onClick: onVolver, "aria-label": "Volver", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "volver", tam: 18 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "modal-header-title font-serif", children: "Clientes Frecuentes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "header-icon-circle-btn",
          onClick: abrirModalCrear,
          "aria-label": "Agregar cliente",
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
          placeholder: "Buscar cliente por nombre o NIT...",
          value: busqueda,
          onChange: (e) => setBusqueda(e.target.value),
          className: "search-input-v2 font-sans"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { padding: "0 1.25rem 2rem", flex: 1, overflowY: "auto" }, children: clientesFiltrados.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "vacio-recibo-card", style: { marginTop: "2rem" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "clientes", tam: 40, color: "var(--color-marca)", style: { margin: "0 auto" } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "vacio-recibo-texto font-serif", children: clientes.length === 0 ? "No tienes clientes guardados todavía. Agrega tus adquirentes frecuentes para facturar en un toque." : "No se encontraron clientes con ese criterio de búsqueda." }),
      clientes.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Boton, { variante: "primario", icono: "mas", onClick: abrirModalCrear, style: { marginTop: "1rem" }, children: "Registrar Cliente" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexDirection: "column", gap: "0.75rem" }, children: clientesFiltrados.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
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
              style: { flex: 1, cursor: onSeleccionarCliente ? "pointer" : "default" },
              onClick: () => onSeleccionarCliente?.(c),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif", style: { fontSize: "1.05rem", margin: "0 0 0.25rem", color: "var(--color-marca)" }, children: c.nombre }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: "0.8125rem", color: "var(--color-texto-sec)", display: "flex", flexDirection: "column", gap: "0.15rem" }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    "NIT: ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: c.nit })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: c.correo }),
                  c.telefono && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    "Tel: ",
                    c.telefono
                  ] })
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
                onClick: () => abrirModalEditar(c),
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
                onClick: () => handleEliminar(c.id),
                "aria-label": "Eliminar",
                title: "Eliminar",
                style: { color: "#dc2626" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "basura", tam: 16 })
              }
            )
          ] })
        ]
      },
      c.id
    )) }) }),
    modalAbierto && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sheet-backdrop animate-fade-in", onClick: () => setModalAbierto(false), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "sheet-container animate-slide-up",
        onClick: (e) => e.stopPropagation(),
        style: { maxHeight: "90vh", overflowY: "auto" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sheet-handle" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif", style: { fontSize: "1.35rem", margin: "0 0 1rem", color: "var(--color-marca)" }, children: clienteEditando ? "Editar Cliente" : "Nuevo Adquirente Frecuente" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleGuardar, style: { display: "flex", flexDirection: "column", gap: "0.85rem" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Razón Social o Nombre Completo *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "text",
                  required: true,
                  className: "campo-input",
                  placeholder: "Ej. Constructora Andina S.A.S.",
                  value: nombre,
                  onChange: (e) => setNombre(e.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "NIT o Cédula (sin dígito de verificación) *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "text",
                  required: true,
                  className: "campo-input",
                  placeholder: "Ej. 901234567",
                  value: nit,
                  onChange: (e) => setNit(e.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Correo para Facturación Electrónica *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "email",
                  required: true,
                  className: "campo-input",
                  placeholder: "facturacion@empresa.com",
                  value: correo,
                  onChange: (e) => setCorreo(e.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Teléfono Móvil o Fijo" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "tel",
                  className: "campo-input",
                  placeholder: "Ej. 3101234567",
                  value: telefono,
                  onChange: (e) => setTelefono(e.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Dirección Fiscal" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "text",
                  className: "campo-input",
                  placeholder: "Ej. Cra 7 # 72-10 Of 502",
                  value: direccion,
                  onChange: (e) => setDireccion(e.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Ciudad / Municipio" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "text",
                  className: "campo-input",
                  placeholder: "Bogotá, D.C.",
                  value: ciudad,
                  onChange: (e) => setCiudad(e.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: "0.75rem", marginTop: "1rem" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Boton, { variante: "secundario", anchoCompleto: true, onClick: () => setModalAbierto(false), children: "Cancelar" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Boton, { variante: "primario", anchoCompleto: true, type: "submit", icono: "check", children: clienteEditando ? "Guardar Cambios" : "Registrar" })
            ] })
          ] })
        ]
      }
    ) })
  ] });
};

export { ClientesScreen, ClientesScreen as default };
