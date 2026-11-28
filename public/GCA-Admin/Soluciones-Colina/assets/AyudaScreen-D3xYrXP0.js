import { r as reactExports, j as jsxRuntimeExports } from './vendor-react-core-B6tdP6qn.js';
import { a as assetUrl, C as ColinaIcon, B as Boton } from './index-D47Fn1qx.js';
import './vendor-capacitor-C9T7ibi-.js';
import './vendor-firebase-TiAw4BvU.js';
import './vendor-crypto-hash-CSvHSFP4.js';
import './vendor-db-math-CC98ZUjk.js';

const LogoConParticulas = ({
  tamano = 120,
  mostrarTexto = false,
  subtitulo = "Colina Studio",
  animacionActiva = true,
  className = ""
}) => {
  const canvasRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!animacionActiva) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;
    const dpr = window.devicePixelRatio || 1;
    const width = tamano * 1.5;
    const height = tamano * 1.5;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
    const centroX = width / 2;
    const centroY = height / 2;
    const cantidadParticulas = 24;
    const particulas = [];
    for (let i = 0; i < cantidadParticulas; i++) {
      const radioOrbita = tamano * 0.35 + Math.random() * (tamano * 0.35);
      const angulo = Math.random() * Math.PI * 2;
      particulas.push({
        x: centroX + Math.cos(angulo) * radioOrbita,
        y: centroY + Math.sin(angulo) * radioOrbita,
        radio: 1 + Math.random() * 2,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -0.2 - Math.random() * 0.4,
        // Ascendentes
        alfa: 0.2 + Math.random() * 0.7,
        alfaDelta: Math.random() * 0.015 + 5e-3,
        angulo,
        radioOrbita,
        velocidadOrbita: (Math.random() * 0.015 + 5e-3) * (Math.random() > 0.5 ? 1 : -1)
      });
    }
    let animId;
    const animar = () => {
      ctx.clearRect(0, 0, width, height);
      const degradadoHalo = ctx.createRadialGradient(
        centroX,
        centroY,
        tamano * 0.15,
        centroX,
        centroY,
        tamano * 0.65
      );
      degradadoHalo.addColorStop(0, "rgba(232, 200, 114, 0.16)");
      degradadoHalo.addColorStop(0.5, "rgba(232, 200, 114, 0.06)");
      degradadoHalo.addColorStop(1, "rgba(232, 200, 114, 0)");
      ctx.fillStyle = degradadoHalo;
      ctx.beginPath();
      ctx.arc(centroX, centroY, tamano * 0.65, 0, Math.PI * 2);
      ctx.fill();
      particulas.forEach((p) => {
        p.angulo += p.velocidadOrbita;
        p.y += p.vy;
        p.x = centroX + Math.cos(p.angulo) * p.radioOrbita + p.vx;
        p.alfa += p.alfaDelta;
        if (p.alfa > 0.95 || p.alfa < 0.15) {
          p.alfaDelta = -p.alfaDelta;
        }
        if (p.y < centroY - tamano * 0.7) {
          p.y = centroY + tamano * 0.45 + Math.random() * 10;
          p.angulo = Math.random() * Math.PI * 2;
        }
        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radio, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 200, 114, ${Math.max(0, Math.min(1, p.alfa))})`;
        ctx.shadowColor = "#e8c872";
        ctx.shadowBlur = p.radio * 3;
        ctx.fill();
        if (p.radio > 2 && p.alfa > 0.6) {
          ctx.strokeStyle = `rgba(255, 245, 215, ${p.alfa * 0.7})`;
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(p.x - p.radio * 2, p.y);
          ctx.lineTo(p.x + p.radio * 2, p.y);
          ctx.moveTo(p.x, p.y - p.radio * 2);
          ctx.lineTo(p.x, p.y + p.radio * 2);
          ctx.stroke();
        }
        ctx.restore();
      });
      animId = requestAnimationFrame(animar);
    };
    animar();
    return () => {
      cancelAnimationFrame(animId);
    };
  }, [tamano, animacionActiva]);
  const paddingExtra = tamano * 0.25;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `logo-particulas-contenedor ${className}`,
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              position: "relative",
              width: tamano,
              height: tamano,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            },
            children: [
              animacionActiva && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "canvas",
                {
                  ref: canvasRef,
                  style: {
                    position: "absolute",
                    top: -paddingExtra,
                    left: -paddingExtra,
                    width: tamano * 1.5,
                    height: tamano * 1.5,
                    pointerEvents: "none",
                    zIndex: 1
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: assetUrl("logo.png"),
                  alt: "FACTURAS ELECTRONICAS — Oso de Anteojos Andino",
                  style: {
                    width: tamano,
                    height: tamano,
                    objectFit: "contain",
                    position: "relative",
                    zIndex: 2,
                    filter: "drop-shadow(0 4px 12px rgba(31, 58, 43, 0.2))"
                  }
                }
              )
            ]
          }
        ),
        mostrarTexto && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { textAlign: "center", marginTop: "0.75rem", position: "relative", zIndex: 2 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "font-serif",
              style: {
                fontSize: `${Math.max(1, tamano * 0.16)}rem`,
                fontWeight: 700,
                color: "var(--color-marca)",
                margin: 0,
                letterSpacing: "0.02em"
              },
              children: "Facturas Electrónicas"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              style: {
                fontSize: `${Math.max(0.75, tamano * 0.09)}rem`,
                color: "var(--color-acento-texto)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                fontWeight: 600
              },
              children: subtitulo
            }
          )
        ] })
      ]
    }
  );
};

const AyudaScreen = ({ onVolver }) => {
  const preguntasFrecuentes = [
    {
      q: "¿Cómo funciona la validación ante la DIAN?",
      a: "Cada factura electrónica emitida se firma con tu Certificado Digital y se transmite conforme al Anexo Técnico 1.9 DIAN. Al ser validada, recibe un CUFE (Código Único de Factura Electrónica) y su código QR apunta al catálogo nacional oficial (catalogo-vpfe.dian.gov.co)."
    },
    {
      q: "¿Puedo exportar el libro de ventas para mi contador?",
      a: 'Sí. En la sección "Paquete del Contador" puedes descargar en un clic el libro completo en Excel/CSV con los subtotales, IVA discriminado y CUFE cuadrados al peso.'
    },
    {
      q: "¿Qué es el modo de textura de papel arrugado?",
      a: "Es una representación gráfica artesanal inspirada en recibos térmicos reales, calculada 100% por código vectorial (CSS y filtro SVG). Puedes alternarla por el modo plano en cualquier momento desde el menú."
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-screen-root animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "modal-screen-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "menu-btn-icon", onClick: onVolver, "aria-label": "Volver", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "volver", tam: 18 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "modal-header-title font-serif", children: "Ayuda y Soporte" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { width: 36 } })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "0 1.25rem 2.5rem", flex: 1, overflowY: "auto" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", margin: "1rem 0 2rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LogoConParticulas, { tamano: 100, mostrarTexto: true, subtitulo: "Colina Studio · Colombia" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.8125rem", color: "var(--color-texto-sec)", marginTop: "0.5rem" }, children: "Versión 1.0.0 (Build 2026.11)" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          style: {
            background: "var(--color-tarjeta)",
            border: "1px solid var(--color-linea)",
            borderRadius: "var(--radius-md)",
            padding: "1.25rem",
            marginBottom: "1.5rem",
            textAlign: "center"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif", style: { fontSize: "1.15rem", margin: "0 0 0.5rem", color: "var(--color-marca)" }, children: "¿Necesitas soporte con tu facturación?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { fontSize: "0.8125rem", color: "var(--color-texto-sec)", margin: "0 0 1rem", lineHeight: "1.45" }, children: "Nuestro equipo de ingenieros y especialistas DIAN de Colina Studio está disponible para orientarte en la configuración de resoluciones y certificados." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Boton,
              {
                variante: "primario",
                icono: "correo",
                anchoCompleto: true,
                onClick: () => window.open("mailto:soporte@solucionescolina.co?subject=Soporte%20Facturas%20Electronicas", "_blank"),
                children: "Contactar a Colina Studio"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif", style: { fontSize: "1.15rem", margin: "0 0 0.75rem", color: "var(--color-marca)" }, children: "Preguntas Frecuentes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexDirection: "column", gap: "0.75rem" }, children: preguntasFrecuentes.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          style: {
            background: "var(--color-tarjeta)",
            border: "1px solid var(--color-linea)",
            borderRadius: "var(--radius-md)",
            padding: "1rem"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-serif", style: { fontSize: "0.95rem", margin: "0 0 0.35rem", color: "var(--color-marca)" }, children: item.q }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { fontSize: "0.8125rem", color: "var(--color-texto-sec)", margin: 0, lineHeight: "1.4" }, children: item.a })
          ]
        },
        idx
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { textAlign: "center", fontSize: "0.75rem", color: "var(--color-texto-sec)", marginTop: "2rem" }, children: "FACTURAS ELECTRÓNICAS © 2026 Colina Studio. Todos los derechos reservados." })
    ] })
  ] });
};

export { AyudaScreen, AyudaScreen as default };
