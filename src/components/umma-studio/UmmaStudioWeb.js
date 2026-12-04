'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { sendEmailVerification } from 'firebase/auth';
import { useAuth } from '../AuthProvider';
import Viewer3D from './Viewer3D';
import '../../app/umma-studio/app/umma-studio.css';

const DEFAULT_DOC = {
  version: '1.0.0',
  units: 'mm',
  summary: 'Banco soporte celular 4 piezas',
  operations: [
    { action: 'create', name: 'base', position: { x: 0, y: 0, z: 0 }, dimensions: { x: 80, y: 50, z: 6 } },
    { action: 'create', name: 'lateral_izq', position: { x: 0, y: 0, z: 6 }, dimensions: { x: 6, y: 50, z: 54 } },
    { action: 'create', name: 'lateral_der', position: { x: 74, y: 0, z: 6 }, dimensions: { x: 6, y: 50, z: 54 } },
    { action: 'create', name: 'respaldo', position: { x: 6, y: 44, z: 6 }, dimensions: { x: 68, y: 6, z: 54 } },
  ],
};

export default function UmmaStudioWeb() {
  const { user, loading, logout } = useAuth();
  const [theme, setTheme] = useState('nocturno');
  const [projects, setProjects] = useState([]);
  const [activeProject, setActiveProject] = useState(null);
  const [projModalOpen, setProjModalOpen] = useState(false);
  const [projForm, setProjForm] = useState({ id: '', name: '', software: 'UMMA CORE', role: 'planificador', units: 'mm', editMode: 'delta', notes: '' });

  const [providers, setProviders] = useState([]);
  const [selectedModel, setSelectedModel] = useState('google|');
  const [role, setRole] = useState('planificador');
  const [quota, setQuota] = useState(null);
  const [dashOpen, setDashOpen] = useState(false);
  const [dashFilter, setDashFilter] = useState('all');

  const [vaultOpen, setVaultOpen] = useState(false);
  const [vaultSecrets, setVaultSecrets] = useState([]);
  const [vaultProv, setVaultProv] = useState('google');
  const [vaultKey, setVaultKey] = useState('');
  const [vaultMsg, setVaultMsg] = useState('');

  const [messages, setMessages] = useState([
    { author: 'SISTEMA', text: 'Sesion segura iniciada en UMMA STUDIO Web. Todo el trafico pasa cifrado por el servidor.' },
  ]);
  const [prompt, setPrompt] = useState('');
  const [busySec, setBusySec] = useState(null);
  const [docText, setDocText] = useState(JSON.stringify(DEFAULT_DOC, null, 2));
  const [operations, setOperations] = useState(DEFAULT_DOC.operations);

  const apiFetch = useCallback(async (url, opts = {}) => {
    if (!user) throw new Error('Sesion no iniciada');
    const token = await user.getIdToken();
    const res = await fetch(url, {
      ...opts,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        ...(opts.headers || {}),
      },
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    return data;
  }, [user]);

  const loadWorkspace = useCallback(async (refreshModels = false) => {
    if (!user || !user.emailVerified) return;
    try {
      const [mData, pData, vData] = await Promise.all([
        apiFetch(`/api/umma-studio/models${refreshModels ? '?refresh=1' : ''}`),
        apiFetch('/api/umma-studio/projects'),
        apiFetch('/api/umma-studio/vault'),
      ]);
      setProviders(mData.providers || []);
      setQuota(mData.quota || null);
      setProjects(pData.projects || []);
      if (!activeProject && pData.projects?.[0]) {
        setActiveProject(pData.projects[0]);
      }
      setVaultSecrets(vData.secrets || []);
      const firstReady = (mData.providers || []).find((p) => p.configured && p.models?.length);
      if (firstReady && selectedModel.endsWith('|')) {
        setSelectedModel(`${firstReady.id}|${firstReady.models[0].id}`);
      }
    } catch (err) {
      setMessages((prev) => [...prev, { author: 'SISTEMA', text: `Aviso: ${err.message}` }]);
    }
  }, [user, apiFetch, activeProject, selectedModel]);

  useEffect(() => {
    loadWorkspace(false);
  }, [loadWorkspace]);

  useEffect(() => {
    if (busySec === null) return undefined;
    const id = setInterval(() => setBusySec((s) => (s === null ? null : Number((s + 0.2).toFixed(1)))), 200);
    return () => clearInterval(id);
  }, [busySec]);

  const applyDocToViewer = (txt) => {
    try {
      const parsed = JSON.parse(txt);
      if (Array.isArray(parsed.operations)) setOperations(parsed.operations);
    } catch {
      // Ignora JSON incompleto mientras se edita
    }
  };

  const handleSend = async () => {
    const clean = prompt.trim();
    if (!clean || busySec !== null) return;
    setPrompt('');
    setMessages((prev) => [...prev, { author: 'TU', text: clean }]);
    setBusySec(0);
    const [prov, mdl] = selectedModel.split('|');

    try {
      const res = await apiFetch('/api/umma-studio/chat', {
        method: 'POST',
        body: JSON.stringify({
          prompt: clean,
          provider: prov || 'google',
          model: mdl || '',
          role,
          projectContext: activeProject?.notes || '',
          stateSummary: { units: activeProject?.units || 'mm', parts: operations.map((o) => o.name || o.target).filter(Boolean) },
        }),
      });
      setMessages((prev) => [
        ...prev,
        { author: `UMMA (${role.toUpperCase()})`, meta: `${res.provider} · ${res.model} · ${res.latencyMs} ms · ${res.tokensIn + res.tokensOut} tok`, text: res.reply },
      ]);
      if (res.delta) {
        const nextOps = [...operations, res.delta];
        setOperations(nextOps);
        setDocText(JSON.stringify({ ...DEFAULT_DOC, operations: nextOps }, null, 2));
      }
      const qRes = await apiFetch('/api/umma-studio/tokens');
      setQuota(qRes.quota || null);
    } catch (err) {
      setMessages((prev) => [...prev, { author: 'SISTEMA', text: `Error: ${err.message}` }]);
    } finally {
      setBusySec(null);
    }
  };

  const handleSaveProject = async () => {
    try {
      const method = projForm.id ? 'PATCH' : 'POST';
      const res = await apiFetch('/api/umma-studio/projects', {
        method,
        body: JSON.stringify(projForm),
      });
      setProjModalOpen(false);
      await loadWorkspace(false);
      if (res.project) setActiveProject(res.project);
    } catch (err) {
      setMessages((prev) => [...prev, { author: 'SISTEMA', text: `Error en proyecto: ${err.message}` }]);
    }
  };

  const handleDeleteProject = async (id) => {
    if (!confirm('¿Eliminar este proyecto permanentemente?')) return;
    try {
      await apiFetch(`/api/umma-studio/projects?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (activeProject?.id === id) setActiveProject(null);
      await loadWorkspace(false);
    } catch (err) {
      setMessages((prev) => [...prev, { author: 'SISTEMA', text: `Error borrando proyecto: ${err.message}` }]);
    }
  };

  const handleSaveVault = async () => {
    if (!vaultKey.trim()) return;
    setVaultMsg('Cifrando con AES-256-GCM en servidor...');
    try {
      const res = await apiFetch('/api/umma-studio/vault', {
        method: 'POST',
        body: JSON.stringify({ provider: vaultProv, apiKey: vaultKey.trim() }),
      });
      setVaultKey('');
      setVaultMsg(`Guardada de forma segura (${res.maskedLast4}).`);
      await loadWorkspace(true);
    } catch (err) {
      setVaultMsg(`Error: ${err.message}`);
    }
  };

  const handleResetTokens = async () => {
    try {
      const res = await apiFetch('/api/umma-studio/tokens', { method: 'POST' });
      setQuota(res.quota || null);
    } catch (err) {
      setMessages((prev) => [...prev, { author: 'SISTEMA', text: `Error reiniciando tokens: ${err.message}` }]);
    }
  };

  const handlePurgeAccount = async () => {
    if (!confirm('¿Eliminar permanentemente tu cuenta, proyectos y boveda de credenciales? Esta accion no se puede deshacer.')) return;
    try {
      await apiFetch('/api/umma-studio/vault?scope=account', { method: 'DELETE' });
      await logout();
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) {
    return <div className="umma-web-root" style={{ alignItems: 'center', justifyContent: 'center' }}>Cargando entorno seguro UMMA STUDIO...</div>;
  }

  if (!user) {
    return (
      <div className="umma-web-root" style={{ alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div className="umma-web-card" style={{ maxWidth: 460, width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h1 style={{ fontSize: 22, color: 'var(--gold-hi)', margin: 0 }}>UMMA STUDIO · Acceso Seguro</h1>
          <p style={{ fontSize: 13, opacity: 0.9, margin: 0 }}>
            Inicia sesion con tu cuenta verificada de Gran Colina Arquitectos. Tus proyectos y credenciales estan protegidos con aislamiento por usuario y cifrado AES-256-GCM en servidor.
          </p>
          <div style={{ display: 'flex', gap: 8 }}>
            <Link href="/login" className="umma-web-btn primary" style={{ textDecoration: 'none' }}>Iniciar sesion</Link>
            <Link href="/registro" className="umma-web-btn" style={{ textDecoration: 'none' }}>Crear cuenta</Link>
          </div>
          <div style={{ fontSize: 11, opacity: 0.75 }}>
            Al usar este servicio aceptas nuestra politica de <Link href="/habeas-data">Habeas Data</Link> y <Link href="/terminos-de-servicio">Terminos de Servicio</Link>.
          </div>
        </div>
      </div>
    );
  }

  if (!user.emailVerified) {
    return (
      <div className="umma-web-root" style={{ alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div className="umma-web-card" style={{ maxWidth: 460, width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h2 style={{ margin: 0, color: 'var(--gold-hi)' }}>Verifica tu correo electronico</h2>
          <p style={{ fontSize: 13, margin: 0 }}>Por seguridad, debes verificar <strong>{user.email}</strong> antes de abrir UMMA STUDIO y la boveda cifrada.</p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="umma-web-btn primary" onClick={() => sendEmailVerification(user)}>Reenviar correo</button>
            <button type="button" className="umma-web-btn" onClick={() => window.location.reload()}>Ya verifique</button>
          </div>
        </div>
      </div>
    );
  }

  const allModels = providers.flatMap((p) => (p.models || []).map((m) => ({ ...m, provider: p.id, providerLabel: p.label })));
  const filteredModels = allModels.filter((m) => (dashFilter === 'free' ? m.isFree : dashFilter === 'paid' ? !m.isFree : true));
  const usedPct = quota ? Math.min(100, Math.round(((quota.tokensUsed || 0) / Math.max(1, quota.tokensBudget || 250000)) * 100)) : 0;

  return (
    <div className="umma-web-root" data-theme={theme}>
      <header className="umma-web-topbar">
        <div>
          <strong style={{ color: 'var(--gold-hi)', letterSpacing: '0.06em' }}>UMMA STUDIO WEB</strong>
          <span style={{ fontSize: 12, marginLeft: 10, opacity: 0.8 }}>{user.email} · {activeProject?.name || 'Sin proyecto seleccionado'}</span>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="umma-web-btn" onClick={() => setTheme((t) => (t === 'nocturno' ? 'marfil' : 'nocturno'))}>
            Tema: {theme === 'nocturno' ? 'Nocturno' : 'Marfil'}
          </button>
          <button type="button" className="umma-web-btn" onClick={() => setVaultOpen(true)}>Boveda segura</button>
          <button type="button" className="umma-web-btn" onClick={() => setDashOpen(true)}>Modelos / Tokens</button>
          <button type="button" className="umma-web-btn danger" onClick={handlePurgeAccount}>Eliminar cuenta</button>
        </div>
      </header>

      <div className="umma-web-grid">
        <aside className="umma-web-pane">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontSize: 12, color: 'var(--gold-hi)' }}>PROYECTOS</strong>
            <button
              type="button"
              className="umma-web-btn primary"
              onClick={() => {
                setProjForm({ id: '', name: '', software: 'UMMA CORE', role: 'planificador', units: 'mm', editMode: 'delta', notes: '' });
                setProjModalOpen(true);
              }}
            >
              + Nuevo
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, overflowY: 'auto' }}>
            {projects.map((p) => (
              <div key={p.id} className="umma-web-card" style={{ borderColor: activeProject?.id === p.id ? 'var(--gold-hi)' : undefined }}>
                <div style={{ cursor: 'pointer' }} onClick={() => setActiveProject(p)}>
                  <strong style={{ fontSize: 13 }}>{p.name}</strong>
                  <div style={{ fontSize: 11, opacity: 0.75 }}>{p.software} · {p.units} · {p.editMode}</div>
                </div>
                <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                  <button type="button" className="umma-web-btn" onClick={() => { setProjForm(p); setProjModalOpen(true); }}>Editar</button>
                  <button type="button" className="umma-web-btn danger" onClick={() => handleDeleteProject(p.id)}>Borrar</button>
                </div>
              </div>
            ))}
            {projects.length === 0 && <div style={{ fontSize: 12, opacity: 0.75 }}>Crea tu primer proyecto con configuracion avanzada.</div>}
          </div>
        </aside>

        <main className="umma-web-chat">
          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {messages.map((m, idx) => (
              <div key={idx} className="umma-web-card" style={{ alignSelf: m.author === 'TU' ? 'flex-end' : 'stretch', maxWidth: m.author === 'TU' ? '82%' : '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, opacity: 0.75, marginBottom: 4 }}>
                  <strong>{m.author}</strong>
                  <span>{m.meta || ''}</span>
                </div>
                <div style={{ whiteSpace: 'pre-wrap', fontSize: 13 }}>{m.text}</div>
              </div>
            ))}
            {busySec !== null && (
              <div className="umma-web-card" style={{ borderLeft: '3px solid var(--gold-hi)' }}>
                <strong>Umma trabajando... ({busySec.toFixed(1)} s)</strong>
                <div style={{ fontSize: 12, opacity: 0.85 }}>Verificando cuota, consultando motor IA cifrado y validando esquema delta...</div>
              </div>
            )}
          </div>

          <div className="umma-web-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <textarea
              rows={2}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
              placeholder="Escribe tu orden arquitectonica para Umma..."
              style={{ width: '100%', background: 'transparent', color: 'var(--text)', border: 'none', outline: 'none', resize: 'none' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <select className="umma-web-btn" value={selectedModel} onChange={(e) => setSelectedModel(e.target.value)}>
                  {allModels.map((m) => (
                    <option key={`${m.provider}|${m.id}`} value={`${m.provider}|${m.id}`}>
                      {m.providerLabel}: {m.id} ({m.tierLabel})
                    </option>
                  ))}
                  {allModels.length === 0 && <option value="google|">Configura credencial en Boveda o servidor</option>}
                </select>
                <select className="umma-web-btn" value={role} onChange={(e) => setRole(e.target.value)}>
                  <option value="planificador">Planificador</option>
                  <option value="ejecutor">Ejecutor</option>
                  <option value="critico">Critico visual</option>
                </select>
              </div>
              <button type="button" className="umma-web-btn primary" onClick={handleSend}>Enviar orden</button>
            </div>
          </div>
        </main>

        <aside className="umma-web-pane" style={{ borderRight: 'none', borderLeft: '1px solid var(--border)' }}>
          <strong style={{ fontSize: 12, color: 'var(--gold-hi)' }}>VISOR 3D Y EDITOR PARAMETRICO</strong>
          <Viewer3D operations={operations} theme={theme} />
          <textarea
            rows={8}
            value={docText}
            onChange={(e) => { setDocText(e.target.value); applyDocToViewer(e.target.value); }}
            style={{ width: '100%', background: 'var(--bg)', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: 4, padding: 8, fontSize: 11, fontFamily: 'monospace' }}
          />
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="umma-web-btn primary"
              onClick={() => {
                const blob = new Blob([docText], { type: 'application/json' });
                const a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = `${activeProject?.name || 'umma_plan'}.json`;
                a.click();
              }}
            >
              Exportar JSON
            </button>
          </div>
        </aside>
      </div>

      {dashOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', zIndex: 90, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="umma-web-card" style={{ width: 'min(820px, 94vw)', maxHeight: '85vh', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <strong style={{ color: 'var(--gold-hi)' }}>Modelos disponibles y Dashboard de Tokens</strong>
              <div style={{ display: 'flex', gap: 6 }}>
                <button type="button" className="umma-web-btn" onClick={() => setDashFilter('all')}>Todos</button>
                <button type="button" className="umma-web-btn" onClick={() => setDashFilter('free')}>Gratis</button>
                <button type="button" className="umma-web-btn" onClick={() => setDashFilter('paid')}>De pago</button>
                <button type="button" className="umma-web-btn danger" onClick={handleResetTokens}>Restablecer tokens</button>
                <button type="button" className="umma-web-btn" onClick={() => setDashOpen(false)}>Cerrar</button>
              </div>
            </div>
            <div style={{ fontSize: 12 }}>
              Disponibles: <strong>{100 - usedPct}%</strong> ({(quota?.tokensUsed || 0).toLocaleString()} / {(quota?.tokensBudget || 250000).toLocaleString()} tokens usados)
              <div className="umma-bar-track" style={{ marginTop: 4 }}><div className="umma-bar-fill" style={{ width: `${100 - usedPct}%` }} /></div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: 8 }}>
              {['planificador', 'ejecutor', 'critico'].map((rk) => {
                const rr = quota?.byRole?.[rk] || { tokensIn: 0, tokensOut: 0, calls: 0 };
                return (
                  <div key={rk} className="umma-web-card">
                    <strong>Agente {rk}</strong>
                    <div style={{ fontSize: 11, opacity: 0.8 }}>{rr.calls || 0} turnos · {(Number(rr.tokensIn || 0) + Number(rr.tokensOut || 0)).toLocaleString()} tokens</div>
                  </div>
                );
              })}
            </div>
            {filteredModels.map((m) => (
              <div
                key={`${m.provider}|${m.id}`}
                className="umma-web-card"
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                onClick={() => { setSelectedModel(`${m.provider}|${m.id}`); setDashOpen(false); }}
              >
                <div><strong>{m.id}</strong> <span style={{ fontSize: 11, opacity: 0.75 }}>({m.providerLabel})</span></div>
                <span style={{ fontSize: 11 }}>{m.tierLabel}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {vaultOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', zIndex: 95, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="umma-web-card" style={{ width: 'min(480px, 94vw)', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ color: 'var(--gold-hi)' }}>Boveda cifrada AES-256-GCM</strong>
              <button type="button" className="umma-web-btn" onClick={() => setVaultOpen(false)}>Cerrar</button>
            </div>
            <select className="umma-web-btn" value={vaultProv} onChange={(e) => setVaultProv(e.target.value)}>
              <option value="google">Google (Gemini)</option>
              <option value="openrouter">OpenRouter</option>
              <option value="openai">OpenAI</option>
              <option value="anthropic">Anthropic</option>
            </select>
            <input type="password" className="umma-web-btn" value={vaultKey} onChange={(e) => setVaultKey(e.target.value)} placeholder="Pega tu API Key (se cifra en el servidor)" />
            <button type="button" className="umma-web-btn primary" onClick={handleSaveVault}>Guardar en boveda</button>
            {vaultMsg && <div style={{ fontSize: 12 }}>{vaultMsg}</div>}
            <div style={{ fontSize: 11, opacity: 0.8 }}>
              Credenciales guardadas: {vaultSecrets.map((s) => `${s.provider} (${s.maskedLast4})`).join(', ') || 'ninguna'}
            </div>
          </div>
        </div>
      )}

      {projModalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', zIndex: 95, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="umma-web-card" style={{ width: 'min(500px, 94vw)', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <strong style={{ color: 'var(--gold-hi)' }}>{projForm.id ? 'Editar proyecto' : 'Nuevo proyecto (configuracion avanzada)'}</strong>
            <input className="umma-web-btn" value={projForm.name} onChange={(e) => setProjForm({ ...projForm, name: e.target.value })} placeholder="Nombre del proyecto" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <select className="umma-web-btn" value={projForm.software} onChange={(e) => setProjForm({ ...projForm, software: e.target.value })}>
                <option value="UMMA CORE">UMMA CORE</option>
                <option value="Fusion 360">Fusion 360</option>
                <option value="Blender 4.2">Blender 4.2</option>
              </select>
              <select className="umma-web-btn" value={projForm.units} onChange={(e) => setProjForm({ ...projForm, units: e.target.value })}>
                <option value="mm">mm</option>
                <option value="cm">cm</option>
                <option value="m">m</option>
              </select>
            </div>
            <textarea className="umma-web-btn" rows={3} value={projForm.notes} onChange={(e) => setProjForm({ ...projForm, notes: e.target.value })} placeholder="Criterios arquitectonicos del proyecto..." />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button type="button" className="umma-web-btn" onClick={() => setProjModalOpen(false)}>Cancelar</button>
              <button type="button" className="umma-web-btn primary" onClick={handleSaveProject}>Guardar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
