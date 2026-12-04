import { NextResponse } from 'next/server';
import { z } from 'zod';
import { recordUmmaAudit, requireUmmaUser } from '../../../../utils/umma-studio/auth-guard';
import { consumeCredits } from '../../../../utils/credits-economy';

const ConsumeSchema = z.object({
  amountCln: z.number().positive().max(10_000),
  tipo: z.enum(['ai_usage', 'tool_unlock', 'product_redeem']).default('ai_usage'),
  refId: z.string().trim().min(3).max(160),
  reason: z.string().trim().max(240).optional().default(''),
  provider: z.string().trim().max(40).optional().default('google'),
});

export async function POST(request) {
  const auth = await requireUmmaUser(request, { limit: 30, windowMs: 60_000 });
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error, code: auth.code }, { status: auth.status });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON inválido.' }, { status: 400 });
  }

  const parsed = ConsumeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Parámetros inválidos para consumo de créditos.' }, { status: 400 });
  }

  const res = await consumeCredits({ uid: auth.uid, ...parsed.data });
  await recordUmmaAudit({
    uid: auth.uid,
    action: 'credits_consume',
    status: res.ok ? 200 : (res.status || 400),
    detail: `${parsed.data.tipo}:${parsed.data.amountCln}CLN`,
    ip: auth.ip,
  });

  if (!res.ok) {
    return NextResponse.json({ ok: false, error: res.error }, { status: res.status || 400 });
  }
  return NextResponse.json(res);
}
