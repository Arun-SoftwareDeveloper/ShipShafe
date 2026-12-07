import { describe, expect, it } from 'vitest';
import {
  createProjectSchema,
  isSafeTargetUrl,
  registerSchema,
} from './index.js';

describe('@shipshape/validation', () => {
  it('blocks SSRF metadata and private IP targets', () => {
    expect(isSafeTargetUrl('http://169.254.169.254/latest/meta-data', true)).toBe(false);
    expect(isSafeTargetUrl('http://10.0.0.5:8080', true)).toBe(false);
    expect(isSafeTargetUrl('http://192.168.1.1/admin', true)).toBe(false);
    expect(isSafeTargetUrl('file:///etc/passwd', true)).toBe(false);
  });

  it('respects allowLocalTargets flag for localhost', () => {
    expect(isSafeTargetUrl('http://localhost:3000', false)).toBe(false);
    expect(isSafeTargetUrl('http://localhost:3000', true)).toBe(true);
    expect(isSafeTargetUrl('https://example.com', false)).toBe(true);
  });

  it('normalizes email on registration', () => {
    const res = registerSchema.parse({
      email: '  Maya@ShipShape.dev ',
      password: 'StrongPassword123',
      name: 'Maya Lin',
    });
    expect(res.email).toBe('maya@shipshape.dev');
  });

  it('validates project slug format', () => {
    expect(() =>
      createProjectSchema.parse({ name: 'Bad Slug', slug: 'Bad Slug!' })
    ).toThrow();
    const ok = createProjectSchema.parse({
      name: 'Checkout Service',
      slug: 'checkout-service',
    });
    expect(ok.defaultBranch).toBe('main');
  });
});
