import crypto from 'crypto';

const DEFAULT_TTL_MS = 15 * 60 * 1000; // 15 minutos

function getSigningSecret() {
  return process.env.DIGITAL_DOWNLOAD_SECRET || process.env.ADMIN_SECRET_KEY || process.env.BOLD_SECRET_KEY || '';
}

export function createDigitalDownloadToken({ orderId, sku, ttlMs = DEFAULT_TTL_MS }) {
  const secret = getSigningSecret();
  if (!secret) {
    throw new Error('Falta clave de firma para descargas digitales');
  }
  const exp = Date.now() + ttlMs;
  const payload = Buffer.from(JSON.stringify({ orderId, sku, exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyDigitalDownloadToken(token) {
  const secret = getSigningSecret();
  if (!secret || !token || typeof token !== 'string') return null;

  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');

  try {
    const a = Buffer.from(sig);
    const b = Buffer.from(expectedSig);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!decoded?.orderId || !decoded?.sku || typeof decoded?.exp !== 'number') return null;
    if (Date.now() > decoded.exp) return null;

    return decoded;
  } catch {
    return null;
  }
}
