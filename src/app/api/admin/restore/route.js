import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { invalidateCMSCache } from '@/utils/firebase';
import {
  requireAdmin,
  getCmsDocument,
  setCmsDocument,
  getPageVersion,
  savePageVersion,
} from '@/utils/cms-admin-helpers';

export async function POST(request) {
  const gate = await requireAdmin(request);
  if (gate.error) return gate.error;

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON inválido.' }, { status: 400 });
  }

  const pageId = String(body?.pageId || '').replace(/[^a-z0-9_]/gi, '');
  const versionId = String(body?.versionId || '').replace(/[^a-z0-9_-]/gi, '');

  if (!pageId || !versionId) {
    return NextResponse.json(
      { ok: false, error: 'Se requieren pageId y versionId.' },
      { status: 400 }
    );
  }

  try {
    const snapshot = await getPageVersion(pageId, versionId);
    if (!snapshot || !snapshot.data) {
      return NextResponse.json({ ok: false, error: 'Versión no encontrada.' }, { status: 404 });
    }

    const nowIso = new Date().toISOString();
    const savedBy = gate.auth.email || gate.auth.uid || 'admin';
    const docId = `${pageId}_production`;

    const current = await getCmsDocument(docId);
    if (current) {
      await savePageVersion(pageId, {
        data: current,
        savedBy,
        nowIso,
        summary: `Respaldo previo a restaurar ${versionId}`,
      });
    }

    const restoredData = {
      ...snapshot.data,
      status: 'published',
      publishedAt: nowIso,
      cmsVersion: (Number(current?.cmsVersion) || 1) + 1,
      restoredFromVersion: versionId,
    };

    await setCmsDocument(docId, restoredData);

    try {
      invalidateCMSCache();
      revalidatePath('/', 'layout');
      revalidatePath('/');
      revalidatePath('/Umma_Arquitecta');
      revalidatePath('/negocios');
      revalidatePath('/shop');
    } catch {
      // Ignorar fuera de runtime Next
    }

    return NextResponse.json({
      ok: true,
      pageId,
      restoredVersionId: versionId,
      cmsVersion: restoredData.cmsVersion,
      syncedAt: nowIso,
      message: `Versión ${versionId} restaurada y publicada.`,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Error al restaurar versión.' },
      { status: 500 }
    );
  }
}
