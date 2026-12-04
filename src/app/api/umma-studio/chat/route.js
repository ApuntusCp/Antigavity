import { NextResponse } from 'next/server';
import { z } from 'zod';
import { recordUmmaAudit, requireUmmaUser } from '../../../../utils/umma-studio/auth-guard';
import { assertQuotaAvailable, runServerChatTurn } from '../../../../utils/umma-studio/quota-and-providers';

const ChatPayloadSchema = z.object({
  prompt: z.string().trim().min(1, 'Escribe una orden.').max(6000),
  provider: z.enum(['google', 'openrouter', 'openai', 'anthropic']).default('google'),
  model: z.string().trim().max(160).optional().default(''),
  role: z.enum(['planificador', 'ejecutor', 'critico']).optional().default('planificador'),
  projectContext: z.string().max(2000).optional().default(''),
  stateSummary: z.record(z.string(), z.any()).optional().default({}),
});

export async function POST(request) {
  const auth = await requireUmmaUser(request, { limit: 25, windowMs: 60_000 });
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error, code: auth.code }, { status: auth.status });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON invalido.' }, { status: 400 });
  }

  const parsed = ChatPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Datos invalidos en la solicitud.' }, { status: 400 });
  }

  const quotaCheck = await assertQuotaAvailable(auth.uid);
  if (!quotaCheck.ok) {
    await recordUmmaAudit({ uid: auth.uid, action: 'chat_quota_exceeded', status: 402, ip: auth.ip });
    return NextResponse.json(
      { ok: false, error: 'Has alcanzado el limite de tokens de tu plan actual.' },
      { status: 402 }
    );
  }

  const result = await runServerChatTurn({ uid: auth.uid, ...parsed.data });
  await recordUmmaAudit({
    uid: auth.uid,
    action: 'chat_turn',
    status: result.ok ? 200 : (result.status || 500),
    detail: `${parsed.data.provider}:${parsed.data.role}`,
    ip: auth.ip,
  });

  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: result.status || 500 });
  }
  return NextResponse.json(result);
}
