import { r as reactExports, j as jsxRuntimeExports } from './vendor-react-core-B6tdP6qn.js';
import { C as ColinaIcon, B as Boton, c as guardarConfiguracion } from './index-DO1yuhsr.js';
import './vendor-capacitor-C9T7ibi-.js';
import './vendor-firebase-TiAw4BvU.js';
import './vendor-crypto-hash-CSvHSFP4.js';
import './vendor-db-math-CC98ZUjk.js';

const ConfiguracionPagosModal = ({
  config,
  onGuardar,
  onVolver
}) => {
  const cfgPagos = config.configuracionPagos || {
    pasarelaPrincipal: "wompi",
    efectivoHabilitado: true,
    datafonoHabilitado: true
  };
  const [pasarela, setPasarela] = reactExports.useState(
    cfgPagos.pasarelaPrincipal
  );
  const [wompiKey, setWompiKey] = reactExports.useState(cfgPagos.wompiPublicKey || "");
  const [boldLink, setBoldLink] = reactExports.useState(cfgPagos.boldLinkComercio || "");
  const [mpLink, setMpLink] = reactExports.useState(cfgPagos.mercadoPagoLink || "");
  const [nequi, setNequi] = reactExports.useState(cfgPagos.nequiNumero || "");
  const [daviplata, setDaviplata] = reactExports.useState(cfgPagos.daviplataNumero || "");
  const [llaveBreB, setLlaveBreB] = reactExports.useState(cfgPagos.llaveBreB || "");
  const [efectivo, setEfectivo] = reactExports.useState(cfgPagos.efectivoHabilitado ?? true);
  const [datafono, setDatafono] = reactExports.useState(cfgPagos.datafonoHabilitado ?? true);
  const [guardado, setGuardado] = reactExports.useState(false);
  const handleGuardar = async (e) => {
    e.preventDefault();
    const nuevaCfgPagos = {
      pasarelaPrincipal: pasarela,
      wompiPublicKey: wompiKey.trim(),
      boldLinkComercio: boldLink.trim(),
      mercadoPagoLink: mpLink.trim(),
      nequiNumero: nequi.trim(),
      daviplataNumero: daviplata.trim(),
      llaveBreB: llaveBreB.trim(),
      efectivoHabilitado: efectivo,
      datafonoHabilitado: datafono
    };
    const nuevaConfig = {
      ...config,
      configuracionPagos: nuevaCfgPagos
    };
    await guardarConfiguracion(nuevaConfig);
    onGuardar(nuevaConfig);
    setGuardado(true);
    setTimeout(() => {
      setGuardado(false);
      onVolver();
    }, 1200);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-screen-root animate-fade-in", style: { zIndex: 1050 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "modal-screen-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "menu-btn-icon", onClick: onVolver, "aria-label": "Volver", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "volver", tam: 18 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "modal-header-title font-serif", children: "Medios de Cobro POS" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { width: 36 } })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "0 1.25rem 2rem", flex: 1, overflowY: "auto" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { fontSize: "0.85rem", color: "var(--color-texto-sec)", marginTop: 0, marginBottom: "1.25rem" }, children: "Configura cómo tus clientes pueden pagar en tu establecimiento con cualquier entidad bancaria, tarjeta o billetera digital." }),
      guardado && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { background: "rgba(45, 122, 58, 0.1)", color: "var(--color-aceptada)", padding: "0.75rem", borderRadius: 8, marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 600 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "check", tam: 18 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Configuración de cobros guardada con éxito." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleGuardar, style: { display: "flex", flexDirection: "column", gap: "1.25rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Pasarela de Pagos Principal (Checkout Multibanco)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "0.5rem" }, children: [
            { id: "wompi", label: "Wompi (Bancolombia)", desc: "PSE, Tarjetas, Nequi" },
            { id: "bold", label: "Bold", desc: "Datáfono y links de pago" },
            { id: "mercadopago", label: "Mercado Pago", desc: "Tarjetas y PSE" },
            { id: "ninguna", label: "Sin Pasarela", desc: "Solo cuentas directas" }
          ].map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              onClick: () => setPasarela(opt.id),
              style: {
                padding: "0.85rem",
                borderRadius: 8,
                border: "1px solid",
                borderColor: pasarela === opt.id ? "var(--color-marca)" : "var(--color-linea)",
                background: pasarela === opt.id ? "rgba(31, 58, 43, 0.05)" : "#ffffff",
                cursor: "pointer"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontWeight: 700, fontSize: "0.875rem", color: pasarela === opt.id ? "var(--color-marca)" : "var(--color-tinta)" }, children: opt.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: "0.75rem", color: "var(--color-texto-sec)" }, children: opt.desc })
              ]
            },
            opt.id
          )) })
        ] }),
        pasarela === "wompi" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", style: { background: "#fcfbf7", padding: "1rem", borderRadius: 8, border: "1px solid var(--color-linea)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Llave Pública Wompi (Public Key)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              className: "campo-input",
              placeholder: "pub_prod_... o pub_test_...",
              value: wompiKey,
              onChange: (e) => setWompiKey(e.target.value)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.75rem", color: "var(--color-texto-sec)", marginTop: "0.3rem" }, children: "Solo ingresa la llave pública entregada en tu portal Wompi. Nunca compartas la privada." })
        ] }),
        pasarela === "bold" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", style: { background: "#fcfbf7", padding: "1rem", borderRadius: 8, border: "1px solid var(--color-linea)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Enlace de Pago de tu Comercio Bold" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "url",
              className: "campo-input",
              placeholder: "https://bold.co/tu-negocio",
              value: boldLink,
              onChange: (e) => setBoldLink(e.target.value)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.75rem", color: "var(--color-texto-sec)", marginTop: "0.3rem" }, children: "Tu link personalizado de cobro creado en el panel de tu comercio Bold." })
        ] }),
        pasarela === "mercadopago" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", style: { background: "#fcfbf7", padding: "1rem", borderRadius: 8, border: "1px solid var(--color-linea)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Link de Cobro Mercado Pago" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "url",
              className: "campo-input",
              placeholder: "https://mpago.li/...",
              value: mpLink,
              onChange: (e) => setMpLink(e.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { borderTop: "1px solid var(--color-linea)", paddingTop: "1.25rem" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { style: { fontSize: "0.9375rem", fontWeight: 700, margin: "0 0 0.85rem" }, children: "Transferencias Directas en Mostrador" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "0.85rem" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Celular Nequi" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "tel",
                  className: "campo-input",
                  placeholder: "3001234567",
                  value: nequi,
                  onChange: (e) => setNequi(e.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Celular Daviplata" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "tel",
                  className: "campo-input",
                  placeholder: "3001234567",
                  value: daviplata,
                  onChange: (e) => setDaviplata(e.target.value)
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", style: { marginTop: "0.85rem" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Llave Bre-B / Transfiya (Pagos interbancarios inmediatos)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "text",
                className: "campo-input",
                placeholder: "Ej. Celular, Cédula o Identificador de comercio",
                value: llaveBreB,
                onChange: (e) => setLlaveBreB(e.target.value)
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { borderTop: "1px solid var(--color-linea)", paddingTop: "1.25rem" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { style: { fontSize: "0.9375rem", fontWeight: 700, margin: "0 0 0.85rem" }, children: "Medios Físicos en Punto de Venta" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "0.75rem" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer", fontSize: "0.875rem" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: efectivo,
                  onChange: (e) => setEfectivo(e.target.checked)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Habilitar cobro en Efectivo con calculadora de cambio" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer", fontSize: "0.875rem" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: datafono,
                  onChange: (e) => setDatafono(e.target.checked)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Habilitar cobro con Datáfono físico (tarjetas débito/crédito)" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: "1rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Boton, { variante: "primario", anchoCompleto: true, type: "submit", icono: "check", children: "Guardar Configuración de Cobros" }) })
      ] })
    ] })
  ] });
};

export { ConfiguracionPagosModal, ConfiguracionPagosModal as default };
