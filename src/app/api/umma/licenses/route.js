import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { adminDb } from '@/utils/firebase-admin';

function hashKey(key) {
  return crypto.createHash('sha256').update(String(key || '').trim()).digest('hex');
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ valid: false, status: 'bad_request', message: 'JSON inválido.' }, { status: 400 });
  }

  const action = String(body?.action || 'verify').toLowerCase();
  const rawKey = String(body?.license_key || '').trim();
  const keyHash = String(body?.key_hash || (rawKey ? hashKey(rawKey) : '')).trim();
  const machineId = String(body?.machine_id || '').trim().slice(0, 64);

  if (!keyHash || !machineId) {
    return NextResponse.json(
      { valid: false, status: 'missing_fields', message: 'Falta clave de licencia o identificador de equipo.' },
      { status: 400 }
    );
  }

  try {
    const docRef = adminDb.collection('umma_licenses').doc(keyHash);
    const snap = await docRef.get();
    if (!snap.exists) {
      return NextResponse.json({ valid: false, status: 'not_found', message: 'Licencia no encontrada.' }, { status: 404 });
    }

    const lic = snap.data() || {};
    if (lic.revoked || lic.status !== 'active') {
      return NextResponse.json({
        valid: false,
        status: lic.status || 'revoked',
        message: 'Licencia revocada o inactiva.',
      });
    }

    const machines = Array.isArray(lic.machines) ? lic.machines : [];
    const maxAct = Number(lic.max_activations || 2);

    if (action === 'deactivate') {
      const updated = machines.filter((m) => m !== machineId);
      await docRef.update({ machines: updated });
      return NextResponse.json({ deactivated: true, message: 'Equipo desactivado correctamente.' });
    }

    if (action === 'activate') {
      if (!machines.includes(machineId)) {
        if (machines.length >= maxAct) {
          return NextResponse.json({
            valid: false,
            status: 'activation_limit_reached',
            message: `Límite de ${maxAct} activaciones alcanzado. Desactiva otro equipo.`,
            activations_used: machines.length,
            max_activations: maxAct,
          });
        }
        await docRef.update({ machines: [...machines, machineId] });
      }
    }

    return NextResponse.json({
      valid: true,
      plan: lic.plan || 'monthly',
      status: 'active',
      activations_used: machines.includes(machineId) ? machines.length : Math.min(maxAct, machines.length + 1),
      max_activations: maxAct,
      credits_remaining: lic.credits_remaining ?? null,
      expires_at: lic.expires_at ?? null,
      payment_provider: lic.payment_provider || 'bold',
    });
  } catch {
    return NextResponse.json(
      { valid: false, status: 'service_unavailable', message: 'Servicio de licencias no disponible temporalmente.' },
      { status: 503 }
    );
  }
}
