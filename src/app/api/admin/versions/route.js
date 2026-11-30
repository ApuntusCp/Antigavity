import { NextResponse } from 'next/server';
import { requireAdmin, listPageVersions } from '@/utils/cms-admin-helpers';

export async function GET(request) {
  const gate = await requireAdmin(request);
  if (gate.error) return gate.error;

  const { searchParams } = new URL(request.url);
  const pageId = (searchParams.get('pageId') || 'home').replace(/[^a-z0-9_]/gi, '');
  const limit = Math.min(30, Math.max(1, Number(searchParams.get('limit')) || 15));

  try {
    const versions = await listPageVersions(pageId, limit);
    return NextResponse.json({
      ok: true,
      pageId,
      versions: versions.map((v) => ({
        versionId: v.versionId,
        publishedAt: v.publishedAt,
        savedBy: v.savedBy,
        summary: v.summary,
        cmsVersion: v.data?.cmsVersion || null,
      })),
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'No se pudieron consultar las versiones.' },
      { status: 500 }
    );
  }
}
