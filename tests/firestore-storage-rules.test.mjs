import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} from '@firebase/rules-unit-testing';
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  getDocs,
  addDoc,
} from 'firebase/firestore';
import { ref, uploadBytes, getBytes } from 'firebase/storage';

const PROJECT_ID = 'la-gran-colina-arquitectos';

const testEnv = await initializeTestEnvironment({
  projectId: PROJECT_ID,
  firestore: {
    rules: fs.readFileSync('firestore.rules', 'utf8'),
    host: '127.0.0.1',
    port: 8080,
  },
  storage: {
    rules: fs.readFileSync('storage.rules', 'utf8'),
    host: '127.0.0.1',
    port: 9199,
  },
});

try {
  await testEnv.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await setDoc(doc(db, 'products', 'placa-nfc-teca'), {
      sku: 'placa-nfc-teca',
      name: 'Placa Inteligente NFC + QR',
      price: 120000,
    });
    await setDoc(doc(db, 'cms_pages', 'home_production'), {
      status: 'published',
      cmsVersion: 1,
      blocks: [],
    });
    await setDoc(doc(db, 'cms_pages', 'home_draft'), {
      status: 'draft',
      cmsVersion: 1,
      blocks: [],
    });
    await setDoc(doc(db, 'cms_backups', 'bkp_1'), { savedAt: '2026-12-03T00:00:00Z' });
    await setDoc(doc(db, 'settings', 'contact_info'), { email: 'GCA@lagrancolinaarquitectos.com' });
    await setDoc(doc(db, 'settings', 'private_keys'), { secret: 'do-not-expose' });
    await setDoc(doc(db, 'orders', 'ord_1'), { total: 120000, status: 'paid' });
    await setDoc(doc(db, 'clients', 'user-1'), { name: 'Cliente Uno' });

    await setDoc(doc(db, 'access_allowlist', 'root@gca.test'), { role: 'root', status: 'active' });
    await setDoc(doc(db, 'access_allowlist', 'design@gca.test'), { role: 'design_lead', status: 'active' });
    await setDoc(doc(db, 'access_allowlist', 'suspended@gca.test'), { role: 'sales', status: 'suspended' });

    await setDoc(doc(db, 'users', 'root-uid'), { email: 'root@gca.test', role: 'root', active: true });
    await setDoc(doc(db, 'users', 'design-uid'), { email: 'design@gca.test', role: 'design_lead', active: true, displayName: 'Arq' });
    await setDoc(doc(db, 'audit_logs', 'log_1'), { event: 'login', actorEmail: 'root@gca.test' });
  });

  const anonDb = testEnv.unauthenticatedContext().firestore();
  const anonStorage = testEnv.unauthenticatedContext().storage();

  const rootCtx = testEnv.authenticatedContext('root-uid', {
    email: 'root@gca.test',
    role: 'root',
    modules: ['*'],
  });
  const rootDb = rootCtx.firestore();
  const rootStorage = rootCtx.storage();

  const designCtx = testEnv.authenticatedContext('design-uid', {
    email: 'design@gca.test',
    role: 'design_lead',
    modules: ['diseno', 'tecnica', 'proyectos', 'gca_web_draft'],
  });
  const designDb = designCtx.firestore();
  const designStorage = designCtx.storage();

  const suspendedCtx = testEnv.authenticatedContext('suspended-uid', {
    email: 'suspended@gca.test',
  });
  const suspendedDb = suspendedCtx.firestore();

  // 1. VISITANTE ANÓNIMO (tienda y checkout)
  await assertSucceeds(getDoc(doc(anonDb, 'products', 'placa-nfc-teca')));
  await assertSucceeds(getDoc(doc(anonDb, 'cms_pages', 'home_production')));
  await assertSucceeds(getDoc(doc(anonDb, 'settings', 'contact_info')));
  await assertSucceeds(getDoc(doc(anonDb, 'orders', 'ord_1')));
  await assertSucceeds(setDoc(doc(anonDb, 'orders', 'ord_checkout_new'), { total: 85000, status: 'pending' }));

  await assertFails(getDoc(doc(anonDb, 'cms_pages', 'home_draft')));
  await assertFails(getDoc(doc(anonDb, 'cms_backups', 'bkp_1')));
  await assertFails(getDoc(doc(anonDb, 'settings', 'private_keys')));
  await assertFails(getDocs(collection(anonDb, 'orders')));
  await assertFails(getDocs(collection(anonDb, 'users')));
  await assertFails(getDocs(collection(anonDb, 'audit_logs')));
  await assertFails(setDoc(doc(anonDb, 'orders', 'ord_bad'), { total: -10 }));

  // 2. ROL SIN PERMISO (design_lead)
  await assertSucceeds(getDoc(doc(designDb, 'users', 'design-uid')));
  await assertSucceeds(updateDoc(doc(designDb, 'users', 'design-uid'), { displayName: 'Arq Líder' }));
  await assertSucceeds(getDoc(doc(designDb, 'access_allowlist', 'design@gca.test')));
  await assertSucceeds(setDoc(doc(designDb, 'gca_user_sync', 'sync_d'), { ok: true }));
  // M16: design_lead puede escribir borrador, NO publicar producción
  await assertSucceeds(setDoc(doc(designDb, 'cms_pages', 'home_draft'), { status: 'draft', blocks: [] }));
  await assertFails(setDoc(doc(designDb, 'cms_pages', 'home_production'), { status: 'published', blocks: [] }));
  // No puede escalar su propio rol/status ni escribir allowlist ni listar users/audit_logs
  await assertFails(updateDoc(doc(designDb, 'users', 'design-uid'), { role: 'root' }));
  await assertFails(updateDoc(doc(designDb, 'users', 'design-uid'), { status: 'suspended' }));
  await assertFails(setDoc(doc(designDb, 'access_allowlist', 'design@gca.test'), { role: 'root' }));
  await assertFails(getDocs(collection(designDb, 'users')));
  await assertFails(getDocs(collection(designDb, 'audit_logs')));
  await assertFails(setDoc(doc(designDb, 'products', 'placa-nfc-teca'), { price: 0 }));

  // 3. USUARIO SUSPENDIDO (sin claims y status=suspended en allowlist)
  await assertFails(setDoc(doc(suspendedDb, 'gca_user_sync', 'sync_s'), { ok: true }));
  await assertFails(setDoc(doc(suspendedDb, 'cms_pages', 'home_draft'), { status: 'draft' }));
  await assertFails(getDocs(collection(suspendedDb, 'users')));

  // 4. AUDIT_LOGS: solo-agregar (create sí, update/delete no incluso para root)
  await assertSucceeds(addDoc(collection(designDb, 'audit_logs'), { event: 'ui_action' }));
  await assertFails(updateDoc(doc(rootDb, 'audit_logs', 'log_1'), { event: 'tampered' }));
  await assertFails(deleteDoc(doc(rootDb, 'audit_logs', 'log_1')));
  await assertSucceeds(getDocs(collection(rootDb, 'audit_logs')));

  // 5. ROOT (M13, M16 y tienda)
  await assertSucceeds(getDocs(collection(rootDb, 'users')));
  await assertSucceeds(getDocs(collection(rootDb, 'access_allowlist')));
  await assertSucceeds(setDoc(doc(rootDb, 'cms_pages', 'home_production'), { status: 'published', blocks: [] }));
  await assertSucceeds(setDoc(doc(rootDb, 'products', 'placa-nfc-teca'), { price: 130000 }));
  await assertSucceeds(getDocs(collection(rootDb, 'orders')));
  // Ningún cliente (ni root desde navegador) escribe access_allowlist/roles directamente (solo Admin SDK)
  await assertFails(setDoc(doc(rootDb, 'access_allowlist', 'x@gca.test'), { role: 'sales' }));

  // 6. STORAGE RULES
  const pngBytes = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
  await assertSucceeds(uploadBytes(ref(rootStorage, 'cms_media/logo.webp'), pngBytes, { contentType: 'image/webp' }));
  await assertSucceeds(uploadBytes(ref(designStorage, 'negocios_media/image/draft.png'), pngBytes, { contentType: 'image/png' }));
  await assertSucceeds(getBytes(ref(anonStorage, 'cms_media/logo.webp')));
  await assertFails(uploadBytes(ref(anonStorage, 'cms_media/anon.png'), pngBytes, { contentType: 'image/png' }));
  await assertFails(uploadBytes(ref(suspendedCtx.storage(), 'cms_media/susp.png'), pngBytes, { contentType: 'image/png' }));
  await assertFails(uploadBytes(ref(rootStorage, 'cms_media/bad.html'), new Uint8Array([60, 104, 116]), { contentType: 'text/html' }));

  console.log('ALL_PHASE_2_UNIFIED_RULES_TESTS_PASSED');
  assert.ok(true);
} finally {
  await testEnv.cleanup();
}
