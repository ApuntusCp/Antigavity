import { r as reactExports, j as jsxRuntimeExports } from './vendor-react-core-B6tdP6qn.js';
import { C as ColinaIcon, B as Boton, b as CONFIG_DEFAULT, h as hoyBogota, d as cargarConfiguracion, e as cargarClientesFrecuentes, i as cargarResoluciones, n as navegador, j as asignarSiguienteConsecutivo, k as agregarFactura, l as obtenerPartesFechaBogota } from './index-D47Fn1qx.js';
import { t as transicionarEstado, e as emitirFacturaHub } from './facturacionHub-9JjCBUOP.js';
import { D as Dexie, a as Decimal } from './vendor-db-math-CC98ZUjk.js';
import { Q as QRCode } from './vendor-qrcode-BnZAOzXg.js';
import './vendor-capacitor-C9T7ibi-.js';
import './vendor-firebase-TiAw4BvU.js';
import './vendor-crypto-hash-CSvHSFP4.js';

class SolucionesColinaDB extends Dexie {
  facturas;
  outbox;
  constructor() {
    super("SolucionesColinaDB");
    this.version(1).stores({
      facturas: "id, empresaId, numeroFactura, estado, fecha, emisorNIT, clienteNIT",
      outbox: "id, empresaId, facturaId, numeroFactura, idempotencyKey, proximoIntento, estadoEnvio"
    });
  }
}
const localDB = new SolucionesColinaDB();

function calcularTiempoBackoff(intento, opciones = {}) {
  const base = Math.max(100, opciones.baseMs ?? 1e3);
  const maximo = Math.max(base, opciones.maxMs ?? 6e4);
  const factor = Math.max(1.5, opciones.factor ?? 2);
  const aplicarJitter = opciones.jitter ?? true;
  const intentoSeguro = Math.min(Math.max(0, intento), 10);
  const exponencial = base * Math.pow(factor, intentoSeguro);
  const truncado = Math.min(exponencial, maximo);
  if (!aplicarJitter) {
    return Math.round(truncado);
  }
  const minimoConJitter = base * 0.5;
  const jitterVal = minimoConJitter + Math.random() * (truncado - minimoConJitter);
  return Math.round(jitterVal);
}

class ConnectivityService {
  listeners = /* @__PURE__ */ new Set();
  _isOnline = typeof navigator !== "undefined" && typeof navigator.onLine === "boolean" ? navigator.onLine : true;
  constructor() {
    if (typeof window !== "undefined") {
      window.addEventListener("online", () => this.handleStatusChange(true));
      window.addEventListener("offline", () => this.handleStatusChange(false));
    }
  }
  get isOnline() {
    return this._isOnline;
  }
  setOnline(online) {
    this.handleStatusChange(online);
  }
  suscribir(listener) {
    this.listeners.add(listener);
    listener(this._isOnline);
    return () => {
      this.listeners.delete(listener);
    };
  }
  handleStatusChange(online) {
    this._isOnline = online;
    this.listeners.forEach((fn) => fn(online));
  }
  /**
   * Verifica conectividad real realizando una petición rápida
   */
  async verificarConectividadReal(urlPing = "/favicon.ico") {
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      this.handleStatusChange(false);
      return false;
    }
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3e3);
      await fetch(`${urlPing}?_t=${Date.now()}`, {
        method: "HEAD",
        cache: "no-store",
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      this.handleStatusChange(true);
      return true;
    } catch {
      this.handleStatusChange(false);
      return false;
    }
  }
}
const connectivityService = new ConnectivityService();

class OutboxEngine {
  procesando = false;
  constructor() {
    if (typeof window !== "undefined") {
      connectivityService.suscribir((online) => {
        if (online) {
          this.procesarOutbox().catch((err) => {
            console.warn("[OutboxEngine] Error al sincronizar tras reconexión:", err);
          });
        }
      });
    }
  }
  /**
   * Encola una factura en estado PENDIENTE para su emisión asíncrona
   */
  async encolarFactura(factura, empresaId) {
    const facturaPendiente = {
      ...factura,
      estado: "pendiente",
      cufe: void 0
      // CERO CUFE provisional falso
    };
    await localDB.facturas.put(facturaPendiente);
    const idempotencyKey = `${empresaId}-${factura.id}-${factura.numeroFactura}`;
    const item = {
      id: crypto.randomUUID(),
      empresaId,
      facturaId: factura.id,
      numeroFactura: factura.numeroFactura,
      idempotencyKey,
      payloadJson: JSON.stringify(facturaPendiente),
      intentos: 0,
      creadoEn: (/* @__PURE__ */ new Date()).toISOString(),
      proximoIntento: Date.now(),
      estadoEnvio: "pendiente"
    };
    await localDB.outbox.put(item);
    return item;
  }
  /**
   * Procesa los elementos pendientes en la cola outbox
   */
  async procesarOutbox(emisorOverride) {
    if (this.procesando) {
      return { procesadas: 0, exitosas: 0, fallidas: 0 };
    }
    if (!connectivityService.isOnline) {
      return { procesadas: 0, exitosas: 0, fallidas: 0 };
    }
    this.procesando = true;
    let procesadas = 0;
    let exitosas = 0;
    let fallidas = 0;
    try {
      const ahora = Date.now();
      const pendientes = await localDB.outbox.filter((item) => item.proximoIntento <= ahora && item.estadoEnvio !== "en_proceso").toArray();
      for (const item of pendientes) {
        procesadas++;
        await localDB.outbox.update(item.id, { estadoEnvio: "en_proceso" });
        try {
          const factura = await localDB.facturas.get(item.facturaId);
          if (!factura) {
            await localDB.outbox.delete(item.id);
            continue;
          }
          const transEnviada = transicionarEstado(factura.estado, "enviada");
          if (transEnviada.esValida) {
            factura.estado = transEnviada.nuevoEstado;
            await localDB.facturas.put(factura);
          }
          const resultado = emisorOverride ? await emisorOverride(factura) : await this.emisorPorDefecto(factura);
          if (resultado.exito && resultado.cufe && resultado.cufe.length >= 64) {
            const transAceptada = transicionarEstado(factura.estado, "aceptada", {
              cufe: resultado.cufe,
              fechaValidacionDIAN: (/* @__PURE__ */ new Date()).toISOString()
            });
            const facturaAceptada = {
              ...factura,
              estado: transAceptada.nuevoEstado,
              cufe: resultado.cufe,
              fechaValidacionDIAN: (/* @__PURE__ */ new Date()).toISOString()
            };
            await localDB.facturas.put(facturaAceptada);
            await localDB.outbox.delete(item.id);
            exitosas++;
          } else if (resultado.esRechazoDefinitivo) {
            const transRechazada = transicionarEstado(factura.estado, "rechazada", {
              motivoRechazo: resultado.error
            });
            const facturaRechazada = {
              ...factura,
              estado: transRechazada.nuevoEstado
            };
            await localDB.facturas.put(facturaRechazada);
            await localDB.outbox.delete(item.id);
            fallidas++;
          } else {
            const transError = transicionarEstado(factura.estado, "error");
            if (transError.esValida) {
              factura.estado = transError.nuevoEstado;
              await localDB.facturas.put(factura);
            }
            const nuevosIntentos = item.intentos + 1;
            const esperaMs = calcularTiempoBackoff(nuevosIntentos);
            await localDB.outbox.update(item.id, {
              intentos: nuevosIntentos,
              proximoIntento: Date.now() + esperaMs,
              estadoEnvio: "fallido_temporal",
              ultimoError: resultado.error || "Fallo de conexión o tiempo de espera agotado"
            });
            fallidas++;
          }
        } catch (err) {
          const nuevosIntentos = item.intentos + 1;
          const esperaMs = calcularTiempoBackoff(nuevosIntentos);
          await localDB.outbox.update(item.id, {
            intentos: nuevosIntentos,
            proximoIntento: Date.now() + esperaMs,
            estadoEnvio: "fallido_temporal",
            ultimoError: err?.message || "Error inesperado en emisión"
          });
          fallidas++;
        }
      }
    } finally {
      this.procesando = false;
    }
    return { procesadas, exitosas, fallidas };
  }
  /**
   * Emisor estándar conectado al Hub de Facturación
   */
  async emisorPorDefecto(factura) {
    if (!connectivityService.isOnline) {
      return { exito: false, error: "Dispositivo sin conexión a internet" };
    }
    return {
      exito: false,
      error: "Requiere backend o conector habilitado configurado"
    };
  }
}
const outboxEngine = new OutboxEngine();

function calcularDevuelta(totalPagar, montoEntregado) {
  const total = new Decimal(totalPagar);
  const entregado = new Decimal(montoEntregado);
  if (entregado.lessThan(total)) {
    const faltante = total.minus(entregado).toNumber();
    return { devuelta: 0, esSuficiente: 0, faltante };
  }
  const devuelta = entregado.minus(total).toNumber();
  return { devuelta, esSuficiente: 1, faltante: 0 };
}
function generarEnlacePago(cfg, monto, referencia, concepto) {
  const montoEntero = Math.round(monto);
  if (cfg.pasarelaPrincipal === "wompi" && cfg.wompiPublicKey) {
    const url = `https://checkout.wompi.co/p/?public-key=${encodeURIComponent(cfg.wompiPublicKey)}&currency=COP&amount-in-cents=${montoEntero * 100}&reference=${encodeURIComponent(referencia)}`;
    return {
      url,
      qrData: url,
      proveedor: "Wompi (Bancolombia, PSE, Tarjetas, Nequi)"
    };
  }
  if (cfg.pasarelaPrincipal === "bold" && cfg.boldLinkComercio) {
    const urlBase = cfg.boldLinkComercio.trim().replace(/\/+$/, "");
    const url = `${urlBase}?amount=${montoEntero}&reference=${encodeURIComponent(referencia)}`;
    return {
      url,
      qrData: url,
      proveedor: "Bold (Tarjetas, PSE, Nequi, Daviplata)"
    };
  }
  if (cfg.pasarelaPrincipal === "mercadopago" && cfg.mercadoPagoLink) {
    const url = `${cfg.mercadoPagoLink}?unit_price=${montoEntero}&external_reference=${encodeURIComponent(referencia)}`;
    return {
      url,
      qrData: url,
      proveedor: "Mercado Pago (PSE, Tarjetas, Efecty)"
    };
  }
  if (cfg.nequiNumero) {
    const num = cfg.nequiNumero.replace(/\D/g, "");
    const url = `https://recarga.nequi.com.co/bdigitalfe/login.jsp?phone=${num}`;
    return {
      url,
      qrData: `nequi://transfer?phone=${num}&amount=${montoEntero}&msg=${encodeURIComponent(referencia)}`,
      proveedor: `Nequi (${num})`
    };
  }
  if (cfg.daviplataNumero) {
    const num = cfg.daviplataNumero.replace(/\D/g, "");
    return {
      url: `tel:${num}`,
      qrData: `daviplata://pago?numero=${num}&valor=${montoEntero}&ref=${encodeURIComponent(referencia)}`,
      proveedor: `Daviplata (${num})`
    };
  }
  const urlFallback = `https://lagrancolinaarquitectos.com/soluciones-colina/pagar?ref=${encodeURIComponent(referencia)}&monto=${montoEntero}`;
  return {
    url: urlFallback,
    qrData: `COBRO-COLINA|REF=${referencia}|MONTO=${montoEntero}|CONCEPTO=${concepto}`,
    proveedor: "Terminal POS Colina"
  };
}
function generarMensajeCobroWhatsApp(telefono, nombreCliente, monto, referencia, enlacePagoUrl, nombreComercio) {
  const telLimpio = telefono.replace(/\D/g, "");
  const telFormateado = telLimpio.startsWith("57") ? telLimpio : `57${telLimpio}`;
  const montoFormat = `$${monto.toLocaleString("es-CO")}`;
  const texto = `Hola ${nombreCliente || "estimado cliente"}, en *${nombreComercio}* tu cuenta por ${montoFormat} está lista.

Puedes pagar de forma segura con cualquier banco o tarjeta en este enlace:
${enlacePagoUrl}

Referencia: ${referencia}
Una vez confirmado el pago, recibirás tu factura electrónica de inmediato. ¡Gracias!`;
  return `https://wa.me/${telFormateado}?text=${encodeURIComponent(texto)}`;
}

const TerminalCobroModal = ({
  factura,
  config,
  onCerrar,
  onConfirmarPagoYEmitir
}) => {
  const [tabActiva, setTabActiva] = reactExports.useState("qr_multibanco");
  const [cargando, setCargando] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const [qrDataUrl, setQrDataUrl] = reactExports.useState("");
  const cfgPagos = config.configuracionPagos || {
    pasarelaPrincipal: "wompi"};
  const [efectivoEntregado, setEfectivoEntregado] = reactExports.useState(factura.total);
  const calcDevuelta = calcularDevuelta(factura.total, efectivoEntregado);
  const [codigoAutorizacion, setCodigoAutorizacion] = reactExports.useState("");
  const [tipoTarjeta, setTipoTarjeta] = reactExports.useState("Débito");
  const [telefonoCliente, setTelefonoCliente] = reactExports.useState("");
  const enlace = generarEnlacePago(
    cfgPagos,
    factura.total,
    factura.numeroFactura,
    `Factura ${factura.numeroFactura} - ${factura.emisorNombre}`
  );
  reactExports.useEffect(() => {
    QRCode.toDataURL(enlace.qrData, {
      width: 260,
      margin: 2,
      color: { dark: "#1f3a2b", light: "#ffffff" }
    }).then((url) => setQrDataUrl(url)).catch((err) => console.warn("Error al generar QR de cobro:", err));
  }, [enlace.qrData]);
  const formatCOP = (val) => val.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
  const handleConfirmarCobro = async (metodo, extra) => {
    setCargando(true);
    setError("");
    try {
      const detalle = {
        metodo,
        montoTotal: factura.total,
        referenciaTransaccion: `${factura.numeroFactura}-${Date.now().toString().slice(-6)}`,
        estado: "aprobado",
        fechaPago: (/* @__PURE__ */ new Date()).toISOString(),
        ...extra
      };
      await onConfirmarPagoYEmitir(detalle);
    } catch (err) {
      setError(err?.message || "Error al procesar el cobro y emitir ante la DIAN");
      setCargando(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-screen-root animate-fade-in", style: { zIndex: 1100 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "modal-screen-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "menu-btn-icon", onClick: onCerrar, "aria-label": "Cerrar", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "volver", tam: 18 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "modal-header-title font-serif", children: "Terminal de Cobro POS" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { width: 36 } })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "0 1.25rem 2rem", flex: 1, overflowY: "auto" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          style: {
            background: "linear-gradient(135deg, #1f3a2b 0%, #2d5a3f 100%)",
            color: "#ffffff",
            borderRadius: "var(--radius-lg)",
            padding: "1.25rem",
            textAlign: "center",
            marginBottom: "1.25rem",
            boxShadow: "0 4px 14px rgba(31, 58, 43, 0.2)"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontSize: "0.8125rem", opacity: 0.85, letterSpacing: "0.05em", textTransform: "uppercase" }, children: [
              "Total a Cobrar · ",
              factura.numeroFactura
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: "2.1rem", fontWeight: 800, marginTop: "0.25rem" }, children: formatCOP(factura.total) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontSize: "0.75rem", opacity: 0.8 }, children: [
              "Cliente: ",
              factura.clienteNombre || "Consumidor Final",
              " (",
              factura.clienteNIT,
              ")"
            ] })
          ]
        }
      ),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "auth-error", style: { marginBottom: "1rem" }, children: error }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.5rem", marginBottom: "1.25rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setTabActiva("qr_multibanco"),
            style: {
              padding: "0.65rem 0.25rem",
              borderRadius: 8,
              border: "1px solid",
              borderColor: tabActiva === "qr_multibanco" ? "var(--color-marca)" : "var(--color-linea)",
              background: tabActiva === "qr_multibanco" ? "rgba(31, 58, 43, 0.08)" : "#ffffff",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.35rem",
              cursor: "pointer"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "escanear", tam: 20, color: tabActiva === "qr_multibanco" ? "var(--color-marca)" : "var(--color-texto-sec)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.75rem", fontWeight: 600 }, children: "QR Banco" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setTabActiva("datafono"),
            style: {
              padding: "0.65rem 0.25rem",
              borderRadius: 8,
              border: "1px solid",
              borderColor: tabActiva === "datafono" ? "var(--color-marca)" : "var(--color-linea)",
              background: tabActiva === "datafono" ? "rgba(31, 58, 43, 0.08)" : "#ffffff",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.35rem",
              cursor: "pointer"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "seguridad", tam: 20, color: tabActiva === "datafono" ? "var(--color-marca)" : "var(--color-texto-sec)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.75rem", fontWeight: 600 }, children: "Datáfono" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setTabActiva("efectivo"),
            style: {
              padding: "0.65rem 0.25rem",
              borderRadius: 8,
              border: "1px solid",
              borderColor: tabActiva === "efectivo" ? "var(--color-marca)" : "var(--color-linea)",
              background: tabActiva === "efectivo" ? "rgba(31, 58, 43, 0.08)" : "#ffffff",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.35rem",
              cursor: "pointer"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "factura", tam: 20, color: tabActiva === "efectivo" ? "var(--color-marca)" : "var(--color-texto-sec)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.75rem", fontWeight: 600 }, children: "Efectivo" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setTabActiva("whatsapp"),
            style: {
              padding: "0.65rem 0.25rem",
              borderRadius: 8,
              border: "1px solid",
              borderColor: tabActiva === "whatsapp" ? "var(--color-marca)" : "var(--color-linea)",
              background: tabActiva === "whatsapp" ? "rgba(31, 58, 43, 0.08)" : "#ffffff",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.35rem",
              cursor: "pointer"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "compartir", tam: 20, color: tabActiva === "whatsapp" ? "var(--color-marca)" : "var(--color-texto-sec)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.75rem", fontWeight: 600 }, children: "WhatsApp" })
            ]
          }
        )
      ] }),
      tabActiva === "qr_multibanco" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "0.85rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              background: "#ffffff",
              padding: "1rem",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--color-linea)",
              display: "inline-block"
            },
            children: qrDataUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: qrDataUrl, alt: "QR de Pago", style: { width: 220, height: 220, display: "block" } }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { width: 220, height: 220, display: "flex", alignItems: "center", justifyContent: "center" }, children: "Generando QR..." })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: "0.8125rem", color: "var(--color-texto-sec)", maxWidth: 320 }, children: "El cliente escanea con la cámara de su celular o app bancaria (Bancolombia, Nequi, Daviplata, PSE, Tarjeta)." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: "0.75rem", fontWeight: 700, color: "var(--color-marca)" }, children: [
          "Canal de cobro: ",
          enlace.proveedor
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: "0.5rem", width: "100%", marginTop: "0.5rem" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Boton,
            {
              variante: "secundario",
              anchoCompleto: true,
              onClick: () => window.open(enlace.url, "_blank"),
              icono: "compartir",
              children: "Abrir Pasarela"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Boton,
            {
              variante: "primario",
              anchoCompleto: true,
              cargando,
              onClick: () => handleConfirmarCobro(cfgPagos.pasarelaPrincipal !== "ninguna" ? cfgPagos.pasarelaPrincipal : "transferencia"),
              icono: "check",
              children: "Confirmar y Emitir DIAN"
            }
          )
        ] })
      ] }),
      tabActiva === "datafono" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "1rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Tipo de Tarjeta" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              className: "campo-input",
              value: tipoTarjeta,
              onChange: (e) => setTipoTarjeta(e.target.value),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Débito", children: "Tarjeta Débito (Visa / Mastercard)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Crédito", children: "Tarjeta Crédito" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Bold", children: "Datáfono Bold" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Redeban", children: "Datáfono Redeban / Credibanco" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Código de Autorización / Aprobación (Voucher)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              className: "campo-input",
              placeholder: "Ej. 084921",
              value: codigoAutorizacion,
              onChange: (e) => setCodigoAutorizacion(e.target.value)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.75rem", color: "var(--color-texto-sec)", marginTop: "0.25rem" }, children: "Ingresa el número de autorización impreso en el voucher del datáfono." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: "0.5rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Boton,
          {
            variante: "primario",
            anchoCompleto: true,
            cargando,
            onClick: () => handleConfirmarCobro("tarjeta_datafono", { codigoAutorizacion }),
            icono: "check",
            children: "Registrar Tarjeta y Emitir DIAN"
          }
        ) })
      ] }),
      tabActiva === "efectivo" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "1rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Dinero Recibido del Cliente" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "number",
              className: "campo-input",
              value: efectivoEntregado,
              onChange: (e) => setEfectivoEntregado(Number(e.target.value) || 0),
              style: { fontSize: "1.25rem", fontWeight: 700 }
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: "0.5rem", flexWrap: "wrap" }, children: [
          [1e4, 2e4, 5e4, 1e5].map((billete) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setEfectivoEntregado(billete),
              style: {
                padding: "0.4rem 0.75rem",
                borderRadius: 6,
                border: "1px solid var(--color-linea)",
                background: "#f9f9f8",
                fontSize: "0.8125rem",
                fontWeight: 600,
                cursor: "pointer"
              },
              children: [
                "+",
                formatCOP(billete)
              ]
            },
            billete
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setEfectivoEntregado(factura.total),
              style: {
                padding: "0.4rem 0.75rem",
                borderRadius: 6,
                border: "1px solid var(--color-linea)",
                background: "rgba(31, 58, 43, 0.08)",
                color: "var(--color-marca)",
                fontSize: "0.8125rem",
                fontWeight: 600,
                cursor: "pointer"
              },
              children: "Exacto"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              background: calcDevuelta.esSuficiente ? "rgba(45, 122, 58, 0.08)" : "#fef2f2",
              border: `1px solid ${calcDevuelta.esSuficiente ? "var(--color-aceptada)" : "#fecaca"}`,
              borderRadius: "var(--radius-md)",
              padding: "1rem",
              textAlign: "center"
            },
            children: calcDevuelta.esSuficiente ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.8125rem", color: "var(--color-aceptada)", fontWeight: 700 }, children: "CAMBIO / DEVUELTA AL CLIENTE" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: "1.8rem", fontWeight: 800, color: "var(--color-aceptada)", marginTop: "0.2rem" }, children: formatCOP(calcDevuelta.devuelta) })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.8125rem", color: "#dc2626", fontWeight: 700 }, children: "DINERO INSUFICIENTE" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: "1.4rem", fontWeight: 800, color: "#dc2626", marginTop: "0.2rem" }, children: [
                "Faltan ",
                formatCOP(calcDevuelta.faltante)
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: "0.5rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Boton,
          {
            variante: "primario",
            anchoCompleto: true,
            disabled: !calcDevuelta.esSuficiente,
            cargando,
            onClick: () => handleConfirmarCobro("efectivo", {
              montoRecibido: efectivoEntregado,
              cambioDevuelta: calcDevuelta.devuelta
            }),
            icono: "check",
            children: "Confirmar Efectivo y Emitir DIAN"
          }
        ) })
      ] }),
      tabActiva === "whatsapp" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "1rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Número de WhatsApp del Cliente" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "tel",
              className: "campo-input",
              placeholder: "Ej. 3101234567",
              value: telefonoCliente,
              onChange: (e) => setTelefonoCliente(e.target.value)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.75rem", color: "var(--color-texto-sec)", marginTop: "0.25rem" }, children: "Se enviará un mensaje con el enlace directo para pagar desde su banco y la promesa de factura electrónica." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Boton,
          {
            variante: "secundario",
            anchoCompleto: true,
            disabled: !telefonoCliente.trim(),
            onClick: () => {
              const waUrl = generarMensajeCobroWhatsApp(
                telefonoCliente,
                factura.clienteNombre,
                factura.total,
                factura.numeroFactura,
                enlace.url,
                factura.emisorNombre
              );
              window.open(waUrl, "_blank");
            },
            icono: "compartir",
            children: "Enviar Cobro por WhatsApp"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { borderTop: "1px solid var(--color-linea)", paddingTop: "1rem" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Boton,
          {
            variante: "primario",
            anchoCompleto: true,
            cargando,
            onClick: () => handleConfirmarCobro("transferencia"),
            icono: "check",
            children: "Confirmar Pago Recibido y Emitir DIAN"
          }
        ) })
      ] })
    ] })
  ] });
};

const FACTORES_MODULO_11 = [
  3,
  7,
  13,
  17,
  19,
  23,
  29,
  37,
  41,
  43,
  47,
  53,
  59,
  67,
  71
];
const CONSUMIDOR_FINAL_NIT = "222222222222";
function calcularDV(nit) {
  const nitLimpio = String(nit).trim().replace(/\D/g, "");
  if (!nitLimpio) {
    throw new Error("El NIT no puede estar vacío.");
  }
  if (nitLimpio.length > FACTORES_MODULO_11.length) {
    throw new Error(`El NIT excede la longitud máxima soportada (${FACTORES_MODULO_11.length} dígitos).`);
  }
  let suma = 0;
  const longitud = nitLimpio.length;
  for (let i = 0; i < longitud; i++) {
    const digito = parseInt(nitLimpio.charAt(longitud - 1 - i), 10);
    const factor = FACTORES_MODULO_11[i];
    suma += digito * factor;
  }
  const residuo = suma % 11;
  if (residuo === 0) return 0;
  if (residuo === 1) return 1;
  return 11 - residuo;
}
function validarDocumento(tipo, numero, dvProporcionado) {
  const limpio = String(numero).trim().replace(/\D/g, "");
  if (!limpio) {
    return { esValido: false, mensajeError: "El número de documento no puede estar vacío.", nitLimpio: "" };
  }
  if (tipo === "CF" || limpio === CONSUMIDOR_FINAL_NIT) {
    return { esValido: true, nitLimpio: CONSUMIDOR_FINAL_NIT };
  }
  if (tipo === "31") {
    if (limpio.length < 5 || limpio.length > 15) {
      return {
        esValido: false,
        mensajeError: "El NIT debe tener entre 5 y 15 dígitos.",
        nitLimpio: limpio
      };
    }
    const dvCalc = calcularDV(limpio);
    if (dvProporcionado !== void 0 && dvProporcionado !== null && String(dvProporcionado).trim() !== "") {
      const dvNum = parseInt(String(dvProporcionado).trim(), 10);
      if (isNaN(dvNum) || dvNum !== dvCalc) {
        return {
          esValido: false,
          mensajeError: `El Dígito de Verificación (DV) es incorrecto. Para el NIT ${limpio} debe ser ${dvCalc}.`,
          nitLimpio: limpio,
          dvCalculado: dvCalc,
          dvEsperado: dvNum
        };
      }
    }
    return {
      esValido: true,
      nitLimpio: limpio,
      dvCalculado: dvCalc
    };
  }
  if (tipo === "13") {
    if (limpio.length < 3 || limpio.length > 10) {
      return {
        esValido: false,
        mensajeError: "La Cédula de Ciudadanía debe tener entre 3 y 10 dígitos numéricos.",
        nitLimpio: limpio
      };
    }
    return { esValido: true, nitLimpio: limpio };
  }
  if (tipo === "12" || tipo === "11") {
    if (limpio.length < 5 || limpio.length > 11) {
      return {
        esValido: false,
        mensajeError: "El número de identificación debe tener entre 5 y 11 dígitos.",
        nitLimpio: limpio
      };
    }
    return { esValido: true, nitLimpio: limpio };
  }
  return { esValido: true, nitLimpio: limpio };
}

const DecimalFiscal = Decimal.clone({
  precision: 28,
  rounding: Decimal.ROUND_HALF_UP
});
function redondear2(val) {
  return val.toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
}
function obtenerPorcentajeIVA(tarifa, esResponsable) {
  if (!esResponsable) return 0;
  switch (tarifa) {
    case "19":
      return 19;
    case "5":
      return 5;
    case "0":
    case "excluido":
    default:
      return 0;
  }
}
function obtenerPorcentajeINC(tarifa) {
  switch (tarifa) {
    case "8":
      return 8;
    case "0":
    default:
      return 0;
  }
}
function calcularTotalesFactura(params) {
  const esResponsable = params.responsableIVA !== false;
  const lineasInput = params.lineas || [];
  let dSubtotalBruto = new DecimalFiscal(0);
  let dDescuentosLineas = new DecimalFiscal(0);
  let dCargosLineas = new DecimalFiscal(0);
  const basesIVA = {
    "19": new DecimalFiscal(0),
    "5": new DecimalFiscal(0),
    "0": new DecimalFiscal(0),
    "excluido": new DecimalFiscal(0)
  };
  const montosIVA = {
    "19": new DecimalFiscal(0),
    "5": new DecimalFiscal(0),
    "0": new DecimalFiscal(0),
    "excluido": new DecimalFiscal(0)
  };
  let dTotalINC = new DecimalFiscal(0);
  const lineasCalculadas = lineasInput.map((item) => {
    const cant = new DecimalFiscal(Math.max(0, item.cantidad || 0));
    const precio = new DecimalFiscal(Math.max(0, item.precioUnitario || 0));
    const subBruto = redondear2(cant.times(precio));
    const desc = redondear2(
      item.descuentoValor ? DecimalFiscal.min(new DecimalFiscal(item.descuentoValor), subBruto) : new DecimalFiscal(0)
    );
    const cargo = redondear2(
      item.cargoValor ? new DecimalFiscal(item.cargoValor) : new DecimalFiscal(0)
    );
    const baseGravable = redondear2(subBruto.minus(desc).plus(cargo));
    const pctIVA = obtenerPorcentajeIVA(item.tarifaIVA, esResponsable);
    const montoIVA = pctIVA > 0 ? redondear2(baseGravable.times(new DecimalFiscal(pctIVA)).dividedBy(100)) : new DecimalFiscal(0);
    const pctINC = obtenerPorcentajeINC(item.tarifaINC);
    const montoINC = pctINC > 0 ? redondear2(baseGravable.times(new DecimalFiscal(pctINC)).dividedBy(100)) : new DecimalFiscal(0);
    const totalLinea = redondear2(baseGravable.plus(montoIVA).plus(montoINC));
    dSubtotalBruto = dSubtotalBruto.plus(subBruto);
    dDescuentosLineas = dDescuentosLineas.plus(desc);
    dCargosLineas = dCargosLineas.plus(cargo);
    basesIVA[item.tarifaIVA] = basesIVA[item.tarifaIVA].plus(baseGravable);
    montosIVA[item.tarifaIVA] = montosIVA[item.tarifaIVA].plus(montoIVA);
    dTotalINC = dTotalINC.plus(montoINC);
    return {
      id: item.id,
      descripcion: item.descripcion,
      cantidad: cant.toNumber(),
      precioUnitario: precio.toNumber(),
      subtotalBruto: subBruto.toNumber(),
      descuentoValor: desc.toNumber(),
      cargoValor: cargo.toNumber(),
      baseGravable: baseGravable.toNumber(),
      tarifaIVA: item.tarifaIVA,
      porcentajeIVA: pctIVA,
      montoIVA: montoIVA.toNumber(),
      tarifaINC: item.tarifaINC || "0",
      porcentajeINC: pctINC,
      montoINC: montoINC.toNumber(),
      totalLinea: totalLinea.toNumber()
    };
  });
  const dDescuentoGlobal = redondear2(new DecimalFiscal(params.descuentoGlobal || 0));
  const dCargoGlobal = redondear2(new DecimalFiscal(params.cargoGlobal || 0));
  const dTotalDescuentos = redondear2(dDescuentosLineas.plus(dDescuentoGlobal));
  const dTotalCargos = redondear2(dCargosLineas.plus(dCargoGlobal));
  const dSubtotalNeto = redondear2(dSubtotalBruto.minus(dTotalDescuentos).plus(dTotalCargos));
  const desglosesIVA = [];
  let dTotalIVA = new DecimalFiscal(0);
  const nombresTarifas = {
    "19": "IVA 19% General",
    "5": "IVA 5% Reducido",
    "0": "IVA 0% Exento",
    "excluido": "Excluido de IVA"
  };
  const ordenTarifas = ["19", "5", "0", "excluido"];
  for (const t of ordenTarifas) {
    const base = basesIVA[t];
    const monto = montosIVA[t];
    if (base.greaterThan(0) || monto.greaterThan(0)) {
      desglosesIVA.push({
        codigoTributo: "01",
        nombreTributo: nombresTarifas[t],
        porcentaje: obtenerPorcentajeIVA(t, esResponsable),
        baseGravable: base.toNumber(),
        montoImpuesto: monto.toNumber()
      });
      dTotalIVA = dTotalIVA.plus(monto);
    }
  }
  const dTotalImpuestos = redondear2(dTotalIVA.plus(dTotalINC));
  const dReteFuente = params.porcentajeReteFuente && params.porcentajeReteFuente > 0 ? redondear2(dSubtotalNeto.times(new DecimalFiscal(params.porcentajeReteFuente)).dividedBy(100)) : new DecimalFiscal(0);
  const dReteIVA = params.porcentajeReteIVA && params.porcentajeReteIVA > 0 ? redondear2(dTotalIVA.times(new DecimalFiscal(params.porcentajeReteIVA)).dividedBy(100)) : new DecimalFiscal(0);
  const dReteICA = params.porcentajeReteICA && params.porcentajeReteICA > 0 ? redondear2(dSubtotalNeto.times(new DecimalFiscal(params.porcentajeReteICA)).dividedBy(100)) : new DecimalFiscal(0);
  const dTotalRetenciones = redondear2(dReteFuente.plus(dReteIVA).plus(dReteICA));
  const dTotalPagar = redondear2(
    DecimalFiscal.max(0, dSubtotalNeto.plus(dTotalImpuestos).minus(dTotalRetenciones))
  );
  return {
    lineas: lineasCalculadas,
    subtotalBruto: dSubtotalBruto.toNumber(),
    totalDescuentosLineas: dDescuentosLineas.toNumber(),
    totalDescuentoGlobal: dDescuentoGlobal.toNumber(),
    totalDescuentos: dTotalDescuentos.toNumber(),
    totalCargosLineas: dCargosLineas.toNumber(),
    totalCargoGlobal: dCargoGlobal.toNumber(),
    totalCargos: dTotalCargos.toNumber(),
    subtotalNeto: dSubtotalNeto.toNumber(),
    desglosesIVA,
    totalIVA: dTotalIVA.toNumber(),
    totalINC: dTotalINC.toNumber(),
    totalImpuestos: dTotalImpuestos.toNumber(),
    totalReteFuente: dReteFuente.toNumber(),
    totalReteIVA: dReteIVA.toNumber(),
    totalReteICA: dReteICA.toNumber(),
    totalRetenciones: dTotalRetenciones.toNumber(),
    totalPagar: dTotalPagar.toNumber(),
    causaNoResponsableIVA: !esResponsable ? "No responsable de IVA según Art. 437 E.T." : void 0
  };
}

const RegistrarFacturaScreen = ({
  pin,
  sal,
  negocioNombre,
  negocioNit,
  onFacturaGuardada,
  onVolver
}) => {
  const [cargando, setCargando] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const [configCuenta, setConfigCuenta] = reactExports.useState(CONFIG_DEFAULT);
  const [mostrarTerminalPOS, setMostrarTerminalPOS] = reactExports.useState(false);
  const [facturaParaCobro, setFacturaParaCobro] = reactExports.useState(null);
  const [resoluciones, setResoluciones] = reactExports.useState([]);
  const [resolucionSeleccionada, setResolucionSeleccionada] = reactExports.useState(null);
  const [clientesFrecuentes, setClientesFrecuentes] = reactExports.useState([]);
  const [numeroFactura, setNumeroFactura] = reactExports.useState("");
  const [fecha, setFecha] = reactExports.useState(hoyBogota());
  const [tipoDocCliente, setTipoDocCliente] = reactExports.useState("31");
  const [clienteNombre, setClienteNombre] = reactExports.useState("");
  const [clienteNIT, setClienteNIT] = reactExports.useState("");
  const [clienteDV, setClienteDV] = reactExports.useState("");
  const [formaPago, setFormaPago] = reactExports.useState("Contado");
  const [subtotal, setSubtotal] = reactExports.useState("");
  const [tarifaIVA, setTarifaIVA] = reactExports.useState("19");
  const [tarifaINC, setTarifaINC] = reactExports.useState("0");
  const calculoFiscal = reactExports.useMemo(() => {
    const valSub = parseFloat(subtotal || "0");
    return calcularTotalesFactura({
      lineas: valSub > 0 ? [
        {
          descripcion: "Venta de productos/servicios",
          cantidad: 1,
          precioUnitario: valSub,
          tarifaIVA,
          tarifaINC
        }
      ] : []
    });
  }, [subtotal, tarifaIVA, tarifaINC]);
  const total = calculoFiscal.totalPagar;
  reactExports.useEffect(() => {
    cargarConfiguracion().then((cfg) => setConfigCuenta(cfg));
    cargarClientesFrecuentes().then((lista) => setClientesFrecuentes(lista));
    cargarResoluciones().then((lista) => {
      setResoluciones(lista);
      if (lista.length > 0) {
        const resActiva = lista.find((r) => r.activa) || lista[0];
        aplicarResolucion(resActiva);
      }
    });
    return () => {
      navegador.setFormularioModificado(false);
    };
  }, []);
  const aplicarResolucion = (res) => {
    setResolucionSeleccionada(res);
    const consActual = res.consecutivoActual ?? (res.ultimoConsecutivo ? res.ultimoConsecutivo + 1 : res.rangoDesde);
    setNumeroFactura(`${res.prefijo}-${consActual.toString().padStart(4, "0")}`);
  };
  const marcarModificado = () => {
    navegador.setFormularioModificado(true);
  };
  const formatCOP = (val) => val.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
  const soloNumeros = (val) => val.replace(/[^0-9.]/g, "");
  const handleCambioTipoDoc = (tipo) => {
    setTipoDocCliente(tipo);
    marcarModificado();
    if (tipo === "CF") {
      setClienteNombre("Consumidor Final");
      setClienteNIT(CONSUMIDOR_FINAL_NIT);
      setClienteDV("");
    } else if (clienteNIT === CONSUMIDOR_FINAL_NIT) {
      setClienteNombre("");
      setClienteNIT("");
      setClienteDV("");
    }
  };
  const handleCambioNit = (val) => {
    const limpio = val.replace(/\D/g, "");
    setClienteNIT(limpio);
    marcarModificado();
    if (tipoDocCliente === "31" && limpio.length >= 5) {
      try {
        const dv = calcularDV(limpio);
        setClienteDV(String(dv));
      } catch {
        setClienteDV("");
      }
    } else {
      setClienteDV("");
    }
  };
  const validar = () => {
    if (!resolucionSeleccionada) {
      return "No hay una resolución DIAN activa seleccionada. Configura una resolución antes de emitir.";
    }
    if (!numeroFactura.trim()) return "El número de factura es obligatorio";
    if (!clienteNombre.trim()) return "El nombre o razón social del cliente es obligatorio";
    const validacionDoc = validarDocumento(tipoDocCliente, clienteNIT, clienteDV);
    if (!validacionDoc.esValido) {
      return validacionDoc.mensajeError || "Documento del cliente inválido.";
    }
    if (parseFloat(subtotal || "0") <= 0) return "El subtotal debe ser mayor a 0";
    return "";
  };
  const armarFacturaObjeto = (formaPagoCustom) => {
    const partesHora = obtenerPartesFechaBogota();
    const docCompleto = clienteDV ? `${clienteNIT}-${clienteDV}` : clienteNIT;
    const resTexto = resolucionSeleccionada ? `Resolución DIAN ${resolucionSeleccionada.numeroResolucion} (${resolucionSeleccionada.prefijo} ${resolucionSeleccionada.rangoDesde}-${resolucionSeleccionada.rangoHasta})` : "Resolución DIAN Pendiente";
    return {
      id: crypto.randomUUID(),
      numeroFactura: numeroFactura.toUpperCase(),
      fecha: `${fecha}T${partesHora.cadenaHora}-05:00`,
      clienteNombre,
      clienteNIT: docCompleto,
      emisorNombre: negocioNombre,
      emisorNIT: negocioNit,
      resolucionDIAN: resTexto,
      formaPago: formaPago,
      items: calculoFiscal.lineas.map((l) => ({
        descripcion: l.descripcion,
        cantidad: l.cantidad,
        precioUnitario: l.precioUnitario,
        total: l.totalLinea,
        subtotal: l.subtotalBruto,
        iva: l.montoIVA,
        porcentajeIVA: l.porcentajeIVA
      })),
      subtotal: calculoFiscal.subtotalBruto,
      iva: calculoFiscal.totalIVA,
      total: calculoFiscal.totalPagar,
      estado: "borrador",
      // ESTRICTO: Nueva factura siempre nace en borrador
      tieneQR: false,
      cufe: void 0
    };
  };
  const iniciarCobroMostrador = () => {
    const err = validar();
    if (err) {
      setError(err);
      return;
    }
    setError("");
    const fac = armarFacturaObjeto();
    setFacturaParaCobro(fac);
    setMostrarTerminalPOS(true);
  };
  const confirmarCobroYEmitir = async (detallePago) => {
    if (!facturaParaCobro) return;
    if (resolucionSeleccionada) {
      try {
        await asignarSiguienteConsecutivo(resolucionSeleccionada.id);
      } catch (e) {
        console.warn("No se pudo incrementar consecutivo:", e);
      }
    }
    const medioTexto = `Contado · ${detallePago.metodo.replace("_", " ").toUpperCase()}`;
    let facturaFinal = {
      ...facturaParaCobro,
      formaPago: medioTexto,
      estado: "pendiente"
    };
    try {
      await outboxEngine.encolarFactura(facturaFinal, configCuenta.titularNombre || "empresa-local");
    } catch (e) {
      console.warn("No se pudo encolar en outbox:", e);
    }
    try {
      const resEmision = await emitirFacturaHub(facturaFinal, configCuenta);
      if (resEmision.exitoso && resEmision.cufe) {
        facturaFinal = resEmision.facturaActualizada;
      }
    } catch (e) {
      console.warn("[POS] Emisión diferida por outbox:", e);
    }
    await agregarFactura(facturaFinal, pin, sal);
    navegador.setFormularioModificado(false);
    setMostrarTerminalPOS(false);
    onFacturaGuardada();
  };
  const guardar = async () => {
    const err = validar();
    if (err) {
      setError(err);
      return;
    }
    setCargando(true);
    setError("");
    try {
      if (resolucionSeleccionada) {
        try {
          await asignarSiguienteConsecutivo(resolucionSeleccionada.id);
        } catch (e) {
          console.warn("No se pudo incrementar consecutivo:", e);
        }
      }
      const factura = armarFacturaObjeto();
      await agregarFactura(factura, pin, sal);
      navegador.setFormularioModificado(false);
      onFacturaGuardada();
    } catch {
      setError("No se pudo guardar la factura. Intenta de nuevo.");
    } finally {
      setCargando(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "registrar-root", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "registrar-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn-volver", onClick: onVolver, children: "← Volver" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "registrar-titulo font-serif", children: "Registrar Factura" })
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "auth-error", children: error }),
    resoluciones.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-error", style: { background: "#fffbeb", borderColor: "#fde68a", color: "#92400e" }, children: [
      "No tienes resoluciones DIAN configuradas. Ve a ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Menú > Resoluciones y numeración" }),
      " o a la Consola de Administrador para registrar tu Formulario 1876 oficial."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "registrar-form", children: [
      clientesFrecuentes.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Seleccionar Adquirente Frecuente (Directorio CRM Fiscal)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            className: "campo-input",
            defaultValue: "",
            onChange: (e) => {
              const cli = clientesFrecuentes.find((c) => c.id === e.target.value);
              if (cli) {
                setTipoDocCliente("31");
                setClienteNombre(cli.nombre);
                handleCambioNit(cli.nit);
              }
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "-- Autocompletar desde directorio de clientes --" }),
              clientesFrecuentes.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: c.id, children: [
                c.nombre,
                " — NIT ",
                c.nit,
                c.dv ? `-${c.dv}` : ""
              ] }, c.id))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Resolución de Facturación DIAN *" }),
        resoluciones.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            className: "campo-input",
            value: resolucionSeleccionada?.id || "",
            onChange: (e) => {
              const res = resoluciones.find((r) => r.id === e.target.value);
              if (res) aplicarResolucion(res);
            },
            children: resoluciones.map((res) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: res.id, children: [
              "Res. ",
              res.numeroResolucion,
              " (",
              res.prefijo,
              " ",
              res.rangoDesde,
              " - ",
              res.rangoHasta,
              ")"
            ] }, res.id))
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: "campo-input",
            type: "text",
            disabled: true,
            value: "Sin resoluciones configuradas"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo campo-flex", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Número de Factura *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: "campo-input",
              type: "text",
              placeholder: "Ej. FE-0001",
              value: numeroFactura,
              onChange: (e) => {
                setNumeroFactura(e.target.value);
                marcarModificado();
              }
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo campo-flex", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Fecha de Emisión (Bogotá) *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: "campo-input",
              type: "date",
              value: fecha,
              onChange: (e) => {
                setFecha(e.target.value);
                marcarModificado();
              }
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo campo-flex", style: { flex: 1.2 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Tipo Documento Cliente *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              className: "campo-input",
              value: tipoDocCliente,
              onChange: (e) => handleCambioTipoDoc(e.target.value),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "31", children: "NIT (Número Tributario)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "13", children: "Cédula de Ciudadanía (CC)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "22", children: "Cédula de Extranjería (CE)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "41", children: "Pasaporte" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "CF", children: "Consumidor Final (Cuantías Menores)" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo campo-flex", style: { flex: 2 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Número de Identificación *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: "8px" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                className: "campo-input",
                type: "text",
                inputMode: "numeric",
                placeholder: tipoDocCliente === "31" ? "Ej. 900123456" : "Número de documento",
                value: clienteNIT,
                disabled: tipoDocCliente === "CF",
                onChange: (e) => handleCambioNit(e.target.value)
              }
            ),
            tipoDocCliente === "31" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "4px" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontWeight: "bold" }, children: "-" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  className: "campo-input",
                  type: "text",
                  style: { width: "45px", textAlign: "center", fontWeight: "bold" },
                  value: clienteDV,
                  readOnly: true,
                  title: "Dígito de verificación calculado por Módulo 11 oficial DIAN"
                }
              )
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Razón Social / Nombre del Adquiriente *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: "campo-input",
            type: "text",
            placeholder: "Ej. Constructora Los Pinos SAS",
            value: clienteNombre,
            disabled: tipoDocCliente === "CF",
            onChange: (e) => {
              setClienteNombre(e.target.value);
              marcarModificado();
            }
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Forma de Pago" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: "campo-input", value: formaPago, onChange: (e) => {
          setFormaPago(e.target.value);
          marcarModificado();
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Contado", children: "Contado · Transferencia" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Crédito", children: "Crédito (30 días)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Tarjeta", children: "Tarjeta Débito/Crédito" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo campo-flex", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Subtotal Base (COP) *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: "campo-input",
              type: "text",
              inputMode: "numeric",
              placeholder: "Ej. 1.000.000",
              value: subtotal,
              onChange: (e) => {
                setSubtotal(soloNumeros(e.target.value));
                marcarModificado();
              }
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo campo-flex", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Tarifa de IVA *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              className: "campo-input",
              value: tarifaIVA,
              onChange: (e) => {
                setTarifaIVA(e.target.value);
                marcarModificado();
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "19", children: "IVA 19% (Tarifa General)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "5", children: "IVA 5% (Tarifa Reducida)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "0", children: "IVA 0% (Exento)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "excluido", children: "Excluido de IVA" })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo campo-flex", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Impuesto al Consumo (INC)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              className: "campo-input",
              value: tarifaINC,
              onChange: (e) => {
                setTarifaINC(e.target.value);
                marcarModificado();
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "0", children: "Sin INC (0%)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "8", children: "INC 8% (Restaurantes / Telefonía)" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo campo-flex", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "IVA Calculado (Solo lectura)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: "campo-input",
              type: "text",
              readOnly: true,
              style: { background: "#f5f2eb", color: "#1a1a17", fontWeight: "bold" },
              value: formatCOP(calculoFiscal.totalIVA),
              title: "Calculado automáticamente por el motor fiscal oficial"
            }
          )
        ] })
      ] }),
      total > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "total-preview", style: { display: "flex", flexDirection: "column", gap: "4px", textAlign: "left" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: "0.85rem" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Base Subtotal:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatCOP(calculoFiscal.subtotalBruto) })
        ] }),
        calculoFiscal.desglosesIVA.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "#2d7a3a" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            d.nombreTributo,
            " (",
            d.porcentaje,
            "%):"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "+",
            formatCOP(d.montoImpuesto)
          ] })
        ] }, i)),
        calculoFiscal.totalINC > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "#b87a00" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "INC 8%:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "+",
            formatCOP(calculoFiscal.totalINC)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: "1.05rem", fontWeight: 800, borderTop: "1px solid #ddd", paddingTop: "4px", marginTop: "4px" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "TOTAL FACTURA:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatCOP(total) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "1.25rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "btn-auth-primario",
            onClick: iniciarCobroMostrador,
            disabled: cargando,
            style: {
              background: "linear-gradient(135deg, #1f3a2b 0%, #2d5a3f 100%)",
              padding: "0.85rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              fontSize: "1rem",
              fontWeight: 700,
              boxShadow: "0 4px 12px rgba(31, 58, 43, 0.25)",
              cursor: "pointer"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "💳 Cobrar en Mostrador (POS / QR Bancario)" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "btn-auth-secundario",
            onClick: guardar,
            disabled: cargando,
            style: {
              border: "1px solid var(--color-linea)",
              background: "#ffffff",
              color: "var(--color-tinta)",
              padding: "0.75rem",
              borderRadius: 8,
              fontSize: "0.875rem",
              cursor: "pointer"
            },
            children: cargando ? "Guardando..." : "Guardar como Borrador (Sin Cobro Inmediato)"
          }
        )
      ] })
    ] }),
    mostrarTerminalPOS && facturaParaCobro && /* @__PURE__ */ jsxRuntimeExports.jsx(
      TerminalCobroModal,
      {
        factura: facturaParaCobro,
        config: configCuenta,
        onCerrar: () => setMostrarTerminalPOS(false),
        onConfirmarPagoYEmitir: confirmarCobroYEmitir
      }
    )
  ] });
};

export { RegistrarFacturaScreen };
