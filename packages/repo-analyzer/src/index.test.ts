import { describe, expect, it } from 'vitest';
import path from 'node:path';
import { analyzeRepositoryStatic } from './index.js';

describe('@shipshape/repo-analyzer', () => {
  it('analyzes the ShipShape repository read-only and discovers real frameworks, routes, and models', () => {
    const repoRoot = path.resolve(process.cwd(), '../..');
    const report = analyzeRepositoryStatic(repoRoot);
    expect(report.totalFiles).toBeGreaterThan(10);
    expect(report.frameworks).toContain('Express.js');
    expect(report.frameworks).toContain('Next.js');
    expect(report.databaseModels.some((m) => m.name === 'User')).toBe(true);
    expect(report.apiRoutes.some((r) => r.path === '/health')).toBe(true);
  });
});
