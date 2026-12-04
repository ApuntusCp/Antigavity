import assert from 'node:assert/strict';
import test from 'node:test';
import { decryptVaultSecret, encryptVaultSecret, maskLast4, sanitizeSecretText } from '../src/utils/umma-studio/vault.js';

const TEST_KEK = '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef';

test('AES-256-GCM envelope encryption roundtrip and no plaintext leak', () => {
  const secret = 'AIzaSyFakeSecretKeyForTestingOnly123456';
  const rec = encryptVaultSecret(secret, { kek: TEST_KEK });

  assert.ok(rec.ciphertext && rec.iv && rec.authTag && rec.wrappedDek && rec.wrapIv && rec.wrapTag);
  assert.equal(rec.maskedLast4, '****3456');
  assert.ok(!JSON.stringify(rec).includes(secret));

  const plain = decryptVaultSecret(rec, { kek: TEST_KEK });
  assert.equal(plain, secret);
});

test('AES-256-GCM rejects tampered ciphertext or authTag', () => {
  const rec = encryptVaultSecret('sk-test-secret-9999', { kek: TEST_KEK });
  const tampered = {
    ...rec,
    ciphertext: Buffer.from('tampered-data').toString('base64'),
  };
  assert.throws(() => decryptVaultSecret(tampered, { kek: TEST_KEK }));
});

test('Vault requires UMMA_VAULT_KEK and refuses insecure fallback', () => {
  const prev = process.env.UMMA_VAULT_KEK;
  delete process.env.UMMA_VAULT_KEK;
  try {
    assert.throws(() => encryptVaultSecret('sk-test-secret-9999'));
  } finally {
    if (prev !== undefined) process.env.UMMA_VAULT_KEK = prev;
  }
});

test('sanitizeSecretText redacts API keys and bearer tokens', () => {
  const raw = 'Error calling https://x?key=AIzaSyTestKey12345678901234 with Bearer eyJhbGciOi.1234567890.sig and sk-proj-abcdef1234567890';
  const clean = sanitizeSecretText(raw, ['my-custom-secret-val']);
  assert.ok(!clean.includes('AIzaSyTestKey'));
  assert.ok(!clean.includes('eyJhbGciOi'));
  assert.ok(!clean.includes('sk-proj-abcdef'));
  assert.equal(maskLast4('12345678'), '****5678');
});
