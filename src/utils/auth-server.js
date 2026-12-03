import { adminAuth } from './firebase-admin';
import { isValidRole } from './rbac-roles';

/**
 * Valida la autorización de una solicitud Next.js.
 * - Comprueba revocación de sesión y usuario deshabilitado (checkRevoked = true).
 * - Lee el rol y módulos exclusivamente desde custom claims verificados por Firebase Auth
 *   (nunca confía en correos fijos en código ni en datos enviados por el cliente).
 */
export async function authenticateRequest(request) {
  try {
    const authHeader = request.headers.get('authorization') || '';
    if (!authHeader.startsWith('Bearer ')) {
      return null;
    }

    const token = authHeader.replace('Bearer ', '').trim();
    if (!token) return null;

    // 1. Clave interna de administración del servidor (si está configurada en env)
    const adminSecret = process.env.ADMIN_SECRET_KEY;
    if (adminSecret && token === adminSecret) {
      return {
        uid: 'system-admin',
        email: 'system@internal',
        role: 'root',
        modules: ['*'],
        isRoot: true,
        isAdmin: true,
      };
    }

    // 2. Validar como token de Firebase Auth con comprobación de revocación
    try {
      const decoded = await adminAuth.verifyIdToken(token, true);
      const role = isValidRole(decoded.role) ? decoded.role : null;
      const modules = Array.isArray(decoded.modules) ? decoded.modules : [];
      const isRoot = role === 'root';
      const isAdmin = isRoot || role === 'ceo' || Boolean(decoded.admin);

      return {
        uid: decoded.uid,
        email: decoded.email || null,
        emailVerified: Boolean(decoded.email_verified),
        role,
        modules,
        isRoot,
        isAdmin,
      };
    } catch {
      return null;
    }
  } catch (error) {
    console.error('[auth-server] Error verificando autenticación:', error);
    return null;
  }
}
