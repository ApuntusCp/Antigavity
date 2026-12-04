import { NextResponse } from 'next/server';
import { requireAdmin } from '@/utils/cms-admin-helpers';
import { adminDb } from '@/utils/firebase-admin';

export const dynamic = 'force-dynamic';

const CHUNK_SIZE = 600 * 1024;
const MAX_MODEL_BYTES = 15 * 1024 * 1024;

function safeDocId(sku) {
  return String(sku || '')
    .trim()
    .replace(/[^a-zA-Z0-9._&-]/g, '_')
    .slice(0, 120);
}

export async function POST(request) {
  const gate = await requireAdmin(request);
  if (gate.error) return gate.error;

  if (!adminDb) {
    return NextResponse.json(
      { ok: false, error: 'Firestore Admin no está inicializado en el servidor.' },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const { sku, fileName, mimeType, base64, chunkIndex, totalChunks, totalBytes } = body || {};
    const docId = safeDocId(sku);
    if (!docId || !base64 || typeof base64 !== 'string') {
      return NextResponse.json(
        { ok: false, error: 'Se requiere "sku" y "base64" del modelo 3D.' },
        { status: 400 }
      );
    }

    const modelRef = adminDb.collection('gca_3d_models').doc(docId);

    // Modo por fragmentos (evita el límite de 4.5 MB de Vercel Serverless)
    if (Number.isInteger(chunkIndex) && Number.isInteger(totalChunks) && totalChunks > 0) {
      if (chunkIndex === 0) {
        const oldChunks = await modelRef.collection('chunks').get();
        for (const oldDoc of oldChunks.docs) {
          await oldDoc.ref.delete();
        }
      }

      await modelRef.collection('chunks').doc(String(chunkIndex).padStart(4, '0')).set({
        index: chunkIndex,
        data: base64,
      });

      const isLast = chunkIndex >= totalChunks - 1;
      if (isLast) {
        const version = Date.now();
        await modelRef.set({
          sku: String(sku).trim(),
          fileName: String(fileName || `${docId}.glb`),
          mimeType: String(mimeType || 'application/octet-stream'),
          sizeBytes: Number(totalBytes) || 0,
          totalChunks,
          version,
          updatedAt: new Date().toISOString(),
          updatedBy: gate.email || 'admin',
        });
        const url = `/api/models/${encodeURIComponent(String(sku).trim())}?v=${version}`;
        return NextResponse.json({ ok: true, completed: true, sku: String(sku).trim(), url, totalChunks, version });
      }

      return NextResponse.json({ ok: true, completed: false, chunkIndex, totalChunks });
    }

    // Modo de una sola petición (archivos pequeños)
    const buffer = Buffer.from(base64, 'base64');
    if (buffer.byteLength === 0 || buffer.byteLength > MAX_MODEL_BYTES) {
      return NextResponse.json(
        { ok: false, error: 'El archivo 3D está vacío o supera el límite de 15 MB.' },
        { status: 413 }
      );
    }

    const calcChunks = Math.ceil(buffer.byteLength / CHUNK_SIZE);
    const oldChunks = await modelRef.collection('chunks').get();
    for (const oldDoc of oldChunks.docs) {
      await oldDoc.ref.delete();
    }

    for (let i = 0; i < calcChunks; i++) {
      const slice = buffer.subarray(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE);
      await modelRef.collection('chunks').doc(String(i).padStart(4, '0')).set({
        index: i,
        data: slice.toString('base64'),
      });
    }

    const version = Date.now();
    await modelRef.set({
      sku: String(sku).trim(),
      fileName: String(fileName || `${docId}.glb`),
      mimeType: String(mimeType || 'application/octet-stream'),
      sizeBytes: buffer.byteLength,
      totalChunks: calcChunks,
      version,
      updatedAt: new Date().toISOString(),
      updatedBy: gate.email || 'admin',
    });

    const url = `/api/models/${encodeURIComponent(String(sku).trim())}?v=${version}`;
    return NextResponse.json({
      ok: true,
      completed: true,
      sku: String(sku).trim(),
      url,
      sizeBytes: buffer.byteLength,
      totalChunks: calcChunks,
      version,
    });
  } catch (err) {
    console.error('[API /api/admin/models] Error:', err);
    return NextResponse.json(
      { ok: false, error: err?.message || 'Error guardando modelo 3D en la nube.' },
      { status: 500 }
    );
  }
}
