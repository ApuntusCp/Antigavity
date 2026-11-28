'use client';

import { useState } from 'react';
import { Save, Eye, UploadCloud, RotateCcw } from 'lucide-react';

export default function UmmaAdminPanel() {
  const [draft, setDraft] = useState({
    versionBlender: '1.0.0',
    versionFusion: '2.1.0',
    sha256Blender: 'EC85B4F56D2E24B71F993FEC9F05C155DF9A858D4C3265D8B4AD01BF00FC2C43',
    priceMonthly: 'Precio COP por confirmar',
    priceAnnual: 'Precio COP por confirmar',
    priceCredits: 'Precio COP por confirmar',
    status: 'Borrador',
  });
  const [auditLog, setAuditLog] = useState([]);

  const recordAction = (action) => {
    setDraft((prev) => ({ ...prev, status: action === 'Publicar' ? 'Publicado' : action }));
    setAuditLog((prev) => [{ action, at: new Date().toISOString() }, ...prev.slice(0, 9)]);
  };

  return (
    <div className="space-y-6 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-surface)] p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[var(--accent-gold)]">Módulo 16 · Umma Arquitecta (Página de Producto)</h2>
          <p className="text-xs text-[var(--text-secondary)]">Estado actual: <strong>{draft.status}</strong></p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => recordAction('Borrador guardado')} className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] px-3 py-1.5 text-xs font-bold">
            <Save className="h-3.5 w-3.5" /> Borrador
          </button>
          <a href="/Umma_Arquitecta/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] px-3 py-1.5 text-xs font-bold">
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <label className="text-xs">
          <span className="block font-semibold">Versión Blender</span>
          <input value={draft.versionBlender} onChange={(e) => setDraft({ ...draft, versionBlender: e.target.value })} className="mt-1 w-full rounded-lg border border-[var(--glass-border)] bg-[var(--bg-base)] p-2 text-sm" />
        </label>
        <label className="text-xs">
          <span className="block font-semibold">Versión Fusion</span>
          <input value={draft.versionFusion} onChange={(e) => setDraft({ ...draft, versionFusion: e.target.value })} className="mt-1 w-full rounded-lg border border-[var(--glass-border)] bg-[var(--bg-base)] p-2 text-sm" />
        </label>
        <label className="text-xs">
          <span className="block font-semibold">Plan Mensual (COP)</span>
          <input value={draft.priceMonthly} onChange={(e) => setDraft({ ...draft, priceMonthly: e.target.value })} className="mt-1 w-full rounded-lg border border-[var(--glass-border)] bg-[var(--bg-base)] p-2 text-sm" />
        </label>
      </div>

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
