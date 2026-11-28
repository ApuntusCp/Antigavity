# PROPUESTA_LICENCIAS.md — Opciones de Cobro, Licenciamiento y Descarga Protegida

**Contexto:** El sitio web `lagrancolinaarquitectos.com` opera en Colombia (moneda **COP**) con pasarela **Bold** (`src/app/checkout/page.js` + `/api/bold/route.js`), base de datos **Firebase (Firestore + Storage)** y el cliente de licencias `core/licensing.py` ya preparado en las extensiones de Blender y Fusion.

A continuación se comparan las dos arquitecturas posibles para tu decisión (Sección 7 y 12). **No se implementará código de pagos hasta tu aprobación.**

---

## Opción A: Merchant of Record Externo (Lemon Squeezy / Paddle)

Plataforma externa que actúa como revendedor autorizado: procesa pagos internacionales (tarjetas/PayPal), emite facturas de venta globales, genera claves de licencia y gestiona impuestos internacionales.

- **Costos aproximados:** ~5% + USD $0.50 por transacción + comisiones de retiro a cuenta bancaria colombiana (Payoneer/Wise/transferencia SWIFT).
- **Integración con extensión:** `core/licensing.py` consulta la API pública de licencias de Lemon Squeezy (o vía proxy ligero en tu servidor).
- **Ventajas:**
  - Generación de claves, límite de activaciones y renovaciones automáticas incluidas sin programar backend complejo.
  - Manejo automático de impuestos digitales si vendes fuera de Colombia (EE. UU./UE).
- **Desventajas y Riesgos:**
  - **No soporta PSE, Nequi, Bancolombia ni efectivo local en COP** con la fluidez de Bold/Wompi.
  - Retiros de dinero hacia Colombia más lentos y costosos (conversión USD → COP).
  - Rompe la experiencia unificada con tu carrito y checkout actual en Bold.

---

## Opción B: Checkout Propio con Bold + Servicio Propio de Licencias (Recomendada para Colombia)

Usa la pasarela **Bold** ya integrada en `lagrancolinaarquitectos.com` (PSE, tarjetas, Nequi/QR en COP) combinada con un servicio serverless ligero en Next.js (`/api/umma/webhook-bold`, `/api/umma/licenses/*`, `/api/umma/download`) respaldado por **Firestore** y **Firebase Storage**.

- **Costos:** Únicamente las tarifas locales que ya pagas con Bold + Firebase (plan Spark/Blaze según tráfico; costo prácticamente **$0/mes** al inicio).
- **Flujo End-to-End Seguro:**
  1. Usuario elige plan en `/Umma_Arquitecta/` → pasa por `/checkout` con **Bold**.
  2. **Bold** envía notificación Webhook firmada por HTTPS a `/api/umma/webhook-bold`.
  3. El servidor verifica firma criptográfica + monto en COP (idempotente por `order_id`), genera la clave `UMMA-XXXX-XXXX`, la guarda en colección privada `umma_licenses` (bloqueada a lectura pública en `firestore.rules`) y envía correo con la clave.
  4. En `/Umma_Arquitecta/descargas/` (autenticado), el usuario ve su licencia, activaciones y obtiene una **URL firmada temporal (expira en 5 min)** desde Firebase Storage para descargar el `.zip`/instalador + verificación **SHA-256**.
  5. La extensión (`licensing.py`) consulta `/api/umma/licenses/activate`, `/verify` y `/deactivate` (con gracia offline de 7 días).
  6. Si hay reembolso/contracargo, el admin o webhook revoca la licencia en Firestore inmediatamente.
- **Ventajas:**
  - Cobros nativos en **COP** (PSE, tarjetas colombianas) directo a tu cuenta sin intermediarios extranjeros.
  - Control total desde el **Módulo 16** (pedidos, licencias, facturación electrónica DIAN, cupos).
  - Cero secretos de Bold o Firebase expuestos en el navegador ni en el `.zip` de la extensión.
- **Esfuerzo y Requisitos:**
  - Requiere plan **Firebase Blaze** (pago por uso, con capa gratuita amplia) si se usan Signed URLs de Storage o envío de correos transaccionales, y configurar el `BOLD_WEBHOOK_SECRET` en las variables de entorno del servidor (Vercel / Hostinger).

---

## Matriz Comparativa y Decisión Requerida

| Criterio | Opción A (Lemon Squeezy) | Opción B (Bold + Backend Propio) |
| :--- | :---: | :---: |
| **Pagos locales Colombia (PSE / COP)** | No nativo | **Sí (Nativo Bold)** |
| **Costo por transacción** | Alto (~5% + USD 0.50 + retiro) | **Bajo (tarifa local Bold)** |
| **Facturación electrónica DIAN** | Complicada (MoR factura por ti) | **Directa con tu NIT (APONTE S.A.S.)** |
| **Integración con Módulo 16 y carrito** | Externa | **100% Nativa** |
| **Esfuerzo técnico inicial** | Bajo | Medio (endpoints webhook + Storage firmado) |

**Recomendación:** **Opción B** si tu mercado principal es Colombia / Latinoamérica y ya operas con Bold y facturación DIAN de APONTE S.A.S. (Nota: si en algún momento conectas también Wompi como en tu otro proyecto, el servicio propio `/api/umma/licenses/*` es exactamente el mismo).
