import crypto from 'node:crypto';

const DEFAULT_SECRET = 'gca-cms-preview-dev-secret-change-in-prod';

function getPreviewSecret() {
  return (
    process.env.CMS_PREVIEW_SECRET ||
    process.env.NEXTAUTH_SECRET ||
    process.env.FIREBASE_PRIVATE_KEY?.slice(0, 32) ||
    DEFAULT_SECRET
  );
}

/**
 * Genera un token HMAC-SHA256 firmado para previsualizar borradores de una página.
 */
export function signPreviewToken(pageId, ttlSeconds = 86400) {
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const payload = Buffer.from(JSON.stringify({ pageId, exp })).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getPreviewSecret())
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

/**
 * Verifica un token de vista previa con comparación en tiempo constante.
 * Retorna `{ valid: true, pageId, exp }` o `{ valid: false }`.
 */
export function verifyPreviewToken(token, expectedPageId) {
  if (typeof token !== 'string' || !token.includes('.')) {
    return { valid: false };
  }
  const parts = token.split('.');
  if (parts.length !== 2) return { valid: false };
  const [payload, sig] = parts;

  const expectedSig = crypto
    .createHmac('sha256', getPreviewSecret())
    .update(payload)
    .digest('base64url');

  const bufA = Buffer.from(sig);
  const bufB = Buffer.from(expectedSig);
  if (bufA.length !== bufB.length || !crypto.timingSafeEqual(bufA, bufB)) {
    return { valid: false };
  }

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!parsed || typeof parsed.exp !== 'number' || parsed.exp < Math.floor(Date.now() / 1000)) {
      return { valid: false };
    }
    if (expectedPageId && parsed.pageId !== expectedPageId && parsed.pageId !== '*') {
      return { valid: false };
    }
    return { valid: true, pageId: parsed.pageId, exp: parsed.exp };
  } catch {
    return { valid: false };
  }
}
