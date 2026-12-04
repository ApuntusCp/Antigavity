'use client';

import { useEffect, useState } from 'react';
import { Save, Eye, UploadCloud, RotateCcw, Coins, ShieldCheck } from 'lucide-react';
import { useAuth } from '../AuthProvider';

export default function UmmaAdminPanel() {
  const { user } = useAuth();
  const [draft, setDraft] = useState({
    versionBlender: '1.0.0',
    versionFusion: '2.1.0',
    sha256Blender: 'EC85B4F56D2E24B71F993FEC9F05C155DF9A858D4C3265D8B4AD01BF00FC2C43',
    status: 'Borrador',
  });
  const [auditLog, setAuditLog] = useState([]);

  // Economía GCA & Política de Disponibilidad
  const [economy, setEconomy] = useState({
    copPerCredit: 100,
    antiAbuse: { dailyConsumeCapCln: 5000, welcomeBonusCln: 50, purchasedExpiryDays: 365, bonusExpiryDays: 90, maxCheckoutDiscountPct: 30 },
    modelRatesClnPer1kTokens: { google: 0.5, openrouter: 1.0, openai: 2.5, anthropic: 3.0, local: 0 },
  });
  const [licensePolicies, setLicensePolicies] = useState([]);
  const [skuPolicies, setSkuPolicies] = useState({});
  const [economyStatus, setEconomyStatus] = useState('');

  // Acreditación manual de Colinas (CLN)
  const [grantForm, setGrantForm] = useState({ uid: '', amountCln: '100', reason: 'Acreditación manual desde M16' });
  const [grantMsg, setGrantMsg] = useState('');

  const recordAction = (action) => {
    setDraft((prev) => ({ ...prev, status: action === 'Publicar' ? 'Publicado' : action }));
    setAuditLog((prev) => [{ action, at: new Date().toISOString() }, ...prev.slice(0, 9)]);
  };

  useEffect(() => {
    let active = true;
    async function loadEconomy() {
      if (!user) return;
      try {
        const token = await user.getIdToken();
        const res = await fetch('/api/admin/economy', {
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        });
        const data = await res.json();
        if (!active || !res.ok || !data?.ok) return;
        if (data.config) setEconomy(data.config);
        if (Array.isArray(data.licensePolicies)) {
          setLicensePolicies(data.licensePolicies);
          const polMap = {};
          for (const lp of data.licensePolicies) polMap[lp.sku] = lp.availabilityPolicy || 'respetar_stock';
          setSkuPolicies(polMap);
        }
      } catch {
        // Silencioso si no hay sesión admin activa en vista previa
      }
    }
    loadEconomy();
    return () => { active = false; };
  }, [user]);

  const handleSaveEconomy = async () => {
    if (!user) return setEconomyStatus('Inicia sesión como administrador.');
    setEconomyStatus('Guardando...');
    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/admin/economy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ config: economy, skuPolicies }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'Error guardando economía');
      setEconomyStatus('Guardado en Firestore y catálogo revalidado.');
      recordAction('Economía GCA y disponibilidad actualizadas');
    } catch (e) {
      setEconomyStatus(String(e?.message || e));
    }
  };

  const handleGrantCredits = async (e) => {
    e.preventDefault();
    if (!user) return setGrantMsg('Inicia sesión como administrador.');
    setGrantMsg('Acreditando...');
    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/credits/grant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          uid: grantForm.uid.trim(),
          amountCln: Number(grantForm.amountCln),
          tipo: 'grant_admin',
          refId: `m16:${grantForm.uid.trim()}:${Date.now()}`,
          reason: grantForm.reason.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'Error acreditando');
      setGrantMsg(`Acreditado. Nuevo saldo: ${data.balanceCln} CLN.`);
      recordAction(`Grant +${grantForm.amountCln} CLN -> ${grantForm.uid.trim()}`);
    } catch (e) {
      setGrantMsg(String(e?.message || e));
    }
  };

  return (
    <div className="space-y-6 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-surface)] p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[var(--accent-gold)]">Módulo 16 · UMMA STUDIO (Producto y Economía)</h2>
          <p className="text-xs text-[var(--text-secondary)]">Estado actual: <strong>{draft.status}</strong></p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => recordAction('Borrador guardado')} className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] px-3 py-1.5 text-xs font-bold">
            <Save className="h-3.5 w-3.5" /> Borrador
          </button>
          <a href="/umma-studio/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] px-3 py-1.5 text-xs font-bold">
            <Eye className="h-3.5 w-3.5" /> Vista previa
          </a>
          <button type="button" onClick={() => recordAction('Publicar')} style={{ backgroundColor: 'var(--web-cta-bg)', color: 'var(--web-cta-text)' }} className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold">
            <UploadCloud className="h-3.5 w-3.5" /> Publicar
          </button>
          <button type="button" onClick={() => recordAction('Revertido')} className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] px-3 py-1.5 text-xs font-bold">
            <RotateCcw className="h-3.5 w-3.5" /> Revertir
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="text-xs">
          <span className="block font-semibold">Versión Blender</span>
          <input value={draft.versionBlender} onChange={(e) => setDraft({ ...draft, versionBlender: e.target.value })} className="mt-1 w-full rounded-lg border border-[var(--glass-border)] bg-[var(--bg-base)] p-2 text-sm" />
        </label>
        <label className="text-xs">
          <span className="block font-semibold">Versión Fusion</span>
          <input value={draft.versionFusion} onChange={(e) => setDraft({ ...draft, versionFusion: e.target.value })} className="mt-1 w-full rounded-lg border border-[var(--glass-border)] bg-[var(--bg-base)] p-2 text-sm" />
        </label>
      </div>

      {/* Política de disponibilidad por SKU (sin precios hardcodeados) */}
      <div className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-4 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-[var(--lima)]">
          <ShieldCheck className="h-4 w-4" />
          <span>Política de Disponibilidad de Licencias (Inventario M3)</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {licensePolicies.map((lp) => (
            <label key={lp.sku} className="text-xs space-y-1">
              <span className="block font-semibold">{lp.sku} ({lp.unit}) · Stock: {lp.currentStock}</span>
              <select
                value={skuPolicies[lp.sku] || 'respetar_stock'}
                onChange={(e) => setSkuPolicies({ ...skuPolicies, [lp.sku]: e.target.value })}
                className="w-full rounded-lg border border-[var(--glass-border)] bg-[var(--moss)] p-2 text-sm"
              >
                <option value="respetar_stock">Respetar stock</option>
                <option value="siempre_disponible">Siempre disponible (digital)</option>
                <option value="bajo_pedido">Bajo pedido</option>
              </select>
            </label>
          ))}
        </div>
      </div>

      {/* Parámetros Economía GCA (Colinas / CLN) */}
      <div className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-4 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[var(--accent-gold)]">
            <Coins className="h-4 w-4" />
            <span>Economía GCA · Colinas (CLN)</span>
          </div>
          <button
            type="button"
            onClick={handleSaveEconomy}
            style={{ backgroundColor: 'var(--web-cta-bg)', color: 'var(--web-cta-text)' }}
            className="rounded-full px-4 py-1.5 text-xs font-bold"
          >
            Guardar Economía y Disponibilidad
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
          <label className="text-xs">
            <span className="block font-semibold">Valor 1 CLN (COP)</span>
            <input
              type="number"
              min={1}
              value={economy.copPerCredit}
              onChange={(e) => setEconomy({ ...economy, copPerCredit: Number(e.target.value) || 100 })}
              className="mt-1 w-full rounded-lg border border-[var(--glass-border)] bg-[var(--moss)] p-2 text-sm"
            />
          </label>
          <label className="text-xs">
            <span className="block font-semibold">Tope diario (CLN)</span>
            <input
              type="number"
              min={1}
              value={economy.antiAbuse?.dailyConsumeCapCln ?? 5000}
              onChange={(e) => setEconomy({ ...economy, antiAbuse: { ...economy.antiAbuse, dailyConsumeCapCln: Number(e.target.value) || 5000 } })}
              className="mt-1 w-full rounded-lg border border-[var(--glass-border)] bg-[var(--moss)] p-2 text-sm"
            />
          </label>
          <label className="text-xs">
            <span className="block font-semibold">Bono bienvenida (CLN)</span>
            <input
              type="number"
              min={0}
              value={economy.antiAbuse?.welcomeBonusCln ?? 50}
              onChange={(e) => setEconomy({ ...economy, antiAbuse: { ...economy.antiAbuse, welcomeBonusCln: Number(e.target.value) || 0 } })}
              className="mt-1 w-full rounded-lg border border-[var(--glass-border)] bg-[var(--moss)] p-2 text-sm"
            />
          </label>
          <label className="text-xs">
            <span className="block font-semibold">Tope canje tienda (%)</span>
            <input
              type="number"
              min={0}
              max={100}
              value={economy.antiAbuse?.maxCheckoutDiscountPct ?? 30}
              onChange={(e) => setEconomy({ ...economy, antiAbuse: { ...economy.antiAbuse, maxCheckoutDiscountPct: Number(e.target.value) || 0 } })}
              className="mt-1 w-full rounded-lg border border-[var(--glass-border)] bg-[var(--moss)] p-2 text-sm"
            />
          </label>
        </div>
        {economyStatus && <p className="text-xs text-[var(--lima)]">{economyStatus}</p>}
      </div>

      {/* Acreditación manual de CLN */}
      <form onSubmit={handleGrantCredits} className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-base)] p-4 space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">Acreditación Manual de Colinas (CLN)</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input required placeholder="UID de usuario Firebase" value={grantForm.uid} onChange={(e) => setGrantForm({ ...grantForm, uid: e.target.value })} className="rounded-lg border border-[var(--glass-border)] bg-[var(--moss)] p-2 text-sm" />
          <input required type="number" min={1} placeholder="Cantidad CLN" value={grantForm.amountCln} onChange={(e) => setGrantForm({ ...grantForm, amountCln: e.target.value })} className="rounded-lg border border-[var(--glass-border)] bg-[var(--moss)] p-2 text-sm" />
          <input required placeholder="Motivo" value={grantForm.reason} onChange={(e) => setGrantForm({ ...grantForm, reason: e.target.value })} className="rounded-lg border border-[var(--glass-border)] bg-[var(--moss)] p-2 text-sm" />
        </div>
        <button type="submit" className="rounded-full border border-[var(--accent-gold)] px-4 py-1.5 text-xs font-bold text-[var(--accent-gold)]">
          Acreditar CLN
        </button>
        {grantMsg && <p className="text-xs text-[var(--lima)]">{grantMsg}</p>}
      </form>

      {auditLog.length > 0 && (
        <div className="rounded-lg border border-[var(--glass-border)] bg-[var(--bg-base)] p-3 text-xs">
          <p className="font-bold text-[var(--accent-gold)]">Registro de Auditoría</p>
          {auditLog.map((l, i) => (
            <p key={i} className="font-mono text-[11px] text-[var(--text-secondary)]">{l.at} — {l.action}</p>
          ))}
        </div>
      )}
    </div>
  );
}
