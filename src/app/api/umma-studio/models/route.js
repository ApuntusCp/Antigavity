import { NextResponse } from 'next/server';
import { requireUmmaUser } from '../../../../utils/umma-studio/auth-guard';
import { discoverModelsForUser, getUserQuota } from '../../../../utils/umma-studio/quota-and-providers';

export async function GET(request) {
  const auth = await requireUmmaUser(request, { limit: 40, windowMs: 60_000 });
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error, code: auth.code }, { status: auth.status });
  }
  const { searchParams } = new URL(request.url);
  const refresh = searchParams.get('refresh') === '1';
  const [providers, quota] = await Promise.all([
    discoverModelsForUser(auth.uid, { refresh }),
    getUserQuota(auth.uid),
  ]);
  return NextResponse.json({ ok: true, providers, quota });
}
