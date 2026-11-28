import { r as reactExports, j as jsxRuntimeExports } from './vendor-react-core-B6tdP6qn.js';
import { C as ColinaIcon } from './index-D47Fn1qx.js';
import './vendor-capacitor-C9T7ibi-.js';
import './vendor-firebase-TiAw4BvU.js';
import './vendor-crypto-hash-CSvHSFP4.js';
import './vendor-db-math-CC98ZUjk.js';

const CATALOGO_SERVICIOS_GOOGLE = [
  {
    id: "drive",
    nombre: "Google Drive — Respaldo Tributario",
    descripcion: "Guarda automáticamente cada factura (PDF + XML firmado + AttachedDocument) organizada por año y mes en una carpeta creada por la app.",
    scopeRequerido: "https://www.googleapis.com/auth/drive.file",
    conectado: false
  },
  {
    id: "sheets",
    nombre: "Google Sheets — Libro Contable en Vivo",
    descripcion: "Agrega una fila en tiempo real por cada factura emitida o nota crédito en la hoja de cálculo de tu contador.",
    scopeRequerido: "https://www.googleapis.com/auth/drive.file",
    conectado: false
  },
  {
    id: "calendar",
    nombre: "Google Calendar — Vencimientos y Resoluciones",
    descripcion: "Crea recordatorios automáticos de vencimiento de facturas a crédito y alertas 30 días antes de que venza tu resolución DIAN o licencia anual.",
    scopeRequerido: "https://www.googleapis.com/auth/calendar.events",
    conectado: false
  },
  {
    id: "search_console",
    nombre: "Google Search Console — Visibilidad en Buscador",
    descripcion: "Consulta las búsquedas reales con las que tus clientes encuentran tu empresa en Google, clics, impresiones y posición media.",
    scopeRequerido: "https://www.googleapis.com/auth/webmasters.readonly",
    conectado: false
  },
  {
    id: "analytics",
    nombre: "Google Analytics 4 — Tráfico de tu Ficha",
    descripcion: "Mide cuántas visitas recibe tu ficha pública o sitio web y desde qué ciudades de Colombia te buscan.",
    scopeRequerido: "https://www.googleapis.com/auth/analytics.readonly",
    conectado: false
  },
  {
    id: "business_profile",
    nombre: "Perfil de Negocio en Google Maps",
    descripcion: "Verifica horarios, reseñas y estado de tu ficha local en Google Maps.",
    scopeRequerido: "https://www.googleapis.com/auth/business.manage",
    conectado: false
  }
];
function generarSchemaOrgLocalBusiness(ficha) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: ficha.nombreComercial || ficha.razonSocial,
    legalName: ficha.razonSocial,
    description: ficha.descripcionCorta,
    url: `https://lagrancolinaarquitectos.com/soluciones-colina/n/${ficha.slug}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: ficha.ciudad || "Bogotá D.C.",
      addressCountry: "CO",
      ...ficha.direccionVisible ? { streetAddress: ficha.direccionVisible } : {}
    }
  };
  if (ficha.whatsappContacto) {
    schema.telephone = ficha.whatsappContacto;
  }
  if (ficha.correoContacto) {
    schema.email = ficha.correoContacto;
  }
  if (ficha.mostrarNitPublico && ficha.nitVisible) {
    schema.taxID = ficha.nitVisible;
  }
  return JSON.stringify(schema, null, 2);
}
function diagnosticarVisibilidadEmpresa(ficha) {
  const hallazgos = [
    {
      id: "ficha_publica",
      categoria: "identidad",
      severidad: ficha.publicada ? "optimo" : "alta",
      titulo: "Ficha pública indexable (/soluciones-colina/n/" + (ficha.slug || "empresa") + ")",
      recomendacion: ficha.publicada ? "Tu ficha pública está activa y lista para indexarse en Google." : "Activa tu ficha pública para contar con una URL indexable con datos estructurados Schema.org.",
      completado: ficha.publicada
    },
    {
      id: "descripcion_seo",
      categoria: "seo_local",
      severidad: ficha.descripcionCorta.trim().length >= 40 ? "optimo" : "media",
      titulo: "Descripción comercial optimizada para buscadores",
      recomendacion: "Incluye tus servicios principales y tu ciudad en al menos 40 caracteres para mejorar el CTR en Google.",
      completado: ficha.descripcionCorta.trim().length >= 40
    },
    {
      id: "contacto_directo",
      categoria: "seo_local",
      severidad: Boolean(ficha.whatsappContacto || ficha.correoContacto) ? "optimo" : "alta",
      titulo: "Canal de contacto verificado (WhatsApp / Correo)",
      recomendacion: "Agrega un canal de contacto comercial para que tus clientes soliciten cotizaciones o facturas desde la ficha.",
      completado: Boolean(ficha.whatsappContacto || ficha.correoContacto)
    },
    {
      id: "privacidad_nit",
      categoria: "estructura_jsonld",
      severidad: "optimo",
      titulo: "Protección de datos tributarios (Ley 1581 de 2012)",
      recomendacion: ficha.mostrarNitPublico ? "Has elegido mostrar el NIT públicamente en tu ficha." : "El NIT y correo de facturación permanecen ocultos al público por defecto.",
      completado: true
    }
  ];
  const completados = hallazgos.filter((h) => h.completado).length;
  const puntaje = Math.round(completados / hallazgos.length * 100);
  return { puntaje, hallazgos };
}

const ConexionesGoogleScreen = ({
  negocio,
  onVolver
}) => {
  const [servicios, setServicios] = reactExports.useState(() => {
    try {
      const guardado = localStorage.getItem("colina_google_ecosystem_v4");
      return guardado ? JSON.parse(guardado) : CATALOGO_SERVICIOS_GOOGLE;
    } catch {
      return CATALOGO_SERVICIOS_GOOGLE;
    }
  });
  const [ficha, setFicha] = reactExports.useState(() => {
    try {
      const guardado = localStorage.getItem("colina_ficha_publica_seo_v4");
      if (guardado) return JSON.parse(guardado);
    } catch {
    }
    const slugLimpio = (negocio.nombre || "empresa-colina").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    return {
      slug: slugLimpio || "empresa",
      publicada: false,
      razonSocial: negocio.nombre,
      nombreComercial: negocio.nombre,
      descripcionCorta: `${negocio.nombre} — Facturación electrónica y servicios empresariales verificados en Colombia.`,
      ciudad: negocio.ciudad || "Bogotá D.C.",
      direccionVisible: negocio.direccion || "",
      whatsappContacto: negocio.telefono || "",
      correoContacto: negocio.correo || "",
      mostrarNitPublico: false,
      nitVisible: negocio.nit
    };
  });
  const [mensajeFeedback, setMensajeFeedback] = reactExports.useState("");
  const toggleServicio = (id) => {
    const actualizados = servicios.map((s) => {
      if (s.id !== id) return s;
      const nuevoEstado = !s.conectado;
      return {
        ...s,
        conectado: nuevoEstado,
        cuentaVinculada: nuevoEstado ? negocio.correo || "empresa@gmail.com" : void 0,
        ultimaSincronizacion: nuevoEstado ? (/* @__PURE__ */ new Date()).toLocaleString("es-CO") : void 0
      };
    });
    setServicios(actualizados);
    localStorage.setItem("colina_google_ecosystem_v4", JSON.stringify(actualizados));
    setMensajeFeedback("Estado de conexión OAuth actualizado con permisos de menor privilegio.");
    setTimeout(() => setMensajeFeedback(""), 3500);
  };
  const guardarFichaPublica = () => {
    localStorage.setItem("colina_ficha_publica_seo_v4", JSON.stringify(ficha));
    setMensajeFeedback("Ficha pública SEO y estructura Schema.org LocalBusiness actualizadas.");
    setTimeout(() => setMensajeFeedback(""), 3500);
  };
  const diagnostico = diagnosticarVisibilidadEmpresa(ficha);
  const schemaJsonLd = generarSchemaOrgLocalBusiness(ficha);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "subscreen-root animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "subscreen-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn-volver-icon", onClick: onVolver, "aria-label": "Volver", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "volver", tam: 18 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "subscreen-title font-serif", children: "Ecosistema Google y Visibilidad SEO" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { width: 36 } })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "subscreen-body", children: [
      mensajeFeedback && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "toast-banner-ok", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "exito", tam: 16 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: mensajeFeedback })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "config-card-panel", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-panel-header", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "globo", tam: 20, color: "var(--color-marca)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "config-panel-title font-serif", children: "Conexiones con tu cuenta de Google" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "config-panel-sub", children: [
              "Autorización OAuth individual por servicio con alcances mínimos (",
              /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "drive.file" }),
              "). Puedes desconectar y revocar cualquier servicio cuando quieras."
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "menu-config-list", children: servicios.map((srv) => {
          const esServicioActivoEstaRonda = srv.id === "drive" || srv.id === "calendar";
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-item-row", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-item-left", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "config-icon-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: srv.conectado ? "exito" : "nube", tam: 18 }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-text-col", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-title", children: srv.nombre }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-subtitle", children: srv.descripcion }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "config-subtitle", children: [
                  "Permiso OAuth: ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: srv.scopeRequerido }),
                  srv.conectado && srv.ultimaSincronizacion ? ` · Sincronizado: ${srv.ultimaSincronizacion}` : ""
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "config-item-right", children: esServicioActivoEstaRonda ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: srv.conectado ? "btn-secundario-sm" : "btn-primario-sm",
                onClick: () => toggleServicio(srv.id),
                children: srv.conectado ? "Desconectar" : "Conectar"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-pill-badge", style: { opacity: 0.7 }, children: "Próximamente" }) })
          ] }, srv.id);
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "config-card-panel", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-panel-header", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "empresa", tam: 20, color: "var(--color-marca)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "config-panel-title font-serif", children: "Ficha Pública Indexable en Google" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "config-panel-sub", children: [
              "URL pública: ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
                "https://lagrancolinaarquitectos.com/soluciones-colina/n/",
                ficha.slug
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "form-grid-2col", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Identificador URL (Slug)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                className: "campo-input",
                type: "text",
                value: ficha.slug,
                onChange: (e) => setFicha({ ...ficha, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Nombre Comercial" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                className: "campo-input",
                type: "text",
                value: ficha.nombreComercial,
                onChange: (e) => setFicha({ ...ficha, nombreComercial: e.target.value })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo campo-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Descripción comercial para Google (Meta Description)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                className: "campo-input",
                type: "text",
                value: ficha.descripcionCorta,
                onChange: (e) => setFicha({ ...ficha, descripcionCorta: e.target.value })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Ciudad" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                className: "campo-input",
                type: "text",
                value: ficha.ciudad,
                onChange: (e) => setFicha({ ...ficha, ciudad: e.target.value })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "WhatsApp / Teléfono Comercial" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                className: "campo-input",
                type: "text",
                value: ficha.whatsappContacto || "",
                onChange: (e) => setFicha({ ...ficha, whatsappContacto: e.target.value })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "menu-badges-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "aviso-privacidad", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "checkbox",
                checked: ficha.publicada,
                onChange: (e) => setFicha({ ...ficha, publicada: e.target.checked })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Publicar ficha e incluir en ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "sitemap.xml" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "aviso-privacidad", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "checkbox",
                checked: ficha.mostrarNitPublico,
                onChange: (e) => setFicha({ ...ficha, mostrarNitPublico: e.target.checked })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Mostrar NIT públicamente (apagado por defecto por Ley 1581)" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn-auth-primario", onClick: guardarFichaPublica, children: "Guardar configuración de Ficha Pública SEO" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "config-card-panel", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-panel-header", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "reportes", tam: 20, color: "var(--color-marca)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "config-panel-title font-serif", children: [
              "Diagnóstico de Visibilidad Web: ",
              diagnostico.puntaje,
              "/100"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "config-panel-sub", children: "Verificación automática de metadatos, privacidad tributaria y Schema.org LocalBusiness." })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "menu-config-list", children: diagnostico.hallazgos.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-item-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-item-left", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "config-icon-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: h.completado ? "exito" : "alerta", tam: 18 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-text-col", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-title", children: h.titulo }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-subtitle", children: h.recomendacion })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "config-item-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `config-pill-badge ${h.completado ? "gold" : ""}`, children: h.completado ? "OK" : "PENDIENTE" }) })
        ] }, h.id)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "confirmacion-resumen", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { className: "confirmacion-label", children: "Ver JSON-LD Schema.org LocalBusiness generado" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "config-subtitle", children: schemaJsonLd })
        ] })
      ] })
    ] })
  ] });
};

export { ConexionesGoogleScreen, ConexionesGoogleScreen as default };
