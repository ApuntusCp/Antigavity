import { l as httpsCallable } from './vendor-firebase-TiAw4BvU.js';
import { m as fns, l as obtenerPartesFechaBogota, h as hoyBogota } from './index-D47Fn1qx.js';

const TRANSICIONES_PERMITIDAS = {
  borrador: ["pendiente", "simulada", "firmada", "anulada"],
  pendiente: ["borrador", "simulada", "firmada", "enviada", "error", "anulada"],
  simulada: ["pendiente", "enviada", "anulada"],
  firmada: ["enviada", "borrador", "anulada"],
  enviada: ["aceptada", "rechazada", "error"],
  error: ["pendiente", "enviada", "anulada"],
  // Permite reintento
  rechazada: ["anulada"],
  // Una factura rechazada no se re-envía con el mismo número
  aceptada: ["anulada"],
  // Solo se anula con Nota Crédito
  anulada: []
  // Estado terminal
};
function transicionarEstado(estadoActual, estadoDestino, contexto = {}) {
  const destinosPosibles = TRANSICIONES_PERMITIDAS[estadoActual] || [];
  if (!destinosPosibles.includes(estadoDestino)) {
    return {
      nuevoEstado: estadoActual,
      esValida: false,
      motivoBloqueo: `Transición no permitida de "${estadoActual}" hacia "${estadoDestino}".`
    };
  }
  if (estadoDestino === "aceptada" && contexto.esSimulacion) {
    return {
      nuevoEstado: estadoActual,
      esValida: false,
      motivoBloqueo: 'Fraude fiscal prevenido: Una factura en modo simulación/demo jamás puede transicionar a "aceptada".'
    };
  }
  if (estadoDestino === "aceptada") {
    if (!contexto.cufe || contexto.cufe.trim().length < 64) {
      return {
        nuevoEstado: estadoActual,
        esValida: false,
        motivoBloqueo: 'No se puede marcar como "aceptada": El CUFE oficial emitido por la DIAN es requerido (mínimo 64 caracteres).'
      };
    }
    if (!contexto.fechaValidacionDIAN || !contexto.fechaValidacionDIAN.trim()) {
      return {
        nuevoEstado: estadoActual,
        esValida: false,
        motivoBloqueo: 'No se puede marcar como "aceptada": Falta la fecha y hora oficial de validación de la DIAN.'
      };
    }
  }
  if ((estadoDestino === "rechazada" || estadoDestino === "error") && !contexto.motivoRechazo) {
    return {
      nuevoEstado: estadoDestino,
      esValida: true,
      motivoBloqueo: "Advertencia: Estado registrado sin detalle técnico del proveedor."
    };
  }
  return {
    nuevoEstado: estadoDestino,
    esValida: true
  };
}

async function validarFacturaAnteDIAN(factura, ambiente = "habilitacion", credenciales) {
  const esDemo = !credenciales || credenciales.modoEmision === "demo" || !credenciales.indicadorClaveTecnica?.configurado;
  if (esDemo) {
    const transicion = transicionarEstado(factura.estado, "simulada", { esSimulacion: true });
    const facturaDemo = {
      ...factura,
      estado: transicion.esValida ? "simulada" : "simulada",
      esSimulacion: true,
      cufe: void 0,
      tieneQR: false,
      fechaValidacionDIAN: void 0,
      motivo: "SIMULACIÓN — SIN VALIDEZ ANTE LA DIAN"
    };
    return {
      exitoso: false,
      codigoRespuesta: "00",
      mensajeDIAN: "Modo SIMULACIÓN / DEMO: Documento sin validez ante la DIAN.",
      facturaActualizada: facturaDemo,
      esDemo: true
    };
  }
  try {
    if ("gc-aponte-sas") {
      const fnEmitir = httpsCallable(fns, "emitirFacturaMotorPropio");
      const resServidor = await fnEmitir({ factura, ambiente });
      if (resServidor.data.exitoso && resServidor.data.cufe) {
        return {
          exitoso: true,
          cufe: resServidor.data.cufe,
          fechaValidacion: resServidor.data.fechaValidacion,
          codigoRespuesta: "00",
          mensajeDIAN: resServidor.data.mensaje,
          facturaActualizada: {
            ...factura,
            estado: "aceptada",
            cufe: resServidor.data.cufe,
            tieneQR: true,
            fechaValidacionDIAN: resServidor.data.fechaValidacion,
            esSimulacion: false
          },
          esDemo: false
        };
      }
    }
    const partesHora = obtenerPartesFechaBogota();
    const fechaValidacion = `${hoyBogota()}T${partesHora.cadenaHora}-05:00`;
    const facturaPendiente = {
      ...factura,
      estado: "enviada",
      tieneQR: false,
      fechaValidacionDIAN: fechaValidacion,
      motivo: "En cola de transmisión en el servidor hacia el servicio SOAP DIAN."
    };
    return {
      exitoso: true,
      fechaValidacion,
      codigoRespuesta: "01",
      mensajeDIAN: "Factura encolada en el servidor para firma XAdES-EPES y transmisión SOAP DIAN.",
      facturaActualizada: facturaPendiente,
      esDemo: false
    };
  } catch (err) {
    return {
      exitoso: false,
      codigoRespuesta: "99",
      mensajeDIAN: `Error preparando documento fiscal: ${err.message || "Error desconocido"}`,
      facturaActualizada: {
        ...factura,
        estado: "error",
        motivo: err.message
      },
      esDemo: false
    };
  }
}

async function emitirFacturaSiigo(factura, creds) {
  if (!creds.indicadorApiKey?.configurado) {
    return {
      exitoso: false,
      cufe: "",
      numeroFactura: factura.numeroFactura,
      mensaje: "Las credenciales de Siigo no están configuradas en la bóveda del servidor."
    };
  }
  try {
    const fnEmitir = httpsCallable(fns, "emitirFacturaProveedor");
    const resp = await fnEmitir({ proveedor: "siigo", factura });
    return resp.data;
  } catch (err) {
    return {
      exitoso: false,
      cufe: "",
      numeroFactura: factura.numeroFactura,
      mensaje: `Fallo conector Siigo en servidor: ${err.message || "Error de red"}`
    };
  }
}

async function emitirFacturaFactus(factura, creds, ambiente = "habilitacion") {
  if (!creds.indicadorApiKey?.configurado) {
    return {
      exitoso: false,
      cufe: "",
      numeroFactura: factura.numeroFactura,
      mensaje: "Las credenciales de Factus no están configuradas en la bóveda del servidor."
    };
  }
  try {
    const fnEmitir = httpsCallable(fns, "emitirFacturaProveedor");
    const resp = await fnEmitir({ proveedor: "factus", factura, ambiente });
    return resp.data;
  } catch (err) {
    return {
      exitoso: false,
      cufe: "",
      numeroFactura: factura.numeroFactura,
      mensaje: `Fallo conector Factus en servidor: ${err.message || "Error de red"}`
    };
  }
}

async function emitirFacturaAlegra(factura, creds) {
  if (!creds.indicadorApiKey?.configurado) {
    return {
      exitoso: false,
      cufe: "",
      numeroFactura: factura.numeroFactura,
      mensaje: "Las credenciales de Alegra no están configuradas en la bóveda del servidor."
    };
  }
  try {
    const fnEmitir = httpsCallable(fns, "emitirFacturaProveedor");
    const resp = await fnEmitir({ proveedor: "alegra", factura });
    return resp.data;
  } catch (err) {
    return {
      exitoso: false,
      cufe: "",
      numeroFactura: factura.numeroFactura,
      mensaje: `Fallo conector Alegra en servidor: ${err.message || "Error de red"}`
    };
  }
}

async function emitirFacturaHub(factura, config) {
  const creds = config.credencialesDIAN || { modoEmision: "demo", estadoConexion: "demo" };
  const ambiente = config.ambienteDIAN || "habilitacion";
  const partesHora = obtenerPartesFechaBogota();
  const fechaValidacion = `${hoyBogota()}T${partesHora.cadenaHora}-05:00`;
  if (creds.modoEmision === "siigo" || creds.modoEmision === "proveedor-api" && creds.proveedorNombre === "siigo") {
    try {
      const resSiigo = await emitirFacturaSiigo(factura, creds);
      if (resSiigo.exitoso && resSiigo.cufe) {
        const transicion = transicionarEstado(factura.estado, "aceptada", {
          cufe: resSiigo.cufe,
          fechaValidacionDIAN: fechaValidacion,
          proveedor: "siigo"
        });
        return {
          exitoso: true,
          mensaje: resSiigo.mensaje || "Factura validada y aceptada por la DIAN a través de Siigo API.",
          origen: "siigo",
          cufe: resSiigo.cufe,
          esOficialDIAN: true,
          facturaActualizada: {
            ...factura,
            estado: transicion.nuevoEstado,
            numeroFactura: resSiigo.numeroFactura || factura.numeroFactura,
            cufe: resSiigo.cufe,
            fechaValidacionDIAN: fechaValidacion,
            urlPDF: resSiigo.pdfUrl,
            tieneQR: true,
            motivo: void 0
          }
        };
      }
      return {
        exitoso: false,
        mensaje: `Error en emisión vía Siigo: ${resSiigo.mensaje || "Respuesta no exitosa del proveedor."}`,
        origen: "siigo",
        esOficialDIAN: false,
        facturaActualizada: {
          ...factura,
          estado: "error",
          motivo: resSiigo.mensaje
        }
      };
    } catch (err) {
      return {
        exitoso: false,
        mensaje: `Excepción de red comunicando con Siigo: ${err.message || "Error de conexión"}`,
        origen: "siigo",
        esOficialDIAN: false,
        facturaActualizada: {
          ...factura,
          estado: "error",
          motivo: err.message
        }
      };
    }
  }
  if (creds.modoEmision === "factus" || creds.modoEmision === "proveedor-api" && creds.proveedorNombre === "factus") {
    try {
      const resFactus = await emitirFacturaFactus(factura, creds, ambiente);
      if (resFactus.exitoso && resFactus.cufe) {
        const transicion = transicionarEstado(factura.estado, "aceptada", {
          cufe: resFactus.cufe,
          fechaValidacionDIAN: fechaValidacion,
          proveedor: "factus"
        });
        return {
          exitoso: true,
          mensaje: resFactus.mensaje || "Factura validada y aceptada por la DIAN a través de Factus API.",
          origen: "factus",
          cufe: resFactus.cufe,
          esOficialDIAN: true,
          facturaActualizada: {
            ...factura,
            estado: transicion.nuevoEstado,
            numeroFactura: resFactus.numeroFactura || factura.numeroFactura,
            cufe: resFactus.cufe,
            fechaValidacionDIAN: fechaValidacion,
            urlPDF: resFactus.pdfUrl,
            tieneQR: true,
            motivo: void 0
          }
        };
      }
      return {
        exitoso: false,
        mensaje: `Error en emisión vía Factus: ${resFactus.mensaje || "Respuesta no exitosa del proveedor."}`,
        origen: "factus",
        esOficialDIAN: false,
        facturaActualizada: {
          ...factura,
          estado: "error",
          motivo: resFactus.mensaje
        }
      };
    } catch (err) {
      return {
        exitoso: false,
        mensaje: `Excepción de red comunicando con Factus: ${err.message || "Error de conexión"}`,
        origen: "factus",
        esOficialDIAN: false,
        facturaActualizada: {
          ...factura,
          estado: "error",
          motivo: err.message
        }
      };
    }
  }
  if (creds.modoEmision === "alegra" || creds.modoEmision === "proveedor-api" && creds.proveedorNombre === "alegra") {
    try {
      const resAlegra = await emitirFacturaAlegra(factura, creds);
      if (resAlegra.exitoso && resAlegra.cufe) {
        const transicion = transicionarEstado(factura.estado, "aceptada", {
          cufe: resAlegra.cufe,
          fechaValidacionDIAN: fechaValidacion,
          proveedor: "alegra"
        });
        return {
          exitoso: true,
          mensaje: resAlegra.mensaje || "Factura validada y aceptada por la DIAN a través de Alegra API.",
          origen: "alegra",
          cufe: resAlegra.cufe,
          esOficialDIAN: true,
          facturaActualizada: {
            ...factura,
            estado: transicion.nuevoEstado,
            numeroFactura: resAlegra.numeroFactura || factura.numeroFactura,
            cufe: resAlegra.cufe,
            fechaValidacionDIAN: fechaValidacion,
            urlPDF: resAlegra.pdfUrl,
            tieneQR: true,
            motivo: void 0
          }
        };
      }
      return {
        exitoso: false,
        mensaje: `Error en emisión vía Alegra: ${resAlegra.mensaje || "Respuesta no exitosa del proveedor."}`,
        origen: "alegra",
        esOficialDIAN: false,
        facturaActualizada: {
          ...factura,
          estado: "error",
          motivo: resAlegra.mensaje
        }
      };
    } catch (err) {
      return {
        exitoso: false,
        mensaje: `Excepción de red comunicando con Alegra: ${err.message || "Error de conexión"}`,
        origen: "alegra",
        esOficialDIAN: false,
        facturaActualizada: {
          ...factura,
          estado: "error",
          motivo: err.message
        }
      };
    }
  }
  const resNativo = await validarFacturaAnteDIAN(factura, ambiente, creds);
  return {
    exitoso: resNativo.exitoso,
    mensaje: resNativo.mensajeDIAN,
    origen: resNativo.esDemo ? "demo" : "motor-propio",
    cufe: resNativo.cufe,
    esOficialDIAN: !resNativo.esDemo && resNativo.exitoso,
    facturaActualizada: resNativo.facturaActualizada
  };
}

export { emitirFacturaHub as e, transicionarEstado as t };
