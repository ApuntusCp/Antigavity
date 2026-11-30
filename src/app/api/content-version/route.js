import { NextResponse } from 'next/server';
import { getPublishedContent } from '@/utils/cms-server-reader';

export const dynamic = 'force-dynamic';

const PAGE_ALIAS = {
  inicio: 'home',
  home: 'home',
  global: 'global',
  umma: 'umma_arquitecta',
  umma_arquitecta: 'umma_arquitecta',
  negocios: 'negocios',
};

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const rawPage = String(searchParams.get('page') || 'inicio').toLowerCase().trim();
  const pageId = PAGE_ALIAS[rawPage] || 'home';
  const bypass = searchParams.get('fresh') === '1';

  const doc = await getPublishedContent(pageId, { bypassCache: bypass });
  const cmsVersion = doc?.cmsVersion || 0;
  const publishedAt = doc?.publishedAt || null;
  const contentHash = doc?.contentHash || 'fallback-default';
  const versionString = `v${cmsVersion}|${publishedAt || 'default'}|${contentHash}`;

  return NextResponse.json(
    {
      ok: true,
      page: rawPage,
      pageId,
      cmsVersion,
      publishedAt,
      contentHash,
      versionString,
      hasPublishedDoc: Boolean(doc),
    },
    {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
      },
    }
  );
}
