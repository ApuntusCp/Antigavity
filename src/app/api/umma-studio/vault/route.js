import { NextResponse } from 'next/server';
import { z } from 'zod';
import { adminAuth, adminDb } from '../../../../utils/firebase-admin';
import { recordUmmaAudit, requireUmmaUser } from '../../../../utils/umma-studio/auth-guard';
import { encryptVaultSecret } from '../../../../utils/umma-studio/vault';

const SaveSecretSchema = z.object({
  provider: z.enum(['google', 'openrouter', 'openai', 'anthropic']),
  apiKey: z.string().trim().min(8).max(300),
});

export async function GET(request) {
  const auth = await requireUmmaUser(request, { limit: 30, windowMs: 60_000 });
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error, code: auth.code }, { status: auth.status });
  }
  if (!adminDb) return NextResponse.json({ ok: true, secrets: [] });
  const snap = await adminDb.collection('umma_vault').doc(auth.uid).collection('secrets').get();
  // Nunca devuelve ciphertext ni wrappedDek; solo metadatos seguros
  const secrets = snap.docs.map((d) => ({
    provider: d.id,
    configured: true,
    maskedLast4: d.data()?.maskedLast4 || '****',
    updatedAt: d.data()?.updatedAt || '',
  }));
  return NextResponse.json({ ok: true, secrets });
}

export async function POST(request) {
  const auth = await requireUmmaUser(request, { limit: 15, windowMs: 60_000 });
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error, code: auth.code }, { status: auth.status });
  }
  const body = await request.json().catch(() => null);
  const parsed = SaveSecretSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Proveedor o clave invalida.' }, { status: 400 });
  }
  if (!adminDb) return NextResponse.json({ ok: false, error: 'DB no disponible.' }, { status: 503 });
  try {
    const encrypted = encryptVaultSecret(parsed.data.apiKey);
    await adminDb
      .collection('umma_vault')
      .doc(auth.uid)
      .collection('secrets')
      .doc(parsed.data.provider)
      .set(encrypted);
    await recordUmmaAudit({ uid: auth.uid, action: 'vault_save', status: 200, detail: parsed.data.provider, ip: auth.ip });
    return NextResponse.json({
      ok: true,
      provider: parsed.data.provider,
      maskedLast4: encrypted.maskedLast4,
    });
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err?.message || 'Error al cifrar credencial.') }, { status: 500 });
  }
}

export async function DELETE(request) {
  const auth = await requireUmmaUser(request, { limit: 10, windowMs: 60_000, requireVerified: false });
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error, code: auth.code }, { status: auth.status });
  }
  const { searchParams } = new URL(request.url);
  const scope = searchParams.get('scope') || 'secret';
  const provider = String(searchParams.get('provider') || '').trim();

  if (!adminDb) return NextResponse.json({ ok: false, error: 'DB no disponible.' }, { status: 503 });

  if (scope === 'account') {
    const [secSnap, projSnap] = await Promise.all([
      adminDb.collection('umma_vault').doc(auth.uid).collection('secrets').get(),
      adminDb.collection('umma_projects').doc(auth.uid).collection('items').get(),
    ]);
    await Promise.all([
      ...secSnap.docs.map((d) => d.ref.delete()),
      ...projSnap.docs.map((d) => d.ref.delete()),
      adminDb.collection('umma_quotas').doc(auth.uid).delete(),
    ]);
    await recordUmmaAudit({ uid: auth.uid, action: 'account_purge', status: 200, ip: auth.ip });
    if (adminAuth) {
      await adminAuth.deleteUser(auth.uid).catch(() => {});
    }
    return NextResponse.json({ ok: true, purged: true });
  }

  if (!provider) {
    return NextResponse.json({ ok: false, error: 'Proveedor requerido.' }, { status: 400 });
  }
  await adminDb.collection('umma_vault').doc(auth.uid).collection('secrets').doc(provider).delete();
  await recordUmmaAudit({ uid: auth.uid, action: 'vault_delete', status: 200, detail: provider, ip: auth.ip });
  return NextResponse.json({ ok: true, deletedProvider: provider });
}
