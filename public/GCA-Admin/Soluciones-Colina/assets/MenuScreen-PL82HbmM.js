import { j as jsxRuntimeExports } from './vendor-react-core-B6tdP6qn.js';
import { o as obtenerPoliticasOperador, C as ColinaIcon } from './index-DO1yuhsr.js';
import './vendor-capacitor-C9T7ibi-.js';
import './vendor-firebase-TiAw4BvU.js';
import './vendor-crypto-hash-CSvHSFP4.js';
import './vendor-db-math-CC98ZUjk.js';

const MenuScreen = ({
  negocio,
  config,
  onVolver,
  onNavegar,
  onEditarPerfil,
  onToggleTextura,
  onToggleTema,
  esModoOscuro = false,
  onCerrarSesion
}) => {
  const titular = config.titularNombre || negocio.nombre || "Titular de Cuenta";
  const inicial = (titular).charAt(0).toUpperCase();
  const politicas = obtenerPoliticasOperador();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "menu-screen-root animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "menu-screen-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "menu-btn-icon",
          onClick: onVolver,
          "aria-label": "Volver a Inicio",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "volver", tam: 18 })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "menu-header-title font-serif", children: "Menú" }),
      onToggleTema ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "menu-btn-icon",
          onClick: onToggleTema,
          "aria-label": esModoOscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro",
          title: esModoOscuro ? "Modo Claro" : "Modo Oscuro",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: esModoOscuro ? "sol" : "luna", tam: 18 })
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { width: 38 } })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "menu-profile-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "menu-profile-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "menu-avatar-large", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: inicial }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "menu-profile-info", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "menu-profile-titular font-serif", children: titular }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "menu-profile-negocio", children: negocio.nombre }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "menu-profile-nit", children: [
            "NIT ",
            negocio.nit
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "menu-badges-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "menu-badge-ambiente", children: config.ambienteDIAN === "habilitacion" ? "HABILITACIÓN" : "PRODUCCIÓN" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "menu-badge-plan", children: config.planNombre || "LICENCIA ACTIVA" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "btn-editar-perfil-outline",
          onClick: onEditarPerfil,
          "aria-label": "Editar perfil y foto",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "editar", tam: 14 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Editar perfil" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "menu-section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "menu-section-heading", children: "FUNCIONES" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "menu-funciones-grid", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "funcion-card",
            onClick: () => onNavegar("nueva-factura"),
            "aria-label": "Nueva factura: Registra o emite una factura",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "funcion-icon-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "factura", tam: 20 }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "funcion-title", children: "Nueva factura" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "funcion-desc", children: "Registra o emite una factura" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "funcion-card",
            onClick: () => onNavegar("mis-facturas"),
            "aria-label": "Mis facturas: Busca, filtra y descarga",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "funcion-icon-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "resoluciones", tam: 20 }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "funcion-title", children: "Mis facturas" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "funcion-desc", children: "Busca, filtra y descarga" })
            ]
          }
        ),
        politicas.permitirImportarXml && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "funcion-card",
            onClick: () => onNavegar("importar-xml"),
            "aria-label": "Importar XML o ZIP: Carga facturas ya validadas",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "funcion-icon-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "subir", tam: 20 }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "funcion-title", children: "Importar XML o ZIP" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "funcion-desc", children: "Carga facturas ya validadas" })
            ]
          }
        ),
        politicas.permitirEscanearQr && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "funcion-card",
            onClick: () => onNavegar("escanear-qr"),
            "aria-label": "Escanear QR: Lee el QR de una factura",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "funcion-icon-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "escanear", tam: 20 }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "funcion-title", children: "Escanear QR" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "funcion-desc", children: "Lee el QR de una factura" })
            ]
          }
        ),
        politicas.permitirGestionarClientes && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "funcion-card",
            onClick: () => onNavegar("clientes"),
            "aria-label": "Clientes: Adquirentes frecuentes",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "funcion-icon-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "clientes", tam: 20 }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "funcion-title", children: "Clientes" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "funcion-desc", children: "Adquirentes frecuentes" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "funcion-card",
            onClick: () => onNavegar("productos"),
            "aria-label": "Productos y servicios: Catálogo con impuestos",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "funcion-icon-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "productos", tam: 20 }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "funcion-title", children: "Productos y servicios" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "funcion-desc", children: "Catálogo con impuestos" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "funcion-card",
            onClick: () => onNavegar("reportes"),
            "aria-label": "Reportes: Facturado por mes e IVA",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "funcion-icon-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "reportes", tam: 20 }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "funcion-title", children: "Reportes" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "funcion-desc", children: "Facturado por mes e IVA" })
            ]
          }
        ),
        politicas.permitirPaqueteContador && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "funcion-card",
            onClick: () => onNavegar("contador"),
            "aria-label": "Paquete del contador: ZIP y libro en Excel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "funcion-icon-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "contador", tam: 20 }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "funcion-title", children: "Paquete del contador" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "funcion-desc", children: "ZIP y libro en Excel" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "menu-section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "menu-section-heading", children: "CONFIGURACIÓN DE LA CUENTA" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "menu-config-list", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "config-item-row",
            onClick: () => onNavegar("conexiones-google"),
            "aria-label": "Ecosistema Google y Ficha Pública SEO: Drive, Sheets, Calendar, Search Console",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-item-left", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "config-icon-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "globo", tam: 18 }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-text-col", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-title", children: "Ecosistema Google & Ficha SEO" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "config-subtitle", children: [
                    "Drive, Sheets, Calendar, Search Console y /n/",
                    (negocio.nombre || "empresa").toLowerCase().replace(/[^a-z0-9]+/g, "-")
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-item-right", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-pill-badge gold", children: "GOOGLE" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "chevron-derecha", tam: 16, className: "config-chevron" })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "config-item-row",
            onClick: () => onNavegar("configuracion-pagos"),
            "aria-label": "Medios de Cobro POS y Pasarelas: Configura Wompi, Bold, Mercado Pago, Nequi",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-item-left", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "config-icon-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "escanear", tam: 18 }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-text-col", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-title", children: "Medios de Cobro POS & Pasarelas" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-subtitle", children: config.configuracionPagos?.pasarelaPrincipal && config.configuracionPagos.pasarelaPrincipal !== "ninguna" ? `Pasarela activa: ${config.configuracionPagos.pasarelaPrincipal.toUpperCase()}` : "Configurar Wompi, Bold, QR Nequi y tarjetas" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-item-right", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `config-pill-badge ${config.configuracionPagos?.pasarelaPrincipal && config.configuracionPagos.pasarelaPrincipal !== "ninguna" ? "gold" : ""}`, children: config.configuracionPagos?.pasarelaPrincipal?.toUpperCase() || "PAGOS" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "chevron-derecha", tam: 16, className: "config-chevron" })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "config-item-row",
            onClick: onEditarPerfil,
            "aria-label": "Perfil del negocio: NIT, régimen y responsabilidades fiscales",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-item-left", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "config-icon-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "perfil", tam: 18 }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-text-col", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-title", children: "Perfil del negocio" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-subtitle", children: "NIT, régimen y responsabilidades fiscales" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "config-item-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "chevron-derecha", tam: 16, className: "config-chevron" }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "config-item-row",
            onClick: () => onNavegar("resoluciones"),
            "aria-label": "Resoluciones y numeración: Prefijo, rango y vigencia",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-item-left", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "config-icon-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "resoluciones", tam: 18 }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-text-col", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-title", children: "Resoluciones y numeración" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-subtitle", children: "Prefijo, rango y vigencia" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "config-item-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "chevron-derecha", tam: 16, className: "config-chevron" }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "config-item-row",
            onClick: onToggleTextura,
            "aria-label": "Formato de factura: Alternar textura de papel arrugado",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-item-left", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "config-icon-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "factura", tam: 18 }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-text-col", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-title", children: "Formato de factura" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "config-subtitle", children: [
                    "Textura de papel: ",
                    config.texturaPapel ? "Activada" : "Desactivada",
                    " (toca para alternar)"
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-item-right", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-pill-badge", children: config.texturaPapel ? "Arrugado" : "Plano" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "chevron-derecha", tam: 16, className: "config-chevron" })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "config-item-row",
            onClick: () => onNavegar("contador-config"),
            "aria-label": "Correo del contador: Envío automático del paquete mensual",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-item-left", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "config-icon-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "correo", tam: 18 }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-text-col", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-title", children: "Correo del contador" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-subtitle", children: "Envío automático del paquete mensual" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "config-item-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "chevron-derecha", tam: 16, className: "config-chevron" }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "config-item-row",
            onClick: () => onNavegar("seguridad"),
            "aria-label": "Seguridad: PIN y huella dactilar",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-item-left", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "config-icon-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "seguridad", tam: 18 }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-text-col", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-title", children: "Seguridad" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-subtitle", children: "PIN y huella dactilar" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "config-item-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "chevron-derecha", tam: 16, className: "config-chevron" }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "config-item-row",
            onClick: () => onNavegar("notificaciones"),
            "aria-label": "Notificaciones: Alertas de resoluciones y validaciones",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-item-left", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "config-icon-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "notificaciones", tam: 18 }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-text-col", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-title", children: "Notificaciones" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-subtitle", children: "Alertas de resoluciones y estado DIAN" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "config-item-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "chevron-derecha", tam: 16, className: "config-chevron" }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "config-item-row",
            onClick: () => onNavegar("ayuda"),
            "aria-label": "Ayuda y soporte: Guías y contacto directo con Colina Studio",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-item-left", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "config-icon-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "info", tam: 18 }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "config-text-col", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-title", children: "Ayuda y soporte" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "config-subtitle", children: "Guías y contacto Colina Studio" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "config-item-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "chevron-derecha", tam: 16, className: "config-chevron" }) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "btn-cerrar-sesion-row",
          onClick: onCerrarSesion,
          "aria-label": "Cerrar sesión de la cuenta",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "salir", tam: 16 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Cerrar sesión en este dispositivo" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "menu-footer-actions", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "menu-version-text", children: "FACTURAS ELECTRÓNICAS v1.0 · Desarrollado por Colina Studio Colombia" }) })
    ] })
  ] });
};

export { MenuScreen, MenuScreen as default };
