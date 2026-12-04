import { NextResponse } from 'next/server';
import { recordUmmaAudit, requireUmmaUser } from '../../../../utils/umma-studio/auth-guard';
import { discoverModelsForUser, getUserQuota, resetUserQuota } from '../../../../utils/umma-studio/quota-and-providers';

export async function GET(request) {
  const auth = await requireUmmaUser(request, { limit: 40, windowMs: 60_000 });
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error, code: auth.code }, { status: auth.status });
  }
  const { searchParams } = new URL(request.url);
  const refresh = searchParams.get('refresh') === '1';
  const [quota, providers] = await Promise.all([
    getUserQuota(auth.uid),
    discoverModelsForUser(auth.uid, { refresh }),
  ]);
  return NextResponse.json({ ok: true, quota, providers });
}

export async function POST(request) {
  const auth = await requireUmmaUser(request, { limit: 15, windowMs: 60_000 });
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error, code: auth.code }, { status: auth.status });
  }
  const quota = await resetUserQuota(auth.uid);
  const providers = await discoverModelsForUser(auth.uid, { refresh: false });
  await recordUmmaAudit({ uid: auth.uid, action: 'tokens_reset', status: 200, ip: auth.ip });
  return NextResponse.json({ ok: true, quota, providers });
}
