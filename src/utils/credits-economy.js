// Economía de Créditos GCA ("Colinas / CLN")
// Libro mayor auditable (credit_ledger), billeteras (credit_wallets) y configuración en M16 (operational_data/gca_economy_config).
import crypto from 'node:crypto';
import { adminDb, isFirebaseAdminReady } from './firebase-admin';

export const ECONOMY_CONFIG_DOC = 'gca_economy_config';

export const DEFAULT_ECONOMY_CONFIG = {
  unitName: 'Colina',
  unitSymbol: 'CLN',
  copPerCredit: 100, // 1 CLN = COP 100 (configurable en M16)
  packages: [
    { sku: 'GCA-UMMA-CRD-100', name: 'Paquete Inicio', cln: 100, bonusPct: 0, totalCln: 100 },
    { sku: 'GCA-UMMA-CRD-500', name: 'Paquete Estudio', cln: 500, bonusPct: 10, totalCln: 550 },
    { sku: 'GCA-UMMA-CRD-2000', name: 'Paquete Equipo', cln: 2000, bonusPct: 20, totalCln: 2400 },
  ],
  modelRatesClnPer1kTokens: {
    google: 0.5,
    openrouter: 1.0,
    openai: 2.5,
    anthropic: 3.0,
    local: 0,
  },
  antiAbuse: {
    dailyConsumeCapCln: 5000,
    welcomeBonusCln: 50,
    purchasedExpiryDays: 365,
    bonusExpiryDays: 90,
    maxCheckoutDiscountPct: 30,
  },
  updatedAt: null,
  updatedBy: null,
};

export async function getEconomyConfig() {
  if (!isFirebaseAdminReady()) return DEFAULT_ECONOMY_CONFIG;
  try {
    const snap = await adminDb.collection('operational_data').doc(ECONOMY_CONFIG_DOC).get();
    if (!snap.exists) return DEFAULT_ECONOMY_CONFIG;
    const data = snap.data() || {};
    return {
      ...DEFAULT_ECONOMY_CONFIG,
      ...data,
      modelRatesClnPer1kTokens: {
        ...DEFAULT_ECONOMY_CONFIG.modelRatesClnPer1kTokens,
        ...(data.modelRatesClnPer1kTokens || {}),
      },
      antiAbuse: {
        ...DEFAULT_ECONOMY_CONFIG.antiAbuse,
        ...(data.antiAbuse || {}),
      },
      packages: Array.isArray(data.packages) && data.packages.length > 0 ? data.packages : DEFAULT_ECONOMY_CONFIG.packages,
    };
  } catch {
    return DEFAULT_ECONOMY_CONFIG;
  }
}

export async function saveEconomyConfig(partial, actorEmail = 'admin') {
  if (!isFirebaseAdminReady()) throw new Error('Firebase Admin no disponible');
  const current = await getEconomyConfig();
  const next = {
    ...current,
    ...partial,
    copPerCredit: Math.max(1, Number(partial?.copPerCredit ?? current.copPerCredit) || 100),
    modelRatesClnPer1kTokens: {
      ...current.modelRatesClnPer1kTokens,
      ...(partial?.modelRatesClnPer1kTokens || {}),
    },
    antiAbuse: {
      ...current.antiAbuse,
      ...(partial?.antiAbuse || {}),
    },
    updatedAt: new Date().toISOString(),
    updatedBy: String(actorEmail || 'admin'),
  };
  await adminDb.collection('operational_data').doc(ECONOMY_CONFIG_DOC).set(next, { merge: true });
  return next;
}

function safeRefDocId(refId) {
  return crypto.createHash('sha256').update(String(refId || '')).digest('hex');
}

export function estimateChatCostCln(provider, tokensIn = 0, tokensOut = 0, config = DEFAULT_ECONOMY_CONFIG) {
  const p = String(provider || 'google').toLowerCase();
  const rate = Number(config?.modelRatesClnPer1kTokens?.[p] ?? 1.0);
  if (rate <= 0) return 0;
  const totalTokens = Math.max(0, Number(tokensIn || 0) + Number(tokensOut || 0));
  return Math.max(0.01, Math.round((totalTokens / 1000) * rate * 100) / 100);
}

export async function getWalletSummary(uid) {
  if (!isFirebaseAdminReady() || !uid) {
    return { uid, balanceCln: 0, totalEarnedCln: 0, totalSpentCln: 0, dailySpentCln: 0, ledger: [] };
  }
  const walletSnap = await adminDb.collection('credit_wallets').doc(uid).get();
  const wallet = walletSnap.exists ? walletSnap.data() || {} : {};
  const today = new Date().toISOString().slice(0, 10);
  const dailySpentCln = wallet.dailySpentDate === today ? Number(wallet.dailySpentCln || 0) : 0;

  let ledger = [];
  try {
    const qSnap = await adminDb.collection('credit_ledger').orderBy('ts', 'DESCENDING').limit(40).get();
    ledger = (qSnap.docs || [])
      .map((d) => ({ id: d.id, ...(d.data ? d.data() : d) }))
      .filter((row) => row.uid === uid)
      .slice(0, 20);
  } catch {
    ledger = [];
  }

  return {
    uid,
    balanceCln: Number(wallet.balanceCln || 0),
    totalEarnedCln: Number(wallet.totalEarnedCln || 0),
    totalSpentCln: Number(wallet.totalSpentCln || 0),
    dailySpentCln,
    updatedAt: wallet.updatedAt || null,
    ledger,
  };
}

export async function grantCredits({ uid, amountCln, tipo = 'grant_admin', refId, reason = '', expiresInDays = 365, actorEmail = 'system' }) {
  if (!isFirebaseAdminReady()) throw new Error('Firebase Admin no disponible');
  const amt = Math.round(Number(amountCln || 0) * 100) / 100;
  if (!uid || !Number.isFinite(amt) || amt <= 0) {
    return { ok: false, status: 400, error: 'Monto o usuario inválido.' };
  }
  const cleanRef = String(refId || '').trim();
  if (!cleanRef) {
    return { ok: false, status: 400, error: 'refId requerido para idempotencia.' };
  }

  const idemId = safeRefDocId(`grant:${cleanRef}`);
  const idemSnap = await adminDb.collection('credit_idempotency').doc(idemId).get();
  if (idemSnap.exists) {
    return { ok: true, deduplicated: true, ...(idemSnap.data() || {}) };
  }

  const walletRef = adminDb.collection('credit_wallets').doc(uid);
  const walletSnap = await walletRef.get();
  const wallet = walletSnap.exists ? walletSnap.data() || {} : {};
  const prevBalance = Number(wallet.balanceCln || 0);
  const saldoPost = Math.round((prevBalance + amt) * 100) / 100;
  const now = new Date().toISOString();
  const expiresAt = expiresInDays > 0 ? new Date(Date.now() + expiresInDays * 86400_000).toISOString() : null;

  await walletRef.set(
    {
      uid,
      balanceCln: saldoPost,
      totalEarnedCln: Math.round((Number(wallet.totalEarnedCln || 0) + amt) * 100) / 100,
      updatedAt: now,
    },
    { merge: true }
  );

  const ledgerEntry = {
    uid,
    delta: amt,
    tipo: String(tipo || 'grant_admin'),
    refId: cleanRef,
    reason: String(reason || '').slice(0, 240),
    saldoPost,
    expiresAt,
    actor: String(actorEmail || 'system'),
    ts: now,
  };
  await adminDb.collection('credit_ledger').add(ledgerEntry);
  await adminDb.collection('credit_idempotency').doc(idemId).set({ uid, delta: amt, saldoPost, refId: cleanRef, ts: now });

  return { ok: true, deduplicated: false, balanceCln: saldoPost, entry: ledgerEntry };
}

export async function consumeCredits({ uid, amountCln, tipo = 'ai_usage', refId, reason = '', provider = 'google' }) {
  if (!isFirebaseAdminReady()) throw new Error('Firebase Admin no disponible');
  const amt = Math.round(Number(amountCln || 0) * 100) / 100;
  if (!uid || !Number.isFinite(amt) || amt <= 0) {
    return { ok: false, status: 400, error: 'Monto o usuario inválido.' };
  }
  const cleanRef = String(refId || '').trim();
  if (!cleanRef) {
    return { ok: false, status: 400, error: 'refId requerido para idempotencia.' };
  }

  const idemId = safeRefDocId(`consume:${cleanRef}`);
  const idemSnap = await adminDb.collection('credit_idempotency').doc(idemId).get();
  if (idemSnap.exists) {
    return { ok: true, deduplicated: true, ...(idemSnap.data() || {}) };
  }

  const config = await getEconomyConfig();
  const cap = Number(config?.antiAbuse?.dailyConsumeCapCln || 5000);
  const walletRef = adminDb.collection('credit_wallets').doc(uid);
  const walletSnap = await walletRef.get();
  const wallet = walletSnap.exists ? walletSnap.data() || {} : {};
  const prevBalance = Number(wallet.balanceCln || 0);
  const today = new Date().toISOString().slice(0, 10);
  const todaySpent = wallet.dailySpentDate === today ? Number(wallet.dailySpentCln || 0) : 0;

  if (todaySpent + amt > cap) {
    return { ok: false, status: 429, error: `Límite diario de consumo (${cap} CLN) alcanzado.` };
  }
  if (prevBalance < amt) {
    return { ok: false, status: 402, error: 'Saldo insuficiente de Colinas (CLN).' };
  }

  const saldoPost = Math.round((prevBalance - amt) * 100) / 100;
  const now = new Date().toISOString();

  await walletRef.set(
    {
      uid,
      balanceCln: saldoPost,
      totalSpentCln: Math.round((Number(wallet.totalSpentCln || 0) + amt) * 100) / 100,
      dailySpentDate: today,
      dailySpentCln: Math.round((todaySpent + amt) * 100) / 100,
      updatedAt: now,
    },
    { merge: true }
  );

  const ledgerEntry = {
    uid,
    delta: -amt,
    tipo: String(tipo || 'ai_usage'),
    provider: String(provider || 'google'),
    refId: cleanRef,
    reason: String(reason || '').slice(0, 240),
    saldoPost,
    ts: now,
  };
  await adminDb.collection('credit_ledger').add(ledgerEntry);
  await adminDb.collection('credit_idempotency').doc(idemId).set({ uid, delta: -amt, saldoPost, refId: cleanRef, ts: now });

  return { ok: true, deduplicated: false, balanceCln: saldoPost, entry: ledgerEntry };
}
