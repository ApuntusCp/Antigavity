'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { auth, storage } from '@/utils/firebase';
import { DEFAULT_NEGOCIOS_CONTENT } from '@/utils/negocios-defaults';
import {
  LayoutDashboard,
  Store,
  ShoppingBag,
  Sparkles,
  Phone,
  Database,
  Upload,
  CloudUpload,
  Save,
  Download,
  RotateCcw,
  Plus,
  Trash2,
  ExternalLink,
  LogOut,
  Lock,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Film,
  Image as ImageIcon,
} from 'lucide-react';

const DEFAULT_HOME = {
  badge: 'La Gran Colina Arquitectos · GCA Phygital',
  titleTop: 'ESPACIOS QUE',
  titleGold: 'SE CONECTAN',
  subtitle:
    'Portafolio arquitectónico contemporáneo y tienda phygital en Colombia: placas inteligentes NFC/QR en madera y acrílico, menús digitales, planos, plantillas y software.',
  marqueeText:
    '● PLACAS INTELIGENTES NFC + QR TECA Y ACRÍLICO ● MENÚS DIGITALES INSTANTÁNEOS ● PLANOS ARQUITECTÓNICOS & BIM ● PRECIOS EN COP · ENVÍOS A TODA COLOMBIA',
  heroSku: 'placa-nfc-teca',
};

const DEFAULT_CONTACT = {
  email: 'GCA@lagrancolinaarquitectos.com',
  phone: '+57 302 769 7935',
  address: 'Bogotá D.C., Colombia',
};

const TABS = [
  { id: 'home', label: 'Portada Home', icon: LayoutDashboard },
  { id: 'negocios', label: 'Landing /negocios', icon: Store },
  { id: 'catalogo', label: 'Catálogo & Multimedia', icon: ShoppingBag },
  { id: 'umma', label: 'Umma & Media', icon: Sparkles },
  { id: 'contacto', label: 'Contacto & Mantenimiento', icon: Phone },
  { id: 'respaldos', label: 'Respaldos & JSON', icon: Database },
];

const formatCOP = (v) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(Number(v) || 0);

export default function M16AdminPanel({ initialProducts = [] }) {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState('home');
  const [status, setStatus] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);
  const [hasLocalUnsaved, setHasLocalUnsaved] = useState(false);

  const [homeConfig, setHomeConfig] = useState(DEFAULT_HOME);
  const [negociosConfig, setNegociosConfig] = useState(DEFAULT_NEGOCIOS_CONTENT);
  const [ummaConfig, setUmmaConfig] = useState({
    heroTitle: 'HABLA. UMMA MODELA.',
    heroSubtitle: 'Extensión con IA para Blender 4.2 LTS y Autodesk Fusion.',
    versionBlender: '1.0.0',
    supportEmail: 'GCA@lagrancolinaarquitectos.com',
    mediaUrl: '',
  });
  const [contactInfo, setContactInfo] = useState(DEFAULT_CONTACT);
  const [maintenanceConfig, setMaintenanceConfig] = useState({});
  const [products, setProducts] = useState(initialProducts);
  const [selectedSku, setSelectedSku] = useState(initialProducts[0]?.sku || '');
  const [backups, setBackups] = useState([]);

  // Gestor multimedia
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedMedia, setUploadedMedia] = useState([]);

  useEffect(() => {
    if (!auth) {
      setAuthReady(true);
      return;
    }
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  const getTokenHeader = async () => {
    const token = auth?.currentUser ? await auth.currentUser.getIdToken() : '';
    return {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  const loadCloudState = async () => {
    try {
      const headers = await getTokenHeader();
      const res = await fetch('/api/admin/save?full=1', { headers });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus({
          type: 'error',
          text: data.error || 'Tu cuenta no tiene permisos de administrador en el servidor.',
        });
        return;
      }
      const st = data.state || {};
      if (st.homeConfig) setHomeConfig((p) => ({ ...p, ...st.homeConfig }));
      if (st.negociosConfig) setNegociosConfig((p) => ({ ...p, ...st.negociosConfig }));
      if (st.ummaExtension) setUmmaConfig((p) => ({ ...p, ...st.ummaExtension }));
      if (st.contactInfo) setContactInfo((p) => ({ ...p, ...st.contactInfo }));
      if (st.maintenanceConfig) setMaintenanceConfig(st.maintenanceConfig);
      if (Array.isArray(st.products) && st.products.length > 0) {
        setProducts(st.products);
        setSelectedSku(st.products[0].sku || '');
      }
      setBackups(data.backups || []);
      setStatus({ type: 'ok', text: 'Estado sincronizado desde la nube.' });
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'Error cargando datos de la nube.' });
    }
  };

  useEffect(() => {
    if (user) {
      loadCloudState();
    }
  }, [user]);

  const markDirty = () => setHasLocalUnsaved(true);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      await signInWithEmailAndPassword(auth, loginEmail.trim(), loginPassword);
    } catch (err) {
      setAuthError(err.message || 'Credenciales inválidas.');
    }
  };

  const handleGoogleLogin = async () => {
    setAuthError('');
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (err) {
      setAuthError(err.message || 'No se pudo iniciar con Google.');
    }
  };

  const handleSave = async (publishMode = 'published') => {
    setSaving(true);
    setStatus({ type: '', text: '' });
    try {
      const headers = await getTokenHeader();
      const res = await fetch('/api/admin/save', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          publishMode,
          homeConfig,
          negociosConfig,
          ummaExtension: ummaConfig,
          contactInfo,
          maintenanceConfig,
          products,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus({ type: 'error', text: data.error || 'No se pudo guardar.' });
        return;
      }
      setHasLocalUnsaved(false);
      setStatus({ type: 'ok', text: data.message || 'Guardado correctamente.' });
      await loadCloudState();
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'Error de red.' });
    } finally {
      setSaving(false);
    }
  };

  const handleRestoreBackup = async (backupId) => {
    setSaving(true);
    try {
      const headers = await getTokenHeader();
      const res = await fetch('/api/admin/save', {
        method: 'POST',
        headers,
        body: JSON.stringify({ action: 'restore', backupId }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setStatus({ type: 'ok', text: data.message });
        await loadCloudState();
      } else {
        setStatus({ type: 'error', text: data.error || 'Error restaurando respaldo.' });
      }
    } finally {
      setSaving(false);
    }
  };

  const handleMediaUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isVideo = file.type.startsWith('video/');
    const isAudio = file.type.startsWith('audio/');
    const isGlb = file.name.toLowerCase().endsWith('.glb');
    const maxMb = isGlb ? 20 : isVideo ? 15 : isAudio ? 10 : 2;

    if (file.size > maxMb * 1024 * 1024) {
      setStatus({
        type: 'error',
        text: `El archivo "${file.name}" pesa ${(file.size / (1024 * 1024)).toFixed(1)} MB y supera el máximo recomendado (${maxMb} MB).`,
      });
      e.target.value = '';
      return;
    }

    if (!storage) {
      setStatus({ type: 'error', text: 'Firebase Storage no está configurado en el entorno.' });
      return;
    }

    const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const storageRef = ref(storage, `gca_media/${Date.now()}_${cleanName}`);
    const task = uploadBytesResumable(storageRef, file);

    task.on(
      'state_changed',
      (snap) => {
        setUploadProgress(Math.round((snap.bytesTransferred / snap.totalBytes) * 100));
      },
      (err) => {
        setUploadProgress(0);
        setStatus({ type: 'error', text: `Error subiendo archivo: ${err.message}` });
      },
      async () => {
        const url = await getDownloadURL(task.snapshot.ref);
        setUploadProgress(0);
        setUploadedMedia((prev) => [{ name: file.name, url, type: file.type || 'model/gltf-binary' }, ...prev]);
        setStatus({ type: 'ok', text: `Archivo "${file.name}" subido a la nube.` });
      }
    );
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      homeConfig,
      negociosConfig,
      ummaExtension: ummaConfig,
      contactInfo,
      maintenanceConfig,
      products,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gca-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || '{}'));
        if (data.homeConfig) setHomeConfig((p) => ({ ...p, ...data.homeConfig }));
        if (data.negociosConfig) setNegociosConfig((p) => ({ ...p, ...data.negociosConfig }));
        if (data.ummaExtension) setUmmaConfig((p) => ({ ...p, ...data.ummaExtension }));
        if (data.contactInfo) setContactInfo((p) => ({ ...p, ...data.contactInfo }));
        if (data.maintenanceConfig) setMaintenanceConfig(data.maintenanceConfig);
        if (Array.isArray(data.products)) setProducts(data.products);
        markDirty();
        setStatus({ type: 'ok', text: 'JSON importado localmente. Haz clic en "Publicar en Vivo" para aplicarlo.' });
      } catch {
        setStatus({ type: 'error', text: 'Archivo JSON inválido.' });
      }
    };
    reader.readAsText(file);
  };

  const activeProduct = products.find((p) => p.sku === selectedSku) || products[0] || null;

  const updateActiveProduct = (patch) => {
    if (!activeProduct) return;
    markDirty();
    setProducts((prev) =>
      prev.map((p) => (p.sku === activeProduct.sku ? { ...p, ...patch } : p))
    );
  };

  const addNewProduct = () => {
    const sku = `producto-${Date.now().toString().slice(-5)}`;
    const next = {
      id: sku,
      sku,
      name: 'Nuevo Producto GCA',
      title: 'Nuevo Producto GCA',
      price: 90000,
      discountPrice: null,
      stock: 20,
      productType: 'physical',
      category: 'HARDWARE PHYGITAL',
      description: 'Descripción del producto.',
      images: [],
      nfcDemo: true,
    };
    markDirty();
    setProducts((prev) => [next, ...prev]);
    setSelectedSku(sku);
  };

  const deleteSelectedProduct = async () => {
    if (!activeProduct) return;
    const skuToDelete = activeProduct.sku;
    setProducts((prev) => prev.filter((p) => p.sku !== skuToDelete));
    setSelectedSku('');
    try {
      const headers = await getTokenHeader();
      await fetch('/api/admin/save', {
        method: 'POST',
        headers,
        body: JSON.stringify({ deleteSku: skuToDelete }),
      });
      setStatus({ type: 'ok', text: `Producto "${skuToDelete}" eliminado.` });
    } catch {
      setStatus({ type: 'error', text: 'No se pudo eliminar en Firestore.' });
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[var(--bg)] flex items-center justify-center text-[var(--blanco)]">
        <p className="text-sm text-[var(--muted)]">Cargando Consola M16...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[var(--bg)] px-5 pt-28 pb-20 text-[var(--blanco)] flex items-center justify-center">
        <div className="w-full max-w-md rounded-3xl border border-white/15 bg-[var(--bg-2)] p-8 space-y-6 shadow-2xl">
          <div className="text-center space-y-2">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--lima)]/15 text-[var(--lima)]">
              <Lock className="h-6 w-6" />
            </span>
            <h1 className="gca-font-display text-3xl text-[var(--blanco)]">GCA OS · MÓDULO 16</h1>
            <p className="text-xs text-[var(--muted)]">
              Consola administrativa de La Gran Colina Arquitectos (APONTE S.A.S.)
            </p>
          </div>

          {authError && (
            <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-300">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              required
              placeholder="Correo administrador"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[var(--blanco)] outline-none focus:border-[var(--lima)]"
            />
            <input
              type="password"
              required
              placeholder="Contraseña"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-[var(--blanco)] outline-none focus:border-[var(--lima)]"
            />
            <button
              type="submit"
              className="w-full min-h-[44px] rounded-full bg-[var(--lima)] py-3 text-xs font-bold uppercase tracking-wider text-[var(--tinta)] hover:bg-[var(--oro)]"
            >
              Ingresar al Panel M16
            </button>
          </form>

          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full min-h-[44px] rounded-full border border-white/20 py-3 text-xs font-bold uppercase tracking-wider text-[var(--blanco)] hover:border-[var(--oro)]"
          >
            Continuar con Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] px-4 pt-24 pb-24 text-[var(--blanco)] sm:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Cabecera M16 */}
        <header className="flex flex-col gap-4 rounded-3xl border border-[var(--lima)]/35 bg-[var(--bg-2)] p-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--lima)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--tinta)]">
              Módulo 16 · GCA Web Pro
            </span>
            <h1 className="gca-font-display mt-2 text-3xl sm:text-5xl text-[var(--blanco)]">
              PANEL DE TIENDA ONLINE
            </h1>
            <p className="text-xs text-[var(--muted)]">
              Conectado como <strong className="text-[var(--oro)]">{user.email}</strong> · lagrancolinaarquitectos.com
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave('draft')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--blanco)] hover:border-[var(--oro)] disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              <span>Guardar Borrador</span>
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave('published')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--lima)] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[var(--tinta)] hover:bg-[var(--oro)] disabled:opacity-50"
            >
              <CloudUpload className="h-4 w-4" />
              <span>{saving ? 'Publicando...' : 'Publicar en Vivo'}</span>
            </button>
            <Link
              href="/"
              target="_blank"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--blanco)]"
            >
              <span>Ver Tienda</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => signOut(auth)}
              aria-label="Cerrar sesión"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/20 text-[var(--muted)] hover:text-red-400"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </header>

        {hasLocalUnsaved && (
          <div className="flex items-center gap-2.5 rounded-2xl border border-[var(--oro)]/60 bg-[var(--oro)]/10 px-4 py-3 text-xs text-[var(--blanco)]">
            <AlertTriangle className="h-4 w-4 shrink-0 text-[var(--oro)]" />
            <span>Tienes cambios sin publicar en la nube. Pulsa &quot;Publicar en Vivo&quot; para guardarlos con respaldo.</span>
          </div>
        )}

        {status.text && (
          <div
            role="status"
            className={`flex items-center gap-2 rounded-2xl border px-4 py-3 text-xs font-medium ${
              status.type === 'error'
                ? 'border-red-500/40 bg-red-500/10 text-red-300'
                : 'border-[var(--lima)]/40 bg-[var(--lima)]/10 text-[var(--lima)]'
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{status.text}</span>
          </div>
        )}

        {/* Navegación de Módulos */}
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                  active
                    ? 'bg-[var(--oro)] text-[var(--tinta)]'
                    : 'border border-white/15 bg-[var(--bg-2)] text-[var(--muted)] hover:text-[var(--blanco)]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* 1. PORTADA HOME */}
        {activeTab === 'home' && (
          <section className="rounded-3xl border border-white/15 bg-[var(--bg-2)] p-6 space-y-5">
            <h2 className="gca-font-display text-2xl text-[var(--blanco)]">PORTADA PRINCIPAL (HOME)</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <label className="space-y-1 text-xs">
                <span className="font-bold uppercase text-[var(--muted)]">Etiqueta superior</span>
                <input
                  type="text"
                  value={homeConfig.badge}
                  onChange={(e) => { markDirty(); setHomeConfig({ ...homeConfig, badge: e.target.value }); }}
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                />
              </label>
              <label className="space-y-1 text-xs">
                <span className="font-bold uppercase text-[var(--muted)]">Producto 3D en portada (SKU)</span>
                <select
                  value={homeConfig.heroSku}
                  onChange={(e) => { markDirty(); setHomeConfig({ ...homeConfig, heroSku: e.target.value }); }}
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                >
                  {products.map((p) => (
                    <option key={p.sku} value={p.sku}>{p.name || p.title} ({p.sku})</option>
                  ))}
                </select>
              </label>
              <label className="space-y-1 text-xs">
                <span className="font-bold uppercase text-[var(--muted)]">Título línea 1</span>
                <input
                  type="text"
                  value={homeConfig.titleTop}
                  onChange={(e) => { markDirty(); setHomeConfig({ ...homeConfig, titleTop: e.target.value }); }}
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                />
              </label>
              <label className="space-y-1 text-xs">
                <span className="font-bold uppercase text-[var(--muted)]">Título línea 2 (Dorado)</span>
                <input
                  type="text"
                  value={homeConfig.titleGold}
                  onChange={(e) => { markDirty(); setHomeConfig({ ...homeConfig, titleGold: e.target.value }); }}
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                />
              </label>
              <label className="space-y-1 text-xs md:col-span-2">
                <span className="font-bold uppercase text-[var(--muted)]">Subtítulo</span>
                <textarea
                  rows={2}
                  value={homeConfig.subtitle}
                  onChange={(e) => { markDirty(); setHomeConfig({ ...homeConfig, subtitle: e.target.value }); }}
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                />
              </label>
              <label className="space-y-1 text-xs md:col-span-2">
                <span className="font-bold uppercase text-[var(--muted)]">Cintillo / Marquesina verde</span>
                <input
                  type="text"
                  value={homeConfig.marqueeText}
                  onChange={(e) => { markDirty(); setHomeConfig({ ...homeConfig, marqueeText: e.target.value }); }}
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                />
              </label>
            </div>
          </section>
        )}

        {/* 2. LANDING /NEGOCIOS */}
        {activeTab === 'negocios' && (
          <section className="rounded-3xl border border-white/15 bg-[var(--bg-2)] p-6 space-y-6">
            <h2 className="gca-font-display text-2xl text-[var(--blanco)]">LANDING /NEGOCIOS</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <label className="space-y-1 text-xs md:col-span-2">
                <span className="font-bold uppercase text-[var(--muted)]">Titular principal</span>
                <input
                  type="text"
                  value={negociosConfig.heroTitle}
                  onChange={(e) => { markDirty(); setNegociosConfig({ ...negociosConfig, heroTitle: e.target.value }); }}
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                />
              </label>
              <label className="space-y-1 text-xs md:col-span-2">
                <span className="font-bold uppercase text-[var(--muted)]">Subtítulo simple</span>
                <textarea
                  rows={2}
                  value={negociosConfig.heroSubtitle}
                  onChange={(e) => { markDirty(); setNegociosConfig({ ...negociosConfig, heroSubtitle: e.target.value }); }}
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {(negociosConfig.packages || []).map((pkg, i) => (
                <div key={pkg.id || i} className="rounded-2xl border border-white/10 bg-black/35 p-4 space-y-3">
                  <p className="text-xs font-bold uppercase text-[var(--lima)]">Paquete {i + 1}</p>
                  <input
                    type="text"
                    value={pkg.name}
                    onChange={(e) => {
                      markDirty();
                      const next = [...negociosConfig.packages];
                      next[i] = { ...next[i], name: e.target.value };
                      setNegociosConfig({ ...negociosConfig, packages: next });
                    }}
                    placeholder="Nombre del paquete"
                    className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={pkg.price}
                    onChange={(e) => {
                      markDirty();
                      const next = [...negociosConfig.packages];
                      next[i] = { ...next[i], price: e.target.value };
                      setNegociosConfig({ ...negociosConfig, packages: next });
                    }}
                    placeholder="Precio (ej: $180.000 COP)"
                    className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={pkg.monthlyOption || ''}
                    onChange={(e) => {
                      markDirty();
                      const next = [...negociosConfig.packages];
                      next[i] = { ...next[i], monthlyOption: e.target.value };
                      setNegociosConfig({ ...negociosConfig, packages: next });
                    }}
                    placeholder="Opción mensual"
                    className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-xs"
                  />
                  <textarea
                    rows={2}
                    value={pkg.description}
                    onChange={(e) => {
                      markDirty();
                      const next = [...negociosConfig.packages];
                      next[i] = { ...next[i], description: e.target.value };
                      setNegociosConfig({ ...negociosConfig, packages: next });
                    }}
                    className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-xs"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 3. CATÁLOGO & MULTIMEDIA / AUDIOVISUAL */}
        {activeTab === 'catalogo' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Lista de Productos */}
            <div className="lg:col-span-4 rounded-3xl border border-white/15 bg-[var(--bg-2)] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="gca-font-display text-xl">PRODUCTOS ({products.length})</h2>
                <button
                  type="button"
                  onClick={addNewProduct}
                  className="inline-flex min-h-[40px] items-center gap-1 rounded-full bg-[var(--lima)] px-3.5 py-1.5 text-xs font-bold text-[var(--tinta)]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Nuevo</span>
                </button>
              </div>
              <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
                {products.map((p) => (
                  <button
                    key={p.sku}
                    type="button"
                    onClick={() => setSelectedSku(p.sku)}
                    className={`w-full rounded-2xl border p-3 text-left transition-colors ${
                      activeProduct?.sku === p.sku
                        ? 'border-[var(--lima)] bg-[var(--lima)]/10'
                        : 'border-white/10 bg-black/30 hover:border-white/30'
                    }`}
                  >
                    <p className="text-sm font-bold text-[var(--blanco)] truncate">{p.name || p.title}</p>
                    <p className="text-xs text-[var(--oro)]">{formatCOP(p.price)} · Stock: {p.stock ?? 0}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Editor de Producto + Subida Multimedia */}
            <div className="lg:col-span-8 space-y-6">
              {activeProduct && (
                <div className="rounded-3xl border border-white/15 bg-[var(--bg-2)] p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="gca-font-display text-2xl">EDITAR: {activeProduct.sku}</h3>
                    <button
                      type="button"
                      onClick={deleteSelectedProduct}
                      className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-red-500/40 px-3 py-1.5 text-xs font-bold text-red-300 hover:bg-red-500/15"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Eliminar</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <label className="space-y-1 text-xs">
                      <span className="text-[var(--muted)]">Nombre</span>
                      <input
                        type="text"
                        value={activeProduct.name || ''}
                        onChange={(e) => updateActiveProduct({ name: e.target.value, title: e.target.value })}
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm"
                      />
                    </label>
                    <label className="space-y-1 text-xs">
                      <span className="text-[var(--muted)]">Precio COP</span>
                      <input
                        type="number"
                        value={activeProduct.price || 0}
                        onChange={(e) => updateActiveProduct({ price: Number(e.target.value) || 0 })}
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm"
                      />
                    </label>
                    <label className="space-y-1 text-xs">
                      <span className="text-[var(--muted)]">Stock</span>
                      <input
                        type="number"
                        value={activeProduct.stock ?? 0}
                        onChange={(e) => updateActiveProduct({ stock: Number(e.target.value) || 0 })}
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm"
                      />
                    </label>
                    <label className="space-y-1 text-xs">
                      <span className="text-[var(--muted)]">Tipo</span>
                      <select
                        value={activeProduct.productType || 'physical'}
                        onChange={(e) => updateActiveProduct({ productType: e.target.value })}
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm"
                      >
                        <option value="physical">Físico</option>
                        <option value="digital">Digital</option>
                        <option value="pack">Pack</option>
                      </select>
                    </label>
                    <label className="space-y-1 text-xs sm:col-span-2">
                      <span className="text-[var(--muted)]">Descripción</span>
                      <textarea
                        rows={2}
                        value={activeProduct.description || ''}
                        onChange={(e) => updateActiveProduct({ description: e.target.value })}
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm"
                      />
                    </label>
                    <label className="space-y-1 text-xs sm:col-span-2">
                      <span className="text-[var(--muted)]">URL de imagen principal</span>
                      <input
                        type="text"
                        value={activeProduct.images?.[0] || ''}
                        onChange={(e) => updateActiveProduct({ images: e.target.value ? [e.target.value] : [], imageUrl: e.target.value })}
                        placeholder="https://..."
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm"
                      />
                    </label>
                  </div>
                </div>
              )}

              {/* Gestor Multimedia & Audiovisual */}
              <div className="rounded-3xl border border-[var(--oro)]/35 bg-[var(--bg-2)] p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="gca-font-display text-xl text-[var(--oro)]">GESTOR MULTIMEDIA & AUDIOVISUAL</h3>
                    <p className="text-xs text-[var(--muted)]">
                      Sube imágenes/GIFs (máx. 2 MB), videos MP4/WEBM (máx. 15 MB), audio (máx. 10 MB) o modelos .glb (máx. 20 MB).
                    </p>
                  </div>
                  <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[var(--oro)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--tinta)]">
                    <Upload className="h-4 w-4" />
                    <span>Subir archivo</span>
                    <input
                      type="file"
                      accept="image/*,video/mp4,video/webm,audio/*,.glb"
                      onChange={handleMediaUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {uploadProgress > 0 && (
                  <div className="w-full rounded-full bg-black/50 h-2.5 overflow-hidden">
                    <div className="bg-[var(--lima)] h-full transition-all" style={{ width: `${uploadProgress}%` }} />
                  </div>
                )}

                {uploadedMedia.length > 0 && (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {uploadedMedia.map((m) => (
                      <div key={m.url} className="rounded-2xl border border-white/10 bg-black/40 p-3 space-y-2 text-xs">
                        <div className="flex items-center gap-2 font-bold truncate">
                          {m.type.startsWith('video/') ? <Film className="h-4 w-4 text-[var(--oro)]" /> : <ImageIcon className="h-4 w-4 text-[var(--lima)]" />}
                          <span className="truncate">{m.name}</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => navigator.clipboard?.writeText(m.url)}
                            className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1 text-[11px]"
                          >
                            <Copy className="h-3 w-3" /> Copiar URL
                          </button>
                          {activeProduct && (
                            <button
                              type="button"
                              onClick={() => updateActiveProduct({ images: [m.url], imageUrl: m.url })}
                              className="rounded-full bg-[var(--lima)] px-3 py-1 text-[11px] font-bold text-[var(--tinta)]"
                            >
                              Usar en producto
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 4. UMMA & MEDIA */}
        {activeTab === 'umma' && (
          <section className="rounded-3xl border border-white/15 bg-[var(--bg-2)] p-6 space-y-4">
            <h2 className="gca-font-display text-2xl">UMMA ARQUITECTA & MEDIA</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <label className="space-y-1 text-xs">
                <span className="text-[var(--muted)]">Título Hero</span>
                <input
                  type="text"
                  value={ummaConfig.heroTitle || ''}
                  onChange={(e) => { markDirty(); setUmmaConfig({ ...ummaConfig, heroTitle: e.target.value }); }}
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                />
              </label>
              <label className="space-y-1 text-xs">
                <span className="text-[var(--muted)]">Versión Blender</span>
                <input
                  type="text"
                  value={ummaConfig.versionBlender || ''}
                  onChange={(e) => { markDirty(); setUmmaConfig({ ...ummaConfig, versionBlender: e.target.value }); }}
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                />
              </label>
              <label className="space-y-1 text-xs md:col-span-2">
                <span className="text-[var(--muted)]">Subtítulo</span>
                <textarea
                  rows={2}
                  value={ummaConfig.heroSubtitle || ''}
                  onChange={(e) => { markDirty(); setUmmaConfig({ ...ummaConfig, heroSubtitle: e.target.value }); }}
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                />
              </label>
              <label className="space-y-1 text-xs md:col-span-2">
                <span className="text-[var(--muted)]">URL multimedia / video demo</span>
                <input
                  type="text"
                  value={ummaConfig.mediaUrl || ''}
                  onChange={(e) => { markDirty(); setUmmaConfig({ ...ummaConfig, mediaUrl: e.target.value }); }}
                  placeholder="https://..."
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                />
              </label>
            </div>
          </section>
        )}

        {/* 5. CONTACTO & MANTENIMIENTO */}
        {activeTab === 'contacto' && (
          <section className="rounded-3xl border border-white/15 bg-[var(--bg-2)] p-6 space-y-6">
            <h2 className="gca-font-display text-2xl">CONTACTO OFICIAL & MANTENIMIENTO</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <label className="space-y-1 text-xs">
                <span className="text-[var(--muted)]">Correo oficial</span>
                <input
                  type="email"
                  value={contactInfo.email}
                  onChange={(e) => { markDirty(); setContactInfo({ ...contactInfo, email: e.target.value }); }}
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                />
              </label>
              <label className="space-y-1 text-xs">
                <span className="text-[var(--muted)]">WhatsApp oficial</span>
                <input
                  type="text"
                  value={contactInfo.phone}
                  onChange={(e) => { markDirty(); setContactInfo({ ...contactInfo, phone: e.target.value }); }}
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                />
              </label>
              <label className="space-y-1 text-xs">
                <span className="text-[var(--muted)]">Ubicación</span>
                <input
                  type="text"
                  value={contactInfo.address}
                  onChange={(e) => { markDirty(); setContactInfo({ ...contactInfo, address: e.target.value }); }}
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                />
              </label>
            </div>

            <div className="space-y-3 border-t border-white/10 pt-5">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--oro)]">Modo Mantenimiento por Ruta</h3>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {['/', '/negocios', '/shop', '/contacto', '/blog', '/catalogos'].map((route) => {
                  const enabled = Boolean(maintenanceConfig[route]?.enabled);
                  return (
                    <button
                      key={route}
                      type="button"
                      onClick={() => {
                        markDirty();
                        setMaintenanceConfig({
                          ...maintenanceConfig,
                          [route]: { ...(maintenanceConfig[route] || {}), enabled: !enabled },
                        });
                      }}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl border px-4 py-2 text-xs font-bold ${
                        enabled ? 'border-[var(--oro)] bg-[var(--oro)]/15 text-[var(--oro)]' : 'border-white/10 bg-black/30 text-[var(--blanco)]'
                      }`}
                    >
                      <span>{route}</span>
                      <span>{enabled ? 'EN MANTENIMIENTO' : 'ACTIVA'}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* 6. RESPALDOS & JSON */}
        {activeTab === 'respaldos' && (
          <section className="rounded-3xl border border-white/15 bg-[var(--bg-2)] p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="gca-font-display text-2xl">RESPALDOS & EXPORTAR / IMPORTAR JSON</h2>
                <p className="text-xs text-[var(--muted)]">Compatible con el formato de respaldo del sitio.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--lima)] px-4 py-2 text-xs font-bold uppercase text-[var(--tinta)]"
                >
                  <Download className="h-4 w-4" />
                  <span>Exportar JSON</span>
                </button>
                <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase text-[var(--blanco)]">
                  <Upload className="h-4 w-4" />
                  <span>Importar JSON</span>
                  <input type="file" accept="application/json" onChange={handleImportJson} className="hidden" />
                </label>
              </div>
            </div>

            <div className="space-y-2">
              {backups.map((b) => (
                <div key={b.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-xs">
                  <div>
                    <p className="font-bold text-[var(--blanco)]">{b.savedAt || b.id}</p>
                    <p className="text-[var(--muted)]">Usuario: {b.savedBy} · Módulos: {(b.targets || []).join(', ')}</p>
                  </div>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => handleRestoreBackup(b.id)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--oro)] px-4 py-2 text-xs font-bold uppercase text-[var(--tinta)]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Restaurar</span>
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
