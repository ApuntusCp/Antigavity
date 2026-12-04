import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireAdmin, recordServerAuditEvent } from '@/utils/cms-admin-helpers';
import { grantCredits } from '@/utils/credits-economy';

const GrantSchema = z.object({
  uid: z.string().trim().min(3).max(128),
  amountCln: z.number().positive().max(100_000),
  tipo: z.enum(['grant_admin', 'purchase_package', 'subscription_bonus', 'club_convert', 'welcome_bonus']).default('grant_admin'),
  refId: z.string().trim().min(3).max(160),
  reason: z.string().trim().max(240).optional().default('Acreditación administrativa GCA'),
  expiresInDays: z.number().int().min(0).max(3650).optional().default(365),
});

export async function POST(request) {
  const admin = await requireAdmin(request);
  if (!admin.ok) {
    return NextResponse.json({ ok: false, error: admin.error || 'No autorizado.' }, { status: admin.status || 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON inválido.' }, { status: 400 });
  }

  const parsed = GrantSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Datos inválidos para acreditar créditos.' }, { status: 400 });
  }

  const res = await grantCredits({ ...parsed.data, actorEmail: admin.email || 'admin' });
  await recordServerAuditEvent({
    action: 'credits_grant',
    actorEmail: admin.email || 'admin',
    detail: `${parsed.data.uid} +${parsed.data.amountCln} CLN (${parsed.data.refId})`,
  }).catch(() => {});

  if (!res.ok) {
    return NextResponse.json({ ok: false, error: res.error }, { status: res.status || 400 });
  }
  return NextResponse.json(res);
}
