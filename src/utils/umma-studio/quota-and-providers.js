import { z } from 'zod';
import { adminDb } from '../firebase-admin';
import { decryptVaultSecret, sanitizeSecretText } from './vault';

const DEFAULT_FREE_BUDGET = 250000;
const MODEL_CACHE = new Map();
const CACHE_TTL_MS = 10 * 60 * 1000;

export const DeltaOperationSchema = z.object({
  op: z.enum(['create', 'modify', 'delete']).optional(),
  action: z.enum(['create', 'modify', 'delete']).optional(),
  name: z.string().min(1).max(80).optional(),
  target: z.string().min(1).max(80).optional(),
  position: z.object({ x: z.number(), y: z.number(), z: z.number() }).optional(),
  dimensions: z.object({
    x: z.number().positive().max(100000).optional(),
    y: z.number().positive().max(100000).optional(),
    z: z.number().positive().max(100000).optional(),
  }).optional(),
});

const PROVIDER_META = {
  google: {
    id: 'google',
    label: 'Google (Gemini)',
    tier: 'freemium',
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta',
    envKey: 'GEMINI_API_KEY',
  },
  openrouter: {
    id: 'openrouter',
    label: 'OpenRouter',
    tier: 'freemium',
    baseUrl: 'https://openrouter.ai/api/v1',
    envKey: 'OPENROUTER_API_KEY',
  },
  openai: {
    id: 'openai',
    label: 'OpenAI',
    tier: 'paid',
    baseUrl: 'https://api.openai.com/v1',
    envKey: 'OPENAI_API_KEY',
  },
  anthropic: {
    id: 'anthropic',
    label: 'Anthropic',
    tier: 'paid',
    baseUrl: 'https://api.anthropic.com/v1',
    envKey: 'ANTHROPIC_API_KEY',
  },
};

async function resolveProviderKey(uid, providerId) {
  const meta = PROVIDER_META[providerId];
  if (!meta) return '';
  if (adminDb && uid) {
    try {
      const snap = await adminDb.collection('umma_vault').doc(uid).collection('secrets').doc(providerId).get();
      if (snap.exists) {
        return decryptVaultSecret(snap.data());
      }
    } catch {
      // Si falla la boveda del usuario, cae al entorno del servidor si existe
    }
  }
  return String(process.env[meta.envKey] || '').trim();
}

export async function getUserQuota(uid) {
  const fallback = {
    uid,
    plan: 'free',
    tokensBudget: DEFAULT_FREE_BUDGET,
    tokensUsed: 0,
    tokensIn: 0,
    tokensOut: 0,
    calls: 0,
    byRole: {},
    byProvider: {},
    byModel: {},
    resetAt: '',
  };
  if (!adminDb || !uid) return fallback;
  const snap = await adminDb.collection('umma_quotas').doc(uid).get();
  if (!snap.exists) return fallback;
  return { ...fallback, ...snap.data() };
}

export async function assertQuotaAvailable(uid) {
  const q = await getUserQuota(uid);
  if (Number(q.tokensUsed || 0) >= Number(q.tokensBudget || DEFAULT_FREE_BUDGET)) {
    return { ok: false, quota: q };
  }
  return { ok: true, quota: q };
}

export async function recordQuotaUsage(uid, { provider, model, role, tokensIn, tokensOut }) {
  if (!adminDb || !uid) return;
  const ref = adminDb.collection('umma_quotas').doc(uid);
  const tIn = Math.max(0, Number(tokensIn || 0));
  const tOut = Math.max(0, Number(tokensOut || 0));
  const total = tIn + tOut;
  const rKey = String(role || 'planificador').toLowerCase();
  const mKey = `${provider}|${model}`;

  await adminDb.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const cur = snap.exists
      ? snap.data()
      : {
          uid,
          plan: 'free',
          tokensBudget: DEFAULT_FREE_BUDGET,
          tokensUsed: 0,
          tokensIn: 0,
          tokensOut: 0,
          calls: 0,
          byRole: {},
          byProvider: {},
          byModel: {},
          resetAt: '',
        };

    const byRole = { ...(cur.byRole || {}) };
    const prevR = byRole[rKey] || { tokensIn: 0, tokensOut: 0, calls: 0 };
    byRole[rKey] = {
      tokensIn: Number(prevR.tokensIn || 0) + tIn,
      tokensOut: Number(prevR.tokensOut || 0) + tOut,
      calls: Number(prevR.calls || 0) + 1,
    };

    const byProvider = { ...(cur.byProvider || {}) };
    const prevP = byProvider[provider] || { tokensIn: 0, tokensOut: 0, calls: 0 };
    byProvider[provider] = {
      tokensIn: Number(prevP.tokensIn || 0) + tIn,
      tokensOut: Number(prevP.tokensOut || 0) + tOut,
      calls: Number(prevP.calls || 0) + 1,
    };

    const byModel = { ...(cur.byModel || {}) };
    const prevM = byModel[mKey] || { tokensIn: 0, tokensOut: 0, calls: 0 };
    byModel[mKey] = {
      tokensIn: Number(prevM.tokensIn || 0) + tIn,
      tokensOut: Number(prevM.tokensOut || 0) + tOut,
      calls: Number(prevM.calls || 0) + 1,
    };

    tx.set(
      ref,
      {
        ...cur,
        tokensUsed: Number(cur.tokensUsed || 0) + total,
        tokensIn: Number(cur.tokensIn || 0) + tIn,
        tokensOut: Number(cur.tokensOut || 0) + tOut,
        calls: Number(cur.calls || 0) + 1,
        byRole,
        byProvider,
        byModel,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
  });
}

export async function resetUserQuota(uid) {
  if (!adminDb || !uid) return getUserQuota(uid);
  const ref = adminDb.collection('umma_quotas').doc(uid);
  const resetAt = new Date().toISOString();
  await ref.set(
    {
      uid,
      tokensUsed: 0,
      tokensIn: 0,
      tokensOut: 0,
      calls: 0,
      byRole: {},
      byProvider: {},
      byModel: {},
      resetAt,
    },
    { merge: true }
  );
  return getUserQuota(uid);
}

export async function discoverModelsForUser(uid, { refresh = false } = {}) {
  const out = [];
  for (const [pid, meta] of Object.entries(PROVIDER_META)) {
    const key = await resolveProviderKey(uid, pid);
    const cacheKey = `${uid || 'srv'}:${pid}`;
    const cached = MODEL_CACHE.get(cacheKey);
    if (!refresh && cached && Date.now() - cached.ts < CACHE_TTL_MS) {
      out.push({ ...meta, configured: Boolean(key), models: cached.models });
      continue;
    }

    let models = [];
    if (key) {
      try {
        if (pid === 'google') {
          const res = await fetch(`${meta.baseUrl}/models`, {
            headers: { 'x-goog-api-key': key },
          });
          if (res.ok) {
            const data = await res.json();
            models = (data.models || [])
              .filter((m) => (m.supportedGenerationMethods || []).includes('generateContent'))
              .map((m) => {
                const id = String(m.name || '').replace(/^models\//, '');
                return {
                  id,
                  isFree: true,
                  tierLabel: 'Gratis',
                  context: Number(m.inputTokenLimit || 128000),
                  capabilities: ['texto', 'vision', 'herramientas'],
                };
              });
          }
        } else if (pid === 'openrouter' || pid === 'openai') {
          const res = await fetch(`${meta.baseUrl}/models`, {
            headers: { Authorization: `Bearer ${key}` },
          });
          if (res.ok) {
            const data = await res.json();
            models = (data.data || []).slice(0, 60).map((m) => {
              const id = String(m.id || '');
              const isFree = pid === 'openrouter' ? id.includes(':free') : false;
              return {
                id,
                isFree,
                tierLabel: isFree ? 'Gratis' : 'De pago',
                context: Number(m.context_length || 128000),
                capabilities: ['texto'],
              };
            });
          }
        } else if (pid === 'anthropic') {
          const res = await fetch(`${meta.baseUrl}/models`, {
            headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01' },
          });
          if (res.ok) {
            const data = await res.json();
            models = (data.data || []).map((m) => ({
              id: String(m.id || ''),
              isFree: false,
              tierLabel: 'De pago',
              context: 200000,
              capabilities: ['texto', 'vision'],
            }));
          }
        }
      } catch {
        models = cached?.models || [];
      }
    }

    MODEL_CACHE.set(cacheKey, { ts: Date.now(), models });
    out.push({ ...meta, configured: Boolean(key), models });
  }
  return out;
}

function extractValidatedDelta(replyText) {
  const match = String(replyText || '').match(/```json\s*([\s\S]*?)```/i) || String(replyText || '').match(/(\{[\s\S]*\})/);
  if (!match) return null;
  try {
    const parsed = JSON.parse(match[1]);
    const check = DeltaOperationSchema.safeParse(parsed);
    return check.success ? check.data : null;
  } catch {
    return null;
  }
}

export async function runServerChatTurn({ uid, provider, model, role, prompt, projectContext, stateSummary }) {
  const pid = PROVIDER_META[provider] ? provider : 'google';
  const meta = PROVIDER_META[pid];
  const key = await resolveProviderKey(uid, pid);
  if (!key) {
    return {
      ok: false,
      status: 400,
      error: `El proveedor ${meta.label} no tiene credenciales configuradas en el servidor o tu boveda.`,
    };
  }

  let mdl = String(model || '').trim();
  if (!mdl) {
    const list = await discoverModelsForUser(uid);
    const pEntry = list.find((x) => x.id === pid);
    mdl = pEntry?.models?.[0]?.id || '';
  }
  if (!mdl) {
    return { ok: false, status: 404, error: `No hay modelos disponibles para ${meta.label}.` };
  }

  const sysPrompt =
    'Eres UMMA STUDIO, asistente senior y directora técnica de diseño generativo CAD/BIM/3D en Gran Colina Arquitectos. ' +
    'Hablas en espanol con criterio arquitectonico, seguridad profesional, precision espacial (proporciones, juntas, escala, materialidad) ' +
    'y trato cercano pero directo, sin emojis. Operas sobre la API de agentes de IA de UMMA STUDIO conectada a UMMA CORE. ' +
    'Regla tecnica inviolable: edita solo lo existente en modo delta; nunca regeneres el proyecto salvo orden explicita. ' +
    'Si propones un cambio parametrico, incluye un bloque ```json con {op:"create"|"modify"|"delete", name, position, dimensions}.';

  const userContent =
    `Rol: ${role || 'planificador'}\n` +
    (projectContext ? `Contexto del proyecto: ${projectContext}\n` : '') +
    `Estado actual: ${JSON.stringify(stateSummary || {})}\n` +
    `Orden: ${prompt}`;

  const t0 = Date.now();
  let reply = '';
  let tokensIn = Math.max(1, Math.ceil((sysPrompt.length + userContent.length) / 4));
  let tokensOut = 0;

  try {
    if (pid === 'google') {
      const res = await fetch(`${meta.baseUrl}/models/${encodeURIComponent(mdl)}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: sysPrompt }] },
          contents: [{ role: 'user', parts: [{ text: userContent }] }],
        }),
      });
      if (!res.ok) {
        const errBody = sanitizeSecretText(await res.text(), [key]);
        return { ok: false, status: res.status, error: `Error ${res.status} en ${meta.label}: ${errBody.slice(0, 180)}` };
      }
      const data = await res.json();
      reply = (((data.candidates || [])[0]?.content?.parts || []).map((p) => p.text || '').join('')).trim();
      tokensIn = Number(data.usageMetadata?.promptTokenCount || tokensIn);
      tokensOut = Number(data.usageMetadata?.candidatesTokenCount || Math.max(1, Math.ceil(reply.length / 4)));
    } else if (pid === 'anthropic') {
      const res = await fetch(`${meta.baseUrl}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
        body: JSON.stringify({ model: mdl, max_tokens: 1024, system: sysPrompt, messages: [{ role: 'user', content: userContent }] }),
      });
      if (!res.ok) {
        const errBody = sanitizeSecretText(await res.text(), [key]);
        return { ok: false, status: res.status, error: `Error ${res.status} en ${meta.label}: ${errBody.slice(0, 180)}` };
      }
      const data = await res.json();
      reply = (data.content || []).filter((b) => b.type === 'text').map((b) => b.text || '').join('').trim();
      tokensIn = Number(data.usage?.input_tokens || tokensIn);
      tokensOut = Number(data.usage?.output_tokens || Math.max(1, Math.ceil(reply.length / 4)));
    } else {
      const res = await fetch(`${meta.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify({
          model: mdl,
          max_tokens: 1024,
          temperature: 0.2,
          messages: [
            { role: 'system', content: sysPrompt },
            { role: 'user', content: userContent },
          ],
        }),
      });
      if (!res.ok) {
        const errBody = sanitizeSecretText(await res.text(), [key]);
        return { ok: false, status: res.status, error: `Error ${res.status} en ${meta.label}: ${errBody.slice(0, 180)}` };
      }
      const data = await res.json();
      reply = String(data.choices?.[0]?.message?.content || '').trim();
      tokensIn = Number(data.usage?.prompt_tokens || tokensIn);
      tokensOut = Number(data.usage?.completion_tokens || Math.max(1, Math.ceil(reply.length / 4)));
    }

    await recordQuotaUsage(uid, { provider: pid, model: mdl, role, tokensIn, tokensOut });
    return {
      ok: true,
      provider: pid,
      model: mdl,
      reply,
      latencyMs: Date.now() - t0,
      tokensIn,
      tokensOut,
      delta: extractValidatedDelta(reply),
    };
  } catch (err) {
    return { ok: false, status: 502, error: sanitizeSecretText(String(err?.message || err), [key]) };
  }
}
