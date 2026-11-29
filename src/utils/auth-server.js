import { adminAuth, adminDb } from './firebase-admin';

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
      return { uid: 'admin', email: 'GCA@lagrancolinaarquitectos.com', isAdmin: true };
    }

    // 2. Validar como token de usuario de Firebase Auth
    try {
      const decoded = await adminAuth.verifyIdToken(token);
      let isAdmin = !!decoded.admin;

      if (!isAdmin && adminDb) {
        try {
          const [clientSnap, userSnap] = await Promise.all([
            adminDb.collection('clients').doc(decoded.uid).get(),
            adminDb.collection('users').doc(decoded.uid).get(),
          ]);
          const clientData = clientSnap.exists ? clientSnap.data() : null;
          const userData = userSnap.exists ? userSnap.data() : null;
          isAdmin =
            clientData?.role === 'admin' ||
            clientData?.isAdmin === true ||
            userData?.role === 'admin' ||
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
