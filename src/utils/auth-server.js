import { adminAuth, adminDb } from './firebase-admin';

const ROOT_ADMIN_EMAILS = new Set([
  'brayan.aponte1502@gmail.com',
]);

const ADMIN_ROLES = new Set(['admin', 'ceo', 'admin_raiz', 'director']);

/**
 * Valida la autorización de una solicitud Next.js.
 * Acepta tokens de Firebase Auth ID Token o ADMIN_SECRET_KEY del servidor.
 * Retorna { uid, email, isAdmin } si es válido, o null si no está autorizado.
 */
export async function authenticateRequest(request) {
  try {
    const authHeader = request.headers.get('authorization') || '';
    if (!authHeader.startsWith('Bearer ')) {
      return null;
    }

    const token = authHeader.replace('Bearer ', '').trim();
    if (!token) return null;

    // 1. Validar si es la clave de administración interna
    const adminSecret = process.env.ADMIN_SECRET_KEY;
    if (adminSecret && token === adminSecret) {
      return { uid: 'admin', email: 'brayan.aponte1502@gmail.com', isAdmin: true };
    }

    // 2. Validar como token de usuario de Firebase Auth
    try {
      const decoded = await adminAuth.verifyIdToken(token);
      const emailLower = String(decoded.email || '').trim().toLowerCase();
      let isAdmin = Boolean(decoded.admin) || ROOT_ADMIN_EMAILS.has(emailLower);

      if (!isAdmin && adminDb) {
        try {
          const [clientSnap, userSnap] = await Promise.all([
            adminDb.collection('clients').doc(decoded.uid).get(),
            adminDb.collection('users').doc(decoded.uid).get(),
          ]);
          const clientData = clientSnap.exists ? clientSnap.data() : null;
          const userData = userSnap.exists ? userSnap.data() : null;
          const clientRole = String(clientData?.role || '').toLowerCase();
          const userRole = String(userData?.role || '').toLowerCase();
          isAdmin =
            ADMIN_ROLES.has(clientRole) ||
            clientData?.isAdmin === true ||
            ADMIN_ROLES.has(userRole) ||
            userData?.isAdmin === true;
        } catch {}
      }

      return {
        uid: decoded.uid,
        email: decoded.email || null,
        isAdmin,
      };
    } catch (_) {
      return null;
    }
  } catch (error) {
    console.error('[auth-server] Error verificando autenticación:', error);
    return null;
  }
}
