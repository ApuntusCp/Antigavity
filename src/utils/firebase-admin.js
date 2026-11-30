import crypto from 'node:crypto';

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

const SERVICE_ACCOUNT = parseServiceAccountKey(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
const PROJECT_ID =
  SERVICE_ACCOUNT?.project_id ||
  process.env.FIREBASE_PROJECT_ID ||
  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ||
  '';

export function isFirebaseAdminReady() {
  return Boolean(SERVICE_ACCOUNT?.client_email && SERVICE_ACCOUNT?.private_key && PROJECT_ID);
}

let cachedToken = null;
let cachedTokenExp = 0;

async function getGoogleAccessToken() {
  if (!isFirebaseAdminReady()) {
    throw new Error('FIREBASE_SERVICE_ACCOUNT_KEY no configurada.');
  }
  const nowSec = Math.floor(Date.now() / 1000);
  if (cachedToken && cachedTokenExp > nowSec + 120) {
    return cachedToken;
  }

  const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url');
  const claimSet = Buffer.from(
    JSON.stringify({
      iss: SERVICE_ACCOUNT.client_email,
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
  const signature = signer.sign(SERVICE_ACCOUNT.private_key, 'base64url');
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
  const baseUrl = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`;
  const docPath = encodeDocPath(segments);
  const id = segments[segments.length - 1];

  return {
    id,
    collection: (subCol) => createCollectionRef([...segments, subCol]),
    get: async () => {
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
  const baseUrl = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`;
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
      const token = await getGoogleAccessToken();
      const runQueryUrl = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents${parentPath}:runQuery`;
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

export const adminAuth = {
  verifyIdToken: async (idToken) => {
    const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
    if (!apiKey) {
      throw new Error('NEXT_PUBLIC_FIREBASE_API_KEY no configurada.');
    }
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );
    const json = await res.json();
    const user = json?.users?.[0];
    if (!res.ok || !user?.localId) {
      throw new Error(json?.error?.message || 'Token de Firebase inválido.');
    }
    let customClaims = {};
    try {
      if (user.customAttributes) customClaims = JSON.parse(user.customAttributes);
    } catch {}
    return {
      uid: user.localId,
      email: user.email || null,
      admin: Boolean(customClaims.admin || customClaims.role === 'ceo' || customClaims.role === 'admin_raiz'),
      ...customClaims,
    };
  },
};

export function getAdminStorage() {
  const defaultBucket =
    process.env.FIREBASE_STORAGE_BUCKET || process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '';
  return {
    bucket: (name) => {
      const bucketName = name || defaultBucket;
      return {
        name: bucketName,
        file: (remotePath) => ({
          save: async (buffer, opts = {}) => {
            const token = await getGoogleAccessToken();
            const contentType = opts?.metadata?.contentType || 'application/octet-stream';
            const dlToken = opts?.metadata?.metadata?.firebaseStorageDownloadTokens || '';
            const url = `https://storage.googleapis.com/upload/storage/v1/b/${encodeURIComponent(
              bucketName
            )}/o?uploadType=media&name=${encodeURIComponent(remotePath)}`;
            const res = await fetch(url, {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': contentType,
                ...(dlToken ? { 'x-goog-meta-firebaseStorageDownloadTokens': dlToken } : {}),
              },
              body: buffer,
            });
            if (!res.ok) {
              const err = await res.text();
              throw new Error(`Storage upload ${remotePath} -> ${res.status}: ${err}`);
            }
            return { ok: true };
          },
        }),
      };
    },
  };
}
