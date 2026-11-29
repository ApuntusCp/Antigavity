'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { auth } from '@/utils/firebase';
import {
  Sparkles,
  Box,
  Plus,
  CheckCircle2,
  ExternalLink,
  ShoppingBag,
  Layers,
  Cpu,
  Save,
  RotateCcw,
  AlertTriangle,
  CloudUpload,
} from 'lucide-react';

const formatCOP = (val) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(val || 0);

export default function AdminConsoleClient({ initialProducts = [], initialModule = 'gca_web' }) {
  const [activeTab, setActiveTab] = useState(initialModule);
  const [products, setProducts] = useState(initialProducts);
  const [heroSku, setHeroSku] = useState(initialProducts[0]?.sku || 'placa-nfc-teca');
  const [statusMsg, setStatusMsg] = useState('');
  const [localDiffCount, setLocalDiffCount] = useState(0);
  const [backups, setBackups] = useState([]);
  const [syncing, setSyncing] = useState(false);

  // Formulario rápido de nuevo producto Phygital
  const [newItem, setNewItem] = useState({
    name: '',
    sku: '',
    productType: 'physical',
    price: 95000,
    stock: 20,
    category: 'HARDWARE PHYGITAL',
  });

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const savedHero = localStorage.getItem('gca_hero_sku');
        if (savedHero) setHeroSku(savedHero);
        const savedCustom = localStorage.getItem('gca_admin_custom_products');
        if (savedCustom) {
          const parsed = JSON.parse(savedCustom);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setLocalDiffCount(parsed.length);
            setProducts((prev) => {
              const skus = new Set(prev.map((p) => p.sku));
              const merged = [...prev];
              parsed.forEach((item) => {
                if (!skus.has(item.sku)) merged.unshift(item);
              });
              return merged;
            });
          }
        }
      } catch {}
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const handleSelectHero = (sku) => {
    setHeroSku(sku);
    try {
      localStorage.setItem('gca_hero_sku', sku);
      window.dispatchEvent(new Event('gca-hero-updated'));
    } catch {}
    setStatusMsg(`Modelo 3D de portada actualizado a "${sku}".`);
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newItem.name.trim()) return;
    const sku = (newItem.sku || newItem.name)
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-');

    const created = {
      id: sku,
      sku,
      name: newItem.name.trim(),
      title: newItem.name.trim(),
      price: Number(newItem.price) || 0,
      discountPrice: null,
      productType: newItem.productType,
      universe: newItem.productType === 'digital' ? 'Digital' : newItem.productType === 'pack' ? 'Pack' : 'Físico',
      category: newItem.category,
      categoryGroup: 'COLECCIÓN GCA',
      stock: Number(newItem.stock) || 0,
      images: [],
      nfcDemo: newItem.productType !== 'digital',
      description: 'Pieza administrada desde GCA Web Console.',
      createdAt: Math.floor(Date.now() / 1000),
    };

    const updated = [created, ...products];
    setProducts(updated);
    try {
      const existing = JSON.parse(localStorage.getItem('gca_admin_custom_products') || '[]');
      const next = [created, ...existing];
      localStorage.setItem('gca_admin_custom_products', JSON.stringify(next));
      setLocalDiffCount(next.length);
    } catch {}
    setNewItem({ name: '', sku: '', productType: 'physical', price: 95000, stock: 20, category: 'HARDWARE PHYGITAL' });
    setStatusMsg(`Pieza "${created.name}" agregada al inventario local.`);
  };

  const getAuthHeaders = async () => {
    const token = auth?.currentUser ? await auth.currentUser.getIdToken() : '';
    return {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  const handlePublishToCloud = async () => {
    setSyncing(true);
    try {
      const headers = await getAuthHeaders();
      const res = await fetch('/api/admin/save', {
        method: 'POST',
        headers,
        body: JSON.stringify({ products }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatusMsg(data.error || 'No se pudo publicar en la nube. Verifica tu sesión de administrador.');
        return;
      }
      localStorage.removeItem('gca_admin_custom_products');
      setLocalDiffCount(0);
      setStatusMsg(data.message || 'Publicado en la nube con respaldo.');
    } catch (err) {
      setStatusMsg(err.message || 'Error de red al publicar.');
    } finally {
      setSyncing(false);
    }
  };

  const handleLoadBackups = async () => {
    try {
      const headers = await getAuthHeaders();
      const res = await fetch('/api/admin/save', { headers });
      const data = await res.json();
      if (res.ok && data.ok) {
        setBackups(data.backups || []);
      } else {
        setStatusMsg(data.error || 'Inicia sesión como administrador para ver respaldos.');
      }
    } catch (err) {
      setStatusMsg(err.message || 'Error consultando respaldos.');
    }
  };

  const handleRestoreBackup = async (backupId) => {
    setSyncing(true);
    try {
      const headers = await getAuthHeaders();
      const res = await fetch('/api/admin/save', {
        method: 'POST',
        headers,
        body: JSON.stringify({ action: 'restore', backupId }),
      });
      const data = await res.json();
      setStatusMsg(data.message || data.error || 'Operación finalizada.');
    } catch (err) {
      setStatusMsg(err.message || 'Error restaurando respaldo.');
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] px-5 pt-28 pb-24 text-[var(--blanco)] sm:px-10">
      <div className="mx-auto max-w-7xl space-y-10">
        {/* Encabezado Consola Trópico Neón Editorial */}
        <header className="flex flex-col gap-6 rounded-3xl border border-[var(--lima)]/30 bg-[var(--bg-2)] p-7 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="gca-font-editorial inline-flex items-center gap-2 rounded-full bg-[var(--lima)] px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[var(--tinta)]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Consola Administrativa GCA · {activeTab}</span>
            </span>
            <h1 className="gca-font-display mt-3 text-4xl sm:text-6xl text-[var(--blanco)]">
              CONTROL <span className="text-[var(--lima)]">GCA PHYGITAL</span>
            </h1>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Administra el inventario de la tienda, selecciona la pieza 3D de la portada y gestiona módulos.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/"
              className="gca-font-editorial inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--blanco)] hover:border-[var(--lima)]"
            >
              <span>Ver tienda en vivo</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/GCA-Admin"
              className="gca-font-editorial inline-flex items-center gap-2 rounded-full bg-[var(--oro)] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--tinta)]"
            >
              <span>Abrir GCA Admin Clásico</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>

        {localDiffCount > 0 && (
          <div className="flex flex-col gap-3 rounded-2xl border border-[var(--oro)]/60 bg-[var(--oro)]/10 px-5 py-4 text-sm text-[var(--blanco)] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="h-5 w-5 shrink-0 text-[var(--oro)]" />
              <span>
                Tienes <strong>{localDiffCount}</strong> cambio(s) locales sin sincronizar con la nube. Publica para guardar un respaldo versionado antes de sobrescribir.
              </span>
            </div>
            <button
              type="button"
              disabled={syncing}
              onClick={handlePublishToCloud}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-[var(--oro)] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--tinta)] disabled:opacity-50"
            >
              <CloudUpload className="h-4 w-4" />
              <span>{syncing ? 'Publicando...' : 'Publicar en la nube'}</span>
            </button>
          </div>
        )}

        {statusMsg && (
          <div role="status" className="flex items-center gap-2 rounded-2xl border border-[var(--lima)]/50 bg-[var(--lima)]/10 px-5 py-3 text-sm font-medium text-[var(--lima)]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{statusMsg}</span>
          </div>
        )}

        {/* Pestañas de módulos */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'gca_web', label: 'Inventario & Héroe 3D' },
            { id: 'nuevo', label: 'Agregar Pieza' },
            { id: 'resumen', label: 'Estado & Conexiones' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`gca-font-editorial rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                activeTab === tab.id
                  ? 'bg-[var(--lima)] text-[var(--tinta)]'
                  : 'border border-white/15 bg-[var(--bg-2)] text-[var(--blanco)] hover:border-[var(--lima)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* MÓDULO INVENTARIO & HÉROE 3D */}
        {activeTab === 'gca_web' && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="gca-font-display text-3xl text-[var(--blanco)]">
                CATÁLOGO ACTIVO ({products.length} PIEZAS)
              </h2>
              <span className="text-xs uppercase tracking-widest text-[var(--oro)]">
                Héroe 3D actual: <strong>{heroSku}</strong>
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {products.map((item) => {
                const isHero = item.sku === heroSku;
                return (
                  <article
                    key={item.sku}
                    className={`flex flex-col justify-between rounded-3xl border p-6 transition-colors ${
                      isHero
                        ? 'border-[var(--lima)] bg-[var(--lima)]/10'
                        : 'border-white/15 bg-[var(--bg-2)]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--oro)]">
                          {item.productType === 'digital' ? <Cpu className="h-3 w-3" /> : <Layers className="h-3 w-3" />}
                          {item.universe || item.productType}
                        </span>
                        <span className="text-xs font-mono text-[var(--muted)]">Stock: {item.stock}</span>
                      </div>
                      <h3 className="gca-font-display mt-4 text-2xl text-[var(--blanco)]">
                        {item.name || item.title}
                      </h3>
                      <p className="mt-1 text-xs font-mono text-[var(--muted)]">SKU: {item.sku}</p>
                      <p className="mt-3 gca-font-editorial text-xl font-bold text-[var(--lima)]">
                        {formatCOP(item.discountPrice || item.price)}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4">
                      <button
                        type="button"
                        onClick={() => handleSelectHero(item.sku)}
                        className={`gca-font-editorial flex-1 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold uppercase tracking-wider ${
                          isHero
                            ? 'bg-[var(--lima)] text-[var(--tinta)]'
                            : 'border border-white/20 text-[var(--blanco)] hover:border-[var(--lima)] hover:text-[var(--lima)]'
                        }`}
                      >
                        <Box className="h-3.5 w-3.5" />
                        <span>{isHero ? 'Activo en Portada 3D' : 'Poner en Portada 3D'}</span>
                      </button>
                      <Link
                        href={`/product/${encodeURIComponent(item.sku)}`}
                        aria-label={`Ver ${item.name}`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[var(--blanco)] hover:border-[var(--oro)]"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* MÓDULO AGREGAR PIEZA */}
        {activeTab === 'nuevo' && (
          <form onSubmit={handleAddProduct} className="max-w-2xl space-y-5 rounded-3xl border border-white/15 bg-[var(--bg-2)] p-8">
            <h2 className="gca-font-display text-3xl text-[var(--lima)]">NUEVA PIEZA PHYGITAL</h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="space-y-1.5 text-xs font-bold uppercase tracking-wider text-[var(--muted)] sm:col-span-2">
                <span>Nombre del producto</span>
                <input
                  required
                  type="text"
                  value={newItem.name}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                  placeholder="Ej. Placa Mesa NFC Nogal"
                  className="w-full rounded-xl border border-white/15 bg-[var(--bg)] px-4 py-3 text-sm text-[var(--blanco)]"
                />
              </label>

              <label className="space-y-1.5 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                <span>Tipo</span>
                <select
                  value={newItem.productType}
                  onChange={(e) => setNewItem({ ...newItem, productType: e.target.value })}
                  className="w-full rounded-xl border border-white/15 bg-[var(--bg)] px-4 py-3 text-sm text-[var(--blanco)]"
                >
                  <option value="physical">Físico (Envío)</option>
                  <option value="digital">Digital (Descarga)</option>
                  <option value="pack">Pack (Híbrido)</option>
                </select>
              </label>

              <label className="space-y-1.5 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                <span>Precio COP</span>
                <input
                  type="number"
                  min={0}
                  value={newItem.price}
                  onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                  className="w-full rounded-xl border border-white/15 bg-[var(--bg)] px-4 py-3 text-sm text-[var(--blanco)]"
                />
              </label>

              <label className="space-y-1.5 text-xs font-bold uppercase tracking-wider text-[var(--muted)] md:col-span-3">
                <span>Imagen, GIF o Video de muestra (Imágenes/GIF máx. 2 MB · Video máx. 15 MB)</span>
                <input
                  type="file"
                  accept="image/*,video/mp4,video/webm"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const isVideo = file.type.startsWith('video/');
                    const limitMb = isVideo ? 15 : 2;
                    if (file.size > limitMb * 1024 * 1024) {
                      setStatusMsg(
                        `Aviso: "${file.name}" pesa ${(file.size / (1024 * 1024)).toFixed(1)} MB. Para que la tienda cargue rápido en móvil, usa máximo ${limitMb} MB.`
                      );
                      e.target.value = '';
                      return;
                    }
                    setStatusMsg(`Archivo "${file.name}" validado (${(file.size / 1024).toFixed(0)} KB).`);
                  }}
                  className="block w-full text-xs text-[var(--muted)] file:mr-3 file:rounded-full file:border-0 file:bg-white/10 file:px-4 file:py-2.5 file:text-xs file:font-bold file:text-[var(--blanco)]"
                />
              </label>
            </div>

            <button
              type="submit"
              className="gca-font-editorial inline-flex items-center gap-2 rounded-full bg-[var(--lima)] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-[var(--tinta)] hover:bg-[var(--oro)]"
            >
              <Save className="h-4 w-4" />
              <span>Guardar en inventario</span>
            </button>
          </form>
        )}

        {/* MÓDULO RESUMEN Y RESPALDOS */}
        {activeTab === 'resumen' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-3xl border border-white/15 bg-[var(--bg-2)] p-6">
                <ShoppingBag className="h-6 w-6 text-[var(--lima)]" />
                <h3 className="gca-font-display mt-3 text-2xl">PASARELA BOLD</h3>
                <p className="mt-1 text-sm text-[var(--muted)]">Activa en `/checkout` con firma SHA-256 y webhook HMAC en COP.</p>
              </div>
              <div className="rounded-3xl border border-white/15 bg-[var(--bg-2)] p-6">
                <Plus className="h-6 w-6 text-[var(--oro)]" />
                <h3 className="gca-font-display mt-3 text-2xl">FIREBASE GCA</h3>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Sincronización protegida con verificación de administrador en servidor.
                </p>
              </div>
              <div className="rounded-3xl border border-white/15 bg-[var(--bg-2)] p-6">
                <Box className="h-6 w-6 text-[var(--lima)]" />
                <h3 className="gca-font-display mt-3 text-2xl">HÉROE 3D ACTIVO</h3>
                <p className="mt-1 text-sm text-[var(--muted)]">Pieza actual en portada: <strong className="text-[var(--blanco)]">{heroSku}</strong></p>
              </div>
            </div>

            <div className="rounded-3xl border border-white/15 bg-[var(--bg-2)] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="gca-font-display text-2xl text-[var(--blanco)]">RESPALDOS VERSIONADOS</h3>
                  <p className="text-xs text-[var(--muted)]">Cada publicación guarda una copia con fecha y usuario para restaurar si lo necesitas.</p>
                </div>
                <button
                  type="button"
                  onClick={handleLoadBackups}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--blanco)] hover:border-[var(--lima)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Cargar historial</span>
                </button>
              </div>

              {backups.length > 0 && (
                <div className="space-y-2">
                  {backups.map((b) => (
                    <div key={b.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-xs">
                      <div>
                        <p className="font-bold text-[var(--blanco)]">{b.savedAt || b.id}</p>
                        <p className="text-[var(--muted)]">Usuario: {b.savedBy} · Módulos: {(b.targets || []).join(', ')}</p>
                      </div>
                      <button
                        type="button"
                        disabled={syncing}
                        onClick={() => handleRestoreBackup(b.id)}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--lima)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--tinta)] disabled:opacity-50"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Restaurar</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
