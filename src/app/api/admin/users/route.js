import { NextResponse } from 'next/server';
import { adminAuth, adminDb, isFirebaseAdminReady } from '@/utils/firebase-admin';
import { requireAdmin, recordServerAuditEvent } from '@/utils/cms-admin-helpers';
import {
  ROLE_DEFINITIONS,
  buildClaimsForRole,
  isValidRole,
  normalizeEmailKey,
} from '@/utils/rbac-roles';

export async function GET(request) {
  const gate = await requireAdmin(request, { permission: 'manage_users' });
  if (gate.error) return gate.error;

  if (!isFirebaseAdminReady()) {
    return NextResponse.json({ ok: false, error: 'Firebase Admin no configurado.' }, { status: 500 });
  }

  try {
    const [usersSnap, allowSnap, auditSnap] = await Promise.all([
      adminDb.collection('users').get(),
      adminDb.collection('access_allowlist').get(),
      adminDb.collection('audit_logs').orderBy('createdAt', 'desc').limit(50).get(),
    ]);

    return NextResponse.json({
      ok: true,
      rolesCatalog: Object.values(ROLE_DEFINITIONS),
      users: usersSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
      allowlist: allowSnap.docs.map((d) => ({ email: d.id, ...d.data() })),
      auditLogs: auditSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Error consultando cuentas y auditoría.' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const gate = await requireAdmin(request, { permission: 'manage_users' });
  if (gate.error) return gate.error;

  if (!isFirebaseAdminReady()) {
    return NextResponse.json({ ok: false, error: 'Firebase Admin no configurado.' }, { status: 500 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON inválido.' }, { status: 400 });
  }

  const action = String(body?.action || '').trim();
  const emailKey = normalizeEmailKey(body?.email);
  const nowIso = new Date().toISOString();
  const actorEmail = gate.auth.email || 'root';
  const actorUid = gate.auth.uid || 'root';

  if (!emailKey || !emailKey.includes('@')) {
    return NextResponse.json({ ok: false, error: 'Correo electrónico válido requerido.' }, { status: 400 });
  }

  try {
    if (action === 'invite' || action === 'create') {
      const role = String(body?.role || '').trim();
      const displayName = String(body?.displayName || '').trim();
      if (!isValidRole(role)) {
        return NextResponse.json({ ok: false, error: 'Rol inválido.' }, { status: 400 });
      }

      await adminDb.collection('access_allowlist').doc(emailKey).set(
        {
          email: emailKey,
          role,
          displayName: displayName || emailKey.split('@')[0],
          status: 'active',
          createdBy: actorEmail,
          createdAt: nowIso,
          updatedAt: nowIso,
        },
        { merge: true }
      );

      let targetUid = null;
      try {
        const authUser = await adminAuth.getUserByEmail(emailKey);
        targetUid = authUser.localId;
        await adminAuth.updateUser(targetUid, { disabled: false });
        await adminAuth.setCustomUserClaims(targetUid, buildClaimsForRole(role));
        await adminDb.collection('users').doc(targetUid).set(
          {
            uid: targetUid,
            email: emailKey,
            displayName: displayName || authUser.displayName || emailKey.split('@')[0],
            role,
            status: 'active',
            active: true,
            isRootAdmin: role === 'root',
            updatedAt: nowIso,
          },
          { merge: true }
        );
      } catch {
        // Si aún no ha iniciado sesión con Google, recibirá claims en /api/auth/verify-allowlist al primer ingreso
      }

      await recordServerAuditEvent({
        event: 'account_invited',
        actorUid,
        actorEmail,
        actorRole: 'root',
        targetUid,
        targetEmail: emailKey,
        details: { role },
      });

      return NextResponse.json({
        ok: true,
        action: 'invite',
        email: emailKey,
        role,
        uid: targetUid,
      });
    }

    if (action === 'change_role') {
      const role = String(body?.role || '').trim();
      if (!isValidRole(role)) {
        return NextResponse.json({ ok: false, error: 'Rol inválido.' }, { status: 400 });
      }
      if (emailKey === normalizeEmailKey(actorEmail) && role !== 'root') {
        return NextResponse.json(
          { ok: false, error: 'No puedes degradar tu propia cuenta root activa.' },
          { status: 400 }
        );
      }

      await adminDb.collection('access_allowlist').doc(emailKey).set(
        {
          email: emailKey,
          role,
          status: 'active',
          updatedBy: actorEmail,
          updatedAt: nowIso,
        },
        { merge: true }
      );

      let targetUid = body?.uid || null;
      if (!targetUid) {
        try {
          const authUser = await adminAuth.getUserByEmail(emailKey);
          targetUid = authUser.localId;
        } catch {}
      }

      if (targetUid) {
        await adminAuth.setCustomUserClaims(targetUid, buildClaimsForRole(role));
        await adminDb.collection('users').doc(targetUid).set(
          {
            role,
            status: 'active',
            active: true,
            isRootAdmin: role === 'root',
            updatedAt: nowIso,
          },
          { merge: true }
        );
      }

      await recordServerAuditEvent({
        event: 'role_changed',
        actorUid,
        actorEmail,
        actorRole: 'root',
        targetUid,
        targetEmail: emailKey,
        details: { role },
      });

      return NextResponse.json({ ok: true, action: 'change_role', email: emailKey, role, uid: targetUid });
    }

    if (action === 'suspend') {
      if (emailKey === normalizeEmailKey(actorEmail)) {
        return NextResponse.json(
          { ok: false, error: 'No puedes suspender tu propia cuenta root activa.' },
          { status: 400 }
        );
      }

      let targetUid = body?.uid || null;
      if (!targetUid) {
        try {
          const authUser = await adminAuth.getUserByEmail(emailKey);
          targetUid = authUser.localId;
        } catch {}
      }

      await adminDb.collection('access_allowlist').doc(emailKey).set(
        {
          status: 'suspended',
          suspendedBy: actorEmail,
          suspendedAt: nowIso,
          updatedAt: nowIso,
        },
        { merge: true }
      );

      if (targetUid) {
        // Operación unificada: deshabilitar usuario + revocar sesiones + quitar claims
        await adminAuth.updateUser(targetUid, { disabled: true });
        await adminAuth.revokeRefreshTokens(targetUid);
        await adminAuth.setCustomUserClaims(targetUid, {});
        await adminDb.collection('users').doc(targetUid).set(
          {
            status: 'suspended',
            active: false,
            updatedAt: nowIso,
          },
          { merge: true }
        );
      }

      await recordServerAuditEvent({
        event: 'account_suspended',
        actorUid,
        actorEmail,
        actorRole: 'root',
        targetUid,
        targetEmail: emailKey,
      });

      return NextResponse.json({ ok: true, action: 'suspend', email: emailKey, uid: targetUid });
    }

    if (action === 'reactivate') {
      const allowSnap = await adminDb.collection('access_allowlist').doc(emailKey).get();
      const role = isValidRole(body?.role)
        ? body.role
        : allowSnap.exists && isValidRole(allowSnap.data()?.role)
        ? allowSnap.data().role
        : 'sales';

      await adminDb.collection('access_allowlist').doc(emailKey).set(
        {
          email: emailKey,
          role,
          status: 'active',
          updatedBy: actorEmail,
          updatedAt: nowIso,
        },
        { merge: true }
      );

      let targetUid = body?.uid || null;
      if (!targetUid) {
        try {
          const authUser = await adminAuth.getUserByEmail(emailKey);
          targetUid = authUser.localId;
        } catch {}
      }

      if (targetUid) {
        await adminAuth.updateUser(targetUid, { disabled: false });
        await adminAuth.setCustomUserClaims(targetUid, buildClaimsForRole(role));
        await adminDb.collection('users').doc(targetUid).set(
          {
            role,
            status: 'active',
            active: true,
            isRootAdmin: role === 'root',
            updatedAt: nowIso,
          },
          { merge: true }
        );
      }

      await recordServerAuditEvent({
        event: 'account_reactivated',
        actorUid,
        actorEmail,
        actorRole: 'root',
        targetUid,
        targetEmail: emailKey,
        details: { role },
      });

      return NextResponse.json({ ok: true, action: 'reactivate', email: emailKey, role, uid: targetUid });
    }

    if (action === 'delete') {
      if (emailKey === normalizeEmailKey(actorEmail)) {
        return NextResponse.json(
          { ok: false, error: 'No puedes eliminar tu propia cuenta root activa.' },
          { status: 400 }
        );
      }

      let targetUid = body?.uid || null;
      if (!targetUid) {
        try {
          const authUser = await adminAuth.getUserByEmail(emailKey);
          targetUid = authUser.localId;
        } catch {}
      }

      await adminDb.collection('access_allowlist').doc(emailKey).delete();

      if (targetUid) {
        await adminAuth.revokeRefreshTokens(targetUid).catch(() => {});
        await adminAuth.setCustomUserClaims(targetUid, {}).catch(() => {});
        await adminAuth.updateUser(targetUid, { disabled: true }).catch(() => {});
        await adminDb.collection('users').doc(targetUid).delete();
      }

      await recordServerAuditEvent({
        event: 'account_deleted',
        actorUid,
        actorEmail,
        actorRole: 'root',
        targetUid,
        targetEmail: emailKey,
      });

      return NextResponse.json({ ok: true, action: 'delete', email: emailKey, uid: targetUid });
    }

    return NextResponse.json({ ok: false, error: `Acción no soportada: ${action}` }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Error operando la cuenta.' },
      { status: 500 }
    );
  }
}
