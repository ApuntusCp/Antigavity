'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Sparkles,
  Palette,
  Box,
  Image as ImageIcon,
  ShoppingBag,
  ShieldCheck,
  Database,
  Upload,
  Plus,
  Trash2,
  ExternalLink,
  CheckCircle2,
  Download,
  RefreshCw,
} from 'lucide-react';

const TABS = [
  { id: 'umma', num: '01', label: 'Umma Arquitecta', sub: 'Hub, Precios & Versiones', icon: Sparkles },
  { id: 'media', num: '02', label: 'Estudio Multimedia', sub: 'GIFs, Img, Videos & 3D', icon: ImageIcon },
  { id: 'identity', num: '03', label: 'Diseño & Fuentes', sub: 'Tipografía, Colores & Home', icon: Palette },
  { id: 'catalog', num: '04', label: 'Catálogo Tienda', sub: 'Productos, Stock & COP', icon: ShoppingBag },
  { id: 'legal', num: '05', label: 'Legal & Seguridad', sub: 'Ley 1581, 1480 & SHA-256', icon: ShieldCheck },
  { id: 'backup', num: '06', label: 'Publicar & JSON', sub: 'Nube, Exportar & Importar', icon: Database },
];

const DEFAULT_UMMA = {
  active: true,
  publishStatus: 'published',
  heroTitle: 'HABLA. UMMA MODELA.',
  heroSubtitle:
    'La extensión con IA para Autodesk Fusion y Blender 4.2 LTS que transforma lenguaje natural en modelos paramétricos precisos y editables en milímetros.',
  displayFont: 'Science Gothic',
  accentFont: 'Federant',
  ctaColor: '#C8FF2E',
  goldColor: '#D4AF37',
  versionBlender: '1.0.0',
  versionFusion: '2.1.0',
  sha256Blender: 'EC85B4F56D2E24B71F993FEC9F05C155DF9A858D4C3265D8B4AD01BF00FC2C43',
  changelog: '5 pestañas unificadas, validador AST endurecido y exportación gratuita OBJ/STL/3MF/DXF.',
  priceMonthly: 'Precio COP por confirmar',
  priceAnnual: 'Precio COP por confirmar',
  priceCredits: 'Precio COP por confirmar',
  supportWhatsapp: '+57 302 769 7935',
  supportEmail: 'contacto@lagrancolinaarquitectos.com',
  supportHours: 'Lunes a Viernes 8:00 a.m. - 5:00 p.m. COT',
  demoVideoUrl: '',
  mediaItems: [],
};

const DEFAULT_GLOBAL = {
  theme: {
    displayFont: 'Science Gothic',
    accentFont: 'Federant',
    ctaColor: '#C8FF2E',
    goldColor: '#D4AF37',
    bgBase: '#070908',
  },
  header: {
    announcementActive: false,
    announcementText: '',
  },
  footer: {
    tagline: 'Estudio de arquitectura de autor y tienda phygital en Colombia.',
    nit: '100120471-4',
  },
};

export default function AdminDashboardClient({ initialProducts = [], initialUmma = {}, initialGlobal = {} }) {
  const [activeTab, setActiveTab] = useState('umma');
  const [umma, setUmma] = useState({ ...DEFAULT_UMMA, ...initialUmma });
  const [globalCfg, setGlobalCfg] = useState({
    theme: { ...DEFAULT_GLOBAL.theme, ...(initialGlobal.theme || {}) },
    header: { ...DEFAULT_GLOBAL.header, ...(initialGlobal.header || {}) },
    footer: { ...DEFAULT_GLOBAL.footer, ...(initialGlobal.footer || {}) },
  });
  const [products, setProducts] = useState(initialProducts);
  const [saving, setSaving] = useState(false);
  const [statusBanner, setStatusBanner] = useState('');

  // Multimedia form
  const [mediaKind, setMediaKind] = useState('image');
  const [mediaTitle, setMediaTitle] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [mediaDims, setMediaDims] = useState('');
  const [mediaProgram, setMediaProgram] = useState('Blender 4.2 LTS & Fusion');

  // New product form
  const [newProd, setNewProd] = useState({
    sku: '',
    name: '',
    price: 95000,
    stock: 20,
    category: 'HARDWARE PHYGITAL',
    productType: 'physical',
    description: '',
    imageUrl: '',
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem('gca_admin_v2_state');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.umma) setUmma((prev) => ({ ...prev, ...parsed.umma }));
        if (parsed.globalCfg) setGlobalCfg((prev) => ({ ...prev, ...parsed.globalCfg }));
        if (Array.isArray(parsed.products) && parsed.products.length > 0) setProducts(parsed.products);
      }
    } catch {}
  }, []);

  const persistLocal = (nextUmma, nextGlobal, nextProds) => {
    try {
      localStorage.setItem(
        'gca_admin_v2_state',
        JSON.stringify({ umma: nextUmma, globalCfg: nextGlobal, products: nextProds })
      );
    } catch {}
  };

  const handlePublishCloud = async () => {
    setSaving(true);
    setStatusBanner('');
    persistLocal(umma, globalCfg, products);
    try {
      const res = await fetch('/api/admin/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ummaExtension: umma,
          globalConfig: globalCfg,
          products,
        }),
      });
      const data = await res.json();
      setStatusBanner(data.ok ? `✓ ${data.message}` : `Guardado local listo. ${data.error || ''}`);
    } catch {
      setStatusBanner('Guardado localmente en el navegador. Verifica conexión para sincronizar en nube.');
    } finally {
      setSaving(false);
    }
  };

  const handleFileAttach = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    let detectedKind = mediaKind;
    if (ext === 'gif') detectedKind = 'gif';
    else if (['mp4', 'webm', 'mov'].includes(ext)) detectedKind = 'video';
    else if (['glb', 'gltf', '3mf', 'stl', 'obj'].includes(ext)) detectedKind = 'model3d';
    else if (['png', 'jpg', 'jpeg', 'webp', 'avif'].includes(ext)) detectedKind = 'image';

    const reader = new FileReader();
    reader.onload = () => {
      const url = typeof reader.result === 'string' ? reader.result : '';
      const item = {
        id: `media-${Date.now()}`,
        kind: detectedKind,
        title: mediaTitle.trim() || file.name,
        url,
        dimsMm: mediaDims.trim() || 'Paramétrico (mm)',
        program: mediaProgram,
      };
      const next = { ...umma, mediaItems: [item, ...(umma.mediaItems || [])] };
      setUmma(next);
      persistLocal(next, globalCfg, products);
      setMediaTitle('');
      setMediaUrl('');
      setMediaDims('');
    };
    reader.readAsDataURL(file);
  };

  const handleAddMediaUrl = () => {
    if (!mediaUrl.trim()) return;
    const item = {
      id: `media-${Date.now()}`,
      kind: mediaKind,
      title: mediaTitle.trim() || 'Recurso Multimedia',
      url: mediaUrl.trim(),
      dimsMm: mediaDims.trim() || 'Paramétrico (mm)',
      program: mediaProgram,
    };
    const next = { ...umma, mediaItems: [item, ...(umma.mediaItems || [])] };
    setUmma(next);
    persistLocal(next, globalCfg, products);
    setMediaTitle('');
    setMediaUrl('');
    setMediaDims('');
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProd.sku.trim() || !newProd.name.trim()) return;
    const created = {
      ...newProd,
      id: newProd.sku.trim(),
      sku: newProd.sku.trim(),
      title: newProd.name.trim(),
      price: Number(newProd.price) || 0,
      stock: Number(newProd.stock) || 0,
      images: newProd.imageUrl ? [newProd.imageUrl] : [],
      isAvailable: true,
    };
    const next = [created, ...products];
    setProducts(next);
    persistLocal(umma, globalCfg, next);
    setNewProd({ sku: '', name: '', price: 95000, stock: 20, category: 'HARDWARE PHYGITAL', productType: 'physical', description: '', imageUrl: '' });
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify({ umma, globalCfg, products }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gca-tienda-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (parsed.umma) setUmma({ ...DEFAULT_UMMA, ...parsed.umma });
        if (parsed.globalCfg) setGlobalCfg(parsed.globalCfg);
        if (Array.isArray(parsed.products)) setProducts(parsed.products);
        setStatusBanner('✓ Respaldo JSON importado. Pulsa "Publicar en Tienda" para aplicar.');
      } catch {
        setStatusBanner('Error: archivo JSON inválido.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-base)] px-4 pt-24 pb-16 text-[var(--text-primary)] sm:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Cabecera Administrativa Moderna */}
        <header
          style={{ backgroundColor: 'var(--moss)', borderColor: 'var(--glass-border)' }}
          className="flex flex-col justify-between gap-4 rounded-3xl border p-6 lg:flex-row lg:items-center"
        >
          <div className="flex items-center gap-4">
            <Image src="/brand/umma-logo-gradient.jpg" alt="GCA Admin" width={48} height={48} className="rounded-xl" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[var(--canopy)] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[var(--accent-gold)]">
                  CONSOLA GCA · TIENDA ACTUAL
                </span>
                <span className="font-mono text-xs text-[var(--status-ok)]">● lagrancolinaarquitectos.com</span>
              </div>
              <h1 className="gca-font-display mt-1 text-2xl sm:text-3xl">
                ADMINISTRADOR DE TIENDA & UMMA ARQUITECTA
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handlePublishCloud}
              disabled={saving}
              style={{ backgroundColor: 'var(--web-cta-bg)', color: 'var(--web-cta-text)' }}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider shadow-lg transition hover:scale-[1.02] disabled:opacity-50"
            >
              {saving ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              <span>{saving ? 'Publicando...' : 'Publicar en Tienda'}</span>
            </button>
            <Link
              href="/Umma_Arquitecta"
              target="_blank"
              style={{ borderColor: 'var(--glass-border)' }}
              className="inline-flex items-center gap-1.5 rounded-full border bg-[var(--bg-base)] px-4 py-2.5 text-xs font-bold uppercase tracking-wider hover:border-[var(--accent-gold)]"
            >
              <span>Ver Umma</span>
              <ExternalLink className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
            </Link>
            <Link
              href="/shop"
              target="_blank"
              style={{ borderColor: 'var(--glass-border)' }}
              className="inline-flex items-center gap-1.5 rounded-full border bg-[var(--bg-base)] px-4 py-2.5 text-xs font-bold uppercase tracking-wider hover:border-[var(--accent-gold)]"
            >
              <span>Ver Tienda</span>
              <ExternalLink className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
            </Link>
          </div>
        </header>

        {statusBanner && (
          <div className="rounded-2xl border border-[var(--accent-gold)] bg-[var(--moss)] px-5 py-3 text-sm text-[var(--accent-gold)]">
            {statusBanner}
          </div>
        )}

        {/* Navegación de 6 Módulos (sin scrollbars nativos) */}
        <nav className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                style={
                  active
                    ? { backgroundColor: 'var(--accent-gold)', color: 'var(--text-on-accent)', borderColor: 'var(--accent-gold)' }
                    : { backgroundColor: 'var(--glass-surface)', borderColor: 'var(--glass-border)' }
                }
                className="flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-3 text-left transition"
              >
                <Icon className="h-5 w-5 shrink-0" />
                <div>
                  <span className="block font-mono text-[10px] font-bold uppercase opacity-75">
                    {t.num} · {t.label}
                  </span>
                  <span className="block text-xs font-bold">{t.sub}</span>
                </div>
              </button>
            );
          })}
        </nav>

        {/* TAB 01: UMMA ARQUITECTA */}
        {activeTab === 'umma' && (
          <section className="space-y-6 rounded-3xl border border-[var(--glass-border)] bg-[var(--moss)] p-6">
            <h2 className="gca-font-display text-2xl text-[var(--accent-gold)]">01 · CONTENIDO DE UMMA ARQUITECTA</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <label className="text-xs">
                <span className="block font-bold uppercase text-[var(--text-muted)]">Titular Hero</span>
                <input value={umma.heroTitle} onChange={(e) => setUmma({ ...umma, heroTitle: e.target.value })} className="mt-1 w-full rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-3 text-sm" />
              </label>
              <label className="text-xs">
                <span className="block font-bold uppercase text-[var(--text-muted)]">URL Video Demo (60s)</span>
                <input value={umma.demoVideoUrl} onChange={(e) => setUmma({ ...umma, demoVideoUrl: e.target.value })} placeholder="https://..." className="mt-1 w-full rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-3 text-sm" />
              </label>
            </div>
            <label className="block text-xs">
              <span className="block font-bold uppercase text-[var(--text-muted)]">Subtítulo de Valor</span>
              <textarea rows={2} value={umma.heroSubtitle} onChange={(e) => setUmma({ ...umma, heroSubtitle: e.target.value })} className="mt-1 w-full rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-3 text-sm" />
            </label>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <label className="text-xs">
                <span className="block font-bold uppercase text-[var(--text-muted)]">Plan Mensual (COP)</span>
                <input value={umma.priceMonthly} onChange={(e) => setUmma({ ...umma, priceMonthly: e.target.value })} className="mt-1 w-full rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-3 text-sm" />
              </label>
              <label className="text-xs">
                <span className="block font-bold uppercase text-[var(--text-muted)]">Plan Anual (COP)</span>
                <input value={umma.priceAnnual} onChange={(e) => setUmma({ ...umma, priceAnnual: e.target.value })} className="mt-1 w-full rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-3 text-sm" />
              </label>
              <label className="text-xs">
                <span className="block font-bold uppercase text-[var(--text-muted)]">Plan Créditos (COP)</span>
                <input value={umma.priceCredits} onChange={(e) => setUmma({ ...umma, priceCredits: e.target.value })} className="mt-1 w-full rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-3 text-sm" />
              </label>
              <label className="text-xs">
                <span className="block font-bold uppercase text-[var(--text-muted)]">Versión Blender</span>
                <input value={umma.versionBlender} onChange={(e) => setUmma({ ...umma, versionBlender: e.target.value })} className="mt-1 w-full rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-3 text-sm" />
              </label>
              <label className="text-xs">
                <span className="block font-bold uppercase text-[var(--text-muted)]">Versión Fusion</span>
                <input value={umma.versionFusion} onChange={(e) => setUmma({ ...umma, versionFusion: e.target.value })} className="mt-1 w-full rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-3 text-sm" />
              </label>
              <label className="text-xs">
                <span className="block font-bold uppercase text-[var(--text-muted)]">WhatsApp Soporte</span>
                <input value={umma.supportWhatsapp} onChange={(e) => setUmma({ ...umma, supportWhatsapp: e.target.value })} className="mt-1 w-full rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-3 text-sm" />
              </label>
            </div>
            <label className="block text-xs">
              <span className="block font-bold uppercase text-[var(--text-muted)]">Suma SHA-256 (Blender)</span>
              <input value={umma.sha256Blender} onChange={(e) => setUmma({ ...umma, sha256Blender: e.target.value })} className="mt-1 w-full rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-3 font-mono text-xs text-[var(--accent-gold)]" />
            </label>
          </section>
        )}

        {/* TAB 02: ESTUDIO MULTIMEDIA */}
        {activeTab === 'media' && (
          <section className="space-y-6 rounded-3xl border border-[var(--glass-border)] bg-[var(--moss)] p-6">
            <h2 className="gca-font-display text-2xl text-[var(--lima)]">02 · ADJUNTAR GIFs, IMÁGENES, VIDEOS Y MODELOS 3D</h2>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
              <select value={mediaKind} onChange={(e) => setMediaKind(e.target.value)} className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-3 text-sm">
                <option value="image">Imagen (PNG/JPG/WebP)</option>
                <option value="gif">GIF Animado</option>
                <option value="video">Video (MP4/WebM)</option>
                <option value="model3d">Modelo 3D (.glb/.3mf/.stl)</option>
              </select>
              <input value={mediaTitle} onChange={(e) => setMediaTitle(e.target.value)} placeholder="Título del recurso" className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-3 text-sm" />
              <input value={mediaDims} onChange={(e) => setMediaDims(e.target.value)} placeholder="Medidas (ej. 80×50×60 mm)" className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-3 text-sm" />
              <input value={mediaProgram} onChange={(e) => setMediaProgram(e.target.value)} placeholder="Programa" className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-3 text-sm" />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input value={mediaUrl} onChange={(e) => setMediaUrl(e.target.value)} placeholder="URL directa (https://...) o sube desde tu PC →" className="flex-1 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-3 text-sm" />
              <button type="button" onClick={handleAddMediaUrl} className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-[var(--bg-base)] px-5 py-2.5 text-xs font-bold uppercase">
                <Plus className="h-4 w-4" /> Agregar URL
              </button>
              <label style={{ backgroundColor: 'var(--web-cta-bg)', color: 'var(--web-cta-text)' }} className="inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase">
                <Upload className="h-4 w-4" /> Adjuntar Archivo
                <input type="file" accept="image/*,video/*,.gif,.glb,.gltf,.3mf,.stl,.obj" onChange={handleFileAttach} className="hidden" />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {(umma.mediaItems || []).map((m) => (
                <div key={m.id} className="rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="rounded-full bg-[var(--moss)] px-2.5 py-0.5 font-mono text-[10px] uppercase text-[var(--lima)]">{m.kind}</span>
                    <button type="button" onClick={() => setUmma({ ...umma, mediaItems: umma.mediaItems.filter((x) => x.id !== m.id) })} className="text-[var(--status-err)]">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  {(m.kind === 'image' || m.kind === 'gif') && m.url && <img src={m.url} alt={m.title} className="h-32 w-full rounded-lg object-cover" />}
                  {m.kind === 'video' && m.url && <video src={m.url} controls className="h-32 w-full rounded-lg bg-black" />}
                  {m.kind === 'model3d' && <div className="flex h-32 items-center justify-center rounded-lg border border-dashed border-[var(--glass-border)] text-xs text-[var(--accent-gold)]"><Box className="mr-1.5 h-4 w-4" /> Modelo 3D listo</div>}
                  <p className="mt-2 text-sm font-bold">{m.title}</p>
                  <p className="font-mono text-xs text-[var(--text-secondary)]">{m.dimsMm} · {m.program}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 03: DISEÑO & FUENTES */}
        {activeTab === 'identity' && (
          <section className="space-y-6 rounded-3xl border border-[var(--glass-border)] bg-[var(--moss)] p-6">
            <h2 className="gca-font-display text-2xl text-[var(--accent-gold)]">03 · TIPOGRAFÍAS, COLORES & DISEÑO GLOBAL</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <label className="text-xs">
                <span className="block font-bold uppercase text-[var(--text-muted)]">Fuente Principal</span>
                <select value={globalCfg.theme.displayFont} onChange={(e) => setGlobalCfg({ ...globalCfg, theme: { ...globalCfg.theme, displayFont: e.target.value } })} className="mt-1 w-full rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-3 text-sm">
                  <option value="Science Gothic">Science Gothic</option>
                  <option value="Tussilago">Tussilago</option>
                  <option value="BOLTON">BOLTON</option>
                </select>
              </label>
              <label className="text-xs">
                <span className="block font-bold uppercase text-[var(--text-muted)]">Fuente Acento</span>
                <select value={globalCfg.theme.accentFont} onChange={(e) => setGlobalCfg({ ...globalCfg, theme: { ...globalCfg.theme, accentFont: e.target.value } })} className="mt-1 w-full rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-3 text-sm">
                  <option value="Federant">Federant</option>
                  <option value="JetBrains Mono">JetBrains Mono</option>
                </select>
              </label>
              <label className="text-xs">
                <span className="block font-bold uppercase text-[var(--text-muted)]">Color CTA Principal</span>
                <input type="color" value={globalCfg.theme.ctaColor} onChange={(e) => setGlobalCfg({ ...globalCfg, theme: { ...globalCfg.theme, ctaColor: e.target.value } })} className="mt-1 h-11 w-full rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-1" />
              </label>
              <label className="text-xs">
                <span className="block font-bold uppercase text-[var(--text-muted)]">Color Oro Marca</span>
                <input type="color" value={globalCfg.theme.goldColor} onChange={(e) => setGlobalCfg({ ...globalCfg, theme: { ...globalCfg.theme, goldColor: e.target.value } })} className="mt-1 h-11 w-full rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-1" />
              </label>
            </div>
            <label className="block text-xs">
              <span className="block font-bold uppercase text-[var(--text-muted)]">Descripción del Pie de Página</span>
              <input value={globalCfg.footer.tagline} onChange={(e) => setGlobalCfg({ ...globalCfg, footer: { ...globalCfg.footer, tagline: e.target.value } })} className="mt-1 w-full rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-3 text-sm" />
            </label>
          </section>
        )}

        {/* TAB 04: CATÁLOGO DE TIENDA ACTUAL */}
        {activeTab === 'catalog' && (
          <section className="space-y-6 rounded-3xl border border-[var(--glass-border)] bg-[var(--moss)] p-6">
            <h2 className="gca-font-display text-2xl text-[var(--accent-gold)]">04 · CATÁLOGO ACTUAL DE LA TIENDA ({products.length})</h2>
            <form onSubmit={handleAddProduct} className="grid grid-cols-1 gap-3 rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-4 md:grid-cols-5">
              <input required placeholder="SKU (ej. placa-oro-01)" value={newProd.sku} onChange={(e) => setNewProd({ ...newProd, sku: e.target.value })} className="rounded-xl border border-[var(--glass-border)] bg-[var(--moss)] p-2.5 text-sm" />
              <input required placeholder="Nombre producto" value={newProd.name} onChange={(e) => setNewProd({ ...newProd, name: e.target.value })} className="rounded-xl border border-[var(--glass-border)] bg-[var(--moss)] p-2.5 text-sm" />
              <input type="number" placeholder="Precio COP" value={newProd.price} onChange={(e) => setNewProd({ ...newProd, price: e.target.value })} className="rounded-xl border border-[var(--glass-border)] bg-[var(--moss)] p-2.5 text-sm" />
              <input type="number" placeholder="Stock" value={newProd.stock} onChange={(e) => setNewProd({ ...newProd, stock: e.target.value })} className="rounded-xl border border-[var(--glass-border)] bg-[var(--moss)] p-2.5 text-sm" />
              <button type="submit" style={{ backgroundColor: 'var(--web-cta-bg)', color: 'var(--web-cta-text)' }} className="rounded-xl px-4 py-2.5 text-xs font-bold uppercase">
                + Agregar Producto
              </button>
            </form>

            <div className="space-y-3">
              {products.map((p, idx) => (
                <div key={p.sku || idx} className="grid grid-cols-1 items-center gap-3 rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-4 md:grid-cols-12">
                  <div className="md:col-span-4">
                    <p className="font-mono text-[10px] text-[var(--accent-gold)]">{p.sku} · {p.category}</p>
                    <input value={p.name || p.title || ''} onChange={(e) => {
                      const next = [...products];
                      next[idx] = { ...p, name: e.target.value, title: e.target.value };
                      setProducts(next);
                    }} className="mt-1 w-full rounded-lg border border-[var(--glass-border)] bg-[var(--moss)] px-2.5 py-1.5 text-sm font-bold" />
                  </div>
                  <div className="md:col-span-3">
                    <span className="block text-[10px] uppercase text-[var(--text-muted)]">Precio COP</span>
                    <input type="number" value={p.price || 0} onChange={(e) => {
                      const next = [...products];
                      next[idx] = { ...p, price: Number(e.target.value) };
                      setProducts(next);
                    }} className="mt-1 w-full rounded-lg border border-[var(--glass-border)] bg-[var(--moss)] px-2.5 py-1.5 text-sm" />
                  </div>
                  <div className="md:col-span-2">
                    <span className="block text-[10px] uppercase text-[var(--text-muted)]">Stock</span>
                    <input type="number" value={p.stock ?? 0} onChange={(e) => {
                      const next = [...products];
                      next[idx] = { ...p, stock: Number(e.target.value) };
                      setProducts(next);
                    }} className="mt-1 w-full rounded-lg border border-[var(--glass-border)] bg-[var(--moss)] px-2.5 py-1.5 text-sm" />
                  </div>
                  <div className="flex justify-end md:col-span-3">
                    <button type="button" onClick={() => setProducts(products.filter((_, i) => i !== idx))} className="inline-flex items-center gap-1 rounded-lg border border-[var(--glass-border)] px-3 py-1.5 text-xs text-[var(--status-err)]">
                      <Trash2 className="h-3.5 w-3.5" /> Quitar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 05: LEGAL & SEGURIDAD */}
        {activeTab === 'legal' && (
          <section className="space-y-4 rounded-3xl border border-[var(--glass-border)] bg-[var(--moss)] p-6 text-sm text-[var(--text-secondary)]">
            <h2 className="gca-font-display text-2xl text-[var(--accent-gold)]">05 · CUMPLIMIENTO LEGAL Y SEGURIDAD</h2>
            <p className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[var(--status-ok)]" /> Aviso de no afiliación activo en /Umma_Arquitecta (APONTE S.A.S. · NIT 100120471-4).</p>
            <p className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[var(--status-ok)]" /> Ley 1581 (Habeas Data) y Ley 1480 (Derecho de Retracto 5 días) integrados.</p>
            <p className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[var(--status-ok)]" /> Cero secretos de Bold, Wompi o Firebase Admin expuestos en el navegador.</p>
          </section>
        )}

        {/* TAB 06: RESPALDOS & JSON */}
        {activeTab === 'backup' && (
          <section className="space-y-4 rounded-3xl border border-[var(--glass-border)] bg-[var(--moss)] p-6">
            <h2 className="gca-font-display text-2xl text-[var(--accent-gold)]">06 · RESPALDOS JSON Y SINCRONIZACIÓN</h2>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={handleExportJson} className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-[var(--bg-base)] px-5 py-2.5 text-xs font-bold uppercase">
                <Download className="h-4 w-4 text-[var(--accent-gold)]" /> Exportar Respaldo JSON
              </button>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--glass-border)] bg-[var(--bg-base)] px-5 py-2.5 text-xs font-bold uppercase">
                <Upload className="h-4 w-4 text-[var(--lima)]" /> Importar Respaldo JSON
                <input type="file" accept=".json" onChange={handleImportJson} className="hidden" />
              </label>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
