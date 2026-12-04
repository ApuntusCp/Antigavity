#!/usr/bin/env node
/**
 * Script de bootstrap único para inicializar hasta DOS cuentas Root y la colección `roles/{rol}`.
 *
 * Uso (con clave de servicio fuera del repositorio o contra emulador):
 *   $env:GOOGLE_APPLICATION_CREDENTIALS="C:\ruta\segura\serviceAccount.json"
 *   node scripts/bootstrap-root.js --emails=root1@ejemplo.com,root2@ejemplo.com
 */
import { pathToFileURL } from 'node:url';
import { adminAuth, adminDb, isFirebaseAdminReady } from '../src/utils/firebase-admin.js';
import {
  ROLE_DEFINITIONS,
  buildClaimsForRole,
  normalizeEmailKey,
} from '../src/utils/rbac-roles.js';

function parseArgs() {
  const args = process.argv.slice(2);
  let emailsArg = '';
  let createIfMissing = false;
  for (const a of args) {
    if (a.startsWith('--emails=')) emailsArg = a.slice('--emails='.length);
    if (a === '--create') createIfMissing = true;
  }
  const rawList = [
    ...emailsArg.split(','),
    process.env.ROOT_EMAIL_1 || '',
    process.env.ROOT_EMAIL_2 || '',
  ]
    .map(normalizeEmailKey)
    .filter(Boolean);

  return {
    emails: [...new Set(rawList)].slice(0, 2),
    createIfMissing,
  };
}

export async function runBootstrapRoot({ emails, createIfMissing = false }) {
  if (!isFirebaseAdminReady()) {
    throw new Error(
      'Configura GOOGLE_APPLICATION_CREDENTIALS, FIREBASE_SERVICE_ACCOUNT_KEY o los emuladores (FIRESTORE_EMULATOR_HOST / FIREBASE_AUTH_EMULATOR_HOST).'
    );
  }
  if (!Array.isArray(emails) || emails.length === 0 || emails.length > 2) {
    throw new Error('Debes indicar 1 o 2 correos root válidos.');
  }

  const nowIso = new Date().toISOString();

  // 1. Sembrar colección `roles/{rol}`
  for (const roleDef of Object.values(ROLE_DEFINITIONS)) {
    await adminDb.collection('roles').doc(roleDef.id).set(
      {
        ...roleDef,
        updatedAt: nowIso,
      },
      { merge: true }
    );
  }

  // 2. Sembrar hasta 2 cuentas root en `access_allowlist` y asignar claims si ya existen en Auth
  const results = [];
  const rootClaims = buildClaimsForRole('root');

  for (const rawEmail of emails) {
    const email = normalizeEmailKey(rawEmail);
    if (!email.includes('@')) throw new Error(`Correo inválido: ${rawEmail}`);

    await adminDb.collection('access_allowlist').doc(email).set(
      {
        email,
        role: 'root',
        status: 'active',
        createdBy: 'bootstrap-root',
        createdAt: nowIso,
        updatedAt: nowIso,
      },
      { merge: true }
    );

    let uid = null;
    try {
      const existing = await adminAuth.getUserByEmail(email);
      uid = existing.localId;
    } catch {
      if (createIfMissing) {
        const created = await adminAuth.createUser({ email, displayName: 'Administrador Root' });
        uid = created.localId;
      }
    }

    if (uid) {
      await adminAuth.setCustomUserClaims(uid, rootClaims);
      await adminDb.collection('users').doc(uid).set(
        {
          uid,
          email,
          role: 'root',
          status: 'active',
          active: true,
          isRootAdmin: true,
          updatedAt: nowIso,
        },
        { merge: true }
      );
    }

    await adminDb.collection('audit_logs').add({
      event: 'bootstrap_root',
      actorEmail: 'bootstrap-root',
      targetEmail: email,
      targetUid: uid,
      details: { role: 'root', claimsAssigned: Boolean(uid) },
      createdAt: nowIso,
    });

    results.push({ email, uid, claimsAssigned: Boolean(uid) });
  }

  return results;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const opts = parseArgs();
  runBootstrapRoot(opts)
    .then((res) => {
      console.log('BOOTSTRAP_ROOT_OK:', JSON.stringify(res, null, 2));
    })
    .catch((err) => {
      console.error('BOOTSTRAP_ROOT_ERROR:', err.message);
      process.exit(1);
    });
}
