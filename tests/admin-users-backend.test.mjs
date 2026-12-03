import assert from 'node:assert/strict';
import { spawn, execSync } from 'node:child_process';
import { runBootstrapRoot } from '../scripts/bootstrap-root.js';
import { adminAuth, adminDb } from '../src/utils/firebase-admin.js';

const AUTH_EMU = process.env.FIREBASE_AUTH_EMULATOR_HOST;
assert.ok(AUTH_EMU, 'FIREBASE_AUTH_EMULATOR_HOST debe estar activo');

const port = 3096;
const baseUrl = `http://127.0.0.1:${port}`;
const server = spawn('node', ['node_modules/next/dist/bin/next', 'start', '-p', String(port)], {
  cwd: process.cwd(),
  env: { ...process.env },
  stdio: 'pipe',
});

async function waitForServer() {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`${baseUrl}/api/content-version?page=inicio`);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('Timeout esperando next start en admin-users-backend.test.mjs');
}

async function signUpAndGetToken(email, password = 'StrongPassword!2026') {
  const res = await fetch(
    `http://${AUTH_EMU}/identitytoolkit.googleapis.com/v1/accounts:signUp?key=fake-key`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, returnSecureToken: true }),
    }
  );
  const json = await res.json();
  assert.ok(res.ok && json.idToken, `signUp failed for ${email}: ${JSON.stringify(json)}`);
  return json;
}

async function signInAndGetToken(email, password = 'StrongPassword!2026') {
  const res = await fetch(
    `http://${AUTH_EMU}/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=fake-key`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, returnSecureToken: true }),
    }
  );
  const json = await res.json();
  assert.ok(res.ok && json.idToken, `signIn failed for ${email}: ${JSON.stringify(json)}`);
  return json;
}

try {
  await waitForServer();

  // 1. Bootstrap de 2 cuentas root
  await signUpAndGetToken('root1@gca.test');
  await signUpAndGetToken('root2@gca.test');
  const bootRes = await runBootstrapRoot({ emails: ['root1@gca.test', 'root2@gca.test'] });
  assert.equal(bootRes.length, 2);
  assert.equal(bootRes[0].claimsAssigned, true);
  assert.equal(bootRes[1].claimsAssigned, true);

  const rootUser = await adminAuth.getUserByEmail('root1@gca.test');
  assert.ok(Buffer.byteLength(rootUser.customAttributes || '', 'utf8') < 1000);

  const rootSession = await signInAndGetToken('root1@gca.test');
  const rootToken = rootSession.idToken;

  // 2. Usuario no autorizado rechazado en /api/auth/verify-allowlist
  const intrusoSession = await signUpAndGetToken('intruso@gca.test');
  const intrusoRes = await fetch(`${baseUrl}/api/auth/verify-allowlist`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${intrusoSession.idToken}` },
  });
  if (intrusoRes.status !== 403) {
    console.error('DEBUG intrusoRes:', intrusoRes.status, await intrusoRes.clone().text());
  }
  assert.equal(intrusoRes.status, 403);

  // 3. Root invita a design@gca.test como design_lead vía /api/admin/users
  const inviteRes = await fetch(`${baseUrl}/api/admin/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${rootToken}` },
    body: JSON.stringify({ action: 'invite', email: 'design@gca.test', role: 'design_lead', displayName: 'Arq Diseño' }),
  });
  assert.equal(inviteRes.status, 200);

  const designInit = await signUpAndGetToken('design@gca.test');
  const designVerify = await fetch(`${baseUrl}/api/auth/verify-allowlist`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${designInit.idToken}` },
  });
  const designVerifyJson = await designVerify.json();
  assert.equal(designVerify.status, 200);
  assert.equal(designVerifyJson.authorized, true);
  assert.equal(designVerifyJson.role, 'design_lead');
  assert.equal(designVerifyJson.refreshTokenRequired, true);

  const designRefreshed = await signInAndGetToken('design@gca.test');
  const designToken = designRefreshed.idToken;

  // 4. Permisos por rol en rutas reales
  const forbiddenUsers = await fetch(`${baseUrl}/api/admin/users`, {
    headers: { Authorization: `Bearer ${designToken}` },
  });
  assert.equal(forbiddenUsers.status, 403);

  // design_lead puede guardar borrador (400 por payload vacío pasa el gate 401/403), pero NO publicar (403)
  const draftAttempt = await fetch(`${baseUrl}/api/admin/save`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${designToken}` },
    body: JSON.stringify({ publishMode: 'draft' }),
  });
  assert.equal(draftAttempt.status, 400, 'design_lead debe pasar auth de borrador y llegar a validación');

  const publishDenied = await fetch(`${baseUrl}/api/admin/save`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${designToken}` },
    body: JSON.stringify({ publishMode: 'published' }),
  });
  assert.equal(publishDenied.status, 403, 'design_lead NO puede publicar en tienda');

  const usersListRes = await fetch(`${baseUrl}/api/admin/users`, {
    headers: { Authorization: `Bearer ${rootToken}` },
  });
  const usersListJson = await usersListRes.json();
  assert.equal(usersListRes.status, 200);
  assert.ok(usersListJson.auditLogs.length >= 2);

  // 5. Suspender usuario -> revocación inmediata
  const suspendRes = await fetch(`${baseUrl}/api/admin/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${rootToken}` },
    body: JSON.stringify({ action: 'suspend', email: 'design@gca.test' }),
  });
  assert.equal(suspendRes.status, 200);

  const postSuspendAttempt = await fetch(`${baseUrl}/api/admin/save`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${designToken}` },
    body: JSON.stringify({ publishMode: 'draft' }),
  });
  assert.equal(postSuspendAttempt.status, 401, 'Token revocado debe rechazarse con 401');

  // 6. Reactivar como creative
  const reactivateRes = await fetch(`${baseUrl}/api/admin/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${rootToken}` },
    body: JSON.stringify({ action: 'reactivate', email: 'design@gca.test', role: 'creative' }),
  });
  assert.equal(reactivateRes.status, 200);

  const allowDoc = await adminDb.collection('access_allowlist').doc('design@gca.test').get();
  assert.equal(allowDoc.data()?.role, 'creative');
  assert.equal(allowDoc.data()?.status, 'active');

  console.log('ALL_PHASE_1_AUTH_BACKEND_TESTS_PASSED');
} finally {
  try {
    execSync(`taskkill /PID ${server.pid} /T /F`, { stdio: 'ignore' });
  } catch {}
}
