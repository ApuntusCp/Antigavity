import { NextResponse } from 'next/server';
import { adminDb, isFirebaseAdminReady } from './firebase-admin';
import { authenticateRequest } from './auth-server';
import { canManageUsers, canPublishStore, canSaveDraft } from './rbac-roles';
import { checkRateLimit, getClientIp } from './rate-limit';
import {
  getLocalStoreDir,
  readLocalCmsDoc,
  writeLocalCmsDoc,
  saveLocalVersionSnapshot,
  listLocalVersionSnapshots,
  getLocalVersionSnapshot,
} from './cms-store';

export async function recordServerAuditEvent({
  event,
  actorUid = null,
  actorEmail = null,
  actorRole = null,
  targetUid = null,
  targetEmail = null,
  details = {},
}) {
  if (getLocalStoreDir() || !isFirebaseAdminReady()) return;
  try {
    await adminDb.collection('audit_logs').add({
      event: String(event || 'unknown'),
      actorUid: actorUid || null,
      actorEmail: actorEmail || null,
      actorRole: actorRole || null,
      targetUid: targetUid || null,
      targetEmail: targetEmail || null,
      details: details && typeof details === 'object' ? details : {},
      createdAt: new Date().toISOString(),
    });
  } catch (err) {
    console.warn('[audit_logs] Error registrando evento:', err?.message);
  }
}

export async function requireAdmin(request, options = {}) {
  const permission = options?.permission || 'publish';
  const ip = getClientIp(request);
  const rl = checkRateLimit(`admin_save:${ip}`, { limit: 60, windowMs: 60_000 });
  if (!rl.allowed) {
    return {
      error: NextResponse.json(
        { ok: false, error: `Demasiadas solicitudes. Intenta de nuevo en ${rl.retryAfterSeconds}s.` },
        { status: 429 }
      ),
    };
  }

  // Modo de pruebas aislado (solo activo cuando CMS_TEST_ADMIN_SECRET y CMS_LOCAL_STORE_DIR están configurados)
  const testSecret = process.env.CMS_TEST_ADMIN_SECRET;
  if (testSecret && getLocalStoreDir()) {
    const headerSecret = request.headers.get('x-cms-test-secret');
    if (headerSecret && headerSecret === testSecret) {
      return { auth: { uid: 'test-admin', email: 'test-admin@local', role: 'root', modules: ['*'], isRoot: true, isAdmin: true } };
    }
  }

  const auth = await authenticateRequest(request);
  if (!auth) {
    return {
      error: NextResponse.json(
        { ok: false, error: 'No autorizado. Inicia sesión en GCA OS.' },
        { status: 401 }
      ),
    };
  }

  let allowed = false;
  if (permission === 'manage_users' || permission === 'publish' || permission === 'restore' || permission === 'purge') {
    allowed = permission === 'manage_users' ? canManageUsers(auth) : canPublishStore(auth);
  } else if (permission === 'draft' || permission === 'read' || permission === 'import_base') {
    allowed = canSaveDraft(auth) || canPublishStore(auth);
  } else {
    allowed = Boolean(auth.isAdmin || auth.isRoot);
  }

  if (!allowed) {
    return {
      error: NextResponse.json(
        {
          ok: false,
          error:
            permission === 'publish' || permission === 'restore' || permission === 'manage_users'
              ? 'Acceso denegado: esta acción es exclusiva de la cuenta Root.'
              : 'Acceso denegado: tu rol no tiene permiso para esta operación.',
        },
        { status: 403 }
      ),
    };
  }

  return { auth };
}

export async function getCmsDocument(docId) {
  if (getLocalStoreDir()) {
    return await readLocalCmsDoc(docId);
  }
  const snap = await adminDb.collection('cms_pages').doc(docId).get();
  return snap.exists ? snap.data() : null;
}

export async function setCmsDocument(docId, data) {
  if (getLocalStoreDir()) {
    await writeLocalCmsDoc(docId, data);
    return;
  }
  await adminDb.collection('cms_pages').doc(docId).set(data, { merge: true });
}

export async function savePageVersion(pageId, { data, savedBy, nowIso, summary }) {
  const versionId = `v_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const snapshot = {
    versionId,
    pageId,
    publishedAt: nowIso,
    savedBy: savedBy || 'admin',
    summary: summary || `Versión publicada (${pageId})`,
    data,
  };

  if (getLocalStoreDir()) {
    await saveLocalVersionSnapshot(pageId, versionId, snapshot);
    return snapshot;
  }

  await adminDb
    .collection('cms_pages')
    .doc(`${pageId}_production`)
    .collection('versions')
    .doc(versionId)
    .set(snapshot);
  return snapshot;
}

export async function listPageVersions(pageId, limitCount = 15) {
  if (getLocalStoreDir()) {
    return await listLocalVersionSnapshots(pageId, limitCount);
  }
  const snap = await adminDb
    .collection('cms_pages')
    .doc(`${pageId}_production`)
    .collection('versions')
    .orderBy('publishedAt', 'desc')
    .limit(limitCount)
    .get();
  return snap.docs.map((d) => ({ versionId: d.id, ...d.data() }));
}

export async function getPageVersion(pageId, versionId) {
  if (getLocalStoreDir()) {
    return await getLocalVersionSnapshot(pageId, versionId);
  }
  const snap = await adminDb
    .collection('cms_pages')
    .doc(`${pageId}_production`)
    .collection('versions')
    .doc(versionId)
    .get();
  return snap.exists ? { versionId: snap.id, ...snap.data() } : null;
}
