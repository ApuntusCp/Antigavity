import crypto from 'node:crypto';

const AAD_DATA = Buffer.from('umma-studio-vault-data-v1', 'utf8');
const AAD_WRAP = Buffer.from('umma-studio-vault-wrap-v1', 'utf8');

/**
 * Redacta secretos comunes (API keys, Bearer tokens, etc.) antes de escribir logs o errores.
 */
export function sanitizeSecretText(text, explicitSecrets = []) {
  let out = String(text ?? '');
  for (const sec of explicitSecrets) {
    if (sec && typeof sec === 'string' && sec.length >= 6) {
      out = out.split(sec).join('***');
    }
  }
  out = out
    .replace(/AIza[0-9A-Za-z\-_]{16,}/g, 'AIza***')
    .replace(/sk-(?:or-|ant-|proj-)?[0-9A-Za-z\-_]{12,}/g, 'sk-***')
    .replace(/Bearer\s+[0-9A-Za-z.\-_]{12,}/gi, 'Bearer ***')
    .replace(/x-goog-api-key['":\s=]+[0-9A-Za-z\-_]{12,}/gi, 'x-goog-api-key: ***')
    .replace(/key=[0-9A-Za-z\-_]{12,}/gi, 'key=***');
  return out;
}

export function maskLast4(secret) {
  const s = String(secret || '').trim();
  if (!s) return '';
  if (s.length <= 4) return '****';
  return `****${s.slice(-4)}`;
}

function deriveKek32(rawKek) {
  const kekStr = String(rawKek || process.env.UMMA_VAULT_KEK || '').trim();
  if (!kekStr) {
    throw new Error('UMMA_VAULT_KEK no configurada en el servidor.');
  }
  if (/^[0-9a-fA-F]{64}$/.test(kekStr)) {
    return Buffer.from(kekStr, 'hex');
  }
  return crypto.createHash('sha256').update(kekStr, 'utf8').digest();
}

/**
 * Cifrado de sobre (Envelope Encryption) AES-256-GCM:
 * - Genera DEK aleatoria de 256 bits por secreto.
 * - Cifra el secreto con DEK + IV aleatorio de 96 bits.
 * - Envuelve la DEK con la KEK maestra del servidor.
 */
export function encryptVaultSecret(plaintext, { kek, keyVersion = 'v1' } = {}) {
  const clean = String(plaintext || '').trim();
  if (!clean) {
    throw new Error('El secreto no puede estar vacio.');
  }
  const kekBuf = deriveKek32(kek);
  const dek = crypto.randomBytes(32);

  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', dek, iv);
  cipher.setAAD(AAD_DATA);
  const ciphertext = Buffer.concat([cipher.update(clean, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();

  const wrapIv = crypto.randomBytes(12);
  const wrapCipher = crypto.createCipheriv('aes-256-gcm', kekBuf, wrapIv);
  wrapCipher.setAAD(AAD_WRAP);
  const wrappedDek = Buffer.concat([wrapCipher.update(dek), wrapCipher.final()]);
  const wrapTag = wrapCipher.getAuthTag();

  dek.fill(0);

  return {
    ciphertext: ciphertext.toString('base64'),
    iv: iv.toString('base64'),
    authTag: authTag.toString('base64'),
    wrappedDek: wrappedDek.toString('base64'),
    wrapIv: wrapIv.toString('base64'),
    wrapTag: wrapTag.toString('base64'),
    keyVersion,
    maskedLast4: maskLast4(clean),
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Descifra un registro de la boveda verificando integridad GCM (wrapTag y authTag).
 */
export function decryptVaultSecret(record, { kek } = {}) {
  if (!record || typeof record !== 'object') {
    throw new Error('Registro de boveda invalido.');
  }
  const required = ['ciphertext', 'iv', 'authTag', 'wrappedDek', 'wrapIv', 'wrapTag'];
  for (const field of required) {
    if (!record[field] || typeof record[field] !== 'string') {
      throw new Error(`Registro de boveda incompleto (${field}).`);
    }
  }

  const kekBuf = deriveKek32(kek);
  const wrapDecipher = crypto.createDecipheriv(
    'aes-256-gcm',
    kekBuf,
    Buffer.from(record.wrapIv, 'base64')
  );
  wrapDecipher.setAAD(AAD_WRAP);
  wrapDecipher.setAuthTag(Buffer.from(record.wrapTag, 'base64'));
  const dek = Buffer.concat([
    wrapDecipher.update(Buffer.from(record.wrappedDek, 'base64')),
    wrapDecipher.final(),
  ]);

  try {
    const decipher = crypto.createDecipheriv(
      'aes-256-gcm',
      dek,
      Buffer.from(record.iv, 'base64')
    );
    decipher.setAAD(AAD_DATA);
    decipher.setAuthTag(Buffer.from(record.authTag, 'base64'));
    const plain = Buffer.concat([
      decipher.update(Buffer.from(record.ciphertext, 'base64')),
      decipher.final(),
    ]);
    return plain.toString('utf8');
  } finally {
    dek.fill(0);
  }
}
