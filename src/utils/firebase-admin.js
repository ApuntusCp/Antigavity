import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { getStorage } from 'firebase-admin/storage';

function parseServiceAccountKey(raw) {
  if (!raw || typeof raw !== 'string') return null;
  let trimmed = raw.trim();
  if ((trimmed.startsWith("'") && trimmed.endsWith("'")) || (trimmed.startsWith('"') && trimmed.endsWith('"'))) {
    trimmed = trimmed.slice(1, -1);
  }
  try {
    const parsed = JSON.parse(trimmed);
    if (parsed && typeof parsed.private_key === 'string') {
      parsed.private_key = parsed.private_key.replace(/\\n/g, '\n');
    }
    return parsed;
  } catch {
    try {
      const decoded = Buffer.from(trimmed, 'base64').toString('utf8');
      const parsed = JSON.parse(decoded);
      if (parsed && typeof parsed.private_key === 'string') {
        parsed.private_key = parsed.private_key.replace(/\\n/g, '\n');
      }
      return parsed;
    } catch {
      return null;
    }
  }
}

let adminInitError = null;

if (!getApps().length) {
  try {
    const serviceAccount = parseServiceAccountKey(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
    const storageBucket =
      process.env.FIREBASE_STORAGE_BUCKET ||
      process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ||
      undefined;

    if (serviceAccount) {
      initializeApp({
        credential: cert(serviceAccount),
        ...(storageBucket ? { storageBucket } : {}),
      });
    } else {
      const projectId = process.env.FIREBASE_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
      if (projectId) {
        initializeApp({
          projectId,
          ...(storageBucket ? { storageBucket } : {}),
        });
      }
    }
  } catch (error) {
    adminInitError = error?.message || String(error);
    console.error('[firebase-admin] Error de inicialización:', error.stack);
  }
}

export function isFirebaseAdminReady() {
  return getApps().length > 0 && !adminInitError;
}

let _adminDb = null;
function getAdminDb() {
  if (!_adminDb) {
    _adminDb = getFirestore();
  }
  return _adminDb;
}

let _adminAuth = null;
function getAdminAuth() {
  if (!_adminAuth) {
    _adminAuth = getAuth();
  }
  return _adminAuth;
}

let _adminStorage = null;
export function getAdminStorage() {
  if (!_adminStorage) {
    _adminStorage = getStorage();
  }
  return _adminStorage;
}

export const adminDb = new Proxy({}, {
  get(_, prop) {
    return getAdminDb()[prop];
  }
});

export const adminAuth = new Proxy({}, {
  get(_, prop) {
    return getAdminAuth()[prop];
  }
});
