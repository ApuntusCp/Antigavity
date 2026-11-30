import { NextResponse } from 'next/server';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { requireAdmin } from '@/utils/cms-admin-helpers';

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
    case 'image/png':
      return 'png';
    case 'image/jpeg':
      return 'jpg';
    case 'image/webp':
      return 'webp';
    case 'image/avif':
      return 'avif';
    case 'video/mp4':
      return 'mp4';
    case 'video/webm':
      return 'webm';
    default:
      return null;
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

    const arrayBuf = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuf);

    if (isImage && buffer.byteLength > MAX_IMAGE_BYTES) {
      return NextResponse.json(
        { ok: false, error: 'La imagen supera el límite de 5 MB.' },
        { status: 413 }
      );
    }
    if (isVideo && buffer.byteLength > MAX_VIDEO_BYTES) {
      return NextResponse.json(
        { ok: false, error: 'El video supera el límite de 40 MB.' },
        { status: 413 }
      );
    }

    const ext = extFromMime(mime);
    const hash = crypto.createHash('sha256').update(buffer).digest('hex').slice(0, 16);
    const fileName = `cms_${Date.now()}_${hash}.${ext}`;

    // Guardar en public/uploads/cms en entorno local / pruebas
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'cms');
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, fileName), buffer);

    return NextResponse.json({
      ok: true,
      kind: isVideo ? 'video' : 'image',
      mime,
      sizeBytes: buffer.byteLength,
      url: `/uploads/cms/${fileName}`,
      sha256: crypto.createHash('sha256').update(buffer).digest('hex'),
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Error procesando archivo multimedia.' },
      { status: 500 }
    );
  }
}
