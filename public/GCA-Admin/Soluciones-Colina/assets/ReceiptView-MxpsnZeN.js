import { j as jsxRuntimeExports, r as reactExports } from './vendor-react-core-B6tdP6qn.js';
import { C as ColinaIcon, a as assetUrl, f as formatearFechaBogotaCorta, R as ReceiptTeeth, b as CONFIG_DEFAULT } from './index-6sxDSVnL.js';
import { e as emitirFacturaHub } from './facturacionHub-kcrBIxgR.js';
import { Q as QRCode } from './vendor-qrcode-BnZAOzXg.js';
import { F as Filesystem, E as Encoding, D as Directory } from './vendor-capacitor-C9T7ibi-.js';
import './vendor-firebase-TiAw4BvU.js';
import './vendor-crypto-hash-CSvHSFP4.js';
import './vendor-db-math-CC98ZUjk.js';

const ReceiptBarcode = ({ valor }) => {
  const barras = [
    2,
    1,
    3,
    2,
    1,
    2,
    1,
    3,
    1,
    2,
    2,
    1,
    3,
    1,
    1,
    2,
    3,
    2,
    1,
    1,
    2,
    1,
    3,
    2,
    1,
    2,
    1,
    1,
    3,
    2,
    1,
    2,
    1,
    3,
    2,
    1,
    1,
    2,
    3,
    1,
    2,
    1,
    3,
    2,
    1,
    2,
    1,
    1,
    3,
    2
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "receipt-barcode-box", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "receipt-barcode-lines", "aria-hidden": "true", children: barras.map((w, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "receipt-bar",
        style: { width: `${w * 1.5}px` }
      },
      idx
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "receipt-barcode-text font-mono", children: valor })
  ] });
};

function construirTextoQRDIAN(factura) {
  if (factura.estado === "aceptada" && !factura.esSimulacion && factura.cufe && factura.cufe.length >= 64 && factura.fechaValidacionDIAN) {
    return `https://catalogo-vpfe.dian.gov.co/document/searchqr?documentkey=${factura.cufe}`;
  }
  const fechaSolo = factura.fecha ? factura.fecha.slice(0, 10) : "";
  const partes = [
    factura.esSimulacion ? "[SIMULACION-LOCAL-SIN-VALIDEZ-FISCAL]" : "[BORRADOR-LOCAL]",
    `NumFac=${factura.numeroFactura}`,
    `FecFac=${fechaSolo}`,
    `NitFac=${factura.emisorNIT || ""}`,
    `DocAdq=${factura.clienteNIT || ""}`,
    `ValFac=${factura.subtotal.toFixed(2)}`,
    `ValIva=${factura.iva.toFixed(2)}`,
    `ValOtroIm=0.00`,
    `ValTotal=${factura.total.toFixed(2)}`,
    `Estado=${factura.estado}`
  ];
  return partes.join("\n");
}
async function generarQrDataUrl(contenido, ancho = 200) {
  try {
    return await QRCode.toDataURL(contenido, {
      width: ancho,
      margin: 2,
      color: {
        dark: "#1a1a17",
        light: "#ffffff"
      },
      errorCorrectionLevel: "M"
    });
  } catch (err) {
    console.error("Error generando QR local:", err);
    return 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><rect width="180" height="180" fill="%23f5efe3"/><text x="90" y="90" font-size="12" text-anchor="middle" fill="%231f3a2b">QR LOCAL DIAN</text></svg>';
  }
}

function generarXmlUBL21(factura) {
  const lineasXml = (factura.items || []).map((item, idx) => {
    const subtotal = item.subtotal ?? item.precioUnitario * item.cantidad;
    const ivaMonto = item.ivaMonto ?? (item.iva ?? Math.round(subtotal * 0.19));
    const ivaPorc = item.ivaPorcentaje ?? (item.porcentajeIVA ?? 19);
    return `
    <cac:InvoiceLine>
      <cbc:ID>${idx + 1}</cbc:ID>
      <cbc:InvoicedQuantity unitCode="EA">${item.cantidad}</cbc:InvoicedQuantity>
      <cbc:LineExtensionAmount currencyID="COP">${subtotal.toFixed(2)}</cbc:LineExtensionAmount>
      <cac:TaxTotal>
        <cbc:TaxAmount currencyID="COP">${ivaMonto.toFixed(2)}</cbc:TaxAmount>
        <cac:TaxSubtotal>
          <cbc:TaxableAmount currencyID="COP">${subtotal.toFixed(2)}</cbc:TaxableAmount>
          <cbc:TaxAmount currencyID="COP">${ivaMonto.toFixed(2)}</cbc:TaxAmount>
          <cac:TaxCategory>
            <cbc:Percent>${ivaPorc}</cbc:Percent>
            <cac:TaxScheme>
              <cbc:ID>01</cbc:ID>
              <cbc:Name>IVA</cbc:Name>
            </cac:TaxScheme>
          </cac:TaxCategory>
        </cac:TaxSubtotal>
      </cac:TaxTotal>
      <cac:Item>
        <cbc:Description><![CDATA[${item.descripcion}]]></cbc:Description>
      </cac:Item>
      <cac:Price>
        <cbc:PriceAmount currencyID="COP">${item.precioUnitario.toFixed(2)}</cbc:PriceAmount>
      </cac:Price>
    </cac:InvoiceLine>`;
  }).join("");
  return `<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"
         xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
         xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2"
         xmlns:ds="http://www.w3.org/2000/09/xmldsig#"
         xmlns:ext="urn:oasis:names:specification:ubl:schema:xsd:CommonExtensionComponents-2">
  <ext:UBLExtensions>
    <ext:UBLExtension>
      <ext:ExtensionContent>
        <ds:Signature Id="xmldsig-${factura.id}">
          <!-- Firma Electrónica Certificada DIAN -->
          <ds:SignedInfo>
            <ds:CanonicalizationMethod Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-20010315"/>
            <ds:SignatureMethod Algorithm="http://www.w3.org/2001/04/xmldsig-more#rsa-sha256"/>
          </ds:SignedInfo>
          <ds:SignatureValue>${factura.cufe && !factura.esSimulacion ? factura.cufe : "<!-- SIN FIRMA OFICIAL — SIMULACION SIN VALIDEZ ANTE LA DIAN -->"}</ds:SignatureValue>
        </ds:Signature>
      </ext:ExtensionContent>
    </ext:UBLExtension>
  </ext:UBLExtensions>
  <cbc:UBLVersionID>UBL 2.1</cbc:UBLVersionID>
  <cbc:CustomizationID>10</cbc:CustomizationID>
  <cbc:ProfileID>DIAN 1.9</cbc:ProfileID>
  <cbc:ID>${factura.numeroFactura}</cbc:ID>
  <cbc:UUID schemeName="CUFE-SHA384">${factura.cufe || ""}</cbc:UUID>
  <cbc:IssueDate>${factura.fecha ? factura.fecha.slice(0, 10) : ""}</cbc:IssueDate>
  <cbc:IssueTime>${factura.hora || "12:00:00-05:00"}</cbc:IssueTime>
  <cbc:InvoiceTypeCode>01</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>COP</cbc:DocumentCurrencyCode>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cac:PartyTaxScheme>
        <cbc:RegistrationName><![CDATA[${factura.emisorNombre}]]></cbc:RegistrationName>
        <cbc:CompanyID schemeAgencyID="195" schemeName="31">${factura.emisorNIT}</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>01</cbc:ID>
          <cbc:Name>IVA</cbc:Name>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cac:PartyTaxScheme>
        <cbc:RegistrationName><![CDATA[${factura.clienteNombre}]]></cbc:RegistrationName>
        <cbc:CompanyID schemeAgencyID="195" schemeName="31">${factura.clienteNIT}</cbc:CompanyID>
        <cac:TaxScheme>
          <cbc:ID>01</cbc:ID>
          <cbc:Name>IVA</cbc:Name>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>10</cbc:PaymentMeansCode>
    <cbc:PaymentDueDate>${factura.fecha ? factura.fecha.slice(0, 10) : ""}</cbc:PaymentDueDate>
  </cac:PaymentMeans>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="COP">${factura.iva.toFixed(2)}</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="COP">${factura.subtotal.toFixed(2)}</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="COP">${factura.iva.toFixed(2)}</cbc:TaxAmount>
      <cac:TaxCategory>
        <cac:TaxScheme>
          <cbc:ID>01</cbc:ID>
          <cbc:Name>IVA</cbc:Name>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="COP">${factura.subtotal.toFixed(2)}</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="COP">${factura.subtotal.toFixed(2)}</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="COP">${factura.total.toFixed(2)}</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="COP">${factura.total.toFixed(2)}</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  ${lineasXml}
</Invoice>`;
}
async function guardarYCompartirArchivo(nombreArchivo, contenido, mimeType, tituloDialogo = "Compartir archivo") {
  const esCapacitorNativo = typeof window !== "undefined" && window.Capacitor && window.Capacitor.isNativePlatform?.();
  if (esCapacitorNativo) {
    try {
      const resultado = await Filesystem.writeFile({
        path: nombreArchivo,
        data: contenido,
        directory: Directory.Documents,
        encoding: Encoding.UTF8
      });
      try {
        const sharePlugin = window?.Capacitor?.Plugins?.Share;
        if (sharePlugin?.share) {
          await sharePlugin.share({
            title: tituloDialogo,
            text: `Factura Electrónica — ${nombreArchivo}`,
            url: resultado.uri,
            dialogTitle: tituloDialogo
          });
        } else if (navigator.share) {
          await navigator.share({
            title: tituloDialogo,
            text: `Factura Electrónica — ${nombreArchivo}`
          });
        }
      } catch (shareErr) {
        console.log("Diálogo de compartir cerrado:", shareErr);
      }
      return true;
    } catch (fsErr) {
      console.error("Error escribiendo en Filesystem:", fsErr);
    }
  }
  try {
    const blob = new Blob([contenido], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = nombreArchivo;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
    return true;
  } catch (webErr) {
    console.error("Error en descarga web:", webErr);
    return false;
  }
}

const ReceiptView = ({
  factura,
  texturaPapel = true,
  ambienteDIAN = "habilitacion",
  config,
  onFacturaActualizada,
  onConfigurarDIAN,
  onVolver
}) => {
  const [facturaActual, setFacturaActual] = reactExports.useState(factura);
  const [vista, setVista] = reactExports.useState("recibo");
  const [copiado, setCopiado] = reactExports.useState(false);
  const [validando, setValidando] = reactExports.useState(false);
  const [mensajeExito, setMensajeExito] = reactExports.useState("");
  const [qrDataUrl, setQrDataUrl] = reactExports.useState("");
  reactExports.useEffect(() => {
    setFacturaActual(factura);
    const textoQR = construirTextoQRDIAN(factura);
    generarQrDataUrl(textoQR, 180).then(setQrDataUrl);
  }, [factura]);
  const formatCOP = (val) => val.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
  const copiarCUFE = () => {
    if (facturaActual.cufe) {
      navigator.clipboard.writeText(facturaActual.cufe);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2e3);
    }
  };
  const compartirWhatsApp = () => {
    const texto = `Factura Electrónica ${facturaActual.numeroFactura}%0AEmisor: ${facturaActual.emisorNombre}%0ACliente: ${facturaActual.clienteNombre}%0ATotal: ${formatCOP(facturaActual.total)}%0AConsulta tu factura en Colina Studio.`;
    window.open(`https://api.whatsapp.com/send?text=${texto}`, "_blank");
  };
  const descargarXML = async () => {
    const xmlContenido = generarXmlUBL21(facturaActual);
    await guardarYCompartirArchivo(
      `${facturaActual.numeroFactura}.xml`,
      xmlContenido,
      "application/xml",
      `Factura ${facturaActual.numeroFactura} (XML UBL 2.1)`
    );
  };
  const descargarPDF = () => {
    window.print();
  };
  const handleValidarDIAN = async () => {
    setValidando(true);
    setMensajeExito("");
    try {
      await new Promise((r) => setTimeout(r, 800));
      const res = await emitirFacturaHub(facturaActual, config || CONFIG_DEFAULT);
      setFacturaActual(res.facturaActualizada);
      setMensajeExito(res.mensaje);
      if (onFacturaActualizada) {
        onFacturaActualizada(res.facturaActualizada);
      }
    } catch (err) {
      console.error("[ReceiptView] Error al validar factura ante la DIAN:", err);
    } finally {
      setValidando(false);
    }
  };
  const esAceptada = facturaActual.estado === "aceptada" && !!facturaActual.fechaValidacionDIAN;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "receipt-view-root", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "receipt-view-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "receipt-btn-icon", onClick: onVolver, "aria-label": "Volver", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "volver", tam: 18 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "receipt-header-title font-serif", children: [
        "Factura ",
        facturaActual.numeroFactura
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "receipt-btn-icon", onClick: compartirWhatsApp, "aria-label": "Compartir", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "compartir", tam: 18 }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "receipt-tabs-bar", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          className: `receipt-tab-pill ${vista === "recibo" ? "activo" : ""}`,
          onClick: () => setVista("recibo"),
          children: "Recibo"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          className: `receipt-tab-pill ${vista === "carta" ? "activo" : ""}`,
          onClick: () => setVista("carta"),
          children: "Carta · PDF DIAN"
        }
      )
    ] }),
    vista === "recibo" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "receipt-wrapper animate-slide-down", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `receipt-paper ${texturaPapel ? "con-textura" : "sin-textura"}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "receipt-store-icon", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: assetUrl("logo.png"), alt: "Logo", style: { width: 34, height: 34, objectFit: "contain" } }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "receipt-emisor-block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "receipt-emisor-name font-mono", children: facturaActual.emisorNombre }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "receipt-emisor-sub font-mono", children: [
          "NIT ",
          facturaActual.emisorNIT,
          " ",
          facturaActual.emisorRegimen ? `· ${facturaActual.emisorRegimen}` : "· Responsable de IVA"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "receipt-emisor-sub font-mono", children: [
          facturaActual.emisorDireccion || "Colombia",
          " · ",
          facturaActual.emisorCiudad || "Bogotá, D.C."
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "receipt-dotted-separator" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "receipt-doc-block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "receipt-doc-title font-mono", children: "FACTURA ELECTRÓNICA DE VENTA" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "receipt-num-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "receipt-num font-mono", children: facturaActual.numeroFactura }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "receipt-meta-line font-mono", children: [
          "Fecha: ",
          formatearFechaBogotaCorta(facturaActual.fecha),
          " (Bogotá)"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "receipt-meta-line font-mono", children: [
          "Pago: ",
          facturaActual.formaPago || "Contado · Transferencia"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "receipt-dotted-separator" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "receipt-adquirente-block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "receipt-section-tag font-mono", children: "ADQUIRENTE" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "receipt-cliente-name font-mono", children: facturaActual.clienteNombre }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "receipt-cliente-nit font-mono", children: [
          "NIT/CC ",
          facturaActual.clienteNIT
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "receipt-dotted-separator" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "receipt-items-block font-mono", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "receipt-items-head", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "col-desc", children: "DESCRIPCIÓN" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "col-cant", children: "CANT" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "col-total", children: "TOTAL" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "receipt-items-body", children: facturaActual.items && facturaActual.items.length > 0 ? facturaActual.items.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "receipt-item-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "col-desc", children: item.descripcion }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "col-cant", children: item.cantidad }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "col-total", children: formatCOP(item.total) })
        ] }, idx)) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "receipt-item-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "col-desc", children: "Servicio de facturación electrónica" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "col-cant", children: "1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "col-total", children: formatCOP(facturaActual.subtotal) })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "receipt-dotted-separator" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "receipt-totales-block font-mono", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "receipt-total-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatCOP(facturaActual.subtotal) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "receipt-total-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: facturaActual.iva > 0 ? "IVA" : "IVA (0% / Excluido)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatCOP(facturaActual.iva) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "receipt-total-row total-destacado", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "TOTAL" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "total-monto", children: formatCOP(facturaActual.total) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "receipt-sello-wrapper", children: esAceptada ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sello-dian sello-aceptada", children: "ACEPTADA DIAN" }) : facturaActual.estado === "simulada" || facturaActual.esSimulacion ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sello-dian", style: { borderColor: "#d97706", color: "#d97706", fontSize: "0.75rem", lineHeight: 1.2, padding: "0.25rem 0.5rem", textAlign: "center" }, children: [
        "SIMULACIÓN",
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.6rem", fontWeight: 700 }, children: "SIN VALIDEZ ANTE LA DIAN" })
      ] }) : facturaActual.estado === "error" || facturaActual.estado === "rechazada" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sello-dian", style: { borderColor: "#dc2626", color: "#dc2626", fontSize: "0.8rem" }, children: facturaActual.estado === "rechazada" ? "RECHAZADA DIAN" : "ERROR EMISIÓN" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sello-dian sello-sin-validar", children: "BORRADOR" }) }),
      mensajeExito && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "receipt-alerta-exito", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "certificado", tam: 16 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: mensajeExito })
      ] }),
      facturaActual.estado === "error" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "receipt-alerta-error", style: { background: "#fee2e2", color: "#991b1b", padding: "0.5rem", borderRadius: "4px", margin: "0.5rem 0", fontSize: "0.8rem" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Falló la emisión:" }),
        " ",
        facturaActual.mensajeDIAN || "Error al conectar con el proveedor DIAN"
      ] }),
      !esAceptada && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "receipt-validar-box", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "btn-validar-dian",
            onClick: handleValidarDIAN,
            disabled: validando,
            children: validando ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Transmitiendo a la DIAN..." }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "ambiente", tam: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Validar Factura ante la DIAN" })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "validar-hint", children: config?.credencialesDIAN?.modoEmision !== "demo" && config?.credencialesDIAN?.indicadorClaveTecnica?.configurado ? `Transmitirá mediante el servidor seguro con tu Certificado Digital oficial (${ambienteDIAN === "produccion" ? "Producción" : "Habilitación"}).` : `Modo Simulación: Sin validez ante la DIAN hasta activar transmisión oficial en el servidor.` })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "receipt-qr-cufe-block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "receipt-qr-box", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: qrDataUrl,
            alt: `QR DIAN ${facturaActual.numeroFactura}`,
            className: "receipt-qr-img",
            loading: "lazy"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "receipt-cufe-details font-mono", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "cufe-label", children: "CUFE" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "cufe-text", onClick: copiarCUFE, title: "Toca para copiar CUFE", children: facturaActual.cufe ? `${facturaActual.cufe.slice(0, 36)}...` : "[CUFE pendiente de validación DIAN]" }),
          copiado && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "cufe-copiado-hint", children: "✓ Copiado" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "cufe-validacion", children: facturaActual.fechaValidacionDIAN ? `Validada por la DIAN el ${formatearFechaBogotaCorta(facturaActual.fechaValidacionDIAN)}` : "Factura registrada en la app local" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "receipt-legal-block font-mono", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: facturaActual.resolucionDIAN || "SIMULACIÓN — SIN VALIDEZ ANTE LA DIAN (Sin resolución de numeración oficial asociada)." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "receipt-software-tag", children: "Representación gráfica generada con el software de Colina Studio." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "receipt-cut-line font-mono", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "cut-line-dashes", children: "- - - - - - - - - - - - - - - - - - - - - - - - -" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ReceiptBarcode, { valor: facturaActual.numeroFactura }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ReceiptTeeth, { color: "#f7f4ec", fondo: "#f5efe3" })
    ] }) }) : (
      /* VISTA CARTA · PDF DIAN OFICIAL */
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pdf-carta-container animate-fade-in", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pdf-carta-sheet", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pdf-carta-header", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "pdf-empresa font-serif", children: facturaActual.emisorNombre }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "pdf-sub", children: [
              "NIT: ",
              facturaActual.emisorNIT
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "pdf-sub", children: facturaActual.emisorDireccion || "Cra 43A # 1-50, Bogotá" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "pdf-sub", children: "Software: Colina Studio · Colombia" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pdf-factura-badge", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pdf-tipo", children: "FACTURA ELECTRÓNICA DE VENTA" }),
            facturaActual.estado === "simulada" || facturaActual.esSimulacion ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.65rem", color: "#d97706", fontWeight: 800 }, children: "SIMULACIÓN — SIN VALIDEZ ANTE LA DIAN" }) : facturaActual.estado !== "aceptada" ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.65rem", color: "#4b5563", fontWeight: 800 }, children: "BORRADOR · NO EMITIDA A LA DIAN" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "0.65rem", color: "#059669", fontWeight: 800 }, children: "ACEPTADA OFICIALMENTE POR LA DIAN" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pdf-numero font-mono", children: facturaActual.numeroFactura }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "pdf-fecha", children: [
              "Fecha: ",
              formatearFechaBogotaCorta(facturaActual.fecha)
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pdf-cliente-box", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pdf-col", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pdf-label", children: "ADQUIRENTE" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "pdf-val", children: facturaActual.clienteNombre }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "pdf-val", children: [
              "NIT/CC: ",
              facturaActual.clienteNIT
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pdf-col", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pdf-label", children: "FORMA DE PAGO" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pdf-val", children: facturaActual.formaPago }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pdf-val", children: facturaActual.resolucionDIAN })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "pdf-tabla-items", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Descripción" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { textAlign: "center" }, children: "Cant." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { textAlign: "right" }, children: "Precio Unit." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { style: { textAlign: "right" }, children: "Total" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: facturaActual.items && facturaActual.items.length > 0 ? facturaActual.items.map((it, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: it.descripcion }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { textAlign: "center" }, children: it.cantidad }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { textAlign: "right" }, children: formatCOP(it.precioUnitario) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { textAlign: "right" }, children: formatCOP(it.total) })
          ] }, i)) : /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: "Servicio de facturación electrónica DIAN" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { textAlign: "center" }, children: "1" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { textAlign: "right" }, children: formatCOP(facturaActual.subtotal) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { style: { textAlign: "right" }, children: formatCOP(facturaActual.subtotal) })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pdf-totales-section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pdf-totales-box", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pdf-total-line", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatCOP(facturaActual.subtotal) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pdf-total-line", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: facturaActual.iva > 0 ? "IVA:" : "IVA (0% / Excluido):" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatCOP(facturaActual.iva) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pdf-total-line pdf-gran-total", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "TOTAL FACTURA:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatCOP(facturaActual.total) })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pdf-pie-legal", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: qrDataUrl, alt: "QR DIAN", className: "pdf-qr-img" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pdf-pie-texto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "pdf-cufe font-mono", children: [
              "CUFE: ",
              facturaActual.cufe || "Pendiente de emisión DIAN"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "pdf-anexo", children: "Documento equivalente según Anexo Técnico 1.9 DIAN. Desarrollado por Colina Studio." })
          ] })
        ] })
      ] }) })
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "receipt-actions-section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "actions-section-title font-serif", children: "Archivos de esta factura" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "actions-grid", children: [
        esAceptada && facturaActual.cufe && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "a",
          {
            href: `https://catalogo-vpfe.dian.gov.co/document/searchqr?documentkey=${facturaActual.cufe}`,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "btn-archivo-accion",
            style: { textDecoration: "none", color: "inherit" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "check", tam: 16 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Ver en Catálogo DIAN" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "btn-archivo-accion", onClick: descargarPDF, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "archivo-pdf", tam: 16 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Descargar PDF Carta" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "btn-archivo-accion", onClick: descargarXML, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "descargar", tam: 16 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Descargar XML UBL 2.1" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "btn-archivo-accion", onClick: compartirWhatsApp, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "compartir", tam: 16 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Compartir WhatsApp" })
        ] })
      ] })
    ] })
  ] });
};

export { ReceiptView };
