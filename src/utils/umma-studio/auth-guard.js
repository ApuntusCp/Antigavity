import { adminAuth, adminDb } from '../firebase-admin';
import { checkRateLimit, getClientIp } from '../rate-limit';

const ROOT_ADMIN_EMAILS = new Set(['brayan.aponte1502@gmail.com']);

/**
 * Autenticacion Zero-Trust para UMMA STUDIO Web:
 * - Verifica Firebase ID Token con checkRevoked = true.
 * - Exige correo verificado (email_verified === true), salvo admin raiz.
 * - Aplica rate limiting por UID + IP.
 */
export async function requireUmmaUser(request, { limit = 30, windowMs = 60_000, requireVerified = true } = {}) {
  const ip = getClientIp(request);
  const authHeader = request.headers.get('authorization') || '';
  if (!authHeader.startsWith('Bearer ')) {
    return { ok: false, status: 401, error: 'Sesion requerida. Inicia sesion para usar UMMA STUDIO.' };
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return { ok: false, status: 401, error: 'Token de sesion invalido.' };
  }

  try {
    if (!adminAuth) {
      return { ok: false, status: 503, error: 'Servicio de autenticacion no disponible.' };
    }
    const decoded = await adminAuth.verifyIdToken(token, true);
    const uid = String(decoded.uid || '');
    const email = String(decoded.email || '').trim().toLowerCase();
    const isAdmin = Boolean(decoded.admin) || ROOT_ADMIN_EMAILS.has(email);
    const emailVerified = Boolean(decoded.email_verified) || isAdmin;

    if (!uid) {
      return { ok: false, status: 401, error: 'Identidad de usuario invalida.' };
    }

    if (requireVerified && !emailVerified) {
      return {
        ok: false,
        status: 403,
        error: 'Debes verificar tu correo electronico antes de acceder a UMMA STUDIO.',
        code: 'EMAIL_NOT_VERIFIED',
      };
    }

    const rl = checkRateLimit(`umma:${uid}:${ip}`, { limit, windowMs });
    if (!rl.allowed) {
      return {
        ok: false,
        status: 429,
        error: 'Demasiadas solicitudes. Espera un momento antes de reintentar.',
        retryAfterSeconds: rl.retryAfterSeconds,
      };
    }

    return { ok: true, uid, email, isAdmin, emailVerified, ip };
  } catch (err) {
    const msg = String(err?.message || '').toLowerCase();
    if (msg.includes('revoked')) {
      return { ok: false, status: 401, error: 'Tu sesion fue revocada. Inicia sesion nuevamente.' };
    }
    return { ok: false, status: 401, error: 'Sesion expirada o invalida.' };
  }
}

export async function recordUmmaAudit({ uid, action, status, detail = '', ip = '' }) {
  if (!adminDb || !uid) return;
  try {
    await adminDb.collection('umma_audit_logs').add({
      uid,
      action: String(action || ''),
      status: Number(status || 200),
      detail: String(detail || '').slice(0, 240),
      ip: String(ip || '').slice(0, 64),
      createdAt: new Date().toISOString(),
    });
  } catch {
    // La auditoria nunca debe exponer errores internos al cliente
  }
}
