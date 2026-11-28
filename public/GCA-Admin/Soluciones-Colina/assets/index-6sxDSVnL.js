const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./FacturasList-BVrrLhZ8.js","./vendor-react-core-B6tdP6qn.js","./vendor-capacitor-C9T7ibi-.js","./vendor-firebase-TiAw4BvU.js","./vendor-crypto-hash-CSvHSFP4.js","./vendor-db-math-CC98ZUjk.js","./ReceiptView-MxpsnZeN.js","./facturacionHub-kcrBIxgR.js","./vendor-qrcode-BnZAOzXg.js","./MenuScreen-QJKEwNH2.js","./PerfilScreen-DtVChcOj.js","./RegistrarFacturaScreen-Cngrpojg.js","./ImportarXmlModal-COTpU0xi.js","./EscanearQrModal-Dl4FW18R.js","./ContadorModal-CJwqdOuE.js","./ClientesScreen-DRgKH6Jw.js","./ProductosScreen-BK1H_Sm3.js","./ResolucionesScreen-fJuYNrEv.js","./ContadorConfigScreen-BoBs2Ukh.js","./SeguridadScreen-AwmfOyQK.js","./NotificacionesScreen-TL5V5pXs.js","./AyudaScreen-Cpurfnnr.js","./ConfiguracionPagosModal-DetRC78C.js","./ConexionesGoogleScreen-ME6T9UWE.js","./ReportesScreen-C-k6uS4U.js"])))=>i.map(i=>d[i]);
import { r as reactExports, j as jsxRuntimeExports, a as clientExports } from './vendor-react-core-B6tdP6qn.js';
import { P as Preferences, S as StatusBar, a as Style, A as App$1, _ as __vitePreload } from './vendor-capacitor-C9T7ibi-.js';
import { g as getApps, i as initializeApp, a as getFirestore, b as getAuth, c as getFunctions, d as doc, s as setDoc, e as getDoc, f as signOut, h as createUserWithEmailAndPassword, j as signInWithEmailAndPassword, G as GoogleAuthProvider, k as signInWithPopup } from './vendor-firebase-TiAw4BvU.js';
import { a as argon2id } from './vendor-crypto-hash-CSvHSFP4.js';
import { D as Dexie } from './vendor-db-math-CC98ZUjk.js';

true              &&(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) {
    return;
  }
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
    processPreload(link);
  }
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") {
        continue;
      }
      for (const node of mutation.addedNodes) {
        if (node.tagName === "LINK" && node.rel === "modulepreload")
          processPreload(node);
      }
    }
  }).observe(document, { childList: true, subtree: true });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials")
      fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep)
      return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
}());

function assetUrl(path) {
  const base = "./";
  const cleanPath = path.startsWith("/") ? path.slice(1) : path;
  const cleanBase = base.endsWith("/") ? base : `${base}/`;
  return `${cleanBase}${cleanPath}`;
}

const COLORES_DORADOS = [
  "#fff3b0",
  // Oro brillante suave
  "#f5d77f",
  // Oro medio
  "#e8c872",
  // Oro institucional Colina
  "#c9a84c",
  // Oro oscuro
  "#ffffff"
  // Destello blanco
];
const GoldenParticlesLogo = ({
  size = 120,
  mostrarAura = true,
  className = "",
  alt = "Logo Oficial Colina Studio"
}) => {
  const canvasRef = reactExports.useRef(null);
  const animFrameId = reactExports.useRef(null);
  const canvasSize = Math.round(size * 1.8);
  reactExports.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = canvasSize * dpr;
    canvas.height = canvasSize * dpr;
    ctx.scale(dpr, dpr);
    const centroX = canvasSize / 2;
    const centroY = canvasSize / 2;
    const radioEmision = size * 0.45;
    const numParticulas = 28;
    const particulas = [];
    for (let i = 0; i < numParticulas; i++) {
      const angulo = Math.random() * Math.PI * 2;
      const dist = Math.random() * radioEmision;
      particulas.push({
        x: centroX + Math.cos(angulo) * dist,
        y: centroY + Math.sin(angulo) * dist,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.35 - Math.random() * 0.55,
        // Flotan hacia arriba suavemente
        radio: 1 + Math.random() * 2.2,
        opacidad: Math.random() * 0.8,
        opacidadBase: 0.25 + Math.random() * 0.55,
        fase: Math.random() * Math.PI * 2,
        velocidadFase: 0.025 + Math.random() * 0.04,
        color: COLORES_DORADOS[Math.floor(Math.random() * COLORES_DORADOS.length)]
      });
    }
    let tiempo = 0;
    const render = () => {
      tiempo += 1;
      ctx.clearRect(0, 0, canvasSize, canvasSize);
      for (let i = 0; i < particulas.length; i++) {
        const p = particulas[i];
        p.x += p.vx + Math.sin(tiempo * 0.03 + p.fase) * 0.25;
        p.y += p.vy;
        p.fase += p.velocidadFase;
        p.opacidad = p.opacidadBase + Math.sin(p.fase) * 0.3;
        if (p.y < centroY - radioEmision * 1.4 || p.x < 0 || p.x > canvasSize) {
          p.x = centroX + (Math.random() - 0.5) * radioEmision * 1.3;
          p.y = centroY + radioEmision * 0.8 + Math.random() * 15;
          p.vy = -0.35 - Math.random() * 0.55;
        }
        const alpha = Math.max(0, Math.min(1, p.opacidad));
        ctx.save();
        ctx.shadowBlur = p.radio * 3.5;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radio, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      animFrameId.current = requestAnimationFrame(render);
    };
    render();
    return () => {
      if (animFrameId.current) {
        cancelAnimationFrame(animFrameId.current);
      }
    };
  }, [canvasSize, size]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `golden-logo-container ${className}`,
      style: {
        position: "relative",
        width: `${size}px`,
        height: `${size}px`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto"
      },
      children: [
        mostrarAura && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "golden-logo-aura",
            style: {
              position: "absolute",
              width: `${Math.round(size * 1.4)}px`,
              height: `${Math.round(size * 1.4)}px`,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(232, 200, 114, 0.28) 0%, rgba(201, 168, 76, 0.12) 40%, rgba(31, 58, 43, 0) 70%)",
              pointerEvents: "none",
              zIndex: 1,
              animation: "auraPulse 4s ease-in-out infinite"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "canvas",
          {
            ref: canvasRef,
            style: {
              position: "absolute",
              width: `${canvasSize}px`,
              height: `${canvasSize}px`,
              pointerEvents: "none",
              zIndex: 2
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: assetUrl("logo.png"),
            alt,
            className: "golden-logo-img",
            style: {
              width: `${size}px`,
              height: `${size}px`,
              objectFit: "contain",
              position: "relative",
              zIndex: 3,
              filter: "drop-shadow(0 4px 14px rgba(31, 58, 43, 0.18))",
              userSelect: "none",
              pointerEvents: "none"
            }
          }
        )
      ]
    }
  );
};

const SplashScreen = ({ onDone }) => {
  reactExports.useEffect(() => {
    const timer = setTimeout(onDone, 1800);
    return () => clearTimeout(timer);
  }, [onDone]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "splash-root",
      onClick: onDone,
      role: "button",
      tabIndex: 0,
      title: "Clic para ingresar",
      style: { cursor: "pointer" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "splash-contenido", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(GoldenParticlesLogo, { size: 135, mostrarAura: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "splash-titulo font-serif", children: "Soluciones Colina" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "splash-sub", children: "Gestión de Facturación Electrónica" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "splash-loader", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "splash-loader-bar" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "splash-footer", children: "Por Colina Studio · Colombia" })
      ]
    }
  );
};

const firebaseConfig = {
  apiKey: "AIzaSyDNn8iu6ljxjlXqcr7eU43DDf4I70nzZtc",
  authDomain: "gc-aponte-sas.firebaseapp.com",
  projectId: "gc-aponte-sas",
  storageBucket: "gc-aponte-sas.firebasestorage.app",
  messagingSenderId: "314781716382",
  appId: "1:314781716382:web:ccb3a5e37e80145512508f"
};
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const fns = getFunctions(app, "us-central1");

const ALGORITHM = "AES-GCM";
const KEY_LENGTH = 256;
const IV_LENGTH = 12;
function toBuffer(arr) {
  return arr.buffer.slice(arr.byteOffset, arr.byteOffset + arr.byteLength);
}
const cacheClavesSesion = /* @__PURE__ */ new Map();
async function derivarClave(pin, sal) {
  const cacheKey = `${pin}:${Array.from(sal).join(",")}`;
  const enCache = cacheClavesSesion.get(cacheKey);
  if (enCache) return enCache;
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    toBuffer(enc.encode(pin)),
    "PBKDF2",
    false,
    ["deriveBits", "deriveKey"]
  );
  const claveDerivada = await crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: toBuffer(sal),
      iterations: 2e4,
      // 20k iteraciones PBKDF2 optimizadas para móviles sin congelar el hilo
      hash: "SHA-256"
    },
    keyMaterial,
    { name: ALGORITHM, length: KEY_LENGTH },
    false,
    ["encrypt", "decrypt"]
  );
  cacheClavesSesion.set(cacheKey, claveDerivada);
  return claveDerivada;
}
async function hashPin(pin, sal) {
  try {
    const enc = new TextEncoder();
    const saltBytes = enc.encode(sal.padEnd(16, "0").slice(0, 32));
    const hash = await argon2id({
      password: pin,
      salt: saltBytes,
      parallelism: 1,
      iterations: 2,
      memorySize: 16 * 1024,
      // 16 MB optimizados (reduce latencia 4x sin congelar)
      hashLength: 32,
      outputType: "encoded"
    });
    return hash;
  } catch (error) {
    console.warn("[Crypto] Fallback a PBKDF2:", error);
    const enc = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits(
      { name: "PBKDF2", salt: enc.encode(sal), iterations: 2e4, hash: "SHA-256" },
      keyMaterial,
      256
    );
    return Array.from(new Uint8Array(bits)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }
}
async function verificarPin$1(pinIngresado, sal, hashGuardado) {
  if (!hashGuardado || !sal) return { valido: false, requiereActualizarHash: false };
  if (hashGuardado.startsWith("$argon2id$")) {
    const enc2 = new TextEncoder();
    const saltBytes = enc2.encode(sal.padEnd(16, "0").slice(0, 32));
    const calculado = await argon2id({
      password: pinIngresado,
      salt: saltBytes,
      parallelism: 1,
      iterations: 2,
      memorySize: 16 * 1024,
      hashLength: 32,
      outputType: "encoded"
    });
    return { valido: calculado === hashGuardado, requiereActualizarHash: false };
  }
  const enc = new TextEncoder();
  const data = enc.encode(pinIngresado + sal);
  const hashBuffer = await crypto.subtle.digest("SHA-256", toBuffer(data));
  const legadoHex = Array.from(new Uint8Array(hashBuffer)).map((b) => b.toString(16).padStart(2, "0")).join("");
  if (legadoHex === hashGuardado) {
    return { valido: true, requiereActualizarHash: true };
  }
  return { valido: false, requiereActualizarHash: false };
}
function generarSal() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes));
}
async function cifrarDatos(textoPlano, pin, salBase64) {
  const enc = new TextEncoder();
  const sal = Uint8Array.from(atob(salBase64), (c) => c.charCodeAt(0));
  const clave = await derivarClave(pin, sal);
  const iv = crypto.getRandomValues(new Uint8Array(IV_LENGTH));
  const datosCifrados = await crypto.subtle.encrypt(
    { name: ALGORITHM, iv },
    clave,
    enc.encode(textoPlano)
  );
  const payload = new Uint8Array(iv.length + datosCifrados.byteLength);
  payload.set(iv, 0);
  payload.set(new Uint8Array(datosCifrados), iv.length);
  return btoa(String.fromCharCode(...payload));
}
async function descifrarDatos(datosCifradosBase64, pin, salBase64) {
  const bytes = Uint8Array.from(atob(datosCifradosBase64), (c) => c.charCodeAt(0));
  const sal = Uint8Array.from(atob(salBase64), (c) => c.charCodeAt(0));
  const clave = await derivarClave(pin, sal);
  const iv = bytes.slice(0, IV_LENGTH);
  const datos = bytes.slice(IV_LENGTH);
  const decodificado = await crypto.subtle.decrypt(
    { name: ALGORITHM, iv },
    clave,
    toBuffer(datos)
  );
  return new TextDecoder().decode(decodificado);
}
async function cifrar(datos, pin, salBase64) {
  const str = typeof datos === "string" ? datos : JSON.stringify(datos);
  return cifrarDatos(str, pin, salBase64);
}
async function descifrar(datosCifradosBase64, pin, salBase64) {
  const plano = await descifrarDatos(datosCifradosBase64, pin, salBase64);
  try {
    return JSON.parse(plano);
  } catch {
    return plano;
  }
}

async function sincronizarPerfilNube(perfil) {
  const usuarioActual = auth.currentUser;
  if (!usuarioActual) {
    return false;
  }
  try {
    const docId = perfil.id || usuarioActual.uid;
    const docRef = doc(db, "empresas", docId);
    const data = {
      id: docId,
      propietarioUid: usuarioActual.uid,
      miembrosUids: [usuarioActual.uid],
      nombre: perfil.nombre,
      razonSocial: perfil.nombre,
      nit: perfil.nit,
      dv: perfil.dv,
      correo: perfil.correo.toLowerCase().trim(),
      telefono: perfil.telefono || "",
      direccion: perfil.direccion || "",
      ciudad: perfil.ciudad || "",
      creadoEn: perfil.creadoEn || (/* @__PURE__ */ new Date()).toISOString(),
      actualizadoEn: (/* @__PURE__ */ new Date()).toISOString(),
      sistema: "Soluciones Colina"
    };
    await setDoc(docRef, data, { merge: true });
    return true;
  } catch (err) {
    console.warn("[Soluciones Colina] Error sincronizando empresa autenticada:", err);
    return false;
  }
}
async function obtenerEmpresaAutenticada(empresaId) {
  if (!auth.currentUser) {
    return null;
  }
  try {
    const docRef = doc(db, "empresas", empresaId);
    const snap = await getDoc(docRef);
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      perfil: {
        id: d.id || empresaId,
        nombre: d.nombre || d.razonSocial || "",
        nit: d.nit || "",
        dv: d.dv || "",
        correo: d.correo || "",
        telefono: d.telefono || "",
        direccion: d.direccion || "",
        ciudad: d.ciudad || "",
        creadoEn: d.creadoEn || (/* @__PURE__ */ new Date()).toISOString()
      }
    };
  } catch {
    return null;
  }
}

class FacturasDatabase extends Dexie {
  facturas;
  constructor() {
    super("SolucionesColinaDb_v5");
    this.version(1).stores({
      facturas: "id, numeroFactura, fecha, clienteNombre, clienteNIT, estado, total, creadoEnMs"
    });
  }
}
const dbLocal = new FacturasDatabase();
async function guardarFacturaAtomica(factura, pin, sal) {
  const payloadCifrado = await cifrar(factura, pin, sal);
  const registro = {
    id: factura.id,
    numeroFactura: factura.numeroFactura,
    fecha: factura.fecha,
    clienteNombre: factura.clienteNombre,
    clienteNIT: factura.clienteNIT,
    estado: factura.estado,
    total: factura.total,
    creadoEnMs: new Date(factura.fecha).getTime() || Date.now(),
    payloadCifrado
  };
  await dbLocal.facturas.put(registro);
}
async function cargarFacturasPaginadas(pin, sal, limite = 50, offset = 0) {
  const registros = await dbLocal.facturas.orderBy("creadoEnMs").reverse().offset(offset).limit(limite).toArray();
  const promesas = registros.map(async (r) => {
    try {
      return await descifrar(r.payloadCifrado, pin, sal);
    } catch {
      return null;
    }
  });
  const descifradas = await Promise.all(promesas);
  return descifradas.filter((f) => f !== null);
}

const KEYS$2 = {
  PERFIL: "sc_perfil",
  FACTURAS: "sc_facturas",
  PIN_HASH: "sc_pin_hash",
  PIN_SAL: "sc_pin_sal",
  SESION_TOKEN: "sc_sesion",
  INSTALADO: "sc_instalado",
  SESION_TS: "sc_sesion_ts"
};
const TIMEOUT_SESION_MS = 5 * 60 * 1e3;
async function guardarPerfil(perfil, pin, sal) {
  const cifrado = await cifrar(perfil, pin, sal);
  await Preferences.set({ key: KEYS$2.PERFIL, value: cifrado });
}
async function cargarPerfil(pin, sal) {
  const { value } = await Preferences.get({ key: KEYS$2.PERFIL });
  if (!value) return null;
  try {
    return await descifrar(value, pin, sal);
  } catch {
    return null;
  }
}
async function cargarFacturas(pin, sal) {
  const facturasDb = await cargarFacturasPaginadas(pin, sal, 200, 0);
  if (facturasDb.length > 0) {
    return facturasDb;
  }
  const { value } = await Preferences.get({ key: KEYS$2.FACTURAS });
  if (!value) return [];
  try {
    const legadas = await descifrar(value, pin, sal);
    if (Array.isArray(legadas)) {
      for (const f of legadas) {
        await guardarFacturaAtomica(f, pin, sal);
      }
      return legadas;
    }
  } catch {
    return [];
  }
  return [];
}
async function agregarFactura(factura, pin, sal) {
  await guardarFacturaAtomica(factura, pin, sal);
}
async function iniciarSesion(pinHash) {
  await Preferences.set({ key: KEYS$2.SESION_TOKEN, value: pinHash });
  await Preferences.set({ key: KEYS$2.SESION_TS, value: Date.now().toString() });
}
async function cerrarSesion() {
  await Preferences.remove({ key: KEYS$2.SESION_TOKEN });
  await Preferences.remove({ key: KEYS$2.SESION_TS });
}
async function sesionActiva() {
  const { value: token } = await Preferences.get({ key: KEYS$2.SESION_TOKEN });
  const { value: tsStr } = await Preferences.get({ key: KEYS$2.SESION_TS });
  if (!token || !tsStr) return false;
  const ts = parseInt(tsStr, 10);
  return Date.now() - ts < TIMEOUT_SESION_MS;
}
async function refrescarSesion() {
  await Preferences.set({ key: KEYS$2.SESION_TS, value: Date.now().toString() });
}
async function guardarPin(hash, sal) {
  await Preferences.set({ key: KEYS$2.PIN_HASH, value: hash });
  await Preferences.set({ key: KEYS$2.PIN_SAL, value: sal });
}
async function obtenerPinHash() {
  const { value } = await Preferences.get({ key: KEYS$2.PIN_HASH });
  return value;
}
async function obtenerPinSal() {
  const { value } = await Preferences.get({ key: KEYS$2.PIN_SAL });
  return value;
}
async function esPrimeraVez() {
  const { value } = await Preferences.get({ key: KEYS$2.INSTALADO });
  return !value;
}
async function marcarInstalado() {
  await Preferences.set({ key: KEYS$2.INSTALADO, value: "true" });
}
function perfilANegocioInfo(perfil) {
  return {
    id: perfil.id,
    nombre: perfil.nombre,
    nit: `${perfil.nit}-${perfil.dv}`
  };
}

async function obtenerEstadoAuth() {
  const primeraVez = await esPrimeraVez();
  if (primeraVez) return "primera-vez";
  const activa = await sesionActiva();
  if (activa) return "autenticado";
  return "login";
}
async function registrarUsuario(datos) {
  if (datos.correo && datos.password) {
    try {
      await createUserWithEmailAndPassword(auth, datos.correo.trim(), datos.password);
    } catch (err) {
      console.warn("[Soluciones Colina] Creación de cuenta en Firebase Auth omitida o existente:", err);
    }
  }
  const sal = generarSal();
  const pinHasheado = await hashPin(datos.pin, sal);
  await guardarPin(pinHasheado, sal);
  const perfil = {
    id: auth.currentUser?.uid || crypto.randomUUID(),
    nombre: datos.nombre,
    nit: datos.nit,
    dv: datos.dv,
    correo: datos.correo,
    telefono: datos.telefono,
    direccion: datos.direccion,
    ciudad: datos.ciudad,
    creadoEn: (/* @__PURE__ */ new Date()).toISOString()
  };
  await guardarPerfil(perfil, datos.pin, sal);
  await marcarInstalado();
  await iniciarSesion(pinHasheado);
  sincronizarPerfilNube(perfil).catch((err) => {
    console.warn("[Soluciones Colina] Sincronización en segundo plano diferida:", err);
  });
  return sal;
}
async function autenticarConCorreoYPassword(correo, password, pinPantallaLocal) {
  const cred = await signInWithEmailAndPassword(auth, correo.trim(), password);
  const sal = generarSal();
  const pinHasheado = await hashPin(pinPantallaLocal, sal);
  await guardarPin(pinHasheado, sal);
  const existente = await obtenerEmpresaAutenticada(cred.user.uid);
  const perfil = existente?.perfil || {
    id: cred.user.uid,
    nombre: cred.user.displayName || correo.split("@")[0],
    nit: "",
    dv: "",
    correo: cred.user.email || correo,
    creadoEn: (/* @__PURE__ */ new Date()).toISOString()
  };
  await guardarPerfil(perfil, pinPantallaLocal, sal);
  await marcarInstalado();
  await iniciarSesion(pinHasheado);
  return { sal, perfil };
}
async function autenticarConGoogleOAuth(pinPantallaLocal) {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  const cred = await signInWithPopup(auth, provider);
  const sal = generarSal();
  const pinHasheado = await hashPin(pinPantallaLocal, sal);
  await guardarPin(pinHasheado, sal);
  const existente = await obtenerEmpresaAutenticada(cred.user.uid);
  const perfil = existente?.perfil || {
    id: cred.user.uid,
    nombre: cred.user.displayName || "Empresa Google",
    nit: "",
    dv: "",
    correo: cred.user.email || "",
    creadoEn: (/* @__PURE__ */ new Date()).toISOString()
  };
  await guardarPerfil(perfil, pinPantallaLocal, sal);
  await marcarInstalado();
  await iniciarSesion(pinHasheado);
  return { sal, perfil };
}
async function verificarPin(pinIngresado) {
  const pinHashGuardado = await obtenerPinHash();
  const sal = await obtenerPinSal();
  if (!pinHashGuardado || !sal) return null;
  const { valido, requiereActualizarHash } = await verificarPin$1(pinIngresado, sal, pinHashGuardado);
  if (!valido) return null;
  if (requiereActualizarHash) {
    const nuevoHash = await hashPin(pinIngresado, sal);
    await guardarPin(nuevoHash, sal);
  }
  await iniciarSesion(pinHashGuardado);
  return sal;
}
async function salir() {
  try {
    if (auth.currentUser) {
      await signOut(auth);
    }
  } catch {
  }
  await cerrarSesion();
}

const KEYS$1 = {
  BIOMETRIA_ACTIVA: "sc_biometria_activa",
  BIOMETRIA_VAULT: "sc_biometria_vault",
  BIOMETRIA_SAL: "sc_biometria_sal",
  ULTIMO_USUARIO: "sc_ultimo_usuario"
};
async function esBiometriaSoportada() {
  try {
    if (typeof window !== "undefined" && window.PublicKeyCredential && typeof window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable === "function") {
      return await window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
    }
    return false;
  } catch {
    return false;
  }
}
async function esBiometriaConfigurada() {
  try {
    const { value: activa } = await Preferences.get({ key: KEYS$1.BIOMETRIA_ACTIVA });
    const { value: vault } = await Preferences.get({ key: KEYS$1.BIOMETRIA_VAULT });
    return activa === "true" && Boolean(vault);
  } catch {
    return false;
  }
}
async function guardarEnGestorContrasenas(username, pin, nombre) {
  try {
    let usuarioFinal = username?.trim();
    if (!usuarioFinal || usuarioFinal === "empresa" || usuarioFinal === "usuario-colina") {
      usuarioFinal = await obtenerUltimoUsuario();
    }
    if (!usuarioFinal || usuarioFinal === "empresa") {
      usuarioFinal = "Soluciones Colina";
    }
    await Preferences.set({ key: KEYS$1.ULTIMO_USUARIO, value: usuarioFinal });
    if (typeof window !== "undefined" && "PasswordCredential" in window && navigator.credentials && typeof navigator.credentials.store === "function") {
      const CredentialConstructor = window.PasswordCredential;
      const cred = new CredentialConstructor({
        id: usuarioFinal,
        password: pin,
        name: nombre || usuarioFinal
      });
      await navigator.credentials.store(cred);
      return true;
    }
    return false;
  } catch (err) {
    console.warn("[Soluciones Colina] No se pudo invocar el gestor de contraseñas nativo:", err);
    return false;
  }
}
async function recuperarDeGestorContrasenas() {
  try {
    if (typeof window !== "undefined" && navigator.credentials && typeof navigator.credentials.get === "function") {
      const cred = await navigator.credentials.get({
        password: true,
        mediation: "optional"
      });
      if (cred && cred.id && cred.password) {
        return {
          id: cred.id,
          password: cred.password
        };
      }
    }
    return null;
  } catch (err) {
    console.warn("[Soluciones Colina] No se pudo recuperar credencial de la bóveda:", err);
    return null;
  }
}
async function obtenerUltimoUsuario() {
  try {
    const { value } = await Preferences.get({ key: KEYS$1.ULTIMO_USUARIO });
    if (value && value !== "empresa" && value !== "usuario-colina") {
      return value;
    }
    const { value: configRaw } = await Preferences.get({ key: "sc_config_cuenta" });
    if (configRaw) {
      try {
        const cfg = JSON.parse(configRaw);
        if (cfg.correoContador) return cfg.correoContador;
        if (cfg.titularNombre) return cfg.titularNombre;
        if (cfg.nit) return `NIT ${cfg.nit}`;
      } catch {
      }
    }
    return value || "";
  } catch {
    return "";
  }
}
async function habilitarBiometria(identificador, pin, sal, nombreEmpresa) {
  try {
    if (typeof window !== "undefined" && window.PublicKeyCredential && navigator.credentials) {
      try {
        const challenge = crypto.getRandomValues(new Uint8Array(32));
        const userId = new TextEncoder().encode(identificador || "soluciones-colina-user");
        await navigator.credentials.create({
          publicKey: {
            challenge,
            rp: {
              name: "Soluciones Colina",
              id: window.location.hostname || "localhost"
            },
            user: {
              id: userId,
              name: identificador || "usuario@colina.com",
              displayName: nombreEmpresa || identificador || "Usuario Colina"
            },
            pubKeyCredParams: [
              { type: "public-key", alg: -7 },
              // ES256
              { type: "public-key", alg: -257 }
              // RS256
            ],
            authenticatorSelection: {
              authenticatorAttachment: "platform",
              userVerification: "required",
              residentKey: "preferred"
            },
            timeout: 6e4
          }
        });
      } catch (e) {
        console.warn("[Biometria] Desafío WebAuthn omitido o cancelado por el usuario, continuando con bóveda protegida:", e);
      }
    }
    const saltBoveda = generarSal();
    const payload = JSON.stringify({ pin, sal, fecha: (/* @__PURE__ */ new Date()).toISOString() });
    const bovedaCifrada = await cifrarBovedaBiometrica(payload, saltBoveda);
    await Preferences.set({ key: KEYS$1.BIOMETRIA_SAL, value: saltBoveda });
    await Preferences.set({ key: KEYS$1.BIOMETRIA_VAULT, value: bovedaCifrada });
    await Preferences.set({ key: KEYS$1.BIOMETRIA_ACTIVA, value: "true" });
    if (identificador) {
      await Preferences.set({ key: KEYS$1.ULTIMO_USUARIO, value: identificador });
    }
    await guardarEnGestorContrasenas(identificador, pin, nombreEmpresa);
    return true;
  } catch (err) {
    console.error("[Biometria] Error al habilitar biometría:", err);
    return false;
  }
}
async function autenticarConBiometria() {
  try {
    const { value: activa } = await Preferences.get({ key: KEYS$1.BIOMETRIA_ACTIVA });
    const { value: vault } = await Preferences.get({ key: KEYS$1.BIOMETRIA_VAULT });
    const { value: saltBoveda } = await Preferences.get({ key: KEYS$1.BIOMETRIA_SAL });
    if (activa !== "true" || !vault || !saltBoveda) {
      return null;
    }
    if (typeof window !== "undefined" && window.PublicKeyCredential && navigator.credentials) {
      try {
        const challenge = crypto.getRandomValues(new Uint8Array(32));
        await navigator.credentials.get({
          publicKey: {
            challenge,
            userVerification: "required",
            timeout: 6e4
          }
        });
      } catch (err) {
        console.warn("[Biometria] Verificación biométrica cancelada o no respondida:", err);
        return null;
      }
    }
    try {
      const enc = new TextEncoder();
      const decStr = await descifrarBovedaBiometrica(vault, saltBoveda);
      if (!decStr) return null;
      const parsed = JSON.parse(decStr);
      if (parsed.sal && parsed.pin) {
        return { sal: parsed.sal, pin: parsed.pin };
      }
    } catch (e) {
      console.error("[Biometria] Error al abrir bóveda biométrica:", e);
      return null;
    }
    return null;
  } catch (err) {
    console.error("[Biometria] Error en autenticación biométrica:", err);
    return null;
  }
}
async function deshabilitarBiometria() {
  await Preferences.remove({ key: KEYS$1.BIOMETRIA_ACTIVA });
  await Preferences.remove({ key: KEYS$1.BIOMETRIA_VAULT });
  await Preferences.remove({ key: KEYS$1.BIOMETRIA_SAL });
}
async function descifrarBovedaBiometrica(vaultBase64, saltBase64) {
  try {
    const raw = atob(vaultBase64);
    const bytes = Uint8Array.from(raw, (c) => c.charCodeAt(0));
    const iv = bytes.slice(0, 12);
    const datosCifrados = bytes.slice(12);
    const sal = Uint8Array.from(atob(saltBase64), (c) => c.charCodeAt(0));
    const enc = new TextEncoder();
    const claveMaterial = await crypto.subtle.importKey(
      "raw",
      sal.buffer.slice(sal.byteOffset, sal.byteOffset + sal.byteLength),
      "PBKDF2",
      false,
      ["deriveKey"]
    );
    const clave = await crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt: sal.buffer.slice(sal.byteOffset, sal.byteOffset + sal.byteLength),
        iterations: 1e5,
        hash: "SHA-256"
      },
      claveMaterial,
      { name: "AES-GCM", length: 256 },
      false,
      ["decrypt"]
    );
    const desencriptado = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv },
      clave,
      datosCifrados
    );
    return new TextDecoder().decode(desencriptado);
  } catch {
    return null;
  }
}
async function cifrarBovedaBiometrica(payload, saltBase64) {
  const enc = new TextEncoder();
  const sal = Uint8Array.from(atob(saltBase64), (c) => c.charCodeAt(0));
  const claveMaterial = await crypto.subtle.importKey(
    "raw",
    sal.buffer.slice(sal.byteOffset, sal.byteOffset + sal.byteLength),
    "PBKDF2",
    false,
    ["deriveKey"]
  );
  const clave = await crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: sal.buffer.slice(sal.byteOffset, sal.byteOffset + sal.byteLength),
      iterations: 1e5,
      hash: "SHA-256"
    },
    claveMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"]
  );
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const datosCifrados = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    clave,
    enc.encode(payload)
  );
  const resultado = new Uint8Array(iv.length + datosCifrados.byteLength);
  resultado.set(iv, 0);
  resultado.set(new Uint8Array(datosCifrados), iv.length);
  return btoa(String.fromCharCode(...resultado));
}

const ColinaIcon = ({
  nombre,
  tam = 24,
  estilo = "linea",
  color = "currentColor",
  className = "",
  ...rest
}) => {
  const strokeWidth = 1.5;
  const fill = estilo === "relleno" ? color : "none";
  const stroke = estilo === "relleno" ? "none" : color;
  const renderIcono = () => {
    switch (nombre) {
      case "inicio":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 10.5L12 3l9 7.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 9v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 21v-6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6" })
        ] });
      case "factura":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 3h14a1 1 0 0 1 1 1v17l-3-2-3 2-3-2-3 2-3-2V4a1 1 0 0 1 1-1z" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 8h8" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 12h8" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 16h5" })
        ] });
      case "reportes":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 21h18" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 21V12a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v9" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M11 21V8a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v13" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M16 21V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v17" })
        ] });
      case "contador":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3", y: "6", width: "18", height: "15", rx: "2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 11h18" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M10 15h4" })
        ] });
      case "escanear":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 8V5a1 1 0 0 1 1-1h3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M16 4h3a1 1 0 0 1 1 1v3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20 16v3a1 1 0 0 1-1 1h-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 20H5a1 1 0 0 1-1-1v-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 12h16", strokeDasharray: "2 2" })
        ] });
      case "perfil":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "8", r: "4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 20c0-3.866 3.134-7 7-7s7 3.134 7 7" })
        ] });
      case "respaldo":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 12v6" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 15l3-3 3 3" })
        ] });
      case "ajustes":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" })
        ] });
      case "clientes":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "9.5", cy: "7", r: "3.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M22 21v-2a4 4 0 0 0-3-3.87" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M16 3.13a3.5 3.5 0 0 1 0 6.75" })
        ] });
      case "productos":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3.27 6.96L12 12.01l8.73-5.05" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 22.08V12" })
        ] });
      case "resoluciones":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "4", y: "3", width: "16", height: "18", rx: "2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 7h8" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 11h8" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "16", r: "1.5" })
        ] });
      case "certificado":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 2l7 3.5v6c0 5-3.5 8.5-7 10.5-3.5-2-7-5.5-7-10.5v-6L12 2z" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 11.5l2 2 4-4" })
        ] });
      case "ambiente":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 13a7 7 0 0 1 14 0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8.5 15.5a4 4 0 0 1 7 0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "18", r: "1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 2v3" })
        ] });
      case "seguridad":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "5", y: "11", width: "14", height: "10", rx: "2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 11V7a4 4 0 0 1 8 0v4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "16", r: "1" })
        ] });
      case "notificaciones":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M13.73 21a2 2 0 0 1-3.46 0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "18", cy: "4", r: "2.5", fill: "#e8c872", stroke: "none" })
        ] });
      case "correo":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3", y: "5", width: "18", height: "14", rx: "2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 7l9 6 9-6" })
        ] });
      case "camara":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "13", r: "4" })
        ] });
      case "mas":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 5v14" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 12h14" })
        ] });
      case "volver":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M19 12H5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 19l-7-7 7-7" })
        ] });
      case "cerrar":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18 6L6 18" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 6l12 12" })
        ] });
      case "check":
        return /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20 6L9 17l-5-5" });
      case "buscar":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "11", cy: "11", r: "7" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 21l-4.35-4.35" })
        ] });
      case "descargar":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M7 10l5 5 5-5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 15V3" })
        ] });
      case "compartir":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "18", cy: "5", r: "3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "6", cy: "12", r: "3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "18", cy: "19", r: "3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8.59 13.51l6.83 3.98" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M15.41 6.51l-6.82 3.98" })
        ] });
      case "copiar":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
        ] });
      case "luna":
        return /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" });
      case "sol":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" })
        ] });
      case "ojo":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "3" })
        ] });
      case "ojo-cerrado":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M1 1l22 22" })
        ] });
      case "alerta":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 9v4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 17h.01" })
        ] });
      case "info":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "9" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 8h.01" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M11 12h1v4h1" })
        ] });
      case "editar":
        return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" }) });
      case "basura":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 6h18" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
        ] });
      case "filtro":
        return /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" });
      case "subir":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M17 8l-5-5-5 5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 3v12" })
        ] });
      case "huella":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 2a9 9 0 0 0-9 9c0 3.6 1.8 6.7 4.5 8.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 6a5 5 0 0 0-5 5c0 2 .9 3.8 2.3 5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 10a1 1 0 0 0-1 1c0 1.2.6 2.3 1.5 3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M17 11c0 3-1.8 5.7-4.5 7" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 11c0 4.2-2.3 8-6 10" })
        ] });
      case "rostro":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M7 3H4a1 1 0 0 0-1 1v3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M17 3h3a1 1 0 0 1 1 1v3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 17v3a1 1 0 0 1-1 1h-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 17v3a1 1 0 0 0 1 1h3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "9", cy: "10", r: "1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "15", cy: "10", r: "1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 12v2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9.5 16.5c1 .8 2 .8 3 0" })
        ] });
      case "chevron-derecha":
        return /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 18l6-6-6-6" });
      case "chevron-abajo":
        return /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 9l6 6 6-6" });
      case "archivo-xml":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14 2v6h6" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9.5 13l-1.5 3 1.5 3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14.5 13l1.5 3-1.5 3" })
        ] });
      case "archivo-pdf":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14 2v6h6" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 14h3a1.5 1.5 0 0 1 0 3H9v3" })
        ] });
      case "archivo-zip":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14 2v6h6" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M10 12h1v2h-1zM11 14h1v2h-1zM10 16h1v2h-1z" })
        ] });
      case "salir":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "16 17 21 12 16 7" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "21", y1: "12", x2: "9", y2: "12" })
        ] });
      case "exito":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "22 4 12 14.01 9 11.01" })
        ] });
      case "globo":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "10" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "2", y1: "12", x2: "22", y2: "12" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" })
        ] });
      case "nube":
        return /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" });
      case "empresa":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "4", y: "2", width: "16", height: "20", rx: "2", ry: "2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 22v-4h6v4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01" })
        ] });
      case "configuracion":
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" })
        ] });
      default:
        return /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "10" });
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: tam,
      height: tam,
      viewBox: "0 0 24 24",
      fill,
      stroke,
      strokeWidth,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: `colina-icon ${className}`,
      "aria-hidden": "true",
      ...rest,
      children: renderIcono()
    }
  );
};

const RegistroScreen = ({ onRegistrado, onIrALogin }) => {
  const [paso, setPaso] = reactExports.useState("empresa");
  const [cargando, setCargando] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const [licenciaClave, setLicenciaClave] = reactExports.useState("");
  const [nombre, setNombre] = reactExports.useState("");
  const [nit, setNit] = reactExports.useState("");
  const [dv, setDv] = reactExports.useState("");
  const [correo, setCorreo] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [telefono, setTelefono] = reactExports.useState("");
  const [ciudad, setCiudad] = reactExports.useState("");
  const [aceptaTerminosLey1581, setAceptaTerminosLey1581] = reactExports.useState(false);
  const [pin, setPin] = reactExports.useState("");
  const [pinConfirm, setPinConfirm] = reactExports.useState("");
  const soloNumeros = (val, setter, max) => {
    const limpio = val.replace(/\D/g, "").slice(0, max);
    setter(limpio);
  };
  const formatearLicencia = (val) => {
    const limpio = val.toUpperCase().replace(/[^A-Z0-9-]/g, "");
    setLicenciaClave(limpio);
  };
  const validarEmpresa = () => {
    if (!nombre.trim()) return "El nombre de la empresa es obligatorio";
    if (!nit.trim() || nit.length < 7) return "NIT inválido (mínimo 7 dígitos)";
    if (!dv.trim()) return "El dígito de verificación es obligatorio";
    if (!correo.includes("@")) return "Correo electrónico inválido";
    if (password.length < 6) return "La contraseña debe tener al menos 6 caracteres";
    return "";
  };
  const validarPin = () => {
    if (pin.length !== 6) return "El PIN debe tener exactamente 6 dígitos";
    if (pin !== pinConfirm) return "Los PINs no coinciden";
    return "";
  };
  const avanzarEmpresa = () => {
    const err = validarEmpresa();
    if (err) {
      setError(err);
      return;
    }
    setError("");
    setPaso("pin");
  };
  const avanzarPin = () => {
    const err = validarPin();
    if (err) {
      setError(err);
      return;
    }
    setError("");
    setPaso("confirmacion");
  };
  const confirmarRegistro = async () => {
    if (!aceptaTerminosLey1581) {
      setError("Debes aceptar los Términos de Uso, Licencia de Software y Política de Tratamiento de Datos (Ley 1581 de 2012) para continuar.");
      return;
    }
    setCargando(true);
    setError("");
    try {
      const datos = {
        nombre,
        nit,
        dv,
        correo,
        pin,
        password,
        licenciaClave: licenciaClave.trim() || void 0,
        aceptaTerminosLey1581,
        telefono,
        ciudad
      };
      const sal = await registrarUsuario(datos);
      const identificador = datos.correo || datos.nit || datos.nombre;
      const claveAGuardar = datos.password || datos.pin;
      await guardarEnGestorContrasenas(identificador, claveAGuardar, datos.nombre);
      const biometriaSop = await esBiometriaSoportada();
      if (biometriaSop) {
        await habilitarBiometria(identificador, datos.pin, sal, datos.nombre);
      }
      onRegistrado(sal, datos.pin);
    } catch {
      setError("Error al guardar los datos. Intenta de nuevo.");
    } finally {
      setCargando(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "auth-root", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(GoldenParticlesLogo, { size: 48, mostrarAura: true }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "auth-titulo font-serif", children: "Activar cuenta" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "auth-sub", children: [
      paso === "empresa" && "Activa tu licencia y registra los datos de tu empresa",
      paso === "pin" && "Crea tu PIN local de bloqueo de pantalla",
      paso === "confirmacion" && "Confirma tu información y autorización Habeas Data"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-switcher", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "auth-switch-btn",
          onClick: onIrALogin,
          children: "Iniciar sesión"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "auth-switch-btn activo",
          children: "Activar licencia"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pasos-indicador", children: ["empresa", "pin", "confirmacion"].map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `paso-dot ${paso === p ? "activo" : ""} ${["pin", "confirmacion"].indexOf(paso) > i - 1 || paso === "confirmacion" ? "completado" : ""}` }, p)) }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "auth-error", children: error }),
    paso === "empresa" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-form auth-form-grid", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo campo-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Clave de Licencia Certificada * (Emitida por Aponte SAS)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: "campo-input font-mono",
            type: "text",
            placeholder: "FE-XXXXX-XXXXX-XXXXX-XXXXX",
            value: licenciaClave,
            onChange: (e) => formatearLicencia(e.target.value),
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo campo-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Nombre / Razón Social *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: "campo-input",
            type: "text",
            placeholder: "Ej: La Gran Colina Arquitectos",
            value: nombre,
            onChange: (e) => setNombre(e.target.value),
            autoComplete: "organization"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "NIT *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-nit-dv-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: "campo-input campo-flex",
              type: "text",
              inputMode: "numeric",
              placeholder: "100120471",
              value: nit,
              onChange: (e) => soloNumeros(e.target.value, setNit, 12)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "campo-guion", children: "-" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              className: "campo-input campo-dv",
              type: "text",
              inputMode: "numeric",
              placeholder: "4",
              value: dv,
              onChange: (e) => soloNumeros(e.target.value, setDv, 1)
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Correo electrónico *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: "campo-input",
            type: "email",
            placeholder: "empresa@correo.com",
            value: correo,
            onChange: (e) => setCorreo(e.target.value),
            autoComplete: "email"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo campo-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Contraseña de Cuenta *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: "campo-input",
            type: "password",
            placeholder: "Mínimo 6 caracteres",
            value: password,
            onChange: (e) => setPassword(e.target.value),
            autoComplete: "new-password"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Teléfono (opcional)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: "campo-input",
            type: "tel",
            placeholder: "300 123 4567",
            value: telefono,
            onChange: (e) => setTelefono(e.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Ciudad (opcional)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: "campo-input",
            type: "text",
            placeholder: "Bogotá D.C., Medellín...",
            value: ciudad,
            onChange: (e) => setCiudad(e.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "campo-grupo campo-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn-auth-primario", onClick: avanzarEmpresa, children: "Continuar →" }) })
    ] }),
    paso === "pin" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-form", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "pin-descripcion", children: [
        "Tu PIN cifra los datos locales en este dispositivo con Argon2id. ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Nunca se envía a la nube." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "PIN de 6 dígitos *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: "campo-input pin-input",
            type: "password",
            inputMode: "numeric",
            maxLength: 6,
            placeholder: "••••••",
            value: pin,
            onChange: (e) => soloNumeros(e.target.value, setPin, 6)
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Confirmar PIN *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            className: "campo-input pin-input",
            type: "password",
            inputMode: "numeric",
            maxLength: 6,
            placeholder: "••••••",
            value: pinConfirm,
            onChange: (e) => soloNumeros(e.target.value, setPinConfirm, 6)
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-btn-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn-auth-secundario", onClick: () => {
          setError("");
          setPaso("empresa");
        }, children: "← Atrás" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn-auth-primario", onClick: avanzarPin, children: "Continuar →" })
      ] })
    ] }),
    paso === "confirmacion" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-form", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "confirmacion-resumen", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "confirmacion-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-label", children: "Licencia" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-valor", children: licenciaClave || "Simulación (Sin validez DIAN)" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "confirmacion-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-label", children: "Empresa" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-valor", children: nombre })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "confirmacion-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-label", children: "NIT" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "confirmacion-valor", children: [
            nit,
            "-",
            dv
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "confirmacion-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-label", children: "Correo" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-valor", children: correo })
        ] }),
        ciudad && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "confirmacion-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-label", children: "Ciudad" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-valor", children: ciudad })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "confirmacion-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-label", children: "PIN Local" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "confirmacion-valor", children: "•••••• (Argon2id)" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "aviso-privacidad", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "checkbox",
            checked: aceptaTerminosLey1581,
            onChange: (e) => setAceptaTerminosLey1581(e.target.checked)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "seguridad", tam: 15 }),
          " Acepto los ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Términos de Uso, Licencia de Software (1 año renovable)" }),
          " y la ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Política de Tratamiento de Datos Personales (Ley 1581 de 2012)" }),
          " de ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "APONTE SAS / Colina Studio" }),
          "."
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-btn-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn-auth-secundario", onClick: () => {
          setError("");
          setPaso("pin");
        }, children: "← Atrás" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn-auth-primario", onClick: confirmarRegistro, disabled: cargando, children: cargando ? "Activando..." : "Activar y crear cuenta" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-footer-switch", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "¿Ya tienes una cuenta registrada?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "auth-link-btn",
          onClick: onIrALogin,
          children: "Iniciar sesión →"
        }
      )
    ] })
  ] }) });
};

const DiagnosticoBovedaModal = ({
  onCerrar,
  onProbarAccesoBoveda
}) => {
  const [items, setItems] = reactExports.useState([]);
  const [probandoGuardado, setProbandoGuardado] = reactExports.useState(false);
  const [resultadoPrueba, setResultadoPrueba] = reactExports.useState(null);
  const [usuarioActual, setUsuarioActual] = reactExports.useState("");
  reactExports.useEffect(() => {
    ejecutarDiagnostico();
  }, []);
  const ejecutarDiagnostico = async () => {
    const nuevos = [];
    const u = await obtenerUltimoUsuario();
    setUsuarioActual(u || "Cuenta Verificada");
    const esHttps = typeof window !== "undefined" && window.isSecureContext;
    nuevos.push({
      titulo: "Protocolo Seguro (HTTPS)",
      descripcion: "Google Password Manager y la Bóveda de contraseñas exigen conexión HTTPS cifrada.",
      estado: esHttps ? "ok" : "error",
      detalle: esHttps ? `Conexión HTTPS segura activa en ${window.location.hostname}` : "Sitio sin cifrado HTTPS. Google bloquea la bóveda en conexiones no seguras."
    });
    const tieneCredApi = typeof window !== "undefined" && "credentials" in navigator && typeof navigator.credentials.get === "function";
    nuevos.push({
      titulo: "API de Bóveda Google (Credential Management)",
      descripcion: "Permite a la aplicación comunicarse con passwords.google.com de tu cuenta.",
      estado: tieneCredApi ? "ok" : "error",
      detalle: tieneCredApi ? "API nativa de Google Chrome disponible y lista para almacenar contraseñas." : "Tu navegador no soporta la API de credenciales nativa. Usa Google Chrome actualizado."
    });
    const tienePasswordCred = typeof window !== "undefined" && "PasswordCredential" in window;
    nuevos.push({
      titulo: "Soporte PasswordCredential",
      descripcion: "Permite sincronizar el PIN y contraseña en el Administrador de Contraseñas de Google.",
      estado: tienePasswordCred ? "ok" : "alerta",
      detalle: tienePasswordCred ? "Soporte completo para guardar PIN/contraseña en tu cuenta Google." : "Soporte parcial. Se recomienda usar Google Chrome para máxima compatibilidad."
    });
    const tieneBiometria = await esBiometriaSoportada();
    nuevos.push({
      titulo: "Biometría y Autenticador de Plataforma",
      descripcion: "Soporte para desbloqueo con huella dactilar, Face ID o Windows Hello.",
      estado: tieneBiometria ? "ok" : "alerta",
      detalle: tieneBiometria ? "Hardware biométrico o Windows Hello detectado en este dispositivo." : "No se detectó lector biométrico en este equipo. Usa el PIN o Bóveda Google."
    });
    nuevos.push({
      titulo: "Lista de Sitios Rechazados de Chrome",
      descripcion: 'Si pulsaste "Nunca" anteriormente, Chrome silencia el guardado.',
      estado: "ok",
      detalle: 'Verifica en chrome://password-manager/settings que lagrancolinaarquitectos.com no esté en "Sitios rechazados".'
    });
    setItems(nuevos);
  };
  const handleProbarGuardado = async () => {
    setProbandoGuardado(true);
    setResultadoPrueba(null);
    try {
      const id = usuarioActual || "Cuenta Verificada";
      const exito = await guardarEnGestorContrasenas(id, "123456", "Soluciones Colina");
      if (exito) {
        setResultadoPrueba('¡Solicitud enviada a Google! Si Chrome muestra la barra flotante arriba, presiona "Guardar".');
      } else {
        setResultadoPrueba('Tu navegador rechazó la solicitud automática. Asegúrate de tener activado "Preguntar si quiero guardar contraseñas" en Chrome.');
      }
    } catch (err) {
      setResultadoPrueba(`Error en prueba: ${err.message || "No se pudo comunicar con Google Chrome"}`);
    } finally {
      setProbandoGuardado(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "modal-overlay", onClick: onCerrar, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-contenido diagnostico-modal", onClick: (e) => e.stopPropagation(), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-header-titulo", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "seguridad", tam: 22, color: "var(--color-gold)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "Diagnóstico de Bóveda Google" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn-modal-cerrar", onClick: onCerrar, "aria-label": "Cerrar diagnóstico", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "cerrar", tam: 18 }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "diagnostico-intro", children: [
      "Verificación del estado de comunicación entre ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Soluciones Colina" }),
      " y el",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Administrador de Contraseñas de Google" }),
      " para tu cuenta."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "diagnostico-lista", children: items.map((item, idx) => {
      const estadoClase = item.estado === "ok" ? "estado-ok" : item.estado === "alerta" ? "estado-alerta" : "estado-error";
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `diagnostico-item ${estadoClase}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "diagnostico-icono", children: [
          item.estado === "ok" && /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "check", tam: 18, color: "#27ae60" }),
          item.estado === "alerta" && /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "alerta", tam: 18, color: "#e67e22" }),
          item.estado === "error" && /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "alerta", tam: 18, color: "#c0392b" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "diagnostico-info", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "diagnostico-titulo", children: item.titulo }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "diagnostico-detalle", children: item.detalle })
        ] })
      ] }, idx);
    }) }),
    resultadoPrueba && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "diagnostico-resultado-box", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "info", tam: 16, color: "var(--color-marca)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: resultadoPrueba })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "diagnostico-acciones", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "btn-diagnostico-probar",
          onClick: handleProbarGuardado,
          disabled: probandoGuardado,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "seguridad", tam: 16 }),
            probandoGuardado ? "Enviando a Google..." : "Probar Guardado en Google Ahora"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "btn-diagnostico-login",
          onClick: () => {
            onCerrar();
            onProbarAccesoBoveda();
          },
          children: "Probar Entrada con Bóveda de Google →"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "diagnostico-guia-chrome", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "¿Chrome no te muestra el mensaje de guardar?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          "Abre una nueva pestaña en Google Chrome y escribe: ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "chrome://password-manager/settings" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          "Revisa que esté activado ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "«Preguntar si quiero guardar contraseñas»" }),
          "."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          "En ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "«Sitios y aplicaciones rechazados»" }),
          ", si aparece ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "lagrancolinaarquitectos.com" }),
          ", elimínalo pulsando la ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "X" }),
          "."
        ] })
      ] })
    ] })
  ] }) });
};

const LoginScreen = ({ onAutenticado, onIrARegistro }) => {
  const [pin, setPin] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  const [cargando, setCargando] = reactExports.useState(false);
  const [intentos, setIntentos] = reactExports.useState(0);
  const [tieneCuentaGuardada, setTieneCuentaGuardada] = reactExports.useState(null);
  const [usuarioRecordado, setUsuarioRecordado] = reactExports.useState("");
  const [biometriaDisponible, setBiometriaDisponible] = reactExports.useState(false);
  const [, setBiometriaConfigurada] = reactExports.useState(false);
  const [modoNube, setModoNube] = reactExports.useState(false);
  const [correoNube, setCorreoNube] = reactExports.useState("");
  const [passwordNube, setPasswordNube] = reactExports.useState("");
  const [pinNube, setPinNube] = reactExports.useState("");
  const [credencialBoveda, setCredencialBoveda] = reactExports.useState(null);
  const [mostrarDiagnostico, setMostrarDiagnostico] = reactExports.useState(false);
  const inputRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    obtenerUltimoUsuario().then((u) => {
      if (u && u !== "empresa") {
        setUsuarioRecordado(u);
        setCorreoNube(u);
      }
    });
    recuperarDeGestorContrasenas().then((cred) => {
      if (cred && cred.password) {
        setCredencialBoveda(cred);
        if (cred.id && cred.id !== "empresa") {
          setUsuarioRecordado(cred.id);
          setCorreoNube(cred.id);
        }
        if (cred.password.length !== 6 || !/^\d{6}$/.test(cred.password)) {
          setPasswordNube(cred.password);
        }
      }
    });
    esBiometriaSoportada().then((sop) => {
      setBiometriaDisponible(sop);
    });
    obtenerPinHash().then(async (hash) => {
      if (hash) {
        setTieneCuentaGuardada(true);
        setModoNube(false);
        setTimeout(() => inputRef.current?.focus(), 300);
        const biometriaActiva = await esBiometriaConfigurada();
        setBiometriaConfigurada(biometriaActiva);
      } else {
        setTieneCuentaGuardada(false);
        setModoNube(true);
      }
    }).catch(() => {
      setTieneCuentaGuardada(false);
      setModoNube(true);
    });
  }, []);
  const handlePinChange = async (valor) => {
    const limpio = valor.replace(/\D/g, "").slice(0, 6);
    setPin(limpio);
    setError("");
    if (limpio.length === 6) {
      await verificarLocal(limpio);
    }
  };
  const verificarLocal = async (pinIngresado) => {
    setCargando(true);
    try {
      const sal = await verificarPin(pinIngresado);
      if (sal) {
        const user = usuarioRecordado || correoNube || "Soluciones Colina";
        await guardarEnGestorContrasenas(user, pinIngresado, "Soluciones Colina");
        onAutenticado(sal, pinIngresado);
      } else {
        const nuevosIntentos = intentos + 1;
        setIntentos(nuevosIntentos);
        setPin("");
        setError(
          nuevosIntentos >= 3 ? `PIN incorrecto. ${5 - nuevosIntentos} intentos restantes.` : "PIN incorrecto. Intenta de nuevo."
        );
        inputRef.current?.focus();
      }
    } catch {
      setError("Error al verificar PIN. Intenta de nuevo.");
      setPin("");
    } finally {
      setCargando(false);
    }
  };
  const handleLoginBiometrico = async () => {
    setCargando(true);
    setError("");
    try {
      const cred = await autenticarConBiometria();
      if (cred && cred.sal && cred.pin) {
        const user = usuarioRecordado || "Soluciones Colina";
        await guardarEnGestorContrasenas(user, cred.pin, "Soluciones Colina");
        onAutenticado(cred.sal, cred.pin);
        return;
      }
      setError("No se pudo verificar la huella o rostro. Ingresa tu PIN de 6 dígitos.");
    } catch {
      setError("Error en autenticación biométrica. Ingresa tu PIN.");
    } finally {
      setCargando(false);
    }
  };
  const handleLoginNube = async (e) => {
    e.preventDefault();
    if (!correoNube.trim() || !correoNube.includes("@")) {
      setError("Ingresa tu correo electrónico registrado");
      return;
    }
    if (!passwordNube || passwordNube.length < 6) {
      setError("Ingresa tu contraseña de acceso (mínimo 6 caracteres)");
      return;
    }
    if (pinNube.length !== 6) {
      setError("Define un PIN local de 6 dígitos para proteger este dispositivo");
      return;
    }
    setCargando(true);
    setError("");
    try {
      const res = await autenticarConCorreoYPassword(correoNube, passwordNube, pinNube);
      await guardarEnGestorContrasenas(correoNube, passwordNube, res.perfil?.nombre || "Soluciones Colina");
      onAutenticado(res.sal, pinNube);
    } catch (err) {
      setError(err?.message || "Credenciales inválidas o cuenta no encontrada en Firebase Auth.");
    } finally {
      setCargando(false);
    }
  };
  const handleEntrarConBovedaGoogle = async () => {
    setCargando(true);
    setError("");
    try {
      if (typeof window === "undefined" || !navigator.credentials || typeof navigator.credentials.get !== "function") {
        setError("Tu navegador no tiene activa la API de Bóveda de Google. Usa Google Chrome actualizado.");
        return;
      }
      const cred = await navigator.credentials.get({
        password: true,
        mediation: "optional"
      });
      if (!cred || !cred.password) {
        setError("No se seleccionó ninguna contraseña de la Bóveda de Google. Puedes ingresar con tu PIN de 6 dígitos.");
        return;
      }
      if (cred.id && cred.id !== "empresa") {
        setUsuarioRecordado(cred.id);
      }
      if (cred.password.length === 6 && /^\d{6}$/.test(cred.password)) {
        setPin(cred.password);
        await verificarLocal(cred.password);
      } else {
        setModoNube(true);
        setCorreoNube(cred.id);
        setPasswordNube(cred.password);
        const res = await autenticarConCorreoYPassword(cred.id, cred.password, pinNube.length === 6 ? pinNube : "000000");
        onAutenticado(res.sal, pinNube.length === 6 ? pinNube : "000000");
      }
    } catch (err) {
      console.warn("[Bóveda Google] Error al recuperar credencial:", err);
      if (err.name === "NotAllowedError") {
        setError("Acceso a la Bóveda de Google cancelado. Si tienes guardada la clave en Google, vuelve a presionar el botón.");
      } else {
        setError(`Error de Bóveda Google: ${err.message || "Verifica la configuración de contraseñas de Chrome."}`);
      }
    } finally {
      setCargando(false);
    }
  };
  const handleLoginGoogle = async () => {
    const pinLocal = pinNube.length === 6 ? pinNube : "000000";
    setCargando(true);
    setError("");
    try {
      const res = await autenticarConGoogleOAuth(pinLocal);
      onAutenticado(res.sal, pinLocal);
    } catch (err) {
      console.error("[Google OAuth] Error:", err);
      if (err?.code === "auth/unauthorized-domain") {
        setError("El dominio lagrancolinaarquitectos.com debe ser autorizado en la consola de Firebase (Authentication > Settings > Dominios autorizados).");
      } else if (err?.code === "auth/popup-blocked") {
        setError("El navegador bloqueó la ventana emergente de Google. Permite ventanas emergentes para este sitio.");
      } else if (err?.code === "auth/popup-closed-by-user") {
        setError("Ventana de acceso con Google cerrada.");
      } else {
        setError(err?.message || "No se pudo completar el inicio de sesión con Google.");
      }
    } finally {
      setCargando(false);
    }
  };
  const bloqueado = intentos >= 5;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "auth-root", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(GoldenParticlesLogo, { size: 48, mostrarAura: true }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "auth-titulo font-serif", children: "Soluciones Colina" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "auth-sub", children: modoNube ? "Autenticación segura con Correo o Google" : "Desbloqueo local con PIN o biometría" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-switcher", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "auth-switch-btn activo",
          children: "Iniciar sesión"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "auth-switch-btn",
          onClick: onIrARegistro,
          children: "Activar licencia"
        }
      )
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "auth-error", children: error }),
    modoNube ? /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { id: "auth-nube-form", className: "auth-form login-nube-form", onSubmit: handleLoginNube, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Correo Electrónico *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "nube-username",
            name: "username",
            className: "campo-input",
            type: "email",
            placeholder: "empresa@correo.com",
            value: correoNube,
            onChange: (e) => setCorreoNube(e.target.value),
            autoComplete: "email",
            disabled: cargando,
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "Contraseña *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "nube-account-password",
            name: "password",
            className: "campo-input",
            type: "password",
            placeholder: "Tu contraseña de Soluciones Colina",
            value: passwordNube,
            onChange: (e) => setPasswordNube(e.target.value),
            disabled: cargando,
            autoComplete: "current-password",
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "campo-grupo", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "campo-label", children: "PIN de bloqueo local en este equipo (6 dígitos) *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "nube-pin-local",
            name: "pin-local",
            className: "campo-input pin-input",
            type: "password",
            inputMode: "numeric",
            maxLength: 6,
            placeholder: "••••••",
            value: pinNube,
            onChange: (e) => setPinNube(e.target.value.replace(/\D/g, "").slice(0, 6)),
            disabled: cargando,
            autoComplete: "off",
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "submit",
          className: "btn-auth-primario",
          disabled: cargando,
          children: cargando ? "Autenticando..." : "Entrar con Correo y Contraseña →"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "btn-auth-secundario",
          onClick: handleLoginGoogle,
          disabled: cargando,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "globo", tam: 16 }),
            " Continuar con Google"
          ]
        }
      ),
      tieneCuentaGuardada && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "login-modo-toggle",
          onClick: () => {
            setModoNube(false);
            setError("");
          },
          children: "← Usar PIN local o Huella en este equipo"
        }
      )
    ] }) : (
      /* ── MODO 2: PIN DIRECTO DE BLOQUEO DE PANTALLA EN EQUIPO RECONOCIDO ── */
      bloqueado ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-bloqueado", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "seguridad", tam: 18 }),
        " Acceso bloqueado por múltiples intentos fallidos.",
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        "Reinicia la app e intenta de nuevo."
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "form",
        {
          id: "auth-local-pin-form",
          className: "auth-form",
          onSubmit: (e) => {
            e.preventDefault();
            if (pin.length === 6) verificarLocal(pin);
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-cuenta-identificador", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "auth-cuenta-label", children: "Cuenta:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "auth-cuenta-nombre", children: usuarioRecordado || "Soluciones Colina" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "text",
                  name: "username",
                  id: "auth-local-username",
                  autoComplete: "username",
                  value: usuarioRecordado || "Soluciones Colina",
                  onChange: (e) => setUsuarioRecordado(e.target.value),
                  tabIndex: -1,
                  className: "input-autofill-oculto",
                  "aria-label": "Nombre de cuenta o correo"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "btn-boveda-google-directo",
                onClick: handleEntrarConBovedaGoogle,
                disabled: cargando || bloqueado,
                title: "Entrar con contraseña guardada en el Administrador de Contraseñas de Google",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "seguridad", tam: 18, color: "var(--color-gold)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: credencialBoveda ? `Entrar con Bóveda de Google (${credencialBoveda.id})` : "Entrar con Bóveda de Google" })
                ]
              }
            ),
            biometriaDisponible && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "btn-biometria-login",
                onClick: handleLoginBiometrico,
                disabled: cargando || bloqueado,
                "aria-label": "Ingresar con Huella dactilar o Face ID (Google / Apple)",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "btn-biometria-iconos", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "huella", tam: 22, color: "var(--color-marca)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "rostro", tam: 20, color: "var(--color-marca)" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Entrar con Huella o Face ID" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pin-contenedor-wrapper", onClick: () => inputRef.current?.focus(), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pin-dots-row", children: Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `pin-dot ${i < pin.length ? "lleno" : ""} ${error && i < pin.length ? "error" : ""}`
                },
                i
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ref: inputRef,
                  id: "auth-local-password",
                  name: "password",
                  className: "pin-input-interactivo",
                  type: "password",
                  inputMode: "numeric",
                  maxLength: 6,
                  value: pin,
                  onChange: (e) => handlePinChange(e.target.value),
                  disabled: cargando || bloqueado,
                  autoComplete: "current-password",
                  "aria-label": "PIN de desbloqueo"
                }
              )
            ] }),
            cargando && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "auth-cargando", children: "Verificando..." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "pin-hint", children: biometriaDisponible ? "Usa tu Bóveda de Google, tu huella/Face ID o escribe tu PIN de 6 dígitos" : "Escribe tu PIN de 6 dígitos o usa tu Bóveda de Google" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "btn-diagnostico-enlace",
                onClick: () => setMostrarDiagnostico(true),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "info", tam: 14 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "¿Fallas con Google? Diagnóstico de Bóveda y Contraseñas" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "login-modo-toggle",
                onClick: () => {
                  setModoNube(true);
                  setError("");
                },
                children: "¿Ingresar con Correo o Google en otra cuenta?"
              }
            )
          ]
        }
      )
    ),
    mostrarDiagnostico && /* @__PURE__ */ jsxRuntimeExports.jsx(
      DiagnosticoBovedaModal,
      {
        onCerrar: () => setMostrarDiagnostico(false),
        onProbarAccesoBoveda: handleEntrarConBovedaGoogle
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-footer-switch", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "¿Tienes una licencia de Colina Studio?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "auth-link-btn",
          onClick: onIrARegistro,
          children: "Activar licencia y registrar empresa →"
        }
      )
    ] })
  ] }) });
};

const ZONA_HORARIA_BOGOTA = "America/Bogota";
function obtenerPartesFechaBogota(fecha = /* @__PURE__ */ new Date()) {
  const formateador = new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA_HORARIA_BOGOTA,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });
  const partes = formateador.formatToParts(fecha);
  const valores = {};
  for (const p of partes) {
    valores[p.type] = p.value;
  }
  const año = parseInt(valores.year, 10);
  const mes = parseInt(valores.month, 10);
  const dia = parseInt(valores.day, 10);
  let hora = parseInt(valores.hour, 10);
  if (hora === 24) hora = 0;
  const minuto = parseInt(valores.minute, 10);
  const segundo = parseInt(valores.second, 10);
  const pad = (n) => n.toString().padStart(2, "0");
  const cadenaFecha = `${año}-${pad(mes)}-${pad(dia)}`;
  const cadenaHora = `${pad(hora)}:${pad(minuto)}:${pad(segundo)}`;
  const cadenaISO = `${cadenaFecha}T${cadenaHora}-05:00`;
  return { año, mes, dia, hora, minuto, segundo, cadenaFecha, cadenaHora, cadenaISO };
}
function hoyBogota() {
  return obtenerPartesFechaBogota().cadenaFecha;
}
function ahoraBogotaISO() {
  return obtenerPartesFechaBogota().cadenaISO;
}
function formatearFechaBogotaCorta(isoStr) {
  if (!isoStr) return "";
  try {
    const d = new Date(isoStr);
    const partes = obtenerPartesFechaBogota(d);
    const pad = (n) => n.toString().padStart(2, "0");
    return `${pad(partes.dia)}/${pad(partes.mes)}/${partes.año} ${pad(partes.hora)}:${pad(partes.minuto)}`;
  } catch {
    return isoStr;
  }
}
function formatearMesAñoBogota(fecha = /* @__PURE__ */ new Date()) {
  const meses = [
    "ENERO",
    "FEBRERO",
    "MARZO",
    "ABRIL",
    "MAYO",
    "JUNIO",
    "JULIO",
    "AGOSTO",
    "SEPTIEMBRE",
    "OCTUBRE",
    "NOVIEMBRE",
    "DICIEMBRE"
  ];
  const partes = obtenerPartesFechaBogota(fecha);
  return `${meses[partes.mes - 1]} ${partes.año}`;
}

const NOMBRES_MESES = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];
const HeroCard = ({
  resumen,
  ambiente = "habilitacion",
  facturas = []
}) => {
  const formatCOP = (val) => val.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
  const partesBogota = obtenerPartesFechaBogota();
  const mesActualIdx = partesBogota.mes - 1;
  const anioActual = partesBogota.año;
  const mesesHistorico = Array.from({ length: 6 }).map((_, i) => {
    const desfase = 5 - i;
    let mIdx = mesActualIdx - desfase;
    let a = anioActual;
    if (mIdx < 0) {
      mIdx += 12;
      a -= 1;
    }
    const mesNombre = NOMBRES_MESES[mIdx];
    const esActivo = i === 5;
    const prefijoFecha = `${a}-${String(mIdx + 1).padStart(2, "0")}`;
    const totalMes = facturas.filter((f) => f.fecha && f.fecha.startsWith(prefijoFecha) && f.estado === "aceptada").reduce((acc, f) => acc + f.total, 0);
    return {
      mes: mesNombre,
      totalMes,
      activo: esActivo
    };
  });
  const maxFacturado = Math.max(...mesesHistorico.map((m) => m.totalMes), resumen.totalFacturado, 1);
  const barrasConAltura = mesesHistorico.map((m) => ({
    ...m,
    altura: m.totalMes > 0 ? Math.max(15, Math.round(m.totalMes / maxFacturado * 90)) : 8
  }));
  const mesActualNombre = NOMBRES_MESES[mesActualIdx] || "MES ACTUAL";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-card-forest", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-card-head", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "hero-mes-label", children: [
        "FACTURADO EN ",
        mesActualNombre
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hero-ambiente-badge", children: ambiente === "habilitacion" ? "HABILITACIÓN" : "PRODUCCIÓN" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hero-monto-principal font-serif", children: formatCOP(resumen.totalFacturado) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hero-bars-container", "aria-label": "Histórico de facturación últimos 6 meses", children: barrasConAltura.map((m, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-bar-column", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hero-bar-track", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `hero-bar-fill ${m.activo ? "activo" : ""}`,
          style: { height: `${m.altura}%` },
          title: `${m.mes}: ${formatCOP(m.totalMes)}`
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `hero-bar-label ${m.activo ? "activo" : ""}`, children: m.mes })
    ] }, idx)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-footer-stats", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-dots-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "hero-stat-item", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dot dot-verde" }),
          " ",
          resumen.cantidadAceptadas,
          " aceptadas"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "hero-stat-item", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dot dot-amarillo" }),
          " ",
          resumen.cantidadEnRevision,
          " en revisión"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "hero-stat-item", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dot dot-rojo" }),
          " ",
          resumen.cantidadRechazadas,
          " ",
          resumen.cantidadRechazadas === 1 ? "rechazada" : "rechazadas"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hero-modo-tag", children: ambiente === "produccion" ? "DIAN Oficial" : "Modo Pruebas" })
    ] })
  ] });
};

const CONFIG_DEFAULT = {
  texturaPapel: true,
  ambienteDIAN: "habilitacion",
  formatoFactura: "ambos",
  correoContador: "",
  envioAutomaticoContador: false,
  notificacionesRango: true,
  titularNombre: "",
  planNombre: "",
  credencialesDIAN: {
    modoEmision: "demo",
    estadoConexion: "demo"
  },
  configuracionPagos: {
    pasarelaPrincipal: "ninguna",
    efectivoHabilitado: true,
    datafonoHabilitado: true
  }
};

const KEYS = {
  CONFIG: "sc_config_cuenta",
  RESOLUCIONES: "sc_resoluciones",
  CLIENTES: "sc_clientes_frecuentes",
  PRODUCTOS: "sc_productos_servicios"
};
async function cargarConfiguracion() {
  try {
    const { value } = await Preferences.get({ key: KEYS.CONFIG });
    if (value) {
      return { ...CONFIG_DEFAULT, ...JSON.parse(value) };
    }
  } catch (err) {
    console.warn("[Colina Studio] Error al cargar configuración:", err);
  }
  return CONFIG_DEFAULT;
}
async function guardarConfiguracion(config) {
  await Preferences.set({ key: KEYS.CONFIG, value: JSON.stringify(config) });
}
async function cargarResoluciones() {
  try {
    const { value } = await Preferences.get({ key: KEYS.RESOLUCIONES });
    if (value) {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (err) {
    console.warn("[Colina Studio] Error al cargar resoluciones:", err);
  }
  return [];
}
async function guardarResoluciones(lista) {
  await Preferences.set({ key: KEYS.RESOLUCIONES, value: JSON.stringify(lista) });
}
async function asignarSiguienteConsecutivo(resolucionId) {
  const lista = await cargarResoluciones();
  const idx = lista.findIndex((r) => r.id === resolucionId);
  if (idx === -1) {
    throw new Error("Debe configurar una Resolución de Facturación DIAN (Formulario 1876) válida antes de asignar un consecutivo.");
  }
  const res = lista[idx];
  if (res.ultimoConsecutivo >= res.rangoHasta) {
    throw new Error(`El rango de facturación de la resolución ${res.numeroResolucion} (${res.rangoDesde}-${res.rangoHasta}) se ha agotado.`);
  }
  res.ultimoConsecutivo += 1;
  res.consecutivoActual = res.ultimoConsecutivo + 1;
  lista[idx] = res;
  await guardarResoluciones(lista);
  return `${res.prefijo}-${res.ultimoConsecutivo.toString().padStart(4, "0")}`;
}
const CLIENTES_ALT_KEY = "colina_clientes_frecuentes";
async function cargarClientesFrecuentes() {
  try {
    const [resSc, resColina] = await Promise.all([
      Preferences.get({ key: KEYS.CLIENTES }),
      Preferences.get({ key: CLIENTES_ALT_KEY })
    ]);
    const listaSc = resSc.value ? JSON.parse(resSc.value) : [];
    const listaColina = resColina.value ? JSON.parse(resColina.value) : [];
    if (listaColina.length > 0 || listaSc.length > 0) {
      const mapa = /* @__PURE__ */ new Map();
      for (const c of listaSc) {
        mapa.set(c.nit || c.id, c);
      }
      for (const c of listaColina) {
        mapa.set(c.nit || c.id, c);
      }
      return Array.from(mapa.values());
    }
  } catch {
  }
  return [];
}
async function guardarClientesFrecuentes(lista) {
  const payload = JSON.stringify(lista);
  await Promise.all([
    Preferences.set({ key: KEYS.CLIENTES, value: payload }),
    Preferences.set({ key: CLIENTES_ALT_KEY, value: payload })
  ]);
}
const POLITICAS_DEFAULT = {
  permitirImportarXml: true,
  permitirEscanearQr: true,
  permitirPaqueteContador: true,
  permitirGestionarClientes: true
};
function obtenerPoliticasOperador() {
  try {
    const raw = localStorage.getItem("colina_politicas_operador");
    if (raw) {
      return { ...POLITICAS_DEFAULT, ...JSON.parse(raw) };
    }
  } catch {
  }
  return POLITICAS_DEFAULT;
}
function aplicarPreferenciasVisuales() {
  if (typeof document === "undefined") return;
  const tema = localStorage.getItem("colina_theme_preference") || "marfil";
  const escala = localStorage.getItem("colina_font_scale") || "estandar";
  if (tema === "obsidiana") {
    document.documentElement.setAttribute("data-theme", "dark");
  } else if (tema === "alto-contraste") {
    document.documentElement.setAttribute("data-theme", "high-contrast");
  } else {
    document.documentElement.setAttribute("data-theme", "light");
    document.documentElement.classList.remove("dark");
  }
  if (escala === "compacto") {
    document.documentElement.style.fontSize = "14px";
  } else if (escala === "accesible") {
    document.documentElement.style.fontSize = "18px";
  } else {
    document.documentElement.style.fontSize = "16px";
  }
  const esHardwareModesto = typeof navigator !== "undefined" && (navigator.deviceMemory && navigator.deviceMemory <= 3 || navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
  if (esHardwareModesto) {
    document.documentElement.setAttribute("data-modo-ahorro", "true");
  }
}

const QuickActions = ({
  onNueva,
  onImportarXml,
  onEscanearQr,
  onContador
}) => {
  const politicas = obtenerPoliticasOperador();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "quick-actions-row", role: "group", "aria-label": "Acciones rápidas", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "quick-action-btn", onClick: onNueva, "aria-label": "Registrar nueva factura", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "quick-action-icon-circle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "factura", tam: 20 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "quick-action-label", children: "Nueva" })
    ] }),
    politicas.permitirImportarXml && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "quick-action-btn", onClick: onImportarXml, "aria-label": "Importar archivo XML o ZIP", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "quick-action-icon-circle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "subir", tam: 20 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "quick-action-label", children: "Importar XML" })
    ] }),
    politicas.permitirEscanearQr && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "quick-action-btn", onClick: onEscanearQr, "aria-label": "Escanear código QR DIAN", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "quick-action-icon-circle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "escanear", tam: 20 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "quick-action-label", children: "Escanear QR" })
    ] }),
    politicas.permitirPaqueteContador && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "quick-action-btn", onClick: onContador, "aria-label": "Abrir paquete del contador", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "quick-action-icon-circle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "contador", tam: 20 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "quick-action-label", children: "Contador" })
    ] })
  ] });
};

const ReceiptTeeth = ({
  color = "#f7f4ec",
  fondo = "transparent"
}) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "receipt-teeth-container", style: { background: fondo }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      className: "receipt-teeth-svg",
      viewBox: "0 0 320 12",
      preserveAspectRatio: "none",
      xmlns: "http://www.w3.org/2000/svg",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "path",
        {
          d: "\n            M 0 0\n            L 0 4\n            L 10 12 L 20 4 L 30 12 L 40 4 L 50 12 L 60 4 L 70 12 L 80 4 L 90 12 L 100 4\n            L 110 12 L 120 4 L 130 12 L 140 4 L 150 12 L 160 4 L 170 12 L 180 4 L 190 12 L 200 4\n            L 210 12 L 220 4 L 230 12 L 240 4 L 250 12 L 260 4 L 270 12 L 280 4 L 290 12 L 300 4\n            L 310 12 L 320 4\n            L 320 0\n            Z\n          ",
          fill: color
        }
      )
    }
  ) });
};

const MiniReceiptCard = ({ factura, onClick }) => {
  const formatCOP = (val) => val.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
  const formatearFechaCorta = (isoStr) => {
    try {
      const d = new Date(isoStr);
      const dia = d.getDate().toString().padStart(2, "0");
      const mes = (d.getMonth() + 1).toString().padStart(2, "0");
      return `${dia}/${mes}`;
    } catch {
      return "";
    }
  };
  const obtenerBadge = () => {
    if (factura.estado === "simulada" || factura.esSimulacion) {
      return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mini-badge", style: { background: "#fef3c7", color: "#92400e", border: "1px solid #fde68a" }, children: "Simulación · Sin validez DIAN" });
    }
    if (factura.estado === "aceptada") {
      return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mini-badge badge-aceptada", children: "Aceptada DIAN" });
    }
    if (factura.estado === "rechazada") {
      return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mini-badge badge-rechazada", children: "Rechazada" });
    }
    if (factura.estado === "error") {
      return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mini-badge", style: { background: "#fee2e2", color: "#991b1b", border: "1px solid #fecaca" }, children: "Error" });
    }
    if (factura.estado === "borrador") {
      return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mini-badge", style: { background: "#f3f4f6", color: "#4b5563", border: "1px solid #e5e7eb" }, children: "Borrador" });
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mini-badge badge-revision", children: "Enviada" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      className: "mini-receipt-wrapper",
      onClick,
      "aria-label": `Factura ${factura.numeroFactura}, ${factura.clienteNombre}, total ${formatCOP(factura.total)}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mini-receipt-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mini-receipt-top", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mini-receipt-num font-serif", children: factura.numeroFactura }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mini-receipt-total font-sans", children: formatCOP(factura.total) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mini-receipt-bottom", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mini-receipt-cliente", children: [
              factura.clienteNombre,
              " · ",
              formatearFechaCorta(factura.fecha)
            ] }),
            obtenerBadge()
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ReceiptTeeth, { color: "#fffdf8", fondo: "transparent" })
      ]
    }
  );
};

const DashboardV2 = ({
  negocio,
  resumen,
  config,
  facturas,
  onSeleccionarFactura,
  onVerTodas,
  onNuevaFactura,
  onImportarXml,
  onEscanearQr,
  onContador,
  onAbrirMenu
}) => {
  const obtenerSaludo = () => {
    const hora = (/* @__PURE__ */ new Date()).getHours();
    if (hora < 12) return "Buenos días";
    if (hora < 18) return "Buenas tardes";
    return "Buenas noches";
  };
  const titular = config.titularNombre || negocio.nombre || "Administrador";
  const inicial = (titular).charAt(0).toUpperCase();
  const recientes = facturas.slice(0, 4);
  const avisoGlobal = typeof localStorage !== "undefined" ? localStorage.getItem("colina_banner_operador") || "" : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dashboard-v2-root animate-fade-in", children: [
    avisoGlobal && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        style: {
          margin: "0 0 1rem",
          padding: "0.75rem 1rem",
          background: "rgba(201, 168, 76, 0.14)",
          border: "1px solid rgba(201, 168, 76, 0.45)",
          borderRadius: "var(--radius-md)",
          display: "flex",
          alignItems: "center",
          gap: "0.65rem",
          color: "var(--color-marca)",
          fontSize: "0.84rem",
          fontWeight: 600
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "notificaciones", tam: 18 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: avisoGlobal })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "dashboard-v2-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dashboard-saludo-box", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "0.45rem" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: assetUrl("logo.png"), alt: "Colina", style: { width: 18, height: 18, objectFit: "contain" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "saludo-tiempo", children: obtenerSaludo() })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "saludo-titular font-serif", children: titular })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dashboard-header-actions", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "header-icon-circle-btn", "aria-label": "Notificaciones", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "notificaciones", tam: 18 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            className: "header-avatar-circle",
            onClick: onAbrirMenu,
            "aria-label": "Abrir perfil y menú",
            title: "Abrir menú",
            children: inicial
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dashboard-top-grid", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(HeroCard, { resumen, ambiente: config.ambienteDIAN, facturas }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        QuickActions,
        {
          onNueva: onNuevaFactura,
          onImportarXml,
          onEscanearQr,
          onContador
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "dashboard-recientes-section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "recientes-head", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "recientes-titulo font-serif", children: "Recientes" }),
        facturas.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn-ver-todas", onClick: onVerTodas, children: "Ver todas" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "recientes-list", children: recientes.length > 0 ? recientes.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        MiniReceiptCard,
        {
          factura: f,
          onClick: () => onSeleccionarFactura(f)
        },
        f.id
      )) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "estado-vacio-recibo", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "vacio-recibo-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "vacio-recibo-linea font-mono", children: "- - - - - - - - - - - - - - -" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "vacio-recibo-texto font-mono", children: [
          "Aún no hay facturas registradas.",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          "Crea tu primera factura tocando el botón +"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "vacio-recibo-linea font-mono", children: "- - - - - - - - - - - - - - -" })
      ] }) }) })
    ] })
  ] });
};

const BottomNav = ({
  tabActivo,
  onCambiarTab,
  onNuevaFactura
}) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "bottom-nav-bar", "aria-label": "Navegación principal", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: `bottom-nav-item ${tabActivo === "inicio" ? "activo" : ""}`,
        onClick: () => onCambiarTab("inicio"),
        "aria-label": "Ir a Inicio",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "inicio", tam: 20 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Inicio" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: `bottom-nav-item ${tabActivo === "facturas" ? "activo" : ""}`,
        onClick: () => onCambiarTab("facturas"),
        "aria-label": "Ir a Facturas",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "factura", tam: 20 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Facturas" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bottom-nav-center-wrapper", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        className: "bottom-nav-fab",
        onClick: onNuevaFactura,
        "aria-label": "Registrar nueva factura",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "mas", tam: 24 })
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: `bottom-nav-item ${tabActivo === "reportes" ? "activo" : ""}`,
        onClick: () => onCambiarTab("reportes"),
        "aria-label": "Ir a Reportes",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "reportes", tam: 20 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Reportes" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: `bottom-nav-item ${tabActivo === "menu" ? "activo" : ""}`,
        onClick: () => onCambiarTab("menu"),
        "aria-label": "Abrir Menú",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "resoluciones", tam: 20 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Menú" })
        ]
      }
    )
  ] });
};

const DesktopSidebar = ({
  tabActivo,
  pantallaActual,
  negocio,
  config,
  onCambiarTab,
  onNuevaFactura,
  onImportarXml,
  onEscanearQr,
  onContador,
  onAbrirPerfil,
  onCerrarSesion
}) => {
  const titular = config.titularNombre || negocio.nombre || "Administrador";
  const inicial = (titular).charAt(0).toUpperCase();
  const esProduccion = config.ambienteDIAN === "produccion";
  const politicas = obtenerPoliticasOperador();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "desktop-sidebar", "aria-label": "Navegación de escritorio", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "desktop-sidebar-brand", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: assetUrl("logo.png"),
          alt: "FACTURAS ELECTRONICAS",
          className: "desktop-sidebar-logo"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "desktop-sidebar-brand-text", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "desktop-sidebar-title font-serif", children: "Facturas Electrónicas" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "desktop-sidebar-sub", children: "Colina Studio" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "desktop-sidebar-business", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "desktop-sidebar-bname", title: negocio.nombre, children: negocio.nombre }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "desktop-sidebar-bnit", children: [
        "NIT ",
        negocio.nit
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: `desktop-sidebar-badge ${esProduccion ? "produccion" : ""}`,
          children: esProduccion ? "Producción DIAN" : "Habilitación"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: "desktop-sidebar-cta",
        onClick: onNuevaFactura,
        "aria-label": "Registrar nueva factura",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "mas", tam: 18 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Nueva Factura" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "desktop-nav-group", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "desktop-nav-label", children: "Navegación" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: `desktop-nav-link ${tabActivo === "inicio" && pantallaActual === "inicio" ? "activo" : ""}`,
          onClick: () => onCambiarTab("inicio"),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "inicio", tam: 18 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Inicio" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: `desktop-nav-link ${tabActivo === "facturas" || pantallaActual === "facturas" ? "activo" : ""}`,
          onClick: () => onCambiarTab("facturas"),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "factura", tam: 18 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Mis Facturas" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: `desktop-nav-link ${tabActivo === "reportes" || pantallaActual === "reportes" ? "activo" : ""}`,
          onClick: () => onCambiarTab("reportes"),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "reportes", tam: 18 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Reportes & DIAN" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: `desktop-nav-link ${tabActivo === "menu" || pantallaActual === "menu" ? "activo" : ""}`,
          onClick: () => onCambiarTab("menu"),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "resoluciones", tam: 18 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Menú & Ajustes" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "desktop-nav-group", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "desktop-nav-label", children: "Herramientas" }),
      politicas.permitirImportarXml && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "desktop-nav-link",
          onClick: onImportarXml,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "subir", tam: 18 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Importar XML" })
          ]
        }
      ),
      politicas.permitirEscanearQr && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "desktop-nav-link",
          onClick: onEscanearQr,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "escanear", tam: 18 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Escanear QR" })
          ]
        }
      ),
      politicas.permitirPaqueteContador && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "desktop-nav-link",
          onClick: onContador,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "contador", tam: 18 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Paquete Contador" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "desktop-sidebar-footer", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "desktop-user-profile",
          onClick: onAbrirPerfil,
          title: "Ver perfil de cuenta",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "desktop-user-avatar", children: inicial }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "desktop-user-meta", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "desktop-user-name", children: titular }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "desktop-user-role", children: "Administrador" })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "desktop-logout-btn",
          onClick: onCerrarSesion,
          title: "Cerrar sesión segura",
          "aria-label": "Cerrar sesión",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "salir", tam: 16 })
        }
      )
    ] })
  ] });
};

const Boton = ({
  variante = "primario",
  tamano = "normal",
  cargando = false,
  icono,
  iconoPosicion = "izquierda",
  anchoCompleto = false,
  disabled,
  children,
  className = "",
  type = "button",
  ...rest
}) => {
  const estaDeshabilitado = disabled || cargando;
  const clases = [
    "colina-boton",
    `boton-${variante}`,
    `boton-tam-${tamano}`,
    anchoCompleto ? "boton-ancho-completo" : "",
    cargando ? "boton-cargando" : "",
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type,
      className: clases,
      disabled: estaDeshabilitado,
      "aria-busy": cargando,
      ...rest,
      children: cargando ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "boton-spinner", "aria-hidden": "true" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        icono && iconoPosicion === "izquierda" && /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: icono, tam: variante === "icono" ? 20 : 18 }),
        children && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "boton-texto", children }),
        icono && iconoPosicion === "derecha" && /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: icono, tam: 18 })
      ] })
    }
  );
};

const DesktopHeader = ({
  pantallaActual,
  negocio,
  config,
  onNuevaFactura
}) => {
  const titular = config.titularNombre || negocio.nombre || "Administrador";
  const obtenerTituloSeccion = () => {
    switch (pantallaActual) {
      case "inicio":
        return `Bienvenido, ${titular}`;
      case "facturas":
        return "Mis Facturas Electrónicas";
      case "detalle-factura":
        return "Detalle de Factura DIAN";
      case "nueva-factura":
        return "Emisión de Nueva Factura";
      case "importar-xml":
        return "Importar Archivo XML DIAN";
      case "escanear-qr":
        return "Escanear Código QR DIAN";
      case "reportes":
      case "contador":
        return "Paquete del Contador & Reportes";
      case "menu":
        return "Menú de Configuración";
      case "perfil":
        return "Perfil del Negocio";
      case "configuracion-dian":
        return "Configuración y Conexión Real DIAN";
      case "configuracion-pagos":
        return "Medios de Cobro POS & Pasarelas";
      default:
        return "Soluciones Colina";
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "desktop-header", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "desktop-header-left", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "desktop-header-section-title font-serif", children: obtenerTituloSeccion() }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "desktop-header-location", children: [
        "Colombia (UTC-05:00) · ",
        hoyBogota()
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "desktop-header-right", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "desktop-clock-tag", children: config.ambienteDIAN === "produccion" ? "DIAN Producción" : "DIAN Habilitación" }),
      pantallaActual !== "nueva-factura" && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Boton,
        {
          variante: "primario",
          tamano: "pequeno",
          icono: "mas",
          onClick: onNuevaFactura,
          children: "Emitir Factura"
        }
      )
    ] })
  ] });
};

const ConfirmarDescarteSheet = ({
  onSeguirEditando,
  onDescartar
}) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sheet-backdrop animate-fade-in", onClick: onSeguirEditando, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "sheet-container animate-slide-up",
      onClick: (e) => e.stopPropagation(),
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "sheet-title",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sheet-handle" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sheet-icon-circle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ColinaIcon, { nombre: "alerta", tam: 28, color: "#dc2626" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { id: "sheet-title", className: "sheet-title font-serif", children: "¿Descartar los cambios?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "sheet-description", children: "Tienes datos modificados en el formulario. Si sales ahora, la información que no hayas guardado se perderá." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sheet-actions-column", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Boton,
            {
              variante: "peligro",
              anchoCompleto: true,
              onClick: onDescartar,
              children: "Descartar cambios"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Boton,
            {
              variante: "secundario",
              anchoCompleto: true,
              onClick: onSeguirEditando,
              children: "Seguir editando"
            }
          )
        ] })
      ]
    }
  ) });
};

class ManejadorNavegacion {
  estado = {
    pila: [{ pantalla: "splash" }],
    tabActivo: "inicio",
    modalActivo: null,
    formularioModificado: false,
    mensajeToast: null
  };
  listeners = /* @__PURE__ */ new Set();
  ultimoTapAtrasInicio = 0;
  timerToast = null;
  capListenerRemover = null;
  constructor() {
    this.iniciarListenerHardware();
  }
  obtenerEstado() {
    return { ...this.estado };
  }
  suscribir(listener) {
    this.listeners.add(listener);
    listener(this.obtenerEstado());
    return () => this.listeners.delete(listener);
  }
  notificar() {
    const estadoCopia = this.obtenerEstado();
    this.listeners.forEach((l) => l(estadoCopia));
  }
  /**
   * Configura la barra de estado con iconos oscuros y fondo crema
   */
  async configurarBarraEstado() {
    try {
      await StatusBar.setStyle({ style: Style.Light });
      await StatusBar.setBackgroundColor({ color: "#f5efe3" });
    } catch {
    }
  }
  /**
   * Abre una nueva pantalla apilándola
   */
  abrir(pantalla, params) {
    if (["inicio", "facturas", "reportes", "menu"].includes(pantalla)) {
      this.cambiarTab(pantalla);
      return;
    }
    this.estado.modalActivo = null;
    this.estado.formularioModificado = false;
    this.estado.pila = [...this.estado.pila, { pantalla, params }];
    this.notificar();
  }
  /**
   * Cambia el tab principal
   */
  cambiarTab(tab) {
    this.estado.tabActivo = tab;
    this.estado.modalActivo = null;
    this.estado.formularioModificado = false;
    this.estado.pila = [{ pantalla: tab }];
    this.notificar();
  }
  /**
   * Reemplaza la pantalla actual en el tope de la pila
   */
  reemplazar(pantalla, params) {
    const copia = [...this.estado.pila];
    if (copia.length > 0) {
      copia[copia.length - 1] = { pantalla, params };
    } else {
      copia.push({ pantalla, params });
    }
    this.estado.pila = copia;
    this.estado.modalActivo = null;
    this.estado.formularioModificado = false;
    this.notificar();
  }
  /**
   * Reinicia la navegación a una pantalla raíz (ej. login o inicio tras registrarse)
   */
  reiniciar(pantalla, params) {
    this.estado.pila = [{ pantalla, params }];
    if (["inicio", "facturas", "reportes", "menu"].includes(pantalla)) {
      this.estado.tabActivo = pantalla;
    }
    this.estado.modalActivo = null;
    this.estado.formularioModificado = false;
    this.notificar();
  }
  /**
   * Indica si el formulario actual tiene cambios sin guardar
   */
  setFormularioModificado(modificado) {
    if (this.estado.formularioModificado !== modificado) {
      this.estado.formularioModificado = modificado;
      this.notificar();
    }
  }
  /**
   * Abre o cierra un diálogo o modal flotante
   */
  setModalActivo(modal) {
    this.estado.modalActivo = modal;
    this.notificar();
  }
  /**
   * Muestra un mensaje flotante temporal (Toast)
   */
  mostrarToast(mensaje, duracionMs = 2e3) {
    if (this.timerToast) clearTimeout(this.timerToast);
    this.estado.mensajeToast = mensaje;
    this.notificar();
    this.timerToast = setTimeout(() => {
      this.estado.mensajeToast = null;
      this.notificar();
    }, duracionMs);
  }
  /**
   * Manejador universal del botón Atrás con la prioridad exigida:
   * 1. Cierra el teclado, si está abierto.
   * 2. Cierra la hoja inferior, el diálogo o el selector que esté abierto.
   * 3. Si hay cambios sin guardar en un formulario, pregunta «¿Descartar cambios?».
   * 4. Si hay una subpantalla, vuelve a la anterior.
   * 5. Si estás en una pestaña distinta de Inicio, vuelve a Inicio.
   * 6. Si estás en Inicio, muestra «Presiona otra vez para salir» y sal solo si se repite en < 2 segundos.
   * 7. En PIN o registro, minimiza la app.
   */
  retroceder() {
    const activeEl = typeof document !== "undefined" ? document.activeElement : null;
    if (activeEl && (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA" || activeEl.tagName === "SELECT")) {
      activeEl.blur();
      return true;
    }
    if (this.estado.modalActivo) {
      this.estado.modalActivo = null;
      this.notificar();
      return true;
    }
    if (this.estado.formularioModificado) {
      this.estado.modalActivo = "confirmar-descarte";
      this.notificar();
      return true;
    }
    const cima = this.estado.pila[this.estado.pila.length - 1];
    const pantallaActual = cima?.pantalla;
    if (pantallaActual === "splash") {
      return false;
    }
    if (pantallaActual === "registro" || pantallaActual === "login") {
      try {
        if (typeof window !== "undefined" && window.Capacitor) {
          App$1.minimizeApp().catch(() => {
          });
        }
      } catch {
        this.salirDeApp();
      }
      return true;
    }
    if (this.estado.pila.length > 1) {
      this.estado.pila = this.estado.pila.slice(0, -1);
      this.notificar();
      return true;
    }
    if (this.estado.tabActivo !== "inicio") {
      this.cambiarTab("inicio");
      return true;
    }
    const ahora = Date.now();
    if (ahora - this.ultimoTapAtrasInicio < 2e3) {
      this.salirDeApp();
      return true;
    }
    this.ultimoTapAtrasInicio = ahora;
    this.mostrarToast("Presiona otra vez para salir");
    return true;
  }
  salirDeApp() {
    try {
      if (typeof window !== "undefined" && window.Capacitor) {
        App$1.exitApp().catch(() => {
        });
      }
    } catch {
    }
  }
  iniciarListenerHardware() {
    try {
      if (typeof window !== "undefined" && window.Capacitor) {
        const listenerPromise = App$1.addListener("backButton", () => {
          this.retroceder();
        });
        listenerPromise.then((handler) => {
          this.capListenerRemover = () => handler.remove();
        }).catch(() => {
        });
      }
    } catch {
    }
  }
  destruir() {
    if (this.capListenerRemover) {
      this.capListenerRemover();
    }
    if (this.timerToast) {
      clearTimeout(this.timerToast);
    }
  }
}
const navegador = new ManejadorNavegacion();

function useNavegacion() {
  const [estado, setEstado] = reactExports.useState(navegador.obtenerEstado());
  reactExports.useEffect(() => {
    const desuscribir = navegador.suscribir((nuevoEstado) => {
      setEstado(nuevoEstado);
    });
    return desuscribir;
  }, []);
  const cima = estado.pila[estado.pila.length - 1];
  const pantallaActual = cima ? cima.pantalla : "inicio";
  const paramsActuales = cima?.params;
  const abrir = reactExports.useCallback((pantalla, params) => navegador.abrir(pantalla, params), []);
  const cambiarTab = reactExports.useCallback((tab) => navegador.cambiarTab(tab), []);
  const reemplazar = reactExports.useCallback((pantalla, params) => navegador.reemplazar(pantalla, params), []);
  const reiniciar = reactExports.useCallback((pantalla, params) => navegador.reiniciar(pantalla, params), []);
  const volver = reactExports.useCallback(() => navegador.retroceder(), []);
  const setFormularioModificado = reactExports.useCallback((mod) => navegador.setFormularioModificado(mod), []);
  const setModalActivo = reactExports.useCallback((modal) => navegador.setModalActivo(modal), []);
  const mostrarToast = reactExports.useCallback((mensaje, duracionMs) => navegador.mostrarToast(mensaje, duracionMs), []);
  return {
    estado,
    pila: estado.pila,
    pantallaActual,
    params: paramsActuales,
    tabActivo: estado.tabActivo,
    modalActivo: estado.modalActivo,
    formularioModificado: estado.formularioModificado,
    mensajeToast: estado.mensajeToast,
    abrir,
    cambiarTab,
    reemplazar,
    reiniciar,
    volver,
    setFormularioModificado,
    setModalActivo,
    mostrarToast
  };
}

const FacturasList = reactExports.lazy(() => __vitePreload(() => import('./FacturasList-BVrrLhZ8.js'),true              ?__vite__mapDeps([0,1,2,3,4,5]):void 0,import.meta.url).then((m) => ({ default: m.FacturasList })));
const ReceiptView = reactExports.lazy(() => __vitePreload(() => import('./ReceiptView-MxpsnZeN.js'),true              ?__vite__mapDeps([6,1,7,3,8,2,4,5]):void 0,import.meta.url).then((m) => ({ default: m.ReceiptView })));
const MenuScreen = reactExports.lazy(() => __vitePreload(() => import('./MenuScreen-QJKEwNH2.js'),true              ?__vite__mapDeps([9,1,2,3,4,5]):void 0,import.meta.url).then((m) => ({ default: m.MenuScreen })));
const PerfilScreen = reactExports.lazy(() => __vitePreload(() => import('./PerfilScreen-DtVChcOj.js'),true              ?__vite__mapDeps([10,1,2,3,4,5]):void 0,import.meta.url).then((m) => ({ default: m.PerfilScreen })));
const RegistrarFacturaScreen = reactExports.lazy(() => __vitePreload(() => import('./RegistrarFacturaScreen-Cngrpojg.js'),true              ?__vite__mapDeps([11,1,7,3,5,8,2,4]):void 0,import.meta.url).then((m) => ({ default: m.RegistrarFacturaScreen })));
const ImportarXmlModal = reactExports.lazy(() => __vitePreload(() => import('./ImportarXmlModal-COTpU0xi.js'),true              ?__vite__mapDeps([12,1,2,3,4,5]):void 0,import.meta.url).then((m) => ({ default: m.ImportarXmlModal })));
const EscanearQrModal = reactExports.lazy(() => __vitePreload(() => import('./EscanearQrModal-Dl4FW18R.js'),true              ?__vite__mapDeps([13,1,2,3,4,5]):void 0,import.meta.url).then((m) => ({ default: m.EscanearQrModal })));
const ContadorModal = reactExports.lazy(() => __vitePreload(() => import('./ContadorModal-CJwqdOuE.js'),true              ?__vite__mapDeps([14,1,2,3,4,5]):void 0,import.meta.url).then((m) => ({ default: m.ContadorModal })));
const ClientesScreen = reactExports.lazy(() => __vitePreload(() => import('./ClientesScreen-DRgKH6Jw.js'),true              ?__vite__mapDeps([15,1,2,3,4,5]):void 0,import.meta.url).then((m) => ({ default: m.ClientesScreen })));
const ProductosScreen = reactExports.lazy(() => __vitePreload(() => import('./ProductosScreen-BK1H_Sm3.js'),true              ?__vite__mapDeps([16,1,2,3,4,5]):void 0,import.meta.url).then((m) => ({ default: m.ProductosScreen })));
const ResolucionesScreen = reactExports.lazy(() => __vitePreload(() => import('./ResolucionesScreen-fJuYNrEv.js'),true              ?__vite__mapDeps([17,1,2,3,4,5]):void 0,import.meta.url).then((m) => ({ default: m.ResolucionesScreen })));
const ContadorConfigScreen = reactExports.lazy(() => __vitePreload(() => import('./ContadorConfigScreen-BoBs2Ukh.js'),true              ?__vite__mapDeps([18,1,2,3,4,5]):void 0,import.meta.url).then((m) => ({ default: m.ContadorConfigScreen })));
const SeguridadScreen = reactExports.lazy(() => __vitePreload(() => import('./SeguridadScreen-AwmfOyQK.js'),true              ?__vite__mapDeps([19,1,2,3,4,5]):void 0,import.meta.url).then((m) => ({ default: m.SeguridadScreen })));
const NotificacionesScreen = reactExports.lazy(() => __vitePreload(() => import('./NotificacionesScreen-TL5V5pXs.js'),true              ?__vite__mapDeps([20,1,2,3,4,5]):void 0,import.meta.url).then((m) => ({ default: m.NotificacionesScreen })));
const AyudaScreen = reactExports.lazy(() => __vitePreload(() => import('./AyudaScreen-Cpurfnnr.js'),true              ?__vite__mapDeps([21,1,2,3,4,5]):void 0,import.meta.url).then((m) => ({ default: m.AyudaScreen })));
const ConfiguracionPagosModal = reactExports.lazy(() => __vitePreload(() => import('./ConfiguracionPagosModal-DetRC78C.js'),true              ?__vite__mapDeps([22,1,2,3,4,5]):void 0,import.meta.url).then((m) => ({ default: m.ConfiguracionPagosModal })));
const ConexionesGoogleScreen = reactExports.lazy(() => __vitePreload(() => import('./ConexionesGoogleScreen-ME6T9UWE.js'),true              ?__vite__mapDeps([23,1,2,3,4,5]):void 0,import.meta.url).then((m) => ({ default: m.ConexionesGoogleScreen })));
const ReportesScreen = reactExports.lazy(() => __vitePreload(() => import('./ReportesScreen-C-k6uS4U.js'),true              ?__vite__mapDeps([24,1,2,3,4,5]):void 0,import.meta.url).then((m) => ({ default: m.ReportesScreen })));
const SuspenseFallback = () => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh", color: "var(--color-marca)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 13, fontWeight: 600 }, children: "Cargando módulo..." }) });
const App = () => {
  const [faseAuth, setFaseAuth] = reactExports.useState("splash");
  const {
    pantallaActual,
    params,
    tabActivo,
    modalActivo,
    mensajeToast,
    abrir,
    volver,
    cambiarTab,
    reiniciar,
    setModalActivo,
    setFormularioModificado
  } = useNavegacion();
  const [sal, setSal] = reactExports.useState("");
  const [pin, setPin] = reactExports.useState("");
  const [perfil, setPerfil] = reactExports.useState(null);
  const [negocio, setNegocio] = reactExports.useState(null);
  const [config, setConfig] = reactExports.useState(CONFIG_DEFAULT);
  const [facturas, setFacturas] = reactExports.useState([]);
  const [modoOscuro, setModoOscuro] = reactExports.useState(false);
  reactExports.useEffect(() => {
    localStorage.setItem("colina_theme_preference", "marfil");
    document.documentElement.setAttribute("data-theme", "light");
    document.documentElement.classList.remove("dark");
    cargarConfiguracion().then((cfg) => setConfig(cfg)).catch((err) => console.warn("[Colina Studio] Error cargando config inicial:", err));
    aplicarPreferenciasVisuales();
  }, []);
  reactExports.useEffect(() => {
    document.documentElement.setAttribute("data-theme", modoOscuro ? "dark" : "light");
  }, [modoOscuro]);
  const [resumen, setResumen] = reactExports.useState({
    mes: "",
    totalFacturado: 0,
    cantidadEmitidas: 0,
    cantidadAceptadas: 0,
    cantidadEnRevision: 0,
    cantidadRechazadas: 0
  });
  const facturaSeleccionada = params?.factura || null;
  const calcularResumen = reactExports.useCallback((lista) => {
    const aceptadas = lista.filter((f) => f.estado === "aceptada");
    const enRevision = lista.filter((f) => f.estado === "enviada" || f.estado === "firmada" || f.estado === "borrador");
    const rechazadas = lista.filter((f) => f.estado === "rechazada");
    const totalAceptadas = aceptadas.reduce((acc, f) => acc + f.total, 0);
    const mes = formatearMesAñoBogota();
    return {
      mes,
      totalFacturado: totalAceptadas,
      cantidadEmitidas: lista.length,
      cantidadAceptadas: aceptadas.length,
      cantidadEnRevision: enRevision.length,
      cantidadRechazadas: rechazadas.length
    };
  }, []);
  const cargarDatosUsuario = reactExports.useCallback(async (pinActual, salActual) => {
    try {
      const cfg = await cargarConfiguracion();
      setConfig(cfg);
      const perfilData = await cargarPerfil(pinActual, salActual);
      if (perfilData) {
        setPerfil(perfilData);
        const neg = perfilANegocioInfo(perfilData);
        setNegocio(neg);
        if (!cfg.titularNombre) {
          cfg.titularNombre = neg.nombre;
        }
        const idUsuario = perfilData.correo || perfilData.nombre || cfg.titularNombre;
        if (idUsuario) {
          Preferences.set({ key: "sc_ultimo_usuario", value: idUsuario }).catch(() => {
          });
        }
      }
      const facturasData = await cargarFacturas(pinActual, salActual);
      setFacturas(facturasData);
      setResumen(calcularResumen(facturasData));
    } catch (err) {
      console.error("[Colina Studio] Error cargando datos:", err);
    }
  }, [calcularResumen]);
  const handleSplashDone = reactExports.useCallback(async () => {
    try {
      const estado = await obtenerEstadoAuth();
      if (estado === "primera-vez") {
        setFaseAuth("registro");
        reiniciar("registro");
      } else {
        setFaseAuth("login");
        reiniciar("login");
      }
    } catch (err) {
      console.warn("[Colina Studio] Error obteniendo estado de auth:", err);
      setFaseAuth("registro");
      reiniciar("registro");
    }
  }, [reiniciar]);
  const handleRegistrado = reactExports.useCallback(async (salNueva, pinNuevo) => {
    setSal(salNueva);
    setPin(pinNuevo);
    await cargarDatosUsuario(pinNuevo, salNueva);
    setFaseAuth("autenticado");
    reiniciar("inicio");
  }, [cargarDatosUsuario, reiniciar]);
  const handleAutenticado = reactExports.useCallback(async (salObtenida, pinIngresado) => {
    setSal(salObtenida);
    setPin(pinIngresado);
    await cargarDatosUsuario(pinIngresado, salObtenida);
    setFaseAuth("autenticado");
    reiniciar("inicio");
  }, [cargarDatosUsuario, reiniciar]);
  const recargarFacturas = reactExports.useCallback(async () => {
    if (!pin || !sal) return;
    const facturasActualizadas = await cargarFacturas(pin, sal);
    setFacturas(facturasActualizadas);
    setResumen(calcularResumen(facturasActualizadas));
  }, [pin, sal, calcularResumen]);
  const handleFacturaCreada = reactExports.useCallback(async () => {
    await recargarFacturas();
    volver();
  }, [recargarFacturas, volver]);
  const handleFacturaActualizada = reactExports.useCallback(async (facturaAct) => {
    if (pin && sal) {
      await agregarFactura(facturaAct, pin, sal);
    }
    setFacturas((prev) => {
      const actualizadas = prev.map((f) => f.id === facturaAct.id ? facturaAct : f);
      setResumen(calcularResumen(actualizadas));
      return actualizadas;
    });
  }, [pin, sal, calcularResumen]);
  const handleCerrarSesion = reactExports.useCallback(async () => {
    await salir();
    setSal("");
    setPin("");
    setFaseAuth("login");
    reiniciar("login");
  }, [reiniciar]);
  const handleToggleTextura = reactExports.useCallback(async () => {
    const nuevaCfg = { ...config, texturaPapel: !config.texturaPapel };
    setConfig(nuevaCfg);
    await guardarConfiguracion(nuevaCfg);
  }, [config]);
  const handleInteraccion = reactExports.useCallback(() => {
    if (faseAuth === "autenticado") {
      refrescarSesion();
    }
  }, [faseAuth]);
  if (faseAuth === "splash") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(SplashScreen, { onDone: handleSplashDone });
  }
  if (faseAuth === "registro") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        RegistroScreen,
        {
          onRegistrado: handleRegistrado,
          onIrALogin: () => setFaseAuth("login")
        }
      ),
      mensajeToast && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "app-toast-floating", children: mensajeToast })
    ] });
  }
  if (faseAuth === "login") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        LoginScreen,
        {
          onAutenticado: handleAutenticado,
          onIrARegistro: () => setFaseAuth("registro")
        }
      ),
      mensajeToast && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "app-toast-floating", children: mensajeToast })
    ] });
  }
  const negocioActivo = negocio || {
    id: "sc-default",
    nombre: "Soluciones Colina",
    nit: "900.123.456",
    ambiente: "habilitacion"
  };
  const esTabPrincipal = ["inicio", "facturas", "reportes", "menu"].includes(pantallaActual);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { onClick: handleInteraccion, className: "app-root-v2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      DesktopSidebar,
      {
        tabActivo,
        pantallaActual,
        negocio: negocioActivo,
        config,
        onCambiarTab: (t) => cambiarTab(t),
        onNuevaFactura: () => abrir("nueva-factura"),
        onImportarXml: () => abrir("importar-xml"),
        onEscanearQr: () => abrir("escanear-qr"),
        onContador: () => abrir("contador"),
        onAbrirPerfil: () => abrir("perfil"),
        onCerrarSesion: handleCerrarSesion
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "desktop-main-wrapper", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        DesktopHeader,
        {
          pantallaActual,
          negocio: negocioActivo,
          config,
          onNuevaFactura: () => abrir("nueva-factura"),
          onAbrirMenu: () => cambiarTab("menu")
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "desktop-content-area", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(reactExports.Suspense, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx(SuspenseFallback, {}), children: [
        pantallaActual === "detalle-factura" && facturaSeleccionada && /* @__PURE__ */ jsxRuntimeExports.jsx(
          ReceiptView,
          {
            factura: facturaSeleccionada,
            texturaPapel: config.texturaPapel,
            ambienteDIAN: config.ambienteDIAN,
            config,
            onFacturaActualizada: handleFacturaActualizada,
            onConfigurarDIAN: () => abrir("configuracion-dian"),
            onVolver: volver
          }
        ),
        pantallaActual === "nueva-factura" && negocio && /* @__PURE__ */ jsxRuntimeExports.jsx(
          RegistrarFacturaScreen,
          {
            pin,
            sal,
            negocioNombre: negocio.nombre,
            negocioNit: negocio.nit,
            onFacturaGuardada: handleFacturaCreada,
            onVolver: volver
          }
        ),
        pantallaActual === "importar-xml" && negocio && /* @__PURE__ */ jsxRuntimeExports.jsx(
          ImportarXmlModal,
          {
            pin,
            sal,
            negocioNombre: negocio.nombre,
            negocioNit: negocio.nit,
            onFacturaImportada: handleFacturaCreada,
            onVolver: volver
          }
        ),
        pantallaActual === "escanear-qr" && negocio && /* @__PURE__ */ jsxRuntimeExports.jsx(
          EscanearQrModal,
          {
            pin,
            sal,
            negocioNombre: negocio.nombre,
            negocioNit: negocio.nit,
            onFacturaRegistrada: handleFacturaCreada,
            onVolver: volver
          }
        ),
        pantallaActual === "contador" && negocio && /* @__PURE__ */ jsxRuntimeExports.jsx(
          ContadorModal,
          {
            negocio,
            facturas,
            onVolver: volver
          }
        ),
        pantallaActual === "perfil" && perfil && /* @__PURE__ */ jsxRuntimeExports.jsx(
          PerfilScreen,
          {
            perfil,
            config,
            pin,
            sal,
            onActualizarPerfil: (p) => {
              setPerfil(p);
              setNegocio(perfilANegocioInfo(p));
            },
            onActualizarConfig: (cfg) => setConfig(cfg),
            onCerrarSesion: handleCerrarSesion,
            onVolver: volver
          }
        ),
        pantallaActual === "clientes" && /* @__PURE__ */ jsxRuntimeExports.jsx(ClientesScreen, { onVolver: volver }),
        pantallaActual === "productos" && /* @__PURE__ */ jsxRuntimeExports.jsx(ProductosScreen, { onVolver: volver }),
        pantallaActual === "resoluciones" && /* @__PURE__ */ jsxRuntimeExports.jsx(ResolucionesScreen, { onVolver: volver }),
        pantallaActual === "contador-config" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          ContadorConfigScreen,
          {
            config,
            onActualizarConfig: (cfg) => setConfig(cfg),
            onVolver: volver
          }
        ),
        pantallaActual === "seguridad" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          SeguridadScreen,
          {
            config,
            onActualizarConfig: (cfg) => setConfig(cfg),
            onVolver: volver
          }
        ),
        pantallaActual === "notificaciones" && /* @__PURE__ */ jsxRuntimeExports.jsx(NotificacionesScreen, { onVolver: volver }),
        pantallaActual === "ayuda" && /* @__PURE__ */ jsxRuntimeExports.jsx(AyudaScreen, { onVolver: volver }),
        pantallaActual === "configuracion-pagos" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          ConfiguracionPagosModal,
          {
            config,
            onGuardar: (cfg) => setConfig(cfg),
            onVolver: volver
          }
        ),
        pantallaActual === "conexiones-google" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          ConexionesGoogleScreen,
          {
            negocio: negocioActivo,
            onVolver: volver
          }
        ),
        pantallaActual === "inicio" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          DashboardV2,
          {
            negocio: negocioActivo,
            resumen,
            config,
            facturas,
            onSeleccionarFactura: (f) => abrir("detalle-factura", { factura: f }),
            onVerTodas: () => cambiarTab("facturas"),
            onNuevaFactura: () => abrir("nueva-factura"),
            onImportarXml: () => abrir("importar-xml"),
            onEscanearQr: () => abrir("escanear-qr"),
            onContador: () => abrir("contador"),
            onAbrirMenu: () => cambiarTab("menu")
          }
        ),
        pantallaActual === "facturas" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          FacturasList,
          {
            negocio: negocioActivo,
            resumen,
            facturas,
            onSeleccionarFactura: (f) => abrir("detalle-factura", { factura: f }),
            onRegistrarFactura: () => abrir("nueva-factura"),
            onVerPerfil: () => abrir("perfil")
          }
        ),
        pantallaActual === "reportes" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          ReportesScreen,
          {
            facturas,
            resumen,
            onVolver: () => cambiarTab("inicio"),
            onAbrirContador: () => abrir("contador")
          }
        ),
        pantallaActual === "menu" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          MenuScreen,
          {
            negocio: negocioActivo,
            config,
            onVolver: () => cambiarTab("inicio"),
            onNavegar: (destino) => {
              if (destino === "nueva-factura") abrir("nueva-factura");
              else if (destino === "mis-facturas") cambiarTab("facturas");
              else if (destino === "importar-xml") abrir("importar-xml");
              else if (destino === "escanear-qr") abrir("escanear-qr");
              else if (destino === "contador") abrir("contador");
              else if (destino === "reportes") cambiarTab("reportes");
              else if (destino === "perfil") abrir("perfil");
              else if (destino === "resoluciones") abrir("resoluciones");
              else if (destino === "clientes") abrir("clientes");
              else if (destino === "productos") abrir("productos");
              else if (destino === "certificado") abrir("certificado");
              else if (destino === "ambiente-dian") abrir("ambiente-dian");
              else if (destino === "configuracion-dian") abrir("configuracion-dian");
              else if (destino === "configuracion-pagos") abrir("configuracion-pagos");
              else if (destino === "conexiones-google") abrir("conexiones-google");
              else if (destino === "contador-config") abrir("contador-config");
              else if (destino === "seguridad") abrir("seguridad");
              else if (destino === "notificaciones") abrir("notificaciones");
              else if (destino === "ayuda") abrir("ayuda");
            },
            onEditarPerfil: () => abrir("perfil"),
            onToggleTextura: handleToggleTextura,
            onToggleTema: () => {
              const nuevoModo = !modoOscuro;
              setModoOscuro(nuevoModo);
              localStorage.setItem("colina_theme_preference", nuevoModo ? "obsidiana" : "marfil");
            },
            esModoOscuro: modoOscuro,
            onCerrarSesion: handleCerrarSesion
          }
        )
      ] }) })
    ] }),
    esTabPrincipal && /* @__PURE__ */ jsxRuntimeExports.jsx(
      BottomNav,
      {
        tabActivo,
        onCambiarTab: (t) => cambiarTab(t),
        onNuevaFactura: () => abrir("nueva-factura")
      }
    ),
    modalActivo === "confirmar-descarte" && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ConfirmarDescarteSheet,
      {
        onSeguirEditando: () => setModalActivo(null),
        onDescartar: () => {
          setFormularioModificado(false);
          setModalActivo(null);
          volver();
        }
      }
    ),
    mensajeToast && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "app-toast-floating", children: mensajeToast })
  ] });
};

const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("No se encontró el elemento #root en el DOM");
clientExports.createRoot(rootEl).render(
  /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.StrictMode, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(App, {}) })
);

export { Boton as B, ColinaIcon as C, MiniReceiptCard as M, ReceiptTeeth as R, assetUrl as a, CONFIG_DEFAULT as b, guardarConfiguracion as c, cargarConfiguracion as d, cargarClientesFrecuentes as e, formatearFechaBogotaCorta as f, guardarPerfil as g, hoyBogota as h, cargarResoluciones as i, asignarSiguienteConsecutivo as j, agregarFactura as k, obtenerPartesFechaBogota as l, fns as m, navegador as n, obtenerPoliticasOperador as o, ahoraBogotaISO as p, guardarClientesFrecuentes as q, guardarResoluciones as r, esBiometriaConfigurada as s, deshabilitarBiometria as t };
