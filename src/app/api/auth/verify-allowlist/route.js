import { NextResponse } from 'next/server';
import { adminAuth, adminDb, isFirebaseAdminReady } from '@/utils/firebase-admin';
import { buildClaimsForRole, isValidRole, normalizeEmailKey } from '@/utils/rbac-roles';
import { recordServerAuditEvent } from '@/utils/cms-admin-helpers';

/**
 * POST /api/auth/verify-allowlist
 * Verifica el ID Token (con comprobación de revocación), valida que el correo
 * exista en `access_allowlist/{email}` con `status === 'active'`, sincroniza
 * los custom claims `{ role, modules }` vía Admin SDK, actualiza `users/{uid}`
 * y registra el evento en `audit_logs`.
 */
export async function POST(request) {
  try {
    if (!isFirebaseAdminReady()) {
      return NextResponse.json(
        { ok: false, authorized: false, error: 'Servicio de autenticación no disponible.' },
        { status: 500 }
      );
    }

    const authHeader = request.headers.get('authorization') || '';
    if (!authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { ok: false, authorized: false, error: 'No autenticado.' },
        { status: 401 }
      );
    }

    const idToken = authHeader.replace('Bearer ', '').trim();
    if (!idToken) {
      return NextResponse.json(
        { ok: false, authorized: false, error: 'Token vacío.' },
        { status: 401 }
      );
    }

    let decoded;
    try {
      decoded = await adminAuth.verifyIdToken(idToken, true);
    } catch (err) {
      return NextResponse.json(
        { ok: false, authorized: false, error: 'Sesión inválida o revocada.' },
        { status: 401 }
      );
    }

    const emailKey = normalizeEmailKey(decoded.email);
    if (!emailKey) {
      await recordServerAuditEvent({
        event: 'login_rejected',
        actorUid: decoded.uid,
        details: { reason: 'missing_email' },
      });
      return NextResponse.json(
        { ok: false, authorized: false, error: 'Cuenta sin correo electrónico verificado.' },
        { status: 403 }
      );
    }

    const allowSnap = await adminDb.collection('access_allowlist').doc(emailKey).get();
    const allowData = allowSnap.exists ? allowSnap.data() : null;
    const allowRole = allowData?.role;
    const allowStatus = allowData?.status || 'suspended';

    if (!allowSnap.exists || allowStatus !== 'active' || !isValidRole(allowRole)) {
      await recordServerAuditEvent({
        event: 'login_rejected',
        actorUid: decoded.uid,
        actorEmail: emailKey,
        details: {
          reason: !allowSnap.exists ? 'not_in_allowlist' : `status_${allowStatus}`,
        },
      });
      return NextResponse.json(
        {
          ok: false,
          authorized: false,
          error: 'Tu cuenta no está autorizada para acceder a GCA OS.',
        },
        { status: 403 }
      );
    }

    const targetClaims = buildClaimsForRole(allowRole);
    const claimsMatch =
      decoded.role === targetClaims.role &&
      JSON.stringify(decoded.modules || []) === JSON.stringify(targetClaims.modules);

    let refreshTokenRequired = false;
    if (!claimsMatch) {
      await adminAuth.setCustomUserClaims(decoded.uid, targetClaims);
      refreshTokenRequired = true;
    }

    const nowIso = new Date().toISOString();
    await adminDb.collection('users').doc(decoded.uid).set(
      {
        uid: decoded.uid,
        email: emailKey,
        displayName: decoded.displayName || allowData.displayName || emailKey.split('@')[0],
        role: targetClaims.role,
        status: 'active',
        active: true,
        isRootAdmin: targetClaims.role === 'root',
        lastLoginAt: nowIso,
        updatedAt: nowIso,
      },
      { merge: true }
    );

    await recordServerAuditEvent({
      event: 'login',
      actorUid: decoded.uid,
      actorEmail: emailKey,
      actorRole: targetClaims.role,
      details: { refreshTokenRequired },
    });

    return NextResponse.json({
      ok: true,
      authorized: true,
      uid: decoded.uid,
      email: emailKey,
      role: targetClaims.role,
      modules: targetClaims.modules,
      refreshTokenRequired,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, authorized: false, error: err?.message || 'Error verificando acceso.' },
      { status: 500 }
    );
  }
}
