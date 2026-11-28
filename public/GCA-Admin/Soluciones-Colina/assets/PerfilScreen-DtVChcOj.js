import { r as reactExports, j as jsxRuntimeExports } from './vendor-react-core-B6tdP6qn.js';
import { C as ColinaIcon, B as Boton, g as guardarPerfil, c as guardarConfiguracion } from './index-6sxDSVnL.js';
import './vendor-capacitor-C9T7ibi-.js';
import './vendor-firebase-TiAw4BvU.js';
import './vendor-crypto-hash-CSvHSFP4.js';
import './vendor-db-math-CC98ZUjk.js';

const PerfilScreen = ({
  perfil,
  config,
  pin,
  sal,
  onActualizarPerfil,
  onActualizarConfig,
  onCerrarSesion,
  onVolver
}) => {
  const [titular, setTitular] = reactExports.useState(config.titularNombre || perfil.nombre || "");
  const [razonSocial, setRazonSocial] = reactExports.useState(perfil.nombre || "");
  const [nit, setNit] = reactExports.useState(perfil.nit || "");
  const [dv, setDv] = reactExports.useState(perfil.dv || "1");
  const [regimen, setRegimen] = reactExports.useState(config.regimenTributario || "Responsable de IVA");
  const [correo, setCorreo] = reactExports.useState(perfil.correo || "");
  const [telefono, setTelefono] = reactExports.useState(perfil.telefono || "");
  const [ciudad, setCiudad] = reactExports.useState(perfil.ciudad || "Bogotá, D.C.");
  const [direccion, setDireccion] = reactExports.useState(perfil.direccion || "");
  const [fotoUrl, setFotoUrl] = reactExports.useState(config.fotoPerfilUrl || "");
  const [guardado, setGuardado] = reactExports.useState(false);
  const [cargando, setCargando] = reactExports.useState(false);
  const handleFotoChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result;
        setFotoUrl(base64);
      };
      reader.readAsDataURL(file);
    }
  };
  const handleGuardar = async (e) => {
    e.preventDefault();
    setCargando(true);
    try {
      const nuevoPerfil = {
        ...perfil,
        nombre: razonSocial.trim(),
        nit: nit.trim(),
        dv: dv.trim(),
        correo: correo.trim(),
        telefono: telefono.trim(),
        ciudad: ciudad.trim(),
        direccion: direccion.trim()
      };
      await guardarPerfil(nuevoPerfil, pin, sal);
      onActualizarPerfil(nuevoPerfil);
      const nuevaConfig = {
        ...config,
        titularNombre: titular.trim(),
        fotoPerfilUrl: fotoUrl,
        regimenTributario: regimen
      };
      await guardarConfiguracion(nuevaConfig);
      onActualizarConfig(nuevaConfig);
      setGuardado(true);
      setTimeout(() => setGuardado(false), 2500);
    } catch (err) {
      console.error("Error guardando perfil:", err);
    } finally {
      setCargando(false);
    }
  };
  const inicial = (titular || razonSocial || "N").charAt(0).toUpperCase();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-screen-root animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "modal-screen-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "menu-btn-icon", onClick: onVolver, "aria-label": "Volver", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "volver", tam: 18 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "modal-header-title font-serif", children: "Perfil del Negocio" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { width: 36 } })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "0 1.25rem 2.5rem", flex: 1, overflowY: "auto" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", margin: "0.5rem 0 1.5rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { position: "relative", width: 112, height: 112 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                width: 112,
                height: 112,
                borderRadius: "50%",
                background: "var(--color-marca)",
                color: "var(--color-acento-claro)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "2.5rem",
                fontFamily: "var(--font-serif)",
                fontWeight: 700,
                overflow: "hidden",
                border: "3px solid var(--color-dorado)",
                boxShadow: "var(--shadow-float)"
              },
              children: fotoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: fotoUrl, alt: "Avatar", style: { width: "100%", height: "100%", objectFit: "cover" } }) : inicial
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "label",
            {
              style: {
                position: "absolute",
                bottom: 0,
                right: 0,
                width: 36,
                height: 36,
                borderRadius: "50%",
                background: "var(--color-tarjeta)",
                border: "1.5px solid var(--color-dorado)",
                color: "var(--color-marca)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)"
              },
              "aria-label": "Cambiar foto de perfil",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "camara", tam: 18 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "file",
                    accept: "image/*",
                    onChange: handleFotoChange,
                    style: { display: "none" }
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.75rem", color: "var(--color-texto-sec)", marginTop: "0.65rem" }, children: "Toca la cámara para seleccionar o tomar una foto" })
      ] }),
      guardado && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { background: "rgba(45, 122, 58, 0.1)", color: "var(--color-aceptada)", padding: "0.75rem", borderRadius: 6, marginBottom: "1.25rem", display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 600 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "check", tam: 18 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Perfil y datos fiscales actualizados correctamente." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleGuardar, style: { display: "flex", flexDirection: "column", gap: "1rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Nombre del Titular / Administrador *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              required: true,
              className: "campo-input",
              value: titular,
              onChange: (e) => setTitular(e.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Razón Social del Negocio (Emisor DIAN) *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              required: true,
              className: "campo-input",
              value: razonSocial,
              onChange: (e) => setRazonSocial(e.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "3fr 1fr", gap: "0.75rem" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "NIT del Emisor *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "text",
                required: true,
                className: "campo-input font-mono",
                value: nit,
                onChange: (e) => setNit(e.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "DV *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "text",
                required: true,
                maxLength: 1,
                className: "campo-input font-mono",
                value: dv,
                onChange: (e) => setDv(e.target.value)
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Régimen Tributario DIAN *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              className: "campo-input",
              value: regimen,
              onChange: (e) => setRegimen(e.target.value),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Responsable de IVA", children: "Responsable de IVA (Común)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "No Responsable de IVA", children: "No Responsable de IVA (Simplificado)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Régimen Simple de Tributación", children: "Régimen Simple de Tributación (SIMPLE)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Gran Contribuyente", children: "Gran Contribuyente" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Correo Electrónico de Facturación *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "email",
              required: true,
              className: "campo-input",
              value: correo,
              onChange: (e) => setCorreo(e.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Teléfono Móvil o de Contacto" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "tel",
              className: "campo-input",
              value: telefono,
              onChange: (e) => setTelefono(e.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Dirección Fiscal Registrada" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              className: "campo-input",
              value: direccion,
              onChange: (e) => setDireccion(e.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Municipio / Ciudad (Colombia)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              className: "campo-input",
              value: ciudad,
              onChange: (e) => setCiudad(e.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginTop: "0.75rem", display: "flex", flexDirection: "column", gap: "0.75rem" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Boton, { variante: "primario", anchoCompleto: true, type: "submit", cargando, icono: "check", children: "Guardar Perfil Fiscal" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Boton,
            {
              variante: "peligro",
              anchoCompleto: true,
              icono: "salir",
              onClick: onCerrarSesion,
              children: "Cerrar Sesión en este Dispositivo"
            }
          )
        ] })
      ] })
    ] })
  ] });
};

export { PerfilScreen, PerfilScreen as default };
