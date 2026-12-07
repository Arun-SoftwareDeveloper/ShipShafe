import { describe, expect, it, vi } from 'vitest';
import { generateTestStrategy, runSafeApiProbe } from './index.js';

describe('@shipshape/test-engine', () => {
  it('generates API, database, and accessibility test cases from repo analysis', () => {
    const cases = generateTestStrategy({
      rootPath: '/repo',
      totalFiles: 12,
      totalLines: 500,
      frameworks: ['Next.js', 'Express.js'],
      dependencies: ['next', 'express'],
      apiRoutes: [{ method: 'POST', path: '/login', file: 'routes/auth.ts' }],
      databaseModels: [{ name: 'User', file: 'models/User.ts' }],
      techDebtFindings: [],
      analyzedAt: new Date().toISOString(),
    });
    expect(cases.some((c) => c.testType === 'api')).toBe(true);
    expect(cases.some((c) => c.testType === 'database')).toBe(true);
    expect(cases.some((c) => c.testType === 'accessibility')).toBe(true);
  });

  it('blocks SSRF targets in runSafeApiProbe and measures valid HTTP probes', async () => {
    await expect(
      runSafeApiProbe('http://169.254.169.254/latest/meta-data', 'GET', true)
    ).rejects.toThrow('SSRF');

    const mockFetch = vi.fn().mockResolvedValue({
      status: 200,
      ok: true,
      headers: new Headers({ 'x-content-type-options': 'nosniff' }),
    }) as unknown as typeof fetch;

    const res = await runSafeApiProbe('http://localhost:4000/health', 'GET', true, mockFetch);
    expect(res.status).toBe(200);
    expect(res.securityHeaders.xContentTypeOptions).toBe('nosniff');
  });
});
