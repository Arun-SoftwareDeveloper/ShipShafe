import { describe, expect, it } from 'vitest';
import { decryptSecret, encryptSecret, loadConfig, redactSecrets } from './index.js';

describe('@shipshape/config', () => {
  it('loads safe default configuration', () => {
    const cfg = loadConfig({});
    expect(cfg.PORT).toBe(4000);
    expect(cfg.AI_PROVIDER).toBe('mock');
    expect(cfg.ALLOW_LOCAL_TARGETS).toBe(true);
  });

  it('encrypts and decrypts secrets with AES-256-GCM', () => {
    const key = '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef';
    const token = 'ghp_exampleSuperSecretToken1234567890';
    const encrypted = encryptSecret(token, key);
    expect(encrypted).not.toContain(token);
    expect(decryptSecret(encrypted, key)).toBe(token);
  });

  it('redacts known secret patterns from logs and reports', () => {
    const raw = 'Authorization: Bearer my.jwt.token and token ghp_1234567890abcdefghij12345';
    const redacted = redactSecrets(raw);
    expect(redacted).not.toContain('my.jwt.token');
    expect(redacted).not.toContain('ghp_1234567890abcdefghij12345');
    expect(redacted).toContain('[REDACTED]');
  });
});
