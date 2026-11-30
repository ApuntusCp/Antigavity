import { NextResponse } from 'next/server';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { requireAdmin } from '@/utils/cms-admin-helpers';
import { getLocalStoreDir } from '@/utils/cms-store';
import { getAdminStorage, isFirebaseAdminReady } from '@/utils/firebase-admin';

const ALLOWED_IMAGE_MIMES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/avif',
]);
const ALLOWED_VIDEO_MIMES = new Set(['video/mp4', 'video/webm']);
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_VIDEO_BYTES = 40 * 1024 * 1024;

function extFromMime(mime) {
  switch (mime) {
    case 'image/png': return 'png';
    case 'image/jpeg': return 'jpg';
    case 'image/webp': return 'webp';
    case 'image/avif': return 'avif';
    case 'video/mp4': return 'mp4';
    case 'video/webm': return 'webm';
    default: return null;
  }
}

export async function POST(request) {
  const gate = await requireAdmin(request);
  if (gate.error) return gate.error;

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    if (!file || typeof file.arrayBuffer !== 'function') {
      return NextResponse.json(
        { ok: false, error: 'Adjunta un archivo válido en el campo "file".' },
        { status: 400 }
      );
    }

    const mime = String(file.type || '').toLowerCase();
    const isImage = ALLOWED_IMAGE_MIMES.has(mime);
    const isVideo = ALLOWED_VIDEO_MIMES.has(mime);

    if (!isImage && !isVideo) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Tipo no permitido. Usa PNG, JPG, WEBP, AVIF (máx 5 MB) o MP4/WEBM (máx 40 MB).',
        },
        { status: 415 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    if (isImage && buffer.byteLength > MAX_IMAGE_BYTES) {
      return NextResponse.json({ ok: false, error: 'La imagen supera el límite de 5 MB.' }, { status: 413 });
    }
    if (isVideo && buffer.byteLength > MAX_VIDEO_BYTES) {
      return NextResponse.json({ ok: false, error: 'El video supera el límite de 40 MB.' }, { status: 413 });
    }

    const ext = extFromMime(mime);
    const sha256 = crypto.createHash('sha256').update(buffer).digest('hex');
    const fileName = `cms_${Date.now()}_${sha256.slice(0, 16)}.${ext}`;

    // En entorno de pruebas aislado guardamos en disco local
    if (getLocalStoreDir()) {
      const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'cms');
      await fs.mkdir(uploadDir, { recursive: true });
      await fs.writeFile(path.join(uploadDir, fileName), buffer);
      return NextResponse.json({
        ok: true,
        storage: 'local_test',
        kind: isVideo ? 'video' : 'image',
        mime,
        sizeBytes: buffer.byteLength,
        url: `/uploads/cms/${fileName}`,
        sha256,
      });
    }

    // En producción subimos a Firebase Storage (persistente)
    if (!isFirebaseAdminReady()) {
      return NextResponse.json(
        { ok: false, error: 'Firebase Storage Admin no está configurado en el servidor.' },
        { status: 500 }
      );
    }

    const bucketName =
      process.env.FIREBASE_STORAGE_BUCKET || process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET;
    const bucket = bucketName ? getAdminStorage().bucket(bucketName) : getAdminStorage().bucket();
    const remotePath = `cms_media/${fileName}`;
    const fileRef = bucket.file(remotePath);
    const downloadToken = crypto.randomUUID();

    await fileRef.save(buffer, {
      metadata: {
        contentType: mime,
        metadata: { firebaseStorageDownloadTokens: downloadToken },
      },
    });

    const publicUrl = `https://firebasestorage.googleapis.com/v0/b/${bucket.name}/o/${encodeURIComponent(
      remotePath
    )}?alt=media&token=${downloadToken}`;

    return NextResponse.json({
      ok: true,
      storage: 'firebase_storage',
      kind: isVideo ? 'video' : 'image',
      mime,
      sizeBytes: buffer.byteLength,
      url: publicUrl,
      sha256,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Error procesando archivo multimedia.' },
      { status: 500 }
    );
  }
}
