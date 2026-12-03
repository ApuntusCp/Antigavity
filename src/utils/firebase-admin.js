import crypto from 'node:crypto';
import fs from 'node:fs';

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

function loadServiceAccountFromEnv() {
  if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
    return parseServiceAccountKey(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
  }
  const credPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;
  if (credPath && fs.existsSync(credPath)) {
    return parseServiceAccountKey(fs.readFileSync(credPath, 'utf8'));
  }
  return null;
}

function getServiceAccount() {
  return loadServiceAccountFromEnv();
}

function getProjectId() {
  return (
    getServiceAccount()?.project_id ||
    process.env.FIREBASE_PROJECT_ID ||
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ||
    process.env.GCLOUD_PROJECT ||
    'la-gran-colina-arquitectos'
  );
}

function getFirestoreBaseUrl() {
  const emu = process.env.FIRESTORE_EMULATOR_HOST;
  const projectId = getProjectId();
  if (emu) {
    return `http://${emu}/v1/projects/${projectId}/databases/(default)/documents`;
  }
  return `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents`;
}

function getAuthAdminBaseUrl() {
  const emu = process.env.FIREBASE_AUTH_EMULATOR_HOST;
  const projectId = getProjectId();
  if (emu) {
    return `http://${emu}/identitytoolkit.googleapis.com/v1/projects/${projectId}`;
  }
  return `https://identitytoolkit.googleapis.com/v1/projects/${projectId}`;
}

export function isFirebaseAdminReady() {
  if (process.env.FIRESTORE_EMULATOR_HOST || process.env.FIREBASE_AUTH_EMULATOR_HOST) {
    return true;
  }
  const sa = getServiceAccount();
  return Boolean(sa?.client_email && sa?.private_key && getProjectId());
}

let cachedToken = null;
let cachedTokenExp = 0;

async function getGoogleAccessToken() {
  if (process.env.FIRESTORE_EMULATOR_HOST || process.env.FIREBASE_AUTH_EMULATOR_HOST) {
    return 'owner';
  }
  const sa = getServiceAccount();
  if (!sa?.client_email || !sa?.private_key) {
    throw new Error('FIREBASE_SERVICE_ACCOUNT_KEY no configurada.');
  }
  const nowSec = Math.floor(Date.now() / 1000);
  if (cachedToken && cachedTokenExp > nowSec + 120) {
    return cachedToken;
  }

  const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url');
  const claimSet = Buffer.from(
    JSON.stringify({
      iss: sa.client_email,
      scope: [
        'https://www.googleapis.com/auth/datastore',
        'https://www.googleapis.com/auth/devstorage.read_write',
        'https://www.googleapis.com/auth/identitytoolkit',
      ].join(' '),
      aud: 'https://oauth2.googleapis.com/token',
      exp: nowSec + 3600,
      iat: nowSec,
    })
  ).toString('base64url');

  const unsigned = `${header}.${claimSet}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(unsigned);
  const signature = signer.sign(sa.private_key, 'base64url');
  const assertion = `${unsigned}.${signature}`;

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
  });
  const json = await res.json();
  if (!res.ok || !json?.access_token) {
    throw new Error(json?.error_description || json?.error || 'Error obteniendo OAuth2 token de Google.');
  }
  cachedToken = json.access_token;
  cachedTokenExp = nowSec + (Number(json.expires_in) || 3600);
  return cachedToken;
}

// ---------------------------------------------------------------------------
// Conversores Firestore REST Value <-> JS
// ---------------------------------------------------------------------------

function toFirestoreValue(val) {
  if (val === null || val === undefined) return { nullValue: null };
  if (typeof val === 'boolean') return { booleanValue: val };
  if (typeof val === 'number') {
    if (Number.isInteger(val)) return { integerValue: String(val) };
    return { doubleValue: val };
  }
  if (typeof val === 'string') return { stringValue: val };
  if (val instanceof Date) return { timestampValue: val.toISOString() };
  if (Array.isArray(val)) {
    return { arrayValue: { values: val.map((item) => toFirestoreValue(item)) } };
  }
  if (typeof val === 'object') {
    const fields = {};
    for (const [k, v] of Object.entries(val)) {
      if (v !== undefined) fields[k] = toFirestoreValue(v);
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(val) };
}

function fromFirestoreValue(valObj) {
  if (!valObj || typeof valObj !== 'object') return null;
  if ('nullValue' in valObj) return null;
  if ('booleanValue' in valObj) return Boolean(valObj.booleanValue);
  if ('integerValue' in valObj) return Number(valObj.integerValue);
  if ('doubleValue' in valObj) return Number(valObj.doubleValue);
  if ('stringValue' in valObj) return valObj.stringValue;
  if ('timestampValue' in valObj) return valObj.timestampValue;
  if ('arrayValue' in valObj) {
    const vals = valObj.arrayValue?.values || [];
    return vals.map(fromFirestoreValue);
  }
  if ('mapValue' in valObj) {
    const out = {};
    const fields = valObj.mapValue?.fields || {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = fromFirestoreValue(v);
    }
    return out;
  }
  return null;
}

function fromFirestoreDoc(docJson) {
  const name = String(docJson?.name || '');
  const id = name.split('/').pop() || '';
  const fields = docJson?.fields || {};
  const dataObj = {};
  for (const [k, v] of Object.entries(fields)) {
    dataObj[k] = fromFirestoreValue(v);
  }
  return {
    id,
    exists: true,
    data: () => dataObj,
  };
}

function encodeDocPath(segments) {
  return segments.map((s) => encodeURIComponent(String(s))).join('/');
}

function createDocRef(segments) {
  const docPath = encodeDocPath(segments);
  const id = segments[segments.length - 1];

  return {
    id,
    collection: (subCol) => createCollectionRef([...segments, subCol]),
    get: async () => {
      const baseUrl = getFirestoreBaseUrl();
      const token = await getGoogleAccessToken();
      const res = await fetch(`${baseUrl}/${docPath}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      if (res.status === 404) {
        return { id, exists: false, data: () => undefined };
      }
      if (!res.ok) {
        const err = await res.text();
        throw new Error(`Firestore GET ${docPath} -> ${res.status}: ${err}`);
      }
      const json = await res.json();
      return fromFirestoreDoc(json);
    },
    set: async (data, opts = {}) => {
      const baseUrl = getFirestoreBaseUrl();
      const token = await getGoogleAccessToken();
      const fields = {};
      const maskParams = [];
      for (const [k, v] of Object.entries(data || {})) {
        if (v !== undefined) {
          fields[k] = toFirestoreValue(v);
          if (opts?.merge) {
            maskParams.push(`updateMask.fieldPaths=${encodeURIComponent(k)}`);
          }
        }
      }
      const qs = maskParams.length > 0 ? `?${maskParams.join('&')}` : '';
      const res = await fetch(`${baseUrl}/${docPath}${qs}`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ fields }),
      });
      if (!res.ok) {
        const err = await res.text();
        throw new Error(`Firestore SET ${docPath} -> ${res.status}: ${err}`);
      }
      return { ok: true };
    },
    delete: async () => {
      const baseUrl = getFirestoreBaseUrl();
      const token = await getGoogleAccessToken();
      const res = await fetch(`${baseUrl}/${docPath}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok && res.status !== 404) {
        const err = await res.text();
        throw new Error(`Firestore DELETE ${docPath} -> ${res.status}: ${err}`);
      }
      return { ok: true };
    },
  };
}

function createCollectionRef(segments, queryOpts = {}) {
  const colPath = encodeDocPath(segments);
  const collectionId = segments[segments.length - 1];
  const parentPath = segments.length > 1 ? `/${encodeDocPath(segments.slice(0, -1))}` : '';

  return {
    doc: (docId) => createDocRef([...segments, docId]),
    orderBy: (field, direction = 'asc') =>
      createCollectionRef(segments, {
        ...queryOpts,
        orderBy: [{ field: { fieldPath: field }, direction: direction === 'desc' ? 'DESCENDING' : 'ASCENDING' }],
      }),
    limit: (n) => createCollectionRef(segments, { ...queryOpts, limit: Number(n) }),
    add: async (data) => {
      const baseUrl = getFirestoreBaseUrl();
      const token = await getGoogleAccessToken();
      const fields = {};
      for (const [k, v] of Object.entries(data || {})) {
        if (v !== undefined) fields[k] = toFirestoreValue(v);
      }
      const res = await fetch(`${baseUrl}/${colPath}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ fields }),
      });
      if (!res.ok) {
        const err = await res.text();
        throw new Error(`Firestore ADD ${colPath} -> ${res.status}: ${err}`);
      }
      const json = await res.json();
      return fromFirestoreDoc(json);
    },
    get: async () => {
      const baseUrl = getFirestoreBaseUrl();
      const token = await getGoogleAccessToken();
      const runQueryUrl = `${baseUrl}${parentPath}:runQuery`;
      const structuredQuery = {
        from: [{ collectionId }],
        ...(queryOpts.orderBy ? { orderBy: queryOpts.orderBy } : {}),
        ...(queryOpts.limit ? { limit: queryOpts.limit } : {}),
      };
      const res = await fetch(runQueryUrl, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ structuredQuery }),
        cache: 'no-store',
      });
      if (!res.ok) {
        const err = await res.text();
        throw new Error(`Firestore QUERY ${colPath} -> ${res.status}: ${err}`);
      }
      const rows = await res.json();
      const docs = (Array.isArray(rows) ? rows : [])
        .filter((r) => r && r.document)
        .map((r) => fromFirestoreDoc(r.document));
      return { docs, empty: docs.length === 0, size: docs.length };
    },
  };
}

export const adminDb = {
  collection: (colName) => createCollectionRef([colName]),
};

function decodeJwtPayload(jwt) {
  try {
    const parts = String(jwt || '').split('.');
    if (parts.length < 2) return null;
    return JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

async function authAdminFetch(pathSuffix, body) {
  const baseUrl = getAuthAdminBaseUrl();
  const token = await getGoogleAccessToken();
  const res = await fetch(`${baseUrl}${pathSuffix}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
    cache: 'no-store',
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json?.error?.message || `Auth Admin ${pathSuffix} -> HTTP ${res.status}`);
  }
  return json;
}

export const adminAuth = {
  verifyIdToken: async (idToken, checkRevoked = false) => {
    const jwtPayload = decodeJwtPayload(idToken);
    if (!jwtPayload) {
      throw new Error('Token JWT malformado.');
    }

    let user;
    if (process.env.FIREBASE_AUTH_EMULATOR_HOST) {
      const uid = jwtPayload.user_id || jwtPayload.sub;
      if (!uid) throw new Error('Token sin UID en emulador.');
      const json = await authAdminFetch('/accounts:lookup', { localId: [uid] });
      user = json?.users?.[0];
    } else {
      const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
      if (!apiKey) throw new Error('NEXT_PUBLIC_FIREBASE_API_KEY no configurada.');
      const res = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ idToken }),
        }
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error?.message || 'Token de Firebase inválido.');
      user = json?.users?.[0];
    }

    if (!user?.localId) {
      throw new Error('Usuario de Firebase no encontrado.');
    }
    if (user.disabled) {
      throw new Error('Usuario deshabilitado.');
    }
    if (checkRevoked && user.validSince) {
      let validSinceSec = Number(user.validSince);
      if (validSinceSec > 1e12) validSinceSec = Math.floor(validSinceSec / 1000);
      const authTimeSec = Number(jwtPayload.auth_time || jwtPayload.iat || 0);
      if (Number.isFinite(validSinceSec) && validSinceSec > 0 && authTimeSec < validSinceSec) {
        throw new Error('La sesión fue revocada. Inicia sesión nuevamente.');
      }
    }

    let customClaims = {};
    try {
      if (user.customAttributes) customClaims = JSON.parse(user.customAttributes);
    } catch {}

    const role = customClaims.role || null;
    return {
      uid: user.localId,
      email: user.email || null,
      email_verified: Boolean(user.emailVerified),
      displayName: user.displayName || null,
      role,
      modules: Array.isArray(customClaims.modules) ? customClaims.modules : [],
      admin: Boolean(customClaims.admin || role === 'root' || role === 'ceo'),
      ...customClaims,
    };
  },

  getUser: async (uid) => {
    const json = await authAdminFetch('/accounts:lookup', { localId: [uid] });
    const user = json?.users?.[0];
    if (!user) throw new Error('USER_NOT_FOUND');
    return user;
  },

  getUserByEmail: async (email) => {
    const json = await authAdminFetch('/accounts:lookup', { email: [String(email).trim().toLowerCase()] });
    const user = json?.users?.[0];
    if (!user) throw new Error('USER_NOT_FOUND');
    return user;
  },

  createUser: async ({ email, password, displayName, disabled = false }) => {
    return await authAdminFetch('/accounts', {
      email: String(email).trim().toLowerCase(),
      ...(password ? { password } : {}),
      ...(displayName ? { displayName } : {}),
      disabled,
      emailVerified: true,
    });
  },

  updateUser: async (uid, { disabled, displayName }) => {
    return await authAdminFetch('/accounts:update', {
      localId: uid,
      ...(typeof disabled === 'boolean' ? { disableUser: disabled } : {}),
      ...(typeof displayName === 'string' ? { displayName } : {}),
    });
  },

  setCustomUserClaims: async (uid, claims) => {
    return await authAdminFetch('/accounts:update', {
      localId: uid,
      customAttributes: JSON.stringify(claims || {}),
    });
  },

  revokeRefreshTokens: async (uid) => {
    const validSince = String(Math.floor(Date.now() / 1000) + 1);
    return await authAdminFetch('/accounts:update', {
      localId: uid,
      validSince,
    });
  },

  deleteUser: async (uid) => {
    return await authAdminFetch('/accounts:delete', { localId: uid });
  },
};

export function getAdminStorage() {
  return {
    bucket: (bucketName) => {
      const targetBucket =
        bucketName ||
        process.env.FIREBASE_STORAGE_BUCKET ||
        process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET;
      if (!targetBucket) {
        throw new Error('FIREBASE_STORAGE_BUCKET no configurado.');
      }
      return {
        file: (objectPath) => ({
          save: async (buffer, opts = {}) => {
            const token = await getGoogleAccessToken();
            const contentType = opts?.metadata?.contentType || 'application/octet-stream';
            const downloadTokens = opts?.metadata?.metadata?.firebaseStorageDownloadTokens;
            const uploadUrl = `https://storage.googleapis.com/upload/storage/v1/b/${encodeURIComponent(targetBucket)}/o?uploadType=media&name=${encodeURIComponent(objectPath)}`;

            const res = await fetch(uploadUrl, {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': contentType,
              },
              body: buffer,
            });
            if (!res.ok) {
              const err = await res.text();
              throw new Error(`Storage upload -> ${res.status}: ${err}`);
            }
            if (downloadTokens) {
              await fetch(
                `https://storage.googleapis.com/storage/v1/b/${encodeURIComponent(targetBucket)}/o/${encodeURIComponent(objectPath)}`,
                {
                  method: 'PATCH',
                  headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                  },
                  body: JSON.stringify({
                    metadata: { firebaseStorageDownloadTokens: downloadTokens },
                  }),
                }
              );
            }
            return { ok: true };
          },
        }),
      };
    },
  };
}
