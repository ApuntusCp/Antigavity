import { NextResponse } from 'next/server';
import { adminDb } from '@/utils/firebase-admin';

export const dynamic = 'force-dynamic';

function safeDocId(sku) {
  return String(sku || '')
    .trim()
    .replace(/[^a-zA-Z0-9._&-]/g, '_')
    .slice(0, 120);
}

export async function GET(_request, context) {
  if (!adminDb) {
    return NextResponse.json({ error: 'Firestore no disponible' }, { status: 503 });
  }

  try {
    const params = await context.params;
    const rawSku = decodeURIComponent(String(params?.sku || ''));
    const docId = safeDocId(rawSku);
    if (!docId) {
      return NextResponse.json({ error: 'SKU inválido' }, { status: 400 });
    }

    const modelRef = adminDb.collection('gca_3d_models').doc(docId);
    const metaSnap = await modelRef.get();
    if (!metaSnap.exists) {
      return NextResponse.json({ error: 'Modelo 3D no encontrado' }, { status: 404 });
    }

    const meta = metaSnap.data() || {};
    const chunksSnap = await modelRef.collection('chunks').orderBy('index', 'asc').get();
    if (chunksSnap.empty) {
      return NextResponse.json({ error: 'Modelo 3D sin datos binarios' }, { status: 404 });
    }

    const buffers = chunksSnap.docs.map((d) => Buffer.from(String(d.data()?.data || ''), 'base64'));
    const fullBuffer = Buffer.concat(buffers);

    return new NextResponse(fullBuffer, {
      status: 200,
      headers: {
        'Content-Type': meta.mimeType || 'application/octet-stream',
        'Content-Disposition': `inline; filename="${encodeURIComponent(meta.fileName || `${docId}.glb`)}"`,
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-GCA-Model-Filename': String(meta.fileName || ''),
      },
    });
  } catch (err) {
    console.error('[API /api/models/[sku]] Error:', err);
    return NextResponse.json({ error: 'Error leyendo modelo 3D' }, { status: 500 });
  }
}
