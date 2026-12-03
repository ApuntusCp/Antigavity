import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { invalidateCMSCache } from '@/utils/firebase';
import { requireAdmin } from '@/utils/cms-admin-helpers';

export async function POST(request) {
  const gate = await requireAdmin(request, { permission: 'purge' });
  if (gate.error) return gate.error;

  try {
    invalidateCMSCache();
    revalidateTag('cms-all');
    for (const p of ['home', 'global', 'umma_arquitecta', 'negocios']) {
      revalidateTag(`cms-${p}`);
    }
    revalidatePath('/', 'layout');
    revalidatePath('/');
    revalidatePath('/Umma_Arquitecta');
    revalidatePath('/negocios');
    revalidatePath('/shop');

    return NextResponse.json({
      ok: true,
      purgedAt: new Date().toISOString(),
      message: 'Caché de servidor e ISR purgados correctamente.',
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Error purgando caché.' },
      { status: 500 }
    );
  }
}
