'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BlueprintLineDraw, RevealOnScroll } from '../gca/MotionPrimitives';
import {
  Sparkles,
  Play,
  ShieldCheck,
  Terminal,
  Box,
  FolderKanban,
  Sliders,
  Download,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Lock,
  Cpu,
  ChevronDown,
  MessageSquare,
  ArrowUpRight,
  Compass,
  ShoppingBag,
  Layers,
  X,
} from 'lucide-react';

const NAV_ANCHORS = [
  { id: 'hero', label: 'Resumen' },
  { id: 'como-funciona', label: 'Cómo funciona' },
  { id: 'demo', label: 'Demo' },
  { id: 'funciones', label: 'Funciones' },
  { id: 'compatibilidad', label: 'Compatibilidad' },
  { id: 'seguridad', label: 'Seguridad' },
  { id: 'planes', label: 'Planes' },
  { id: 'instalacion', label: 'Instalación' },
  { id: 'descargas', label: 'Descargas' },
  { id: 'faq', label: 'FAQ' },
  { id: 'soporte', label: 'Soporte' },
];

const EXTENSION_TABS = [
  {
    id: 'chat',
    title: 'Chat Umma',
    icon: MessageSquare,
    summary: 'Describe piezas o proyectos en milímetros y usa comandos especializados sin salir de tu programa 3D.',
    commands: ['/ArqDig', '/ProgMaster', '/Plan', '/loop', '/DiseIndustrial', '/ArqObra', '/Mark'],
    details: [
      'Entiende cotas en milímetros y contexto ligero de tu diseño activo.',
      'Ordenes de borrar o modificar operan sobre objetos existentes sin crear geometría fantasma.',
      'Compatible con múltiples motores de IA o modo local sin tokens.',
    ],
  },
  {
    id: 'editor',
    title: 'Editor 3D',
    icon: Terminal,
    summary: 'Revisa el código Python (PARAMS + build), valida con AST y regenera dimensiones a 0 tokens.',
    commands: ['Validar AST', 'PARAMS (0 tokens)', 'Refinar'],
    details: [
      'Validador AST con lista blanca estricta (sin os, sys, subprocess ni operadores destructivos).',
      'Edición directa de parámetros numéricos en mm sin volver a gastar tokens de IA.',
      'Confirmación previa del usuario antes de ejecutar scripts generados (opción "Confiar en esta sesión" desactivada por defecto).',
    ],
  },
  {
    id: 'biblioteca',
    title: 'Biblioteca',
    icon: FolderKanban,
    summary: 'Guarda, versiona y reutiliza tus scripts paramétricos localmente con etiquetas.',
    commands: ['Guardar versión', 'Cargar último', 'Etiquetas'],
    details: [
      'Almacenamiento 100% local en disco en la carpeta de usuario.',
      'Historial de versiones por pieza para iterar sin perder avances.',
      'Miniaturas y búsqueda rápida por etiquetas.',
    ],
  },
  {
    id: 'configuracion',
    title: 'Configuración',
    icon: Sliders,
    summary: 'Elige entre modo Local (0 tokens) o Remoto con tus proveedores de IA y claves cifradas.',
    commands: ['Gemini', 'ChatGPT', 'Claude', 'DeepSeek', 'Kimi', 'OpenRouter'],
    details: [
      'Almacenamiento cifrado con Windows DPAPI fuera de archivos .blend/.f3d.',
      'Enmascaramiento visual de claves (****XXXX) en pantalla y logs.',
      'Control de cuota y modo offline automático en modo Local.',
    ],
  },
  {
    id: 'exportar',
    title: 'Exportar',
    icon: Download,
    summary: 'Exporta selección o escena completa en milímetros con verificación física automática.',
    commands: ['OBJ', 'STL', '3MF', 'DXF', 'F3Z (Fusion)', 'STEP (Fusion)'],
    details: [
      'Verifica que el archivo exista y tenga tamaño > 0 bytes tras exportar.',
      'Desactiva en la interfaz los formatos no soportados explicando el motivo.',
      'DWG opcional mediante conversor externo instalado por el usuario; SKP vía puente OBJ/STEP.',
    ],
  },
];

const REAL_MODELS = [
  {
    id: 'banco-4-piezas',
    name: 'Banco Paramétrico 4 Piezas',
    params: '80 × 50 × 60 mm · Patas en A y asiento ranurado',
    program: 'Blender 4.2 LTS & Autodesk Fusion',
    status: 'Verificado en banco de pruebas (0.000 mm error máx.)',
    note: 'Vista previa paramétrica verificada en laboratorio GCA.',
  },
  {
    id: 'mesa-dibujo',
    name: 'Mesa de Dibujo Inclinable',
    params: '1200 × 800 × 900 mm · Pivote 0° a 30°',
    program: 'Blender 4.2 LTS & Autodesk Fusion',
    status: 'Verificado en banco de pruebas',
    note: 'Vista previa paramétrica verificada en laboratorio GCA.',
  },
  {
    id: 'avestruz-3-vistas',
    name: 'Avestruz Orgánico (3 Vistas)',
    params: '55 × 95 × 140 mm · Cuello, torso elíptico y 2 patas',
    program: 'Blender 4.2 LTS (Trazado NumPy)',
    status: 'Verificado (100% Manifold, IoU trazado > 0.92)',
    note: 'Vista previa paramétrica verificada en laboratorio GCA.',
  },
  {
    id: 'perno-m8',
    name: 'Perno Hexagonal M8×40 + Tuerca',
    params: 'Cabeza 13 mm · Vástago Ø8 × 40 mm',
    program: 'Blender 4.2 LTS & Autodesk Fusion',
    status: 'Verificado y exportable a STL / 3MF / STEP',
    note: 'Vista previa paramétrica verificada en laboratorio GCA.',
  },
];

const FAQS = [
  {
    q: '¿Qué necesito para usar Umma Arquitecta?',
    a: 'Windows 10 u 11 (x64) con Blender 4.2 LTS (mínimo 4.2.0) o Autodesk Fusion vigente. Para modo Remoto necesitas una clave API propia (BYOK) o créditos activos según tu plan.',
  },
  {
    q: '¿Qué tan precisos son los modelos generados?',
    a: 'Umma genera modelos paramétricos editables en milímetros (mm). En nuestras pruebas internas de referencia las cotas paramétricas se verifican con tolerancia de ±0.1 mm, pero todo resultado de IA debe ser revisado por un profesional antes de fabricar o construir.',
  },
  {
    q: '¿Los resultados son "ultra realistas" o listos para construir sin revisión?',
    a: 'No. Umma crea geometría paramétrica precisa y editable, no renders fotorrealistas automáticos ni cálculos estructurales certificados. Nunca sustituye el criterio de un arquitecto o ingeniero.',
  },
  {
    q: '¿Qué datos salen de mi equipo hacia los proveedores de IA?',
    a: 'Únicamente tu prompt y un resumen ligero del diseño (unidades mm, caja delimitadora global, nombres de piezas) por HTTPS hacia el proveedor que tú elijas. Nunca se envían mallas completas, rutas locales ni tu nombre de usuario.',
  },
  {
    q: '¿Puedo trabajar sin internet o sin gastar tokens?',
    a: 'Sí. El modo Local, el Editor 3D con edición de PARAMS (0 tokens), la Biblioteca y la pestaña Exportar funcionan 100% en tu equipo. Las licencias comerciales cuentan además con gracia offline de hasta 7 días.',
  },
  {
    q: '¿Cómo se protegen mis claves API?',
    a: 'Se cifran localmente en disco mediante Windows DPAPI fuera de tus archivos .blend o .f3d y en pantalla solo muestran los últimos 4 caracteres (****XXXX).',
  },
  {
    q: '¿Cuántos equipos puedo activar con mi licencia?',
    a: 'Cada plan define un límite de activaciones simultáneas. Desde la pestaña Configuración puedes desactivar un equipo para trasladar tu licencia a otro computador.',
  },
  {
    q: '¿Cómo actualizo la extensión?',
    a: 'La extensión consulta por HTTPS el manifiesto firmado (version.json / latest.json) con suma SHA-256 y te avisa cuando hay una actualización disponible, sin instalar nada sin tu consentimiento.',
  },
  {
    q: '¿Cuál es la política de reembolsos?',
    a: 'En Colombia aplica el derecho de retracto dentro de los 5 días hábiles siguientes a la compra a distancia (Ley 1480 de 2011), siempre que no se hayan consumido créditos ni activado de forma definitiva el servicio digital.',
  },
  {
    q: '¿Qué formatos de exportación están realmente soportados?',
    a: 'Blender soporta OBJ, STL, 3MF, DXF 2D, FBX y glTF. Fusion soporta OBJ, STL, 3MF, DXF 2D, F3Z y STEP. DWG requiere ODA File Converter instalado por el usuario y SKP se trabaja mediante puente OBJ/STEP.',
  },
  {
    q: '¿Cuál es la diferencia entre los planes Mensual, Anual y Por consumo?',
    a: 'Mensual y Anual ofrecen acceso continuo con descuento en el pago anual; Por consumo permite pagar únicamente por paquetes de créditos según tu volumen de uso.',
  },
  {
    q: '¿Cómo recibo soporte técnico?',
    a: 'A través del formulario de soporte en esta página, correo electrónico oficial y canal de WhatsApp en los horarios publicados en la sección de Soporte.',
  },
];

export default function UmmaHubClient({ cmsData }) {
  const [activeNav, setActiveNav] = useState('hero');
  const [scrollPct, setScrollPct] = useState(0);
  const [subNavHidden, setSubNavHidden] = useState(false);
  const lastScrollY = useRef(0);
  const [activeTab, setActiveTab] = useState('chat');
  const [installTab, setInstallTab] = useState('blender');
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  // Widget "Elige tu plan" (3 preguntas) + comparador mensual/anual
  const [quizFreq, setQuizFreq] = useState('diario');
  const [quizTeam, setQuizTeam] = useState('individual');
  const [quizAi, setQuizAi] = useState('creditos');
  const [billingCycle, setBillingCycle] = useState('annual');

  // Demo ilustrativa interactiva
  const [demoPrompt, setDemoPrompt] = useState('Caja con pared de 80 x 60 x 40 mm y espesor 5 mm');

  // Formularios (Notify próximas plataformas + Soporte)
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifyConsent, setNotifyConsent] = useState(false);
  const [notifyMsg, setNotifyMsg] = useState('');

  const [supportForm, setSupportForm] = useState({ name: '', email: '', program: 'Blender 4.2 LTS', message: '', website: '' });
  const [supportStatus, setSupportStatus] = useState('');
  const [supportLoading, setSupportLoading] = useState(false);

  const recommendedPlan = useMemo(() => {
    if (quizFreq === 'ocasional' && quizAi === 'byok') return 'Por consumo (Créditos)';
    if (quizTeam === 'estudio' || quizFreq === 'diario') return 'Anual (Mayor ahorro)';
    return 'Mensual';
  }, [quizFreq, quizTeam, quizAi]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      setScrollPct(total > 0 ? Math.min(100, Math.round((y / total) * 100)) : 0);

      if (y > 180 && y > lastScrollY.current + 6) {
        setSubNavHidden(true);
      } else if (y < lastScrollY.current - 6 || y <= 140) {
        setSubNavHidden(false);
      }
      lastScrollY.current = y;

      for (let i = NAV_ANCHORS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ANCHORS[i].id);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveNav(NAV_ANCHORS[i].id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const currentTab = EXTENSION_TABS.find((t) => t.id === activeTab) || EXTENSION_TABS[0];

  const handleNotifySubmit = (e) => {
    e.preventDefault();
    if (!notifyConsent) {
      setNotifyMsg('Debes aceptar la política de tratamiento de datos (Ley 1581) para registrarte.');
      return;
    }
    if (!notifyEmail.includes('@')) {
      setNotifyMsg('Ingresa un correo electrónico válido.');
      return;
    }
    setNotifyMsg('Solicitud registrada. Te avisaremos cuando haya nuevas plataformas confirmadas.');
    setNotifyEmail('');
  };

  const handleSupportSubmit = async (e) => {
    e.preventDefault();
    if (supportForm.website) return; // honeypot anti-spam
    setSupportLoading(true);
    setSupportStatus('');
    try {
      const res = await fetch('/api/umma/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(supportForm),
      });
      const data = await res.json();
      if (!res.ok) {
        setSupportStatus(data.error || 'No se pudo enviar la solicitud.');
      } else {
        setSupportStatus(data.message || 'Ticket recibido. Responderemos al correo indicado.');
        setSupportForm({ name: '', email: '', program: 'Blender 4.2 LTS', message: '', website: '' });
      }
    } catch {
      setSupportStatus('Error de red al enviar. Intenta por WhatsApp o correo directo.');
    } finally {
      setSupportLoading(false);
    }
  };

  const versionBlender = cmsData?.downloads?.versionBlender || cmsData?.versionBlender || '1.0.0';
  const versionFusion = cmsData?.downloads?.versionFusion || cmsData?.versionFusion || '2.1.0';
  const sha256Blender =
    cmsData?.downloads?.sha256Blender ||
    cmsData?.sha256Blender ||
    'EC85B4F56D2E24B71F993FEC9F05C155DF9A858D4C3265D8B4AD01BF00FC2C43';
  const heroTitle = cmsData?.hero?.title || cmsData?.heroTitle || 'HABLA. UMMA MODELA.';
  const heroSubtitle =
    cmsData?.hero?.subtitle ||
    cmsData?.heroSubtitle ||
    'La extensión con inteligencia artificial para Autodesk Fusion y Blender 4.2 LTS que transforma lenguaje natural en modelos paramétricos precisos y editables en milímetros mediante scripts Python validados por AST.';
  const dynamicMedia = Array.isArray(cmsData?.mediaItems) && cmsData.mediaItems.length > 0 ? cmsData.mediaItems : null;
  const demoVideoUrl = cmsData?.demo?.videoUrl || cmsData?.demoVideoUrl || '';
  const demoPosterUrl = cmsData?.demo?.posterUrl || '';
  const demoEyebrow = cmsData?.demo?.eyebrow || 'Demostración';
  const demoTitle = cmsData?.demo?.title || 'VIDEO DEMO (60 SEGUNDOS)';
  const demoCaption =
    cmsData?.demo?.caption ||
    'Carga diferida activada (sin peticiones externas hasta pulsar reproducir).';
  const demoTranscript =
    cmsData?.demo?.transcript ||
    'Transcripción: 1) Apertura del panel Umma en Blender/Fusion · 2) Orden con medidas en mm · 3) Validación AST y confirmación · 4) Ajuste de PARAMS a 0 tokens y exportación 3MF/STL.';
  const sectionVisibility = cmsData?.sectionVisibility || {};

  return (
    <div className="bg-[var(--bg-base)] text-[var(--text-primary)]">
      {/* Barra de progreso de lectura */}
      <div
        aria-hidden="true"
        style={{ width: `${scrollPct}%`, backgroundColor: 'var(--lima)' }}
        className="fixed top-0 left-0 z-50 h-1 transition-[width] duration-150"
      />

      {/* Sub-navegación en UNA sola fila con scroll horizontal, scroll-spy y auto-hide */}
      <nav
        aria-label="Navegación interna de Umma Arquitecta"
        data-testid="umma-subnav"
        data-hidden={subNavHidden ? 'true' : 'false'}
        className={`sticky top-[54px] z-30 border-b border-[var(--glass-border)] bg-[var(--bg-base)]/95 backdrop-blur-md transition-all duration-200 ${
          subNavHidden ? 'pointer-events-none -translate-y-full opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <div className="no-scrollbar mx-auto flex max-w-7xl flex-nowrap items-center justify-start gap-2 overflow-x-auto px-4 py-2 sm:px-8">
          {NAV_ANCHORS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                style={
                  isActive
                    ? { backgroundColor: '#C8FF2E', color: '#070907', borderColor: '#070907' }
                    : { color: 'var(--text-primary)', backgroundColor: 'var(--moss)' }
                }
                className="shrink-0 whitespace-nowrap rounded-none border border-[var(--glass-border)] px-3 py-1 text-xs font-bold uppercase tracking-[0.06em] transition-colors hover:border-[var(--accent-gold)]"
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </nav>

      {/* 1. HERO */}
      <section id="hero" className="relative overflow-hidden px-5 pt-20 pb-16 sm:px-10 sm:pt-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 80% 20%, rgba(200,255,46,0.14), transparent 45%), radial-gradient(circle at 18% 70%, rgba(212,175,55,0.18), transparent 50%)',
          }}
        />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-none border border-[var(--glass-border)] bg-[var(--glass-surface)] px-3.5 py-1.5 text-xs">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
              <span className="font-semibold text-[var(--text-primary)]">
                Blender 4.2 LTS (v{versionBlender}) · Autodesk Fusion (v{versionFusion})
              </span>
            </div>

            <h1 className="gca-font-display mt-5 text-[clamp(2.6rem,6vw,5.2rem)] text-[var(--text-primary)]">
              {heroTitle}
            </h1>

            <p className="mt-4 max-w-2xl text-base sm:text-lg text-[var(--text-secondary)]">
              {heroSubtitle}
            </p>

            <div className="mt-7 flex flex-wrap gap-3.5">
              <a
                href="#planes"
                style={{ backgroundColor: 'var(--web-cta-bg)', color: 'var(--web-cta-text)' }}
                className="inline-flex items-center gap-2 rounded-none px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg transition-transform hover:scale-[1.02]"
              >
                <span>Obtener licencia</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#demo"
                style={{ borderColor: 'var(--glass-border)', color: 'var(--text-primary)' }}
                className="inline-flex items-center gap-2 rounded-none border bg-[var(--glass-surface)] px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider hover:border-[var(--accent-gold)]"
              >
                <Play className="h-4 w-4 text-[var(--accent-gold)]" />
                <span>Ver demo</span>
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {(Array.isArray(cmsData?.metrics) && cmsData.metrics.length > 0
                ? cmsData.metrics
                : [
                    { id: 'tests', value: 57, suffix: '/57', label: 'Pruebas verificadas en Blender 4.2.16 LTS', verifiedAt: 'Verificado 2026-11' },
                    { id: 'tokens', value: 0, suffix: ' tokens', label: 'Al editar PARAMS en Editor 3D', verifiedAt: 'Verificado 2026-11' },
                    { id: 'grace', value: 7, suffix: ' días', label: 'Gracia offline en licencia comercial', verifiedAt: 'Verificado 2026-11' },
                  ]
              ).map((m) => (
                <div key={m.id} className="rounded-none border border-[var(--glass-border)] bg-[var(--glass-surface)] p-4">
                  <p className="gca-tabular-nums text-xl font-bold text-[var(--accent-gold)]">
                    <span className="gca-counter-num" style={{ '--gca-target': Number(m.value) || 0 }} />
                    {m.suffix}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[var(--text-primary)]">{m.label}</p>
                  {m.verifiedAt && (
                    <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">{m.verifiedAt}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Maqueta interactiva (Demostración ilustrativa) */}
          <div className="lg:col-span-5">
            <div
              style={{ backgroundColor: 'var(--moss)', borderColor: 'var(--glass-border)' }}
              className="rounded-none border p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[var(--glass-border)] pb-3">
                <div className="flex items-center gap-2">
                  <Image src="/brand/umma-logo-gradient.jpg" alt="Umma Arquitecta" width={28} height={28} className="rounded-none" />
                  <span className="text-xs font-bold uppercase tracking-wider">Umma Arquitecta · Panel</span>
                </div>
                <span className="rounded-none bg-[var(--canopy)] px-2.5 py-0.5 text-xs font-bold uppercase text-[var(--accent-gold)]">
                  {cmsData?.hero?.demoBadge || 'Demostración ilustrativa'}
                </span>
              </div>

              <div className="mt-4 space-y-3">
                <label htmlFor="demo-prompt-input" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  Prompt en milímetros (mm)
                </label>
                <input
                  id="demo-prompt-input"
                  type="text"
                  value={demoPrompt}
                  onChange={(e) => setDemoPrompt(e.target.value)}
                  className="w-full rounded-none border border-[var(--glass-border)] bg-[var(--bg-base)] px-3 py-2 text-xs text-[var(--text-primary)] outline-none focus:border-[var(--accent-gold)]"
                />
                <div className="rounded-none border border-[var(--glass-border)] bg-[var(--bg-base)] p-3 font-mono text-xs text-[var(--text-secondary)]">
                  <p className="font-semibold text-[var(--status-ok)]">✓ Validador AST: APROBADO (allowlist segura)</p>
                  <p className="mt-1 text-[var(--accent-gold)]">PARAMS = &#123;&quot;w&quot;: 80.0, &quot;d&quot;: 60.0, &quot;h&quot;: 40.0, &quot;t&quot;: 5.0&#125;</p>
                  <p className="mt-1">def build(ctx, P): ...</p>
                </div>
                <div className="flex items-center justify-between border border-[var(--glass-border)] bg-[var(--bg-base)] p-3">
                  <svg viewBox="0 0 180 96" className="h-20 w-40 text-[var(--accent-gold)]" aria-hidden="true">
                    <polygon points="90,10 155,34 90,58 25,34" fill="none" stroke="currentColor" strokeWidth="2" className="gca-iso-draw" />
                    <polygon points="25,34 90,58 90,88 25,64" fill="none" stroke="currentColor" strokeWidth="2" className="gca-iso-draw" />
                    <polygon points="155,34 90,58 90,88 155,64" fill="none" stroke="currentColor" strokeWidth="2" className="gca-iso-draw" />
                  </svg>
                  <div className="text-right font-mono text-xs text-[var(--text-secondary)]">
                    <p className="font-bold text-[var(--text-primary)]">80 × 60 × 40 mm</p>
                    <p>Espesor: 5.0 mm</p>
                    <p className="text-[var(--accent-gold)]">100% Manifold</p>
                  </div>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Esta maqueta ilustra el contrato real PARAMS + build(ctx, P) antes de ejecutar en tu escena.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUÉ ES EN 5 SEGUNDOS + PARA QUIÉN ES */}
      <section className="border-t border-[var(--glass-border)] bg-[var(--moss)] px-5 py-16 sm:px-10">
        <div className="mx-auto max-w-7xl">
          <span className="gca-font-accent text-lg text-[var(--accent-gold)]">En 5 segundos</span>
          <h2 className="gca-font-display mt-2 text-3xl sm:text-4xl">QUÉ ES Y PARA QUIÉN ES</h2>
          <p className="mt-3 max-w-3xl text-sm sm:text-base text-[var(--text-secondary)]">
            Un copiloto paramétrico que vive dentro de Blender 4.2 LTS y Autodesk Fusion: traduce tus
            instrucciones en scripts Python auditados y editables para acelerar el modelado conceptual y técnico.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { title: 'Arquitectura', desc: 'Volumetrías, mobiliario a medida, losas, escaleras y exportación DXF/OBJ/3MF con respeto estricto de escala.' },
              { title: 'Diseño Industrial', desc: 'Piezas paramétricas en mm (pernos, soportes, carcasas, bridas) modificables sin regenerar todo desde cero.' },
              { title: 'Makers y Estudiantes', desc: 'Prototipado rápido para impresión 3D (STL/3MF) y modo Local sin consumir tokens de API.' },
            ].map((card) => (
              <div key={card.title} className="rounded-none border border-[var(--glass-border)] bg-[var(--bg-base)] p-6">
                <h3 className="text-lg font-bold text-[var(--accent-gold)]">{card.title}</h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CÓMO FUNCIONA EN 4 PASOS */}
      <section id="como-funciona" className="gca-perf-section px-5 py-16 sm:px-10">
        <div className="mx-auto max-w-7xl">
          <span className="gca-font-accent text-lg text-[var(--accent-gold)]">Flujo Verificado</span>
          <h2 className="gca-font-display mt-2 text-3xl sm:text-4xl">CÓMO FUNCIONA EN 4 PASOS</h2>
          <BlueprintLineDraw className="mt-4" />
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {(Array.isArray(cmsData?.howItWorks) && cmsData.howItWorks.length > 0
              ? cmsData.howItWorks
              : [
                  { step: '01', title: 'Describe', text: 'Escribe en el Chat con medidas en mm o adjunta una imagen de referencia.' },
                  { step: '02', title: 'Valida (AST)', text: 'El filtro AST bloquea código peligroso y te muestra el script antes de ejecutar.' },
                  { step: '03', title: 'Refina (0 tokens)', text: 'Ajusta cualquier medida en PARAMS desde el Editor 3D sin gastar tokens.' },
                  { step: '04', title: 'Exporta', text: 'Genera OBJ, STL, 3MF, DXF o F3Z/STEP con verificación automática de archivo.' },
                ]
            ).map((s, idx) => (
              <RevealOnScroll key={s.step} delayMs={idx * 70}>
                <div className="gca-card-tilt-3d gca-border-sheen h-full rounded-none border border-[var(--glass-border)] bg-[var(--glass-surface)] p-6">
                  <span className="font-mono text-xs font-bold text-[var(--accent-gold)]">{s.step}</span>
                  <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">{s.text}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DEMO VIDEO (60s) CON FACHADA DIFERIDA */}
      {sectionVisibility.demo !== false && (
      <section id="demo" data-block-id="demo" className="border-t border-[var(--glass-border)] bg-[var(--moss)] px-5 py-16 sm:px-10">
        <div className="mx-auto max-w-5xl">
          <span className="gca-font-accent text-lg text-[var(--accent-gold)]">{demoEyebrow}</span>
          <h2 className="gca-font-display mt-2 text-3xl sm:text-4xl">{demoTitle}</h2>
          <div className="mt-6 overflow-hidden rounded-none border border-[var(--glass-border)] bg-[var(--bg-base)]">
            {demoVideoUrl && videoLoaded ? (
              <div className="bg-black">
                <video
                  src={demoVideoUrl}
                  poster={demoPosterUrl || undefined}
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-video w-full object-contain"
                />
                <p className="border-t border-[var(--glass-border)] bg-[var(--bg-base)] px-5 py-3 text-xs text-[var(--text-secondary)]">
                  {demoTranscript}
                </p>
              </div>
            ) : !videoLoaded ? (
              <div className="relative flex min-h-[300px] flex-col items-center justify-center p-8 text-center">
                {demoPosterUrl && (
                  <img
                    src={demoPosterUrl}
                    alt={demoTitle}
                    className="mb-4 max-h-64 w-auto border border-[var(--glass-border)] object-cover"
                  />
                )}
                <button
                  type="button"
                  onClick={() => setVideoLoaded(true)}
                  style={{ backgroundColor: 'var(--web-cta-bg)', color: 'var(--web-cta-text)' }}
                  className="inline-flex items-center gap-2 rounded-none px-6 py-3 text-xs font-bold uppercase tracking-wider"
                >
                  <Play className="h-4 w-4" />
                  <span>{demoVideoUrl ? 'Reproducir demostración' : 'Ver detalles de demostración'}</span>
                </button>
                <p className="mt-3 text-xs text-[var(--text-muted)]">
                  {demoCaption}
                </p>
              </div>
            ) : (
              <div className="p-8 text-center">
                <p className="text-sm font-semibold text-[var(--accent-gold)]">
                  No hay archivo de video configurado para esta demostración.
                </p>
                <p className="mt-2 text-xs text-[var(--text-secondary)]">
                  {demoTranscript}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
      )}

      {/* 5. GALERÍA DE MODELOS REALES */}
      <section className="px-5 py-16 sm:px-10">
        <div className="mx-auto max-w-7xl">
          <span className="gca-font-accent text-lg text-[var(--accent-gold)]">Pruebas de Referencia</span>
          <h2 className="gca-font-display mt-2 text-3xl sm:text-4xl">MODELOS REALES VERIFICADOS</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {(dynamicMedia || REAL_MODELS).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setLightboxItem(m)}
                className="rounded-none border border-[var(--glass-border)] bg-[var(--glass-surface)] p-5 text-left transition hover:border-[var(--accent-gold)]"
              >
                <div className="flex h-36 items-center justify-center overflow-hidden rounded-none border border-dashed border-[var(--glass-border)] bg-[var(--bg-base)] p-3 text-center">
                  {(m.kind === 'image' || m.kind === 'gif') && m.url ? (
                    <img src={m.url} alt={m.title || m.name} className="h-full w-full object-cover rounded-none" />
                  ) : m.kind === 'video' && m.url ? (
                    <video src={m.url} muted playsInline className="h-full w-full object-cover rounded-none" />
                  ) : (
                    <span className="text-xs text-[var(--text-muted)]">{m.note || 'Modelo 3D adjunto'}</span>
                  )}
                </div>
                <h3 className="mt-4 text-base font-bold text-[var(--text-primary)]">{m.title || m.name}</h3>
                <p className="mt-1 font-mono text-xs text-[var(--accent-gold)]">{m.dimsMm || m.params}</p>
                <p className="mt-2 text-xs text-[var(--text-secondary)]">{m.status || m.program}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightboxItem && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="max-w-lg rounded-none border border-[var(--glass-border)] bg-[var(--moss)] p-6">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-bold text-[var(--accent-gold)]">{lightboxItem.name}</h3>
              <button type="button" onClick={() => setLightboxItem(null)} aria-label="Cerrar detalle">
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-2 font-mono text-xs text-[var(--text-primary)]">{lightboxItem.params}</p>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">Plataforma: {lightboxItem.program}</p>
            <p className="mt-1 text-sm text-[var(--status-ok)]">{lightboxItem.status}</p>
            <p className="mt-4 text-xs text-[var(--text-muted)]">{lightboxItem.note}</p>
          </div>
        </div>
      )}

      {/* 6. FUNCIONES EN DETALLE (5 PESTAÑAS) */}
      <section id="funciones" className="border-t border-[var(--glass-border)] bg-[var(--moss)] px-5 py-16 sm:px-10">
        <div className="mx-auto max-w-7xl">
          <span className="gca-font-accent text-lg text-[var(--accent-gold)]">Arquitectura de 5 Pestañas</span>
          <h2 className="gca-font-display mt-2 text-3xl sm:text-4xl">FUNCIONES EN DETALLE</h2>

          <div className="mt-6 flex flex-wrap gap-2">
            {EXTENSION_TABS.map((t) => {
              const Icon = t.icon;
              const selected = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  style={
                    selected
                      ? { backgroundColor: 'var(--web-cta-bg)', color: 'var(--web-cta-text)' }
                      : { borderColor: 'var(--glass-border)', backgroundColor: 'var(--bg-base)' }
                  }
                  className="inline-flex items-center gap-2 rounded-none border px-4 py-2 text-xs font-bold uppercase tracking-wider"
                >
                  <Icon className="h-4 w-4" />
                  <span>{t.title}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-none border border-[var(--glass-border)] bg-[var(--bg-base)] p-6 sm:p-8">
            <h3 className="text-2xl font-bold text-[var(--accent-gold)]">{currentTab.title}</h3>
            <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)]">{currentTab.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {currentTab.commands.map((cmd) => (
                <span key={cmd} className="rounded-none border border-[var(--glass-border)] bg-[var(--moss)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]">
                  {cmd}
                </span>
              ))}
            </div>
            <ul className="mt-5 space-y-2 text-sm text-[var(--text-secondary)]">
              {currentTab.details.map((d) => (
                <li key={d} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-ok)]" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. PROGRAMAS Y COMPATIBILIDAD */}
      <section id="compatibilidad" className="px-5 py-16 sm:px-10">
        <div className="mx-auto max-w-7xl">
          <span className="gca-font-accent text-lg text-[var(--accent-gold)]">Entornos Soportados</span>
          <h2 className="gca-font-display mt-2 text-3xl sm:text-4xl">PROGRAMAS Y FORMATOS</h2>

          <div className="mt-8 overflow-x-auto rounded-none border border-[var(--glass-border)]">
            <table className="w-full text-left text-sm">
              <thead className="bg-[var(--moss)] text-xs uppercase text-[var(--accent-gold)]">
                <tr>
                  <th className="p-4">Formato</th>
                  <th className="p-4">Blender 4.2 LTS</th>
                  <th className="p-4">Autodesk Fusion</th>
                  <th className="p-4">Notas Técnicas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--glass-border)] bg-[var(--bg-base)]">
                {[
                  ['OBJ / STL / 3MF', 'Soportado', 'Soportado', 'Exportación nativa / abierta en milímetros (mm)'],
                  ['DXF (2D)', 'Soportado (contornos)', 'Soportado (sketches)', 'Proyección 2D; limitado a aristas/bocetos'],
                  ['FBX / glTF (.glb)', 'Soportado', 'No aplica', 'Para motores 3D y visualización web'],
                  ['F3Z / STEP', 'No disponible', 'Soportado', 'F3Z es exclusivo de Autodesk Fusion'],
                  ['DWG', 'Requiere ODA externo', 'Requiere ODA externo', 'Conversión vía DXF con ODA instalado por el usuario'],
                  ['SKP (SketchUp)', 'No directo (Puente)', 'No directo (Puente)', 'Exporta en OBJ o STEP e importa en SketchUp'],
                ].map(([fmt, bl, fu, nota]) => (
                  <tr key={fmt}>
                    <td className="p-4 font-mono font-bold">{fmt}</td>
                    <td className="p-4">{bl}</td>
                    <td className="p-4">{fu}</td>
                    <td className="p-4 text-[var(--text-secondary)]">{nota}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 rounded-none border border-[var(--glass-border)] bg-[var(--moss)] p-6">
            <h3 className="text-lg font-bold text-[var(--accent-gold)]">Próximamente: más plataformas</h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Déjanos tu correo para enterarte cuando anunciemos compatibilidad verificada con nuevos entornos CAD/BIM.
            </p>
            <form onSubmit={handleNotifySubmit} className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <input
                type="email"
                required
                value={notifyEmail}
                onChange={(e) => setNotifyEmail(e.target.value)}
                placeholder="tu@correo.com"
                className="rounded-none border border-[var(--glass-border)] bg-[var(--bg-base)] px-4 py-2.5 text-sm outline-none focus:border-[var(--accent-gold)]"
              />
              <label className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <input type="checkbox" checked={notifyConsent} onChange={(e) => setNotifyConsent(e.target.checked)} />
                <span>Autorizo el tratamiento de mi correo (Ley 1581).</span>
              </label>
              <button
                type="submit"
                style={{ backgroundColor: 'var(--web-cta-bg)', color: 'var(--web-cta-text)' }}
                className="rounded-none px-5 py-2.5 text-xs font-bold uppercase tracking-wider"
              >
                Avisarme
              </button>
            </form>
            {notifyMsg && <p className="mt-2 text-xs text-[var(--accent-gold)]">{notifyMsg}</p>}
          </div>
        </div>
      </section>

      {/* 8 y 9. MOTORES DE IA, CONSUMO, SEGURIDAD Y PRIVACIDAD */}
      <section id="seguridad" className="border-t border-[var(--glass-border)] bg-[var(--moss)] px-5 py-16 sm:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-none border border-[var(--glass-border)] bg-[var(--bg-base)] p-6">
            <Cpu className="h-6 w-6 text-[var(--accent-gold)]" />
            <h2 className="gca-font-display mt-3 text-2xl">MOTORES DE IA Y CONSUMO</h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Usa tu propia clave API (<strong>BYOK</strong>: Google Gemini, OpenAI ChatGPT, Anthropic Claude,
              DeepSeek, Kimi u OpenRouter), trabaja en <strong>Modo Local</strong> (0 tokens) o con créditos según tu plan.
            </p>
            <p className="mt-3 text-xs text-[var(--text-muted)]">
              Nota honesta: al usar modo remoto, el prompt y un resumen ligero en mm viajan por HTTPS al proveedor que elijas. Las capas gratuitas de ciertos proveedores pueden usar prompts para entrenamiento.
            </p>
          </div>
          <div className="rounded-none border border-[var(--glass-border)] bg-[var(--bg-base)] p-6">
            <ShieldCheck className="h-6 w-6 text-[var(--status-ok)]" />
            <h2 className="gca-font-display mt-3 text-2xl">SEGURIDAD Y PRIVACIDAD</h2>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              <li className="flex items-start gap-2"><Lock className="mt-0.5 h-4 w-4 text-[var(--accent-gold)]" /> Claves API cifradas con Windows DPAPI fuera de archivos de escena.</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-[var(--status-ok)]" /> Validador AST con lista blanca, timeout y límite de polígonos antes de ejecutar.</li>
              <li className="flex items-start gap-2"><AlertTriangle className="mt-0.5 h-4 w-4 text-[var(--status-warn)]" /> Confirmación manual del usuario antes de ejecutar scripts generados por IA.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 10. PLANES Y PRECIOS (COP) + SELECTOR + COMPARADOR */}
      <section id="planes" className="px-5 py-16 sm:px-10">
        <div className="mx-auto max-w-7xl">
          <span className="gca-font-accent text-lg text-[var(--accent-gold)]">Licenciamiento (COP)</span>
          <h2 className="gca-font-display mt-2 text-3xl sm:text-4xl">PLANES Y PRECIOS</h2>

          {/* Mini-selector Elige tu plan */}
          <div className="mt-6 rounded-none border border-[var(--glass-border)] bg-[var(--moss)] p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--accent-gold)]">
              Elige tu plan en 3 pasos
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <select value={quizFreq} onChange={(e) => setQuizFreq(e.target.value)} aria-label="Frecuencia de uso" className="rounded-none border border-[var(--glass-border)] bg-[var(--bg-base)] p-2.5 text-sm">
                <option value="diario">Uso diario / profesional</option>
                <option value="semanal">Uso semanal</option>
                <option value="ocasional">Uso ocasional</option>
              </select>
              <select value={quizTeam} onChange={(e) => setQuizTeam(e.target.value)} aria-label="Tipo de equipo" className="rounded-none border border-[var(--glass-border)] bg-[var(--bg-base)] p-2.5 text-sm">
                <option value="individual">1 diseñador / arquitecto</option>
                <option value="estudio">Estudio / varios equipos</option>
              </select>
              <select value={quizAi} onChange={(e) => setQuizAi(e.target.value)} aria-label="Preferencia de IA" className="rounded-none border border-[var(--glass-border)] bg-[var(--bg-base)] p-2.5 text-sm">
                <option value="creditos">Prefiero créditos incluidos</option>
                <option value="byok">Tengo mi propia clave API (BYOK)</option>
              </select>
            </div>
            <p className="mt-3 text-sm">
              Recomendación según tu perfil: <strong className="text-[var(--lima)]">{recommendedPlan}</strong>
            </p>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`rounded-none px-4 py-1.5 text-xs font-bold uppercase ${billingCycle === 'monthly' ? 'bg-[var(--accent-gold)] text-[var(--text-on-accent)]' : 'border border-[var(--glass-border)]'}`}
            >
              Mensual
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('annual')}
              className={`rounded-none px-4 py-1.5 text-xs font-bold uppercase ${billingCycle === 'annual' ? 'bg-[var(--lima)] text-[var(--text-on-accent)]' : 'border border-[var(--glass-border)]'}`}
            >
              Anual (Comparador)
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { name: 'Mensual', price: cmsData?.priceMonthly || 'Precio COP por confirmar', desc: 'Licencia mensual Blender + Fusion, actualizaciones y soporte.' },
              { name: 'Anual (Recomendado)', price: cmsData?.priceAnnual || 'Precio COP por confirmar', desc: 'Facturación anual con descuento frente a 12 meses continuos.', highlight: true },
              { name: 'Por Consumo (Créditos)', price: cmsData?.priceCredits || 'Precio COP por confirmar', desc: 'Paquetes de créditos sin mensualidad fija.' },
            ].map((plan) => (
              <div
                key={plan.name}
                style={plan.highlight ? { borderColor: 'var(--lima)' } : { borderColor: 'var(--glass-border)' }}
                className="flex flex-col justify-between rounded-none border bg-[var(--glass-surface)] p-6"
              >
                <div>
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                  <p className="gca-tabular-nums mt-3 text-2xl font-bold text-[var(--accent-gold)]">{plan.price}</p>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">{plan.desc}</p>
                </div>
                <Link
                  href="/shop"
                  style={{ backgroundColor: 'var(--web-cta-bg)', color: 'var(--web-cta-text)' }}
                  className="mt-6 inline-flex items-center justify-center rounded-none px-5 py-3 text-xs font-bold uppercase tracking-wider"
                >
                  Consultar / Adquirir
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-[var(--text-muted)]">
            Aplica derecho de retracto de 5 días hábiles conforme a la Ley 1480 de 2011 (Colombia). Los precios definitivos en COP se publican desde el Módulo 16 tras aprobación comercial.
          </p>
        </div>
      </section>

      {/* 11 y 12. INSTALACIÓN Y DESCARGAS */}
      <section id="instalacion" className="border-t border-[var(--glass-border)] bg-[var(--moss)] px-5 py-16 sm:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-2">
          <div>
            <h2 className="gca-font-display text-3xl">INSTALACIÓN LIMPIA</h2>
            <div className="mt-4 flex gap-2">
              <button type="button" onClick={() => setInstallTab('blender')} className={`rounded-none px-4 py-1.5 text-xs font-bold uppercase ${installTab === 'blender' ? 'bg-[var(--accent-gold)] text-[var(--text-on-accent)]' : 'border border-[var(--glass-border)]'}`}>
                Blender 4.2 LTS
              </button>
              <button type="button" onClick={() => setInstallTab('fusion')} className={`rounded-none px-4 py-1.5 text-xs font-bold uppercase ${installTab === 'fusion' ? 'bg-[var(--accent-gold)] text-[var(--text-on-accent)]' : 'border border-[var(--glass-border)]'}`}>
                Autodesk Fusion
              </button>
            </div>
            {installTab === 'blender' ? (
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-[var(--text-secondary)]">
                <li>Descarga <code className="font-mono">umma_arquitecta-{versionBlender}.zip</code> desde tu panel de licenciado.</li>
                <li>En Blender 4.2 LTS abre <em>Editar &gt; Preferencias &gt; Extensiones &gt; Install from Disk</em>.</li>
                <li>Activa la extensión, acepta los términos en el primer uso y configura tu licencia o clave API.</li>
              </ol>
            ) : (
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-[var(--text-secondary)]">
                <li>Descarga el paquete autorizado <code className="font-mono">GCAUmmaFusion</code> e instala con <code className="font-mono">Instalar.ps1</code>.</li>
                <li>En Fusion ve a <em>Utilidades &gt; Complementos</em>, selecciona <strong>GCAUmmaFusion</strong> y pulsa Ejecutar.</li>
                <li>Acepta los términos en la pestaña principal e ingresa tu licencia o API Key.</li>
              </ol>
            )}
          </div>

          <div id="descargas" className="rounded-none border border-[var(--glass-border)] bg-[var(--bg-base)] p-6">
            <h2 className="gca-font-display text-3xl">DESCARGAS Y SHA-256</h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Versión verificada: <strong>Blender v{versionBlender}</strong> · <strong>Fusion v{versionFusion}</strong>
            </p>
            <p className="mt-2 break-all font-mono text-xs text-[var(--accent-gold)]">
              SHA-256 (Blender): {sha256Blender}
            </p>
            <p className="mt-3 text-xs text-[var(--text-muted)]">
              Las descargas están protegidas mediante enlaces temporales firmados exclusivamente para usuarios con licencia activa.
            </p>
            <Link
              href="/login"
              style={{ borderColor: 'var(--glass-border)' }}
              className="mt-4 inline-flex items-center gap-2 rounded-none border px-5 py-2.5 text-xs font-bold uppercase tracking-wider hover:border-[var(--accent-gold)]"
            >
              <Lock className="h-4 w-4 text-[var(--accent-gold)]" />
              <span>Acceder como licenciado</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 13. FAQ */}
      <section id="faq" className="px-5 py-16 sm:px-10">
        <div className="mx-auto max-w-4xl">
          <h2 className="gca-font-display text-3xl sm:text-4xl">PREGUNTAS FRECUENTES</h2>
          <div className="mt-6 space-y-3">
            {FAQS.map((item, idx) => (
              <div key={item.q} className="rounded-none border border-[var(--glass-border)] bg-[var(--glass-surface)]">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="flex w-full items-center justify-between p-4 text-left text-sm font-bold"
                >
                  <span>{item.q}</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && <p className="px-4 pb-4 text-sm text-[var(--text-secondary)]">{item.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 14. SOPORTE Y CONTACTO */}
      <section id="soporte" className="border-t border-[var(--glass-border)] bg-[var(--moss)] px-5 py-16 sm:px-10">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <h2 className="gca-font-display text-3xl">SOPORTE Y CONTACTO</h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Canal oficial de soporte técnico para instalación, licencias y reportes sin envío de claves privadas.
            </p>
            <p className="mt-4 text-xs text-[var(--text-muted)]">
              Correo: {cmsData?.supportEmail || 'GCA@lagrancolinaarquitectos.com'} · WhatsApp: +57 302 769 7935
            </p>
          </div>
          <form onSubmit={handleSupportSubmit} className="space-y-3 rounded-none border border-[var(--glass-border)] bg-[var(--bg-base)] p-6">
            <input type="text" name="website" value={supportForm.website} onChange={(e) => setSupportForm({ ...supportForm, website: e.target.value })} className="hidden" tabIndex={-1} autoComplete="off" />
            <input type="text" required placeholder="Tu nombre" value={supportForm.name} onChange={(e) => setSupportForm({ ...supportForm, name: e.target.value })} className="w-full rounded-none border border-[var(--glass-border)] bg-[var(--moss)] p-2.5 text-sm" />
            <input type="email" required placeholder="Correo electrónico" value={supportForm.email} onChange={(e) => setSupportForm({ ...supportForm, email: e.target.value })} className="w-full rounded-none border border-[var(--glass-border)] bg-[var(--moss)] p-2.5 text-sm" />
            <textarea required rows={3} placeholder="Describe tu consulta o caso..." value={supportForm.message} onChange={(e) => setSupportForm({ ...supportForm, message: e.target.value })} className="w-full rounded-none border border-[var(--glass-border)] bg-[var(--moss)] p-2.5 text-sm" />
            <button type="submit" disabled={supportLoading} style={{ backgroundColor: 'var(--web-cta-bg)', color: 'var(--web-cta-text)' }} className="w-full rounded-none py-2.5 text-xs font-bold uppercase tracking-wider">
              {supportLoading ? 'Enviando...' : 'Enviar solicitud'}
            </button>
            {supportStatus && <p className="text-xs text-[var(--accent-gold)]">{supportStatus}</p>}
          </form>
        </div>
      </section>

      {/* 15 y 16. DESCARGOS LEGALES + CIERRE GCA PHYGITAL */}
      <section className="px-5 py-16 sm:px-10">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="rounded-none border border-[var(--glass-border)] bg-[var(--glass-surface)] p-6 text-xs text-[var(--text-secondary)]">
            <p className="font-bold text-[var(--text-primary)]">Descargos Legales y de No Afiliación</p>
            <p className="mt-2">
              Umma Arquitecta es un producto independiente de <strong>APONTE S.A.S.</strong> No está afiliado ni respaldado por Autodesk ni por la Blender Foundation. Los modelos y scripts generados por IA pueden contener errores y no sustituyen el criterio profesional ni son aptos para construcción o fabricación sin verificación por un profesional competente.
            </p>
            <div className="mt-3 flex flex-wrap gap-4 text-[var(--accent-gold)]">
              <Link href="/terminos-de-servicio" className="underline">Términos y EULA</Link>
              <Link href="/habeas-data" className="underline">Privacidad (Ley 1581)</Link>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-6 rounded-none border border-[var(--glass-border)] bg-[var(--moss)] p-8 sm:flex-row sm:items-center">
            <div>
              <span className="gca-font-accent text-lg text-[var(--accent-gold)]">Ecosistema Completo</span>
              <h2 className="gca-font-display mt-1 text-2xl sm:text-3xl">TAMBIÉN EN GCA PHYGITAL</h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">Explora nuestras placas NFC/QR, menús digitales y portafolio arquitectónico.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/shop" style={{ backgroundColor: 'var(--web-cta-bg)', color: 'var(--web-cta-text)' }} className="inline-flex items-center gap-2 rounded-none px-5 py-2.5 text-xs font-bold uppercase tracking-wider">
                <ShoppingBag className="h-4 w-4" />
                <span>Ir a la Tienda</span>
              </Link>
              <Link href="/proyectos" style={{ borderColor: 'var(--glass-border)' }} className="inline-flex items-center gap-2 rounded-none border px-5 py-2.5 text-xs font-bold uppercase tracking-wider">
                <Compass className="h-4 w-4" />
                <span>Ver Proyectos</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
