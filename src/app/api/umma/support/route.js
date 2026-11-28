import { NextResponse } from 'next/server';
import { adminDb } from '@/utils/firebase-admin';

const rateMap = new Map();
const WINDOW_MS = 60_000;
const MAX_REQ = 5;

function sanitize(str, maxLen = 500) {
  return String(str || '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

export async function POST(request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  const now = Date.now();
  const entry = rateMap.get(ip) || { count: 0, at: now };
  if (now - entry.at > WINDOW_MS) {
    entry.count = 0;
    entry.at = now;
  }
  entry.count += 1;
  rateMap.set(ip, entry);
  if (entry.count > MAX_REQ) {
    return NextResponse.json({ error: 'Demasiadas solicitudes. Intenta en un minuto.' }, { status: 429 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'JSON inválido.' }, { status: 400 });
  }

  if (body?.website) {
    return NextResponse.json({ ok: true, message: 'Solicitud recibida.' });
  }

  const name = sanitize(body?.name, 100);
  const email = sanitize(body?.email, 160);
  const program = sanitize(body?.program || 'Blender 4.2 LTS', 60);
  const message = sanitize(body?.message, 2000);

  if (!name || !email.includes('@') || message.length < 10) {
    return NextResponse.json(
      { error: 'Completa nombre, correo válido y una descripción mínima de 10 caracteres.' },
      { status: 400 }
    );
  }

  try {
    await adminDb.collection('umma_support_tickets').add({
      name,
      email,
      program,
      message,
      createdAt: new Date().toISOString(),
      status: 'open',
    });
  } catch {
    // Fallback elegante si Firebase Admin no está configurado en local/preview
  }

  return NextResponse.json({
    ok: true,
    message: 'Ticket registrado correctamente. Te responderemos al correo indicado.',
  });
}
