import { NextResponse } from 'next/server';
import {
  CMS_PAGE_REGISTRY,
  CURATED_FONTS,
  ANIMATION_PRESETS,
  SHADOW_LEVELS,
  SECTION_BG_PRESETS,
  getPageFormDescriptor,
} from '@/utils/cms-unified-schema';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const pageId = searchParams.get('pageId');

  if (pageId) {
    const desc = getPageFormDescriptor(pageId);
    if (!desc) {
      return NextResponse.json({ ok: false, error: 'Página no registrada.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true, descriptor: desc });
  }

  return NextResponse.json({
    ok: true,
    pages: Object.keys(CMS_PAGE_REGISTRY).map((id) => getPageFormDescriptor(id)),
    designOptions: {
      fonts: CURATED_FONTS,
      animationPresets: ANIMATION_PRESETS,
      shadowLevels: SHADOW_LEVELS,
      sectionBgPresets: SECTION_BG_PRESETS,
    },
  });
}
