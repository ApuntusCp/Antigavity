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
  collection,
  getDocs,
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
  // Seed inicial con reglas deshabilitadas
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
    await setDoc(doc(db, 'cms_backups', 'bkp_1'), {
      savedAt: '2026-12-03T00:00:00Z',
    });
    await setDoc(doc(db, 'settings', 'contact_info'), {
      email: 'GCA@lagrancolinaarquitectos.com',
    });
    await setDoc(doc(db, 'settings', 'private_keys'), {
      secret: 'do-not-expose',
    });
    await setDoc(doc(db, 'orders', 'ord_1'), {
      total: 120000,
      status: 'paid',
    });
    await setDoc(doc(db, 'clients', 'user-1'), {
      name: 'Cliente Uno',
    });
    await setDoc(doc(db, 'users', 'user-1'), {
      email: 'user1@example.com',
      role: 'client_viewer',
      active: true,
    });
    await setDoc(doc(db, 'users', 'admin-root-uid'), {
      email: 'brayan.aponte1502@gmail.com',
      role: 'director',
      active: true,
      isRootAdmin: true,
    });
  });

  const anonDb = testEnv.unauthenticatedContext().firestore();
  const anonStorage = testEnv.unauthenticatedContext().storage();

  const rootAdminCtx = testEnv.authenticatedContext('admin-root-uid', {
    email: 'brayan.aponte1502@gmail.com',
  });
  const rootDb = rootAdminCtx.firestore();
  const rootStorage = rootAdminCtx.storage();

  const normalUserCtx = testEnv.authenticatedContext('user-1', {
    email: 'user1@example.com',
  });
  const userDb = normalUserCtx.firestore();
  const userStorage = normalUserCtx.storage();

  // 1. VISITANTE ANÓNIMO
  await assertSucceeds(getDoc(doc(anonDb, 'products', 'placa-nfc-teca')));
  await assertSucceeds(getDoc(doc(anonDb, 'cms_pages', 'home_production')));
  await assertSucceeds(getDoc(doc(anonDb, 'settings', 'contact_info')));
  await assertSucceeds(getDoc(doc(anonDb, 'orders', 'ord_1')));
  await assertSucceeds(
    setDoc(doc(anonDb, 'orders', 'ord_checkout_new'), { total: 85000, status: 'pending' })
  );

  await assertFails(getDoc(doc(anonDb, 'cms_pages', 'home_draft')));
  await assertFails(getDoc(doc(anonDb, 'cms_backups', 'bkp_1')));
  await assertFails(getDoc(doc(anonDb, 'settings', 'private_keys')));
  await assertFails(getDocs(collection(anonDb, 'orders')));
  await assertFails(getDocs(collection(anonDb, 'users')));
  await assertFails(setDoc(doc(anonDb, 'products', 'hack'), { price: 1 }));
  await assertFails(setDoc(doc(anonDb, 'cms_pages', 'home_production'), { status: 'published' }));
  await assertFails(setDoc(doc(anonDb, 'orders', 'ord_bad'), { total: -5 }));

  // 2. USUARIO NORMAL AUTENTICADO (sin rol admin)
  await assertSucceeds(getDoc(doc(userDb, 'clients', 'user-1')));
  await assertSucceeds(setDoc(doc(userDb, 'clients', 'user-1'), { name: 'Cliente Uno Editado' }));
  await assertSucceeds(getDoc(doc(userDb, 'users', 'user-1')));
  await assertSucceeds(setDoc(doc(userDb, 'gca_user_sync', 'sync_1'), { ok: true }));

  await assertFails(getDocs(collection(userDb, 'users')));
  await assertFails(getDoc(doc(userDb, 'users', 'admin-root-uid')));
  await assertFails(setDoc(doc(userDb, 'products', 'placa-nfc-teca'), { price: 0 }));
  await assertFails(setDoc(doc(userDb, 'cms_pages', 'home_production'), { blocks: [] }));
  await assertFails(getDocs(collection(userDb, 'orders')));

  // 3. ADMIN RAÍZ (brayan.aponte1502@gmail.com) + M13
  await assertSucceeds(
    setDoc(doc(rootDb, 'cms_pages', 'home_production'), {
      status: 'published',
      cmsVersion: 2,
      blocks: [{ type: 'home_hero', content: {} }],
    })
  );
  await assertSucceeds(getDoc(doc(rootDb, 'cms_pages', 'home_draft')));
  await assertSucceeds(setDoc(doc(rootDb, 'cms_backups', 'bkp_2'), { savedAt: '2026-12-03' }));
  await assertSucceeds(setDoc(doc(rootDb, 'products', 'placa-nfc-teca'), { price: 130000 }));
  await assertSucceeds(getDocs(collection(rootDb, 'orders')));
  // M13: listar y actualizar cuentas en `users`
  await assertSucceeds(getDocs(collection(rootDb, 'users')));
  await assertSucceeds(updateDoc(doc(rootDb, 'users', 'user-1'), { role: 'comercial' }));

  // 4. STORAGE RULES
  const pngBytes = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
  await assertSucceeds(
    uploadBytes(ref(rootStorage, 'cms_media/test_logo.webp'), pngBytes, { contentType: 'image/webp' })
  );
  await assertSucceeds(
    uploadBytes(ref(rootStorage, 'negocios_media/image/hero.png'), pngBytes, { contentType: 'image/png' })
  );
  await assertSucceeds(getBytes(ref(anonStorage, 'cms_media/test_logo.webp')));

  // Rechazar subida anónima, de usuario normal o de tipo prohibido
  await assertFails(
    uploadBytes(ref(anonStorage, 'cms_media/anon.png'), pngBytes, { contentType: 'image/png' })
  );
  await assertFails(
    uploadBytes(ref(userStorage, 'cms_media/user.png'), pngBytes, { contentType: 'image/png' })
  );
  await assertFails(
    uploadBytes(ref(rootStorage, 'cms_media/bad.html'), new Uint8Array([60, 104, 116, 109, 108, 62]), {
      contentType: 'text/html',
    })
  );
  await assertFails(
    uploadBytes(ref(rootStorage, 'private_folder/x.png'), pngBytes, { contentType: 'image/png' })
  );

  console.log('ALL_FIRESTORE_AND_STORAGE_RULES_TESTS_PASSED');
  assert.ok(true);
} finally {
  await testEnv.cleanup();
}
